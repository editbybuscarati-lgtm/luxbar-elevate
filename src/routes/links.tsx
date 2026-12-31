import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LuxButton } from "@/components/lux/Button";
import { site } from "@/data/site";

const title = "Cursos Presenciais e Mentoria | LuxBar";
const description = "Conheça os cursos presenciais e a Mentoria Bartender Consultor da LuxBar.";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${site.url}/links` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/links` }],
  }),
  component: LinksPage,
});

function LinksPage() {
  return (
    <div className="grid min-h-svh place-items-center bg-bone px-4 py-8 sm:px-6">
      <section
        aria-labelledby="links-title"
        className="w-full max-w-lg border border-ink/15 bg-background px-5 py-8 text-center shadow-sm sm:px-10 sm:py-12"
      >
        <img
          src="/assets/luxbar-logo-transparent-192.png"
          alt="LuxBar"
          width={96}
          height={96}
          className="mx-auto size-24 object-contain"
        />
        <div aria-hidden="true" className="mx-auto mt-4 h-0.5 w-10 bg-copper" />
        <h1 id="links-title" className="mt-5 text-4xl leading-[1.05] text-balance sm:text-5xl">
          Do balcão ao seu próprio negócio.
        </h1>

        <nav aria-label="Mentoria, consultoria e cursos" className="mt-8 grid gap-3">
          <LuxButton
            asChild
            variant="outline"
            size="lg"
            className="h-auto min-h-14 justify-between px-4 py-3 text-left whitespace-normal"
          >
            <a href="https://luxbar.com.br/consultoria-de-bar">
              Consultoria de Bar
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </LuxButton>
          <LuxButton
            asChild
            variant="outline"
            size="lg"
            className="h-auto min-h-14 justify-between px-4 py-3 text-left whitespace-normal"
          >
            <a href="https://luxbar.com.br/cursos-de-bartender">
              Cursos Presenciais
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </LuxButton>
        </nav>
      </section>
    </div>
  );
}
