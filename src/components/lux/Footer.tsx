import { Link, useRouterState } from "@tanstack/react-router";
import { GoogleMap } from "./GoogleMap";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { courses } from "@/data/courses";
import { site, whatsappLink, whatsappMessageForPath, trackEvent } from "@/data/site";

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <footer className="bg-ink text-bone">
      <div className="container-lux grid gap-12 py-16 md:grid-cols-4 md:py-20">
        <div className="md:col-span-1">
          <span className="font-display text-2xl font-bold uppercase tracking-[-0.03em]">
            Lux<span className="text-copper-soft">Bar</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">
            Escola de bartender, coquetelaria e mixologia. Formação com teoria e prática e mais de
            20 anos de experiência profissional, no Tatuapé, em São Paulo.
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-bone/70 transition-colors hover:text-copper-soft"
          >
            <Instagram className="size-4" aria-hidden />
            {site.instagram}
          </a>
          <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-bone/70 transition-colors hover:text-copper-soft"><Facebook className="size-4" aria-hidden />{site.facebook}</a>
        </div>

        <nav aria-label="Cursos" className="text-sm">
          <h3 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-bone/50">
            Cursos
          </h3>
          <ul className="mt-5 space-y-3">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/cursos/$slug"
                  params={{ slug: c.slug }}
                  className="text-bone/75 transition-colors hover:text-copper-soft"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institucional" className="text-sm">
          <h3 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-bone/50">
            Institucional
          </h3>
          <ul className="mt-5 space-y-3">
            {[
              { to: "/a-luxbar", label: "A LuxBar" },
              { to: "/consultoria", label: "Consultoria" },
              { to: "/eventos", label: "Eventos" },
              { to: "/contato", label: "Contato" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-bone/75 transition-colors hover:text-copper-soft">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bone/75 transition-colors hover:text-copper-soft"
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>

        <div className="text-sm">
          <h3 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-bone/50">
            Contato
          </h3>
          <ul className="mt-5 space-y-4 text-bone/75">
            <li>
              <a
                href={whatsappLink(whatsappMessageForPath(pathname))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { origin: "footer" })}
                className="inline-flex items-center gap-2 transition-colors hover:text-copper-soft"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-copper-soft"
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {site.address.street}
                <br />
                {site.address.district} — {site.address.city}/{site.address.state}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-lux py-10">
          <h3 className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-bone/50">
            Onde estamos
          </h3>
          <GoogleMap
            ratio="21 / 9"
            className="mt-5 border-bone/15 bg-ink"
            title="Mapa da LuxBar — Rua Martim Soares, 135, Tatuapé, São Paulo"
          />
        </div>
      </div>


      <div className="border-t border-bone/10">
        <div className="container-lux flex flex-col gap-4 py-6 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} LuxBar — O Espaço do Bartender. Todos os direitos reservados.
            {" · "}
            Desenvolvido por{" "}
            <a
              href="https://dev-caiobuscarati.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-copper-soft"
            >
              Caio Buscarati
            </a>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/politica-de-privacidade" className="hover:text-copper-soft">
              Política de Privacidade
            </Link>
            <Link to="/termos-de-uso" className="hover:text-copper-soft">
              Termos de Uso
            </Link>
            <Link to="/politica-de-cookies" className="hover:text-copper-soft">
              Política de Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
