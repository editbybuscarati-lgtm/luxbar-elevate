import { createFileRoute, notFound } from "@tanstack/react-router";
import { Award, Check, Clock3, Globe2, MessageCircle, PlayCircle, Star } from "lucide-react";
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
import { getCourse, type Course } from "@/data/courses";
import { site, whatsappLink, courseWhatsappMessage, trackEvent } from "@/data/site";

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
        { property: "og:url", content: `${site.url}/cursos/${params.slug}` }, { property: "og:image", content: `${site.url}${course.image.src}` },
      ],
      links: [{ rel: "canonical", href: `${site.url}/cursos/${params.slug}` }],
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

  if (course.slug === "bartender-profissional-online") {
    return (
      <OnlineCoursePage
        course={course}
        enrollUrl={enrollUrl}
        waCourse={waCourse}
      />
    );
  }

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
            <LuxImage src={course.image.src} alt={course.image.alt} ratio="3 / 4" className="object-contain bg-muted" />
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


function OnlineCoursePage({
  course,
  enrollUrl,
  waCourse,
}: {
  course: Course;
  enrollUrl: string;
  waCourse: string;
}) {
  const highlights = [
    { icon: PlayCircle, label: "38 aulas em vídeo" },
    { icon: Clock3, label: "Estude no seu ritmo" },
    { icon: Globe2, label: "100% online" },
    { icon: Award, label: "Certificado de conclusão" },
  ];

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="container-lux py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "Cursos", to: "/cursos" },
              { label: "Curso Online de Bartender Profissional" },
            ]}
          />

          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start lg:gap-12">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
                  <Globe2 className="size-3.5 text-accent" aria-hidden />
                  Online
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
                  <Star className="size-3.5 text-accent" aria-hidden />
                  38 aulas
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
                  <MessageCircle className="size-3.5 text-accent" aria-hidden />
                  Mentoria ao final
                </span>
              </div>

              <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] text-balance sm:text-5xl">
                Curso Online de Bartender Profissional
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                {course.shortDescription}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
                  >
                    <Icon className="size-5 shrink-0 text-accent" aria-hidden />
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LuxButton asChild size="lg">
                  <a
                    href={enrollUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("enroll_click", {
                        course: course.title,
                        origin: "hero_online_hotmart",
                      })
                    }
                  >
                    Quero fazer o curso
                  </a>
                </LuxButton>
                <LuxButton asChild variant="outline" size="lg">
                  <a href="#programa">Ver conteúdo do curso</a>
                </LuxButton>
              </div>

              <div className="mt-10 border-t border-border pt-8">
                <p className="eyebrow">Sobre o curso</p>
                <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
                  {course.description.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            <aside className="rounded-xl border border-border bg-card p-5 shadow-sm lg:sticky lg:top-24">
              <LuxImage src={course.image.src} alt={course.image.alt} ratio="16 / 9" />

              <div className="mt-5">
                <p className="eyebrow">Curso online</p>
                <h2 className="mt-2 font-display text-2xl">Comece quando quiser</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Acesso às aulas pela Hotmart, para estudar no seu próprio ritmo e de qualquer lugar.
                </p>
              </div>

              <ul className="mt-5 space-y-3 border-y border-border py-5 text-sm">
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  Acesso imediato após a compra
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  38 aulas em vídeo
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  Certificado de conclusão
                </li>
                <li className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  Mentoria com especialistas da LuxBar ao concluir
                </li>
              </ul>

              <p className="mt-5 text-sm font-medium">{course.price}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {course.external?.note}
              </p>

              <LuxButton asChild size="lg" className="mt-5 w-full">
                <a
                  href={enrollUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("enroll_click", {
                      course: course.title,
                      origin: "purchase_card_online",
                    })
                  }
                >
                  Comprar pela Hotmart
                </a>
              </LuxButton>

              <a
                href={waCourse}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    course: course.title,
                    origin: "purchase_card_online",
                  })
                }
                className="mt-4 block text-center text-sm text-muted-foreground underline underline-offset-4 hover:text-accent"
              >
                Tirar dúvidas pelo WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader eyebrow="Para quem é" title="Uma formação flexível para diferentes objetivos" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {course.targetAudience.map((item) => (
            <article key={item.title} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-display text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Aprendizado" title="O que você vai aprender" />
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {course.learningOutcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex gap-3 rounded-lg border border-border bg-card p-4"
            >
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span className="text-sm leading-relaxed">{outcome}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="programa">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Conteúdo programático"
              title="Veja tudo o que está dentro do curso"
            />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              O conteúdo combina fundamentos da profissão, estrutura de bar, teoria da coquetelaria,
              prática com clássicos da IBA e mentoria ao final da formação.
            </p>
          </div>

          <Accordion type="single" collapsible className="border-t border-border">
            {course.contentModules.map((module, index) => (
              <AccordionItem
                key={module.label}
                value={`online-module-${index}`}
                className="border-b border-border"
              >
                <AccordionTrigger className="py-5 text-left hover:no-underline">
                  <span className="flex flex-col items-start gap-1">
                    <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-accent">
                      {module.label}
                    </span>
                    <span className="font-display text-base sm:text-lg">{module.title}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    {module.topics.map((topic) => (
                      <li key={topic} className="flex gap-2">
                        <span className="text-accent" aria-hidden>—</span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <section className="border-y border-border bg-card">
        <div className="container-lux flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Pronto para começar?</p>
            <h2 className="mt-2 font-display text-2xl">Tenha acesso ao curso e estude no seu ritmo</h2>
          </div>
          <LuxButton asChild size="lg">
            <a
              href={enrollUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("enroll_click", {
                  course: course.title,
                  origin: "midpage_online",
                })
              }
            >
              Quero fazer o curso
            </a>
          </LuxButton>
        </div>
      </section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader eyebrow="Como funciona" title="Aprenda de onde estiver" tone="dark" />
            <ul className="mt-8 space-y-4">
              {course.howItWorks.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-bone/10 pb-4 text-sm text-bone/75"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-soft" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl">O que está incluso</h2>
            <ul className="mt-8 space-y-4">
              {course.includedItems.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-bone/10 pb-4 text-sm text-bone/75"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-soft" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-lg border border-bone/15 p-5">
              <p className="eyebrow">Certificação</p>
              <p className="mt-2 text-sm leading-relaxed text-bone/75">{course.certification}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Depoimentos" title="O que dizem os alunos da LuxBar" />
        <div className="mt-12">
          <TestimonialGrid limit={3} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes" />
          <Faq items={course.faq} id={course.slug} />
        </div>
      </Section>

      <CTASection
        title="Comece agora o Curso Online de Bartender Profissional"
        text="A compra é concluída pela Hotmart. Se ainda tiver dúvidas, fale com a equipe LuxBar pelo WhatsApp."
        primaryLabel="Ver outros cursos"
        whatsappMessage={courseWhatsappMessage(course.slug, course.title)}
        origin="curso_online_final"
      />
    </>
  );
}
