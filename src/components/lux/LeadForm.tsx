import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/lead.functions";
import { trackEvent, whatsappLink } from "@/data/site";

export const CURSOS_OPCOES = [
  "Bartender Iniciante (15h)",
  "Mixologia (40h)",
  "Bartender Intensivo (8h)",
  "Curso Particular",
  "Working Flair",
  "Ainda não sei — quero orientação",
];

/**
 * Formulário curto da landing de cursos: nome, WhatsApp e curso.
 * Caminho alternativo aos botões de WhatsApp (que continuam na página).
 * No envio confirmado registra a conversão no GTM (dataLayer):
 * evento "form_submit"/"generate_lead" para a tag de conversão do Google Ads.
 */
export function LeadForm({ cursoInicial = "" }: { cursoInicial?: string }) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [curso, setCurso] = useState(cursoInicial);
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "erro">("idle");

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    setEstado("enviando");
    const utm: Record<string, string> = {};
    try {
      const params = new URLSearchParams(window.location.search);
      params.forEach((v, k) => { if (k.startsWith("utm_") || k === "gclid") utm[k] = v; });
    } catch { /* sem UTMs */ }
    try {
      const res = await submitLead({
        data: { nome, whatsapp, curso, pagina: window.location.href, utm },
      });
      if (!res.ok) { setEstado("erro"); return; }
      trackEvent("form_submit", { form: "landing-cursos", curso });
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer ?? [];
      w.dataLayer.push({ event: "generate_lead", form: "landing-cursos", curso });
      setEstado("ok");
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "ok") {
    return (
      <div className="rounded-2xl border border-accent/60 bg-ink p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" aria-hidden />
        <p className="mt-3 font-display text-xl font-bold text-bone">Recebido, {nome.split(" ")[0]}!</p>
        <p className="mt-2 text-sm leading-relaxed text-bone/75">
          Seu interesse em <strong className="text-accent">{curso}</strong> foi registrado.
          A equipe da LuxBar chama você no WhatsApp {whatsapp} com datas, valores e próximos passos.
        </p>
      </div>
    );
  }

  const campo =
    "w-full rounded-xl border border-accent/40 bg-black/60 px-4 py-3.5 text-base text-bone placeholder:text-bone/40 outline-none focus:border-accent focus:ring-2 focus:ring-accent/40";
  const rotulo = "mb-1.5 block font-display text-xs font-bold uppercase tracking-[0.18em] text-accent";

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-accent/50 bg-ink p-5 sm:p-6" aria-label="Formulário de interesse nos cursos">
      <p className="font-display text-xl font-extrabold text-bone">Prefere que a gente te chame?</p>
      <p className="mt-1 text-sm text-bone/70">Deixe nome, WhatsApp e o curso. Sem compromisso.</p>
      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="lead-nome" className={rotulo}>Seu nome</label>
          <input id="lead-nome" className={campo} value={nome} onChange={(e) => setNome(e.target.value)} required autoComplete="name" placeholder="Como podemos te chamar?" />
        </div>
        <div>
          <label htmlFor="lead-whatsapp" className={rotulo}>Seu WhatsApp</label>
          <input id="lead-whatsapp" className={campo} value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} required inputMode="tel" autoComplete="tel" placeholder="(11) 9 9999-9999" />
        </div>
        <div>
          <label htmlFor="lead-curso" className={rotulo}>Curso de interesse</label>
          <select id="lead-curso" className={campo} value={curso} onChange={(e) => setCurso(e.target.value)} required>
            <option value="" disabled>Escolha um curso</option>
            {CURSOS_OPCOES.map((c) => (<option key={c} value={c}>{c}</option>))}
          </select>
        </div>
      </div>
      <button type="submit" disabled={estado === "enviando"} className="mt-5 w-full rounded-full bg-accent px-6 py-4 font-display text-base font-extrabold uppercase tracking-wide text-accent-foreground transition hover:brightness-110 disabled:opacity-60">
        {estado === "enviando" ? "Enviando..." : "Quero receber as informações"}
      </button>
      {estado === "erro" ? (
        <p className="mt-3 text-center text-sm text-red-300" role="alert">
          Não conseguimos registrar agora.{" "}
          <a className="font-bold text-accent underline" href={whatsappLink(`Olá! Sou ${nome || "..."} e tenho interesse no curso ${curso || "de bartender"}. Pode me passar mais informações?`)} target="_blank" rel="noreferrer">
            Chama a gente no WhatsApp
          </a>{" "}que respondemos por lá.
        </p>
      ) : (
        <p className="mt-3 text-center text-xs text-bone/50">Usamos seus dados só para responder sobre o curso.</p>
      )}
    </form>
  );
}
