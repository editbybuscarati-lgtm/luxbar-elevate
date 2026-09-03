import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { CTASection } from "@/components/lux/CTASection";
import { LuxImage, LuxVideo } from "@/components/lux/Media";
import { GoogleMap } from "@/components/lux/GoogleMap";
import { photos, structurePhotos } from "@/data/photos";
import { practiceVideos } from "@/data/videos";
import { Section, SectionHeader } from "@/components/lux/Section";
import { differentials, methodology } from "@/data/content";
import { site } from "@/data/site";

const title = "A LuxBar — Escola de Bartender no Tatuapé, São Paulo";
const description =
  "Conheça a LuxBar — O Espaço do Bartender: metodologia prática, estrutura completa e mais de 15 anos de experiência na formação de profissionais de bar.";

export const Route = createFileRoute("/a-luxbar")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/a-luxbar" },
    ],
    links: [{ rel: "canonical", href: "/a-luxbar" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "A LuxBar", item: "/a-luxbar" }])),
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
          <Breadcrumbs items={[{ label: "A LuxBar" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            Formamos bartenders para o mercado real.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            A LuxBar — O Espaço do Bartender é uma escola de coquetelaria e mixologia no Tatuapé,
            em São Paulo, dedicada à formação profissional de quem quer viver de bar.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <LuxImage src={photos.instructor.src} alt={photos.instructor.alt} ratio="4 / 3" />
          <div>
            <SectionHeader eyebrow="História" title="Uma escola nascida da operação" />
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                A LuxBar surgiu da vivência diária em bares, restaurantes e eventos. Mais de 15 anos
                de estrada mostraram uma lacuna clara: muita gente aprendia receitas, mas poucas
                pessoas aprendiam a profissão.
              </p>
              <p>
                A escola foi estruturada para preencher essa lacuna, unindo fundamento técnico,
                prática constante em bancada e leitura de mercado — do primeiro drink à
                organização de uma estação de trabalho em serviço real.
              </p>
              <p>
                [HISTÓRIA OFICIAL A COMPLETAR — texto institucional definitivo será fornecido pela
                LuxBar.]
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Propósito"
          title="Missão, visão e valores"
        />
        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
          {[
            {
              t: "Missão",
              d: "Formar profissionais preparados para a realidade do mercado de bar, com técnica, postura e autonomia.",
            },
            {
              t: "Visão",
              d: "Ser referência em formação de bartenders e em cultura de coquetelaria em São Paulo.",
            },
            {
              t: "Valores",
              d: "Prática acima da teoria decorada, respeito ao ofício, honestidade sobre o mercado e evolução contínua.",
            },
          ].map((v) => (
            <div key={v.t} className="bg-secondary p-8">
              <h3 className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-accent">
                {v.t}
              </h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Metodologia" title="Como ensinamos" />
        <ol className="mt-12 grid gap-8 md:grid-cols-5">
          {methodology.map((m) => (
            <li key={m.step} className="border-t-2 border-ink pt-5">
              <span className="font-display text-sm font-semibold text-accent">{m.step}</span>
              <h3 className="mt-2 text-lg">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <SectionHeader eyebrow="Diferenciais" title="O que o aluno encontra na escola" tone="dark" />
        <div className="mt-12 grid gap-px border border-bone/10 bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map((d) => (
            <div key={d.title} className="bg-ink p-6">
              <h3 className="font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-copper-soft">
                {d.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{d.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Estrutura"
          title="O espaço"
          text="Fotos reais da escola, das turmas e das aulas práticas."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {structurePhotos.map((p) => (
            <LuxImage key={p.src} src={p.src} alt={p.alt} ratio="4 / 3" />
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Vídeos"
          title="A escola em movimento"
          text="Bastidores reais das aulas práticas no bar-escola."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {practiceVideos.map((v) => (
            <LuxVideo
              key={v.src}
              src={v.src}
              poster={v.poster}
              title={v.title}
              description={v.description}
              ratio={v.ratio}
            />
          ))}
        </div>

      </Section>

      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader eyebrow="Localização" title="Onde estamos" />
            <address className="mt-6 not-italic leading-relaxed text-muted-foreground">
              {site.address.street}
              <br />
              {site.address.district} — {site.address.city}/{site.address.state}
              <br />
              {site.phoneDisplay}
              <br />
              {site.email}
            </address>
          </div>
          <GoogleMap ratio="16 / 9" />
        </div>
      </Section>

      <CTASection origin="a_luxbar" />
    </>
  );
}
