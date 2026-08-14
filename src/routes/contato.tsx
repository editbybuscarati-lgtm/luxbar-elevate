import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Instagram } from "lucide-react";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { ContactForm } from "@/components/lux/Forms";
import { MediaPlaceholder } from "@/components/lux/Media";
import { Section } from "@/components/lux/Section";
import { site, whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

const title = "Contato | LuxBar — Escola de Bartender em São Paulo";
const description =
  "Fale com a LuxBar: cursos de bartender, consultoria para bares e bar para eventos. Tatuapé, São Paulo. Atendimento por WhatsApp, e-mail e formulário.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Contato", item: "/contato" }])),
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
          <Breadcrumbs items={[{ label: "Contato" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            Fale com a LuxBar.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Dúvidas sobre cursos, turmas, consultoria ou eventos? Escolha o canal que preferir.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-display text-sm uppercase tracking-[0.14em]">WhatsApp</p>
                  <a
                    href={whatsappLink(whatsappMessages.contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { origin: "contato" })}
                    className="mt-1 block text-muted-foreground hover:text-accent"
                  >
                    {site.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-display text-sm uppercase tracking-[0.14em]">E-mail</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block text-muted-foreground hover:text-accent"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-display text-sm uppercase tracking-[0.14em]">Endereço</p>
                  <address className="mt-1 not-italic leading-relaxed text-muted-foreground">
                    {site.address.street}
                    <br />
                    {site.address.district} — {site.address.city}/{site.address.state}
                  </address>
                </div>
              </li>
              <li className="flex gap-4">
                <Instagram className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-display text-sm uppercase tracking-[0.14em]">Instagram</p>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-muted-foreground hover:text-accent"
                  >
                    {site.instagram}
                  </a>
                </div>
              </li>
            </ul>
            <MediaPlaceholder ratio="4 / 3" label="Mapa / localização no Tatuapé" className="mt-10" />
          </div>
          <div className="border border-border bg-card p-7 sm:p-9">
            <h2 className="font-display text-2xl">Envie uma mensagem</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
