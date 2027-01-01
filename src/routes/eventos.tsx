import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { LuxButton } from "@/components/lux/Button";
import { CTASection } from "@/components/lux/CTASection";
import { EventQuoteForm } from "@/components/lux/Forms";
import { LuxImage } from "@/components/lux/Media";
import { eventGalleryPhotos, photos } from "@/data/photos";
import { Section, SectionHeader } from "@/components/lux/Section";
import { eventTypes } from "@/data/content";
import { site, whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

const title = "Bar para Eventos e Coquetelaria em São Paulo | LuxBar";
const description =
  "Serviço de bar e coquetelaria para casamentos, debutantes, aniversários, corporativos e bodas em São Paulo. Carta personalizada e equipe profissional.";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${site.url}/eventos` }, { property: "og:image", content: "https://luxbar.com.br/assets/evento-casamento.jpg" },
    ],
    links: [{ rel: "canonical", href: `${site.url}/eventos` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Eventos", item: "/eventos" }])),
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
          <Breadcrumbs items={[{ label: "Eventos" }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">Bar e coquetelaria para eventos</p>
              <h1 className="mt-4 text-4xl leading-[1.05] text-balance sm:text-5xl">
                Drinks que ficam na memória do seu evento.
              </h1>
              <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
                Carta desenvolvida a partir do perfil do evento, montagem completa de bar e equipe
                de bartenders formada pela própria escola.
              </p>
              <LuxButton asChild size="lg" className="mt-9">
                <a
                  href={whatsappLink(whatsappMessages.events)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { origin: "eventos_hero" })}
                >
                  Solicitar orçamento
                </a>
              </LuxButton>
            </div>
            <LuxImage src={photos.balcao2.src} alt={photos.balcao2.alt} ratio="4 / 3" />
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader eyebrow="Tipos de evento" title="Atendemos celebrações de todos os formatos" />
        <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((e) => (
            <div key={e.title} className="bg-card p-7">
              <h3 className="font-display text-lg">{e.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader
          eyebrow="Como funciona"
          title="Do briefing ao último drink servido"
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {[
            { s: "01", t: "Briefing", d: "Entendemos o evento, o público, o local e o tempo de serviço." },
            { s: "02", t: "Carta", d: "Criamos a seleção de drinks, incluindo opções sem álcool." },
            { s: "03", t: "Montagem", d: "Estrutura de bar, insumos, gelo, cristaleria e decoração." },
            { s: "04", t: "Serviço", d: "Equipe de bartenders em operação durante toda a celebração." },
          ].map((i) => (
            <li key={i.s} className="border-t-2 border-ink pt-5">
              <span className="font-display text-sm font-semibold text-accent">{i.s}</span>
              <h3 className="mt-2 text-lg">{i.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{i.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Galeria"
          title="Eventos atendidos"
          text="Registros reais da equipe da LuxBar em serviço e dos formatos de bar montados em cada evento."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {eventGalleryPhotos.map((p) => (
            <LuxImage key={p.src} src={p.src} alt={p.alt} ratio="4 / 5" />
          ))}
        </div>
      </Section>

      <Section tone="muted" id="orcamento">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <SectionHeader
            eyebrow="Orçamento"
            title="Conte sobre o seu evento"
            text="Preencha o formulário e a equipe retorna com uma proposta personalizada."
          />
          <div className="border border-border bg-card p-7 sm:p-9">
            <EventQuoteForm />
          </div>
        </div>
      </Section>

      <CTASection
        title="Vamos montar o bar do seu evento?"
        text="Fale agora com a equipe pelo WhatsApp e receba um orçamento sem compromisso."
        whatsappMessage={whatsappMessages.events}
        origin="eventos_final"
      />
    </>
  );
}
