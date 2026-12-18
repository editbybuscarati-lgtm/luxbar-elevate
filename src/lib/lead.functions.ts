import { createServerFn } from "@tanstack/react-start";

/**
 * Envio do formulário curto da landing /cursos-de-bartender.
 * Nenhuma credencial fica no código. Configurar nos secrets do ambiente:
 * Kommo: KOMMO_WEBHOOK_URL, ou KOMMO_SUBDOMAIN + KOMMO_ACCESS_TOKEN
 *        (opcional: KOMMO_PIPELINE_ID). O lead entra como lead de entrada
 *        (caixa de entrada do Kommo), sem disparar robô; quem move para
 *        LEAD NOVO depois é a equipe.
 * E-mail: LEAD_EMAIL_WEBHOOK_URL, ou RESEND_API_KEY + LEAD_EMAIL_TO + LEAD_EMAIL_FROM.
 * Secrets no Cloudflare (Worker luxbar-elevate), Production e Previews.
 */
export type LeadInput = {
  nome: string;
  whatsapp: string;
  curso: string;
  pagina?: string;
  utm?: Record<string, string>;
  website?: string;
};
type CanalStatus = string;
export type LeadResult = { ok: boolean; kommo: CanalStatus; email: CanalStatus };

async function env(): Promise<Record<string, string | undefined>> {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  try { const cf = (await import(/* @vite-ignore */ "cloudflare:workers")) as { env: Record<string, string | undefined> }; const bruto = { ...(proc?.env ?? {}), ...cf.env }; return Object.fromEntries(Object.entries(bruto).map(([k, v]) => [k, typeof v === "string" ? v.trim().replace(/^["']|["']$/g, "") : v])); } catch { return proc?.env ?? {}; }
}
async function postJson(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  const texto = await res.text();
  try { return texto ? JSON.parse(texto) : null; } catch { return null; }
}
async function enviarKommo(lead: LeadInput, e: Record<string, string | undefined>): Promise<CanalStatus> {
  try {
    if (e.KOMMO_WEBHOOK_URL) {
      await postJson(e.KOMMO_WEBHOOK_URL, lead);
      return "sent";
    }
    if (!e.KOMMO_SUBDOMAIN || !e.KOMMO_ACCESS_TOKEN) return "not_configured";
    const base = `https://${e.KOMMO_SUBDOMAIN}.kommo.com`;
    const auth = { Authorization: `Bearer ${e.KOMMO_ACCESS_TOKEN}` };
    let pipelineId = e.KOMMO_PIPELINE_ID ? Number(e.KOMMO_PIPELINE_ID) : undefined;
    if (!pipelineId) {
      const res = await fetch(`${base}/api/v4/leads/pipelines`, { headers: auth });
      if (!res.ok) throw new Error(`pipelines HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
      const dados = (await res.json()) as { _embedded?: { pipelines?: Array<{ id: number; is_main?: boolean }> } };
      const pipelines = dados._embedded?.pipelines ?? [];
      pipelineId = (pipelines.find((p) => p.is_main) ?? pipelines[0])?.id;
      if (!pipelineId) return "error:pipeline nao encontrado";
    }
    const agora = Math.floor(Date.now() / 1000);
    await postJson(`${base}/api/v4/leads/unsorted/forms`, [{
      source_uid: `landing-cursos-${agora}-${Math.random().toString(36).slice(2, 10)}`,
      source_name: "Site LuxBar — formulário landing de cursos",
      pipeline_id: pipelineId,
      metadata: {
        form_id: "landing-cursos",
        form_name: "Formulário landing de cursos",
        form_page: lead.pagina || "landing-cursos",
        form_sent_at: agora,
        form_origin: "luxbar.com.br/cursos-de-bartender",
      },
      _embedded: {
        leads: [{
          name: `Lead landing cursos — ${lead.curso} — ${lead.nome}`,
          _embedded: { tags: [{ name: "landing-cursos" }, { name: lead.pagina || "landing-cursos" }] },
        }],
        contacts: [{
          first_name: lead.nome,
          custom_fields_values: [{ field_code: "PHONE", values: [{ value: lead.whatsapp, enum_code: "WORK" }] }],
        }],
      },
    }], auth);
    return "sent";
  } catch (err) { return `error:${err instanceof Error ? err.message : String(err)}`; }
}
async function enviarEmail(lead: LeadInput, e: Record<string, string | undefined>): Promise<CanalStatus> {
  try {
    if (e.LEAD_EMAIL_WEBHOOK_URL) {
      await postJson(e.LEAD_EMAIL_WEBHOOK_URL, lead);
      return "sent";
    }
    if (!e.RESEND_API_KEY || !e.LEAD_EMAIL_TO || !e.LEAD_EMAIL_FROM) return "not_configured";
    await postJson("https://api.resend.com/emails", {
      from: e.LEAD_EMAIL_FROM,
      to: [e.LEAD_EMAIL_TO],
      subject: `Novo lead do site — ${lead.curso}`,
      text: `Nome: ${lead.nome}\nWhatsApp: ${lead.whatsapp}\nCurso de interesse: ${lead.curso}\nPágina: ${lead.pagina || "landing-cursos"}\nUTM: ${JSON.stringify(lead.utm || {})}`,
    }, { Authorization: `Bearer ${e.RESEND_API_KEY}` });
    return "sent";
  } catch (err) { return `error:${err instanceof Error ? err.message : String(err)}`; }
}
export const enviarLead = createServerFn({ method: "POST" })
  .validator((data: LeadInput) => data)
  .handler(async ({ data }): Promise<LeadResult> => {
    if (data.website) return { ok: true, kommo: "sent", email: "sent" };
    const nome = data.nome?.trim();
    const whatsapp = data.whatsapp?.replace(/\D/g, "");
    if (!nome || !whatsapp || whatsapp.length < 10 || !data.curso) return { ok: false, kommo: "invalid", email: "invalid" };
    const lead = { ...data, nome, whatsapp: whatsapp.startsWith("55") ? `+${whatsapp}` : `+55${whatsapp}` };
    const e = await env();
    const [kommo, email] = await Promise.all([enviarKommo(lead, e), enviarEmail(lead, e)]);
    return { ok: kommo === "sent" && email === "sent", kommo, email };
  });
