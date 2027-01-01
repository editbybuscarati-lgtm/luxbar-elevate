import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { CTASection } from "@/components/lux/CTASection";
import { CourseGrid } from "@/components/lux/CourseCard";
import { CourseSelector } from "@/components/lux/CourseSelector";
import { Faq } from "@/components/lux/Faq";
import { Section, SectionHeader } from "@/components/lux/Section";
import { courses } from "@/data/courses";
import { site } from "@/data/site";
import { differentials, homeFaq } from "@/data/content";

const title = "Cursos de Bartender, Coquetelaria e Mixologia | LuxBar";
const description =
  "Conheça os cursos da LuxBar: Bartender Profissional Iniciante, Coquetelaria e Mixologia, Curso Intensivo de Bartender e Working Flair.";

export const Route = createFileRoute("/cursos/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description }, { property: "og:image", content: "https://luxbar.com.br/assets/curso-mixologia-202610.jpg" },
      { property: "og:url", content: `${site.url}/cursos` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/cursos` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Cursos", item: "/cursos" }])), }, { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: courses.map((course, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Course", name: course.title, description: course.shortDescription, provider: { "@type": "Organization", "@id": "https://luxbar.com.br/#organizacao", name: site.name }, }, })), })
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
          <Breadcrumbs items={[{ label: "Cursos" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            Formação profissional em bartender, coquetelaria e mixologia
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Quatro cursos presenciais com objetivos distintos: iniciar na profissão, aprofundar
            em coquetelaria e mixologia, aprender de forma intensiva ou dominar o Working Flair.
          </p>
        </div>
      </section>

      <Section>
        <CourseGrid items={courses} />
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Seletor de curso"
          title="Qual curso combina com você?"
          text="Escolha o seu objetivo e veja a recomendação."
        />
        <div className="mt-12">
          <CourseSelector />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Diferenciais" title="O que está presente em todas as formações" />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d) => (
            <div key={d.title} className="border-t-2 border-ink pt-5">
              <h3 className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent">
                {d.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes sobre os cursos" />
          <Faq items={homeFaq} id="cursos" />
        </div>
      </Section>

      <CTASection origin="cursos" />
    </>
  );
}
