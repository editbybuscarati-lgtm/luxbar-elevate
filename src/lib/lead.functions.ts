import { createServerFn } from "@tanstack/react-start";

/**
 * Envio do formulário curto da landing /cursos-de-bartender.
 * Nenhuma credencial fica no código. Configurar nos secrets do ambiente:
 * Kommo: KOMMO_WEBHOOK_URL, ou KOMMO_SUBDOMAIN + KOMMO_ACCESS_TOKEN
 *        (opcionais: KOMMO_PIPELINE_ID, KOMMO_STATUS_ID).
 * E-mail: LEAD_EMAIL_WEBHOOK_URL, ou RESEND_API_KEY + LEAD_EMAIL_TO + LEAD_EMAIL_FROM. * Secrets no Cloudflare (Worker luxbar-elevate), Production e Previews. Reteste após cadastro da chave do Resend.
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
  if (!res.ok) throw new Error(`HTTP ${res.status} ${(await res.text()).slice(0, 180)}`);
}
async function enviarKommo(lead: LeadInput, e: Record<string, string | undefined>): Promise<CanalStatus> {
  try {
    if (e.KOMMO_WEBHOOK_URL) {
      await postJson(e.KOMMO_WEBHOOK_URL, { fonte: "landing-cursos-de-bartender", ...lead });
      return "sent";
    }
    if (e.KOMMO_SUBDOMAIN && e.KOMMO_ACCESS_TOKEN) {
      const tel = lead.whatsapp.replace(/\D/g, "");
      const payload = [{
        name: `Lead landing cursos — ${lead.curso} — ${lead.nome}`,
        ...(e.KOMMO_PIPELINE_ID ? { pipeline_id: Number(e.KOMMO_PIPELINE_ID) } : {}),
        ...(e.KOMMO_STATUS_ID ? { status_id: Number(e.KOMMO_STATUS_ID) } : {}),
        _embedded: { contacts: [{
          name: lead.nome,
          custom_fields_values: [{
            field_code: "PHONE",
            values: [{ value: tel.startsWith("55") ? `+${tel}` : `+55${tel}`, enum_code: "WORK" }],
          }],
        }] },
      }];
      await postJson(`https://${e.KOMMO_SUBDOMAIN}.kommo.com/api/v4/leads/complex`, payload, {
        Authorization: `Bearer ${e.KOMMO_ACCESS_TOKEN}`,
      });
      return "sent";
    }
    return "not_configured";
  } catch (err) { return `error:${err instanceof Error ? err.message : "desconhecido"}`; }
}
async function enviarEmail(lead: LeadInput, e: Record<string, string | undefined>): Promise<CanalStatus> {
  const texto = [
    "Novo lead da landing de cursos (luxbar.com.br/cursos-de-bartender)",
    `Nome: ${lead.nome}`, `WhatsApp: ${lead.whatsapp}`, `Curso de interesse: ${lead.curso}`,
    lead.pagina ? `Página: ${lead.pagina}` : "",
    lead.utm && Object.keys(lead.utm).length ? `UTMs: ${JSON.stringify(lead.utm)}` : "",
  ].filter(Boolean).join("\n");
  try {
    if (e.LEAD_EMAIL_WEBHOOK_URL) {
      await postJson(e.LEAD_EMAIL_WEBHOOK_URL, { fonte: "landing-cursos-de-bartender", ...lead, texto });
      return "sent";
    }
    if (e.RESEND_API_KEY && e.LEAD_EMAIL_TO && e.LEAD_EMAIL_FROM) {
      await postJson("https://api.resend.com/emails", {
        from: e.LEAD_EMAIL_FROM,
        to: e.LEAD_EMAIL_TO.split(",").map((s) => s.trim()),
        subject: `Novo lead — ${lead.curso} — ${lead.nome}`,
        text: texto,
      }, { Authorization: `Bearer ${e.RESEND_API_KEY}` });
      return "sent";
    }
    return "not_configured";
  } catch (err) { return `error:${err instanceof Error ? err.message : "desconhecido"}`; }
}
export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data: LeadInput) => data)
  .handler(async ({ data }): Promise<LeadResult> => {
    const nome = data.nome?.trim() ?? "";
    const whatsapp = data.whatsapp?.trim() ?? "";
    const curso = data.curso?.trim() ?? "";
    if (data.website) return { ok: true, kommo: "not_configured", email: "not_configured" };
    if (nome.length < 2 || whatsapp.replace(/\D/g, "").length < 10 || !curso) {
      return { ok: false, kommo: "error", email: "error" };
    }
    const lead: LeadInput = { nome, whatsapp, curso, pagina: data.pagina, utm: data.utm };
    const e = await env();
    const [kommo, email] = await Promise.all([enviarKommo(lead, e), enviarEmail(lead, e)]);
    return { ok: kommo === "sent" || email === "sent", kommo, email };
  });
// Novo deploy da prévia após correção da chave do Resend.
// Novo deploy da prévia após cadastro do token do Kommo.
