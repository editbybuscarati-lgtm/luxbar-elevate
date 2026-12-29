import { createServerFn } from "@tanstack/react-start";

/**
 * Envio do formulário curto (nome, WhatsApp, curso) da landing de cursos.
 * Nenhuma credencial fica no código. Configurar nos secrets do ambiente:
 *
 * Kommo:  KOMMO_WEBHOOK_URL
 *         ou KOMMO_SUBDOMAIN + KOMMO_ACCESS_TOKEN (integração privada,
 *         token de longa duração). Opcional: KOMMO_PIPELINE_ID.
 *         O lead entra como lead de entrada (caixa de entrada do Kommo),
 *         sem disparar robô; quem move para LEAD NOVO depois é a equipe.
 * E-mail: LEAD_EMAIL_WEBHOOK_URL
 *         ou RESEND_API_KEY + LEAD_EMAIL_TO + LEAD_EMAIL_FROM.
 *
 * Secrets no Cloudflare (Worker luxbar-elevate), Production e Previews.
 */

export type LeadInput = {
  nome: string;
  whatsapp: string;
  curso: string;
  pagina?: string;
  origem?: string;
  /** Identificador do clique de anúncio (gclid/gbraid/wbraid) capturado no site. */
  gclid?: string;
  utm?: Record<string, string>;
  website?: string; // honeypot
};

/** Campo personalizado "GCLID" dos leads no Kommo (criado em 29/12/2026). */
const KOMMO_GCLID_FIELD_ID = 4386617;

type CanalStatus = string;
export type LeadResult = { ok: boolean; kommo: CanalStatus; email: CanalStatus };

async function env(): Promise<Record<string, string | undefined>> {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  try {
    const cf = (await import(/* @vite-ignore */ "cloudflare:workers")) as {
      env: Record<string, string | undefined>;
    };
    const bruto = { ...(proc?.env ?? {}), ...cf.env };
    return Object.fromEntries(
      Object.entries(bruto).map(([k, v]) => [
        k,
        typeof v === "string" ? v.trim().replace(/^["']|["']$/g, "") : v,
      ]),
    );
  } catch {
    return proc?.env ?? {};
  }
}

async function postJson(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
}

async function enviarKommo(
  lead: LeadInput,
  e: Record<string, string | undefined>,
): Promise<CanalStatus> {
  try {
    if (e.KOMMO_WEBHOOK_URL) {
      await postJson(e.KOMMO_WEBHOOK_URL, { ...lead, fonte: "landing-cursos" });
      return "sent";
    }
    if (!e.KOMMO_SUBDOMAIN || !e.KOMMO_ACCESS_TOKEN) return "not_configured";
    const base = `https://${e.KOMMO_SUBDOMAIN}.kommo.com`;
    const auth = { Authorization: `Bearer ${e.KOMMO_ACCESS_TOKEN}` };
    let pipelineId = e.KOMMO_PIPELINE_ID ? Number(e.KOMMO_PIPELINE_ID) : undefined;
    if (!pipelineId) {
      const res = await fetch(`${base}/api/v4/leads/pipelines`, { headers: auth });
      if (!res.ok) throw new Error(`pipelines HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
      const dados = (await res.json()) as {
        _embedded?: { pipelines?: Array<{ id: number; is_main?: boolean }> };
      };
      const pipelines = dados._embedded?.pipelines ?? [];
      pipelineId = (pipelines.find((p) => p.is_main) ?? pipelines[0])?.id;
      if (!pipelineId) return "error:pipeline nao encontrado";
    }
    const agora = Math.floor(Date.now() / 1000);
    await postJson(
      `${base}/api/v4/leads/unsorted/forms`,
      [
        {
          source_uid: `landing-cursos-${agora}-${Math.random().toString(36).slice(2, 10)}`,
          source_name: "Site LuxBar — formulário landing de cursos",
          pipeline_id: pipelineId,
          metadata: {
            form_id: "landing-cursos",
            form_name: "Formulário landing de cursos",
            form_page: lead.pagina || "landing-cursos",
            form_sent_at: agora,
            
          },
          _embedded: {
            leads: [
              {
                name: `${lead.nome} — ${lead.curso}`,
                ...(lead.gclid
                  ? {
                      custom_fields_values: [
                        {
                          field_id: KOMMO_GCLID_FIELD_ID,
                          values: [{ value: lead.gclid }],
                        },
                      ],
                    }
                  : {}),
                _embedded: {
                  tags: [{ name: "landing-cursos" }, { name: lead.pagina || "landing-cursos" }],
                },
              },
            ],
            contacts: [
              {
                first_name: lead.nome,
                custom_fields_values: [
                  {
                    field_code: "PHONE",
                    values: [{ value: lead.whatsapp, enum_code: "WORK" }],
                  },
                ],
              },
            ],
          },
        },
      ],
      auth,
    );
    return "sent";
  } catch (err) {
    return `error:${err instanceof Error ? err.message : String(err)}`;
  }
}

async function enviarEmail(
  lead: LeadInput,
  e: Record<string, string | undefined>,
): Promise<CanalStatus> {
  try {
    const texto = [
      "Novo lead do formulário da landing de cursos",
      `Nome: ${lead.nome}`,
      `WhatsApp: ${lead.whatsapp}`,
      `Curso de interesse: ${lead.curso}`,
      `Página: ${lead.pagina ?? "landing-cursos"}`,
      lead.gclid ? `GCLID: ${lead.gclid}` : "",
      lead.utm && Object.keys(lead.utm).length ? `UTM: ${JSON.stringify(lead.utm)}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    if (e.LEAD_EMAIL_WEBHOOK_URL) {
      await postJson(e.LEAD_EMAIL_WEBHOOK_URL, { ...lead, texto, fonte: "landing-cursos" });
      return "sent";
    }
    if (!e.RESEND_API_KEY || !e.LEAD_EMAIL_TO || !e.LEAD_EMAIL_FROM) return "not_configured";
    await postJson(
      "https://api.resend.com/emails",
      {
        from: e.LEAD_EMAIL_FROM,
        to: e.LEAD_EMAIL_TO.split(",").map((s) => s.trim()),
        subject: `Novo lead — ${lead.curso} — ${lead.nome}`,
        text: texto,
      },
      { Authorization: `Bearer ${e.RESEND_API_KEY}` },
    );
    return "sent";
  } catch (err) {
    return `error:${err instanceof Error ? err.message : String(err)}`;
  }
}

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: LeadInput) => data)
  .handler(async ({ data }): Promise<LeadResult> => {
    if (data.website) return { ok: true, kommo: "not_configured", email: "not_configured" };
    const nome = data.nome?.trim().slice(0, 120);
    const digitos = data.whatsapp?.replace(/\D/g, "") ?? "";
    const curso = data.curso?.trim().slice(0, 120);
    if (!nome || digitos.length < 10 || digitos.length > 15 || !curso) {
      return { ok: false, kommo: "invalid", email: "invalid" };
    }
    const lead: LeadInput = {
      ...data,
      nome,
      curso,
      whatsapp: digitos.startsWith("55") ? `+${digitos}` : `+55${digitos}`,
    };
    const e = await env();
    const [kommo, email] = await Promise.all([enviarKommo(lead, e), enviarEmail(lead, e)]);    return { ok: kommo === "sent" || email === "sent", kommo, email };
  });
// Novo deploy da prévia após correção do token do Kommo.
// Novo deploy da prévia após cadastro do token do Kommo.
