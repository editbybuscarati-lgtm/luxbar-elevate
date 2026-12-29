import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/lead.functions";
import { lerClickId, clickIdPrincipal } from "@/lib/click-id";
import { trackEvent, whatsappLink } from "@/data/site";

/** Nomes exatos dos cursos da landing atual do Steeven. */
export const CURSOS_OPCOES = [
  "Bartender Profissional Iniciante",
  "Coquetelaria e Mixologia",
  "Bartender Intensivo",
  "Curso Particular",
  "Working Flair",
  "Ainda não sei — quero orientação",
];

/**
 * Formulário curto da landing de cursos: nome, WhatsApp e curso de interesse.
 * Caminho alternativo aos botões de WhatsApp (que continuam na página).
 * Envia para a server function que grava no Kommo e dispara e-mail
 * (secrets pendentes sinalizados em src/lib/lead.functions.ts).
 * No envio confirmado registra a conversão no dataLayer com o
 * evento "form_submit"/"generate_lead" para a medição de mídia.
 */
export function LeadForm({
  cursoInicial = "",
  origem = "Landing cursos",
}: {
  cursoInicial?: string;
  origem?: string;
}) {
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [curso, setCurso] = useState(cursoInicial);
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "erro">("idle");
  const [erro, setErro] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (estado === "enviando") return;
    const digitos = whatsapp.replace(/\D/g, "");
    if (nome.trim().length < 2) {
      setErro("Informe seu nome.");
      return;
    }
    if (digitos.length < 10 || digitos.length > 13) {
      setErro("Informe um WhatsApp válido com DDD.");
      return;
    }
    if (!curso) {
      setErro("Escolha o curso de interesse.");
      return;
    }
    setErro("");
    setEstado("enviando");
    try {
      const click = lerClickId();
      const res = await submitLead({
        data: {
          nome: nome.trim(),
          whatsapp: digitos,
          curso,
          origem,
          gclid: clickIdPrincipal(click),
          utm: click?.utm,
        },
      });
      if (!res?.ok) { setEstado("erro"); return; }
      setEstado("ok");
      trackEvent("form_submit", { curso, origem });
      trackEvent("generate_lead", { curso, origem });
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "ok") {
    return (
      <div className="rounded-2xl border border-[#f5cc68] bg-black p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#f5cc68]" aria-hidden />
        <p className="mt-3 font-display text-xl font-bold uppercase text-white">
          Recebido, {nome.trim().split(" ")[0]}!
        </p>
        <p className="mt-2 leading-relaxed text-white/75">
          Nossa equipe vai te chamar no WhatsApp com as informações do curso de{" "}
          {curso}. Se quiser adiantar, fale agora com a gente:
        </p>
        <a
          href={whatsappLink(
            `Olá! Sou ${nome.trim()} e quero saber mais sobre o curso de ${curso} da LuxBar.`,
          )}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f5cc68] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110"
        >
          Falar no WhatsApp agora
        </a>
      </div>
    );
  }

  const campo =
    "w-full rounded-xl border border-[#f5cc68]/50 bg-black px-4 py-3.5 text-white placeholder:text-white/40 outline-none transition focus:border-[#f5cc68]";
  const rotulo =
    "mb-1.5 block font-display text-xs font-bold uppercase tracking-widest text-[#f5cc68]";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 text-left">
      <div>
        <label htmlFor="lead-nome" className={rotulo}>
          Seu nome
        </label>
        <input
          id="lead-nome"
          type="text"
          autoComplete="name"
          placeholder="Como podemos te chamar?"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={campo}
        />
      </div>
      <div>
        <label htmlFor="lead-whatsapp" className={rotulo}>
          Seu WhatsApp
        </label>
        <input
          id="lead-whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(11) 99999-9999"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          className={campo}
        />
      </div>
      <div>
        <label htmlFor="lead-curso" className={rotulo}>
          Curso de interesse
        </label>
        <select
          id="lead-curso"
          value={curso}
          onChange={(e) => setCurso(e.target.value)}
          className={campo}
        >
          <option value="">Selecione o curso</option>
          {CURSOS_OPCOES.map((opcao) => (
            <option key={opcao} value={opcao} className="bg-black">
              {opcao}
            </option>
          ))}
        </select>
      </div>
      {erro ? <p className="text-sm font-semibold text-red-300">{erro}</p> : null}
      {estado === "erro" ? (
        <p className="text-sm font-semibold text-red-300">
          Não conseguimos enviar agora. Tente de novo ou <a href={whatsappLink(`Olá! Sou ${nome}. Tenho interesse no curso ${curso} e gostaria de receber mais informações.`)} target="_blank" rel="noreferrer" className="font-bold text-[#f5cc68] underline">fale direto no WhatsApp</a>.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full rounded-full bg-[#f5cc68] px-7 py-4 font-display text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110 disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando..." : "Quero receber as informações"}
      </button>
      <p className="text-center text-xs leading-relaxed text-white/50">
        Sem spam: usamos seu WhatsApp só para enviar as informações do curso.
      </p>
    </form>
  );
}
