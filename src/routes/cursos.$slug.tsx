import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { LuxButton } from "@/components/lux/Button";
import { CTASection } from "@/components/lux/CTASection";
import { Faq } from "@/components/lux/Faq";
import { LuxImage } from "@/components/lux/Media";
import { Section, SectionHeader } from "@/components/lux/Section";
import { TestimonialGrid } from "@/components/lux/Testimonials";
import { AvailabilityCard } from "@/components/lux/UpcomingClasses";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getCourse } from "@/data/courses";
import { whatsappLink, courseWhatsappMessage, trackEvent } from "@/data/site";

export const Route = createFileRoute("/cursos/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Curso não encontrado — LuxBar" }, { name: "robots", content: "noindex" }] };
    }
    const { course } = loaderData;
    const title = `${course.title} | Curso ${course.modality} — LuxBar`;
    const description = course.shortDescription;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/cursos/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/cursos/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: course.title,
            description: course.shortDescription,
            provider: {
              "@type": "EducationalOrganization",
              name: "LuxBar — O Espaço do Bartender",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Cursos", item: "/cursos" },
              { name: course.title, item: `/cursos/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { course } = Route.useLoaderData();
  const courseMessage = courseWhatsappMessage(course.slug, course.title);
  const waCourse = whatsappLink(courseMessage);
  const enrollUrl = course.external?.url ?? waCourse;
  const enrollLabel = course.external?.url ? "Quero me inscrever" : "Quero me inscrever";

  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-background">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Cursos", to: "/cursos" }, { label: course.title }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">{course.modality}</p>
              <h1 className="mt-4 text-4xl leading-[1.04] text-balance sm:text-5xl">
                {course.title}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {course.subtitle}
              </p>
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Duração</dt>
                  <dd className="mt-1 font-display text-base">{course.duration}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Modalidade</dt>
                  <dd className="mt-1 font-display text-base">{course.modality}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Local</dt>
                  <dd className="mt-1 font-display text-base">{course.location}</dd>
                </div>
              </dl>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <LuxButton asChild size="lg">
                  <a
                    href={enrollUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("enroll_click", { course: course.title, origin: "hero_curso" })}
                  >
                    {enrollLabel}
                  </a>
                </LuxButton>
                <LuxButton asChild variant="outline" size="lg">
                  <a href="#programa">Ver conteúdo programático</a>
                </LuxButton>
              </div>
            </div>
            <LuxImage src={course.image.src} alt={course.image.alt} ratio="4 / 3" />
          </div>
        </div>
      </section>

      {/* SOBRE + PARA QUEM É */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader eyebrow="Sobre o curso" title="O que é esta formação" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              {course.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl">Para quem é</h2>
            <ul className="mt-6 space-y-5">
              {course.targetAudience.map((t) => (
                <li key={t.title} className="border-l-2 border-accent pl-4">
                  <h3 className="text-base font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* O QUE VOCÊ VAI APRENDER */}
      <Section tone="muted">
        <SectionHeader eyebrow="Aprendizado" title="O que você vai aprender" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {course.learningOutcomes.map((o) => (
            <li key={o} className="flex gap-3 border-b border-border pb-4">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span className="text-sm leading-relaxed">{o}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* CONTEÚDO PROGRAMÁTICO */}
      <Section id="programa">
        <SectionHeader
          eyebrow="Conteúdo programático"
          title="Programa completo, encontro por encontro"
        />
        <Accordion type="single" collapsible className="mt-10 border-t border-border">
          {course.contentModules.map((m, i) => (
            <AccordionItem key={m.label} value={`m-${i}`} className="border-b border-border">
              <AccordionTrigger className="py-5 text-left hover:no-underline">
                <span className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">
                    {m.label}
                  </span>
                  <span className="font-display text-base sm:text-lg">{m.title}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  {m.topics.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="text-accent" aria-hidden>
                        —
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* COMO FUNCIONA + INCLUSO */}
      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader eyebrow="Como funciona" title="A dinâmica do curso" tone="dark" />
            <ul className="mt-8 space-y-4">
              {course.howItWorks.map((h) => (
                <li key={h} className="flex gap-3 border-b border-bone/10 pb-4 text-sm text-bone/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-soft" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl">O que está incluso</h2>
            <ul className="mt-8 space-y-4">
              {course.includedItems.map((h) => (
                <li key={h} className="flex gap-3 border-b border-bone/10 pb-4 text-sm text-bone/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-soft" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 border border-bone/15 p-5">
              <p className="eyebrow">Certificação</p>
              <p className="mt-2 text-sm text-bone/75">{course.certification}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* TURMAS + INVESTIMENTO */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            {course.availability ? (
              <>
                <SectionHeader eyebrow="Agenda" title="Próximas turmas" />
                <div className="mt-8">
                  <AvailabilityCard availability={course.availability} courseName={course.title} />
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  As turmas são abertas periodicamente. Fale com a equipe para confirmar a
                  disponibilidade da próxima turma antes da matrícula.
                </p>
              </>
            ) : (
              <>
                <SectionHeader eyebrow="Agenda" title="Estude no seu ritmo" />
                <p className="mt-8 max-w-xl leading-relaxed text-muted-foreground">
                  O curso é 100% online, com acesso liberado imediatamente após a compra. Não há
                  turmas nem datas: você assiste às aulas quando e onde quiser e recebe a mentoria
                  ao concluir a formação.
                </p>
              </>
            )}
          </div>
          <aside className="border border-border bg-card p-7 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Investimento</span>
            <p className="mt-3 font-display text-3xl">{course.price}</p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              {course.paymentOptions.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {course.external ? (
              <p className="mt-5 border-t border-border pt-5 text-xs text-muted-foreground">
                {course.external.note}
              </p>
            ) : null}
            <LuxButton asChild size="lg" className="mt-7 w-full">
              <a
                href={enrollUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("enroll_click", { course: course.title, origin: "investimento" })}
              >
                {course.external?.url ? "Comprar o curso online" : "Falar sobre matrícula"}
              </a>
            </LuxButton>
            {course.external?.url ? (
              <a
                href={waCourse}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { course: course.title, origin: "investimento" })}
                className="mt-4 block text-center text-xs text-muted-foreground underline hover:text-accent"
              >
                Tirar dúvidas pelo WhatsApp
              </a>
            ) : null}
          </aside>
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section tone="muted">
        <SectionHeader eyebrow="Depoimentos" title="O que dizem os alunos" />
        <div className="mt-12">
          <TestimonialGrid limit={3} />
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes" />
          <Faq items={course.faq} id={course.slug} />
        </div>
      </Section>

      <CTASection
        title={`Pronto para começar o ${course.title}?`}
        text="Fale com a equipe para confirmar datas, vagas e formas de pagamento."
        primaryLabel="Ver outros cursos"
        whatsappMessage={courseMessage}
        origin={`curso_${course.slug}`}
      />
    </>
  );
}
