import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { LuxButton } from "@/components/lux/Button";
import { CTASection } from "@/components/lux/CTASection";
import { LuxImage } from "@/components/lux/Media";
import { photos, stockPhotos } from "@/data/photos";
import { Section, SectionHeader } from "@/components/lux/Section";
import { consultingSteps } from "@/data/content";
import { whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

const title = "Consultoria para Bares e Cartas de Drinks | LuxBar";
const description =
  "Consultoria em coquetelaria para bares e restaurantes: criação de carta de drinks, precificação, padronização e treinamento presencial da equipe.";

export const Route = createFileRoute("/consultoria")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/consultoria" },
    ],
    links: [{ rel: "canonical", href: "/consultoria" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Consultoria", item: "/consultoria" }])),
      },
    ],
  }),
  component: Page,
});

const deliverables = [
  "Carta de drinks personalizada para o perfil da casa",
  "Fichas técnicas e padronização de preparo",
  "Indicação de copos, taças, utensílios e insumos",
  "Levantamento de custos e precificação por drink",
  "Treinamento presencial da equipe de bar",
  "Acompanhamento em dia de serviço ou abertura",
];

function Page() {
  const wa = whatsappLink(whatsappMessages.consulting);
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Consultoria" }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">Consultoria para bares e restaurantes</p>
              <h1 className="mt-4 text-4xl leading-[1.05] text-balance sm:text-5xl">
                A melhor carta de drinks para o seu bar.
              </h1>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Da concepção da carta à execução em serviço: um processo completo para tornar o bar
                mais rentável, consistente e reconhecível.
              </p>
              <LuxButton asChild size="lg" className="mt-9">
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { origin: "consultoria_hero" })}
                >
                  Solicitar proposta
                </a>
              </LuxButton>
            </div>
            <LuxImage src={photos.instructor.src} alt={photos.instructor.alt} ratio="4 / 3" />
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader eyebrow="Processo" title="Como funciona a consultoria" />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {consultingSteps.map((s) => (
            <li key={s.step} className="border-t-2 border-ink pt-5">
              <span className="font-display text-sm font-semibold text-accent">{s.step}</span>
              <h3 className="mt-2 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeader eyebrow="Entregas" title="O que está incluso" tone="dark" />
            <ul className="mt-8 space-y-4">
              {deliverables.map((d) => (
                <li key={d} className="flex gap-3 border-b border-bone/10 pb-4 text-sm text-bone/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-copper-soft" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl">Para quem é</h2>
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-bone/75">
              <p>
                Bares, restaurantes, hotéis, cafés e casas noturnas que querem estruturar ou
                reposicionar a operação de coquetelaria.
              </p>
              <p>
                Também atendemos negócios em fase de abertura, que precisam definir carta, materiais
                e padrão de serviço antes do primeiro dia.
              </p>
            </div>
            <LuxImage
              src={stockPhotos.consultoriaCarta.src}
              alt={stockPhotos.consultoriaCarta.alt}
              ratio="16 / 9"
              className="mt-10"
            />
          </div>
        </div>
      </Section>

      <CTASection
        title="Vamos desenhar a carta do seu bar?"
        text="Envie uma mensagem com o perfil da casa e receba uma proposta de consultoria."
        whatsappMessage={whatsappMessages.consulting}
        origin="consultoria_final"
      />
    </>
  );
}
