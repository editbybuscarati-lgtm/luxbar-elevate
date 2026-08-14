import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import type { UpcomingClass } from "@/data/courses";
import { LuxButton } from "./Button";
import { whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

export function UpcomingClasses({
  classes,
  courseName,
}: {
  classes: UpcomingClass[];
  courseName: string;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {classes.map((c, i) => (
        <article key={i} className="border border-border bg-card p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">Próxima turma</span>
            <span className="border border-accent/40 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
              {c.status === "aberta"
                ? "Inscrições abertas"
                : c.status === "ultimas-vagas"
                  ? "Últimas vagas"
                  : "Datas a confirmar"}
            </span>
          </div>
          <p className="mt-4 font-display text-2xl leading-tight">{c.dates}</p>
          <dl className="mt-5 space-y-2.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden />
              <dt className="sr-only">Período</dt>
              <dd>{c.period}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4" aria-hidden />
              <dt className="sr-only">Horário</dt>
              <dd>{c.hours}</dd>
            </div>
            <div className="flex items-center gap-2">
              <Users className="size-4" aria-hidden />
              <dt className="sr-only">Vagas</dt>
              <dd>{c.seats}</dd>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4" aria-hidden />
              <dt className="sr-only">Local</dt>
              <dd>{c.location}</dd>
            </div>
          </dl>
          <LuxButton asChild size="md" className="mt-6 w-full">
            <a
              href={whatsappLink(whatsappMessages.courseClass(courseName, c.dates))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("enroll_click", { course: courseName, origin: "turmas" })}
            >
              Quero me inscrever
            </a>
          </LuxButton>
        </article>
      ))}
    </div>
  );
}