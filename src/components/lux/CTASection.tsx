import { Link, useRouterState } from "@tanstack/react-router";
import { LuxButton } from "./Button";
import { whatsappLink, whatsappMessageForPath, trackEvent } from "@/data/site";

export function CTASection({
  title = "Escolha seu curso e dê o próximo passo.",
  text = "Fale com a equipe da LuxBar para confirmar datas, vagas e a formação mais adequada ao seu objetivo.",
  primaryLabel = "Ver todos os cursos",
  whatsappMessage,
  origin = "cta_section",
}: {
  title?: string;
  text?: string;
  primaryLabel?: string;
  whatsappMessage?: string;
  origin?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const waText = whatsappMessage ?? whatsappMessageForPath(pathname);
  return (
    <section className="bg-ink text-bone">
      <div className="container-lux section-y">
        <div className="max-w-3xl">
          <h2 className="text-3xl leading-[1.08] text-balance sm:text-4xl md:text-5xl">{title}</h2>
          <p className="mt-5 text-base leading-relaxed text-bone/70 sm:text-lg">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LuxButton asChild variant="copper" size="lg">
              <Link to="/cursos" onClick={() => trackEvent("enroll_click", { origin })}>
                {primaryLabel}
              </Link>
            </LuxButton>
            <LuxButton asChild variant="onDark" size="lg">
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { origin })}
              >
                Falar pelo WhatsApp
              </a>
            </LuxButton>
          </div>
        </div>
      </div>
    </section>
  );
}