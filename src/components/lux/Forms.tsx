import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner"; import { Toaster } from "@/components/ui/sonner";
import { LuxButton } from "./Button";
import { cn } from "@/lib/utils";

function Field({
  label,
  id,
  children,
  className,
}: {
  label: string;
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "h-12 w-full border border-input bg-card px-4 text-sm outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-ring/40";

function LgpdConsent({ id }: { id: string }) {
  return (
    <label htmlFor={id} className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
      <input id={id} name="consent" type="checkbox" required className="mt-0.5 size-4 accent-[var(--accent)]" />
      <span>
        Autorizo o contato da LuxBar e o tratamento dos meus dados conforme a Política de
        Privacidade (LGPD).
      </span>
    </label>
  );
}

function useFormSubmit(formName: string) {
  const [sending, setSending] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    // [INTEGRAÇÃO DE ENVIO A DEFINIR] — conectar a e-mail/CRM/Cloud do cliente.
    // Sem evento de sucesso aqui: este formulário ainda não envia de verdade,
    // então nenhum disparo de conversão pode sair do submit dele.
    setTimeout(() => {
      setSending(false);
      e.currentTarget?.reset?.();
      toast.success("Mensagem registrada", {
        description: "A equipe da LuxBar entrará em contato. (Envio real a ser integrado.)",
      });
    }, 500);
  };
  return { sending, onSubmit };
}

export function ContactForm() {
  const { sending, onSubmit } = useFormSubmit("contato");
  return (
    <> <Toaster position="top-center" /> <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Nome" id="c-nome">
        <input id="c-nome" name="nome" required className={inputClass} autoComplete="given-name" />
      </Field>
      <Field label="Sobrenome" id="c-sobrenome">
        <input id="c-sobrenome" name="sobrenome" className={inputClass} autoComplete="family-name" />
      </Field>
      <Field label="E-mail" id="c-email">
        <input id="c-email" name="email" type="email" required className={inputClass} autoComplete="email" />
      </Field>
      <Field label="WhatsApp" id="c-whats">
        <input id="c-whats" name="whatsapp" type="tel" required className={inputClass} autoComplete="tel" />
      </Field>
      <Field label="Assunto" id="c-assunto" className="sm:col-span-2">
        <select id="c-assunto" name="assunto" className={inputClass}>
          <option>Cursos</option>
          <option>Eventos</option>
          <option>Consultoria</option>
          <option>Outro</option>
        </select>
      </Field>
      <Field label="Mensagem" id="c-msg" className="sm:col-span-2">
        <textarea id="c-msg" name="mensagem" rows={5} className={cn(inputClass, "h-auto py-3")} />
      </Field>
      <div className="sm:col-span-2">
        <LgpdConsent id="c-consent" />
      </div>
      <div className="sm:col-span-2">
        <LuxButton type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
          {sending ? "Enviando..." : "Enviar mensagem"}
        </LuxButton>
      </div>
    </form> </>
  );
}

export function EventQuoteForm() {
  const { sending, onSubmit } = useFormSubmit("orcamento_evento");
  return (
    <> <Toaster position="top-center" /> <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Nome" id="e-nome">
        <input id="e-nome" name="nome" required className={inputClass} autoComplete="given-name" />
      </Field>
      <Field label="Sobrenome" id="e-sobrenome">
        <input id="e-sobrenome" name="sobrenome" className={inputClass} autoComplete="family-name" />
      </Field>
      <Field label="E-mail" id="e-email">
        <input id="e-email" name="email" type="email" required className={inputClass} autoComplete="email" />
      </Field>
      <Field label="WhatsApp" id="e-whats">
        <input id="e-whats" name="whatsapp" type="tel" required className={inputClass} autoComplete="tel" />
      </Field>
      <Field label="Tipo de evento" id="e-tipo">
        <select id="e-tipo" name="tipo" className={inputClass}>
          <option>Casamento</option>
          <option>Debutante</option>
          <option>Aniversário</option>
          <option>Corporativo</option>
          <option>Bodas</option>
          <option>Outro</option>
        </select>
      </Field>
      <Field label="Data do evento" id="e-data">
        <input id="e-data" name="data" type="date" className={inputClass} />
      </Field>
      <Field label="Quantidade de convidados" id="e-convidados">
        <input id="e-convidados" name="convidados" type="number" min={1} className={inputClass} />
      </Field>
      <Field label="Local" id="e-local">
        <input id="e-local" name="local" className={inputClass} />
      </Field>
      <Field label="Drinks desejados" id="e-drinks" className="sm:col-span-2">
        <input id="e-drinks" name="drinks" className={inputClass} placeholder="Ex.: clássicos, autorais, sem álcool" />
      </Field>
      <Field label="Como conheceu a LuxBar" id="e-origem" className="sm:col-span-2">
        <select id="e-origem" name="origem" className={inputClass}>
          <option>Google</option>
          <option>Instagram</option>
          <option>Indicação</option>
          <option>Já fui aluno</option>
          <option>Outro</option>
        </select>
      </Field>
      <Field label="Observações" id="e-obs" className="sm:col-span-2">
        <textarea id="e-obs" name="observacoes" rows={4} className={cn(inputClass, "h-auto py-3")} />
      </Field>
      <div className="sm:col-span-2">
        <LgpdConsent id="e-consent" />
      </div>
      <div className="sm:col-span-2">
        <LuxButton type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
          {sending ? "Enviando..." : "Solicitar orçamento"}
        </LuxButton>
      </div>
    </form> </>
  );
}
