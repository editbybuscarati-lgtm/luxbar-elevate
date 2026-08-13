import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { courseSelectorOptions, getCourse } from "@/data/courses";
import { cn } from "@/lib/utils";

export function CourseSelector() {
  const [selected, setSelected] = useState<number | null>(null);
  const option = selected !== null ? courseSelectorOptions[selected] : undefined;
  const match = option ? getCourse(option.slug) : undefined;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Qual é o seu objetivo?</p>
        <ul className="mt-5 space-y-2" role="radiogroup" aria-label="Qual é o seu objetivo?">
          {courseSelectorOptions.map((opt, i) => (
            <li key={opt.goal}>
              <button
                type="button"
                role="radio"
                aria-checked={selected === i}
                onClick={() => setSelected(i)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 border px-5 py-4 text-left transition-colors",
                  selected === i
                    ? "border-ink bg-ink text-bone"
                    : "border-border bg-card hover:border-ink/40",
                )}
              >
                <span className="font-display text-base">{opt.goal}</span>
                <ArrowRight className="size-4 shrink-0" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-border bg-card p-7 lg:sticky lg:top-28 lg:self-start">
        {match && option ? (
          <>
            <span className="eyebrow">Curso recomendado</span>
            <h3 className="mt-3 text-2xl leading-tight">{match.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{option.note}</p>
            <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Modalidade</dt>
                <dd className="text-right font-medium">{match.modality}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Duração</dt>
                <dd className="text-right font-medium">{match.duration}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Local</dt>
                <dd className="text-right font-medium">{match.location}</dd>
              </div>
            </dl>
            <Link
              to="/cursos/$slug"
              params={{ slug: match.slug }}
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 bg-ink font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:bg-ink-soft"
            >
              Ver curso
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </>
        ) : (
          <div className="flex min-h-64 flex-col justify-center">
            <span className="eyebrow">Recomendação</span>
            <p className="mt-3 font-display text-xl leading-snug text-muted-foreground">
              Selecione o seu objetivo ao lado para ver o curso mais adequado ao seu perfil.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}