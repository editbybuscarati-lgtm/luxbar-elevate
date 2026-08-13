import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { CTASection } from "@/components/lux/CTASection";
import { MediaPlaceholder } from "@/components/lux/Media";
import { Section, SectionHeader } from "@/components/lux/Section";
import { TestimonialGrid } from "@/components/lux/Testimonials";
import { caseCategories } from "@/data/content";

const title = "Depoimentos de Alunos | LuxBar — O Espaço do Bartender";
const description =
  "Avaliações e depoimentos de alunos dos cursos de bartender, coquetelaria e mixologia da LuxBar em São Paulo.";

export const Route = createFileRoute("/depoimentos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/depoimentos" },
    ],
    links: [{ rel: "canonical", href: "/depoimentos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Depoimentos", item: "/depoimentos" }])),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Depoimentos" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            Quem passou pela LuxBar conta como foi.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Avaliações do Google e depoimentos enviados por alunos. Os textos oficiais serão
            inseridos a partir dos materiais fornecidos pela escola.
          </p>
        </div>
      </section>

      <Section>
        <TestimonialGrid />
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Vídeos"
          title="Depoimentos em vídeo"
          text="Área reservada para os vídeos reais de alunos."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {["Depoimento em vídeo 01", "Depoimento em vídeo 02", "Depoimento em vídeo 03"].map((l) => (
            <MediaPlaceholder key={l} ratio="9 / 16" label={l} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Resultados" title="Histórias de alunos" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseCategories.map((c) => (
            <article key={c.category} className="border border-border bg-card p-6">
              <span className="eyebrow">{c.category}</span>
              <h2 className="mt-3 text-lg">{c.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <CTASection origin="depoimentos" />
    </>
  );
}
