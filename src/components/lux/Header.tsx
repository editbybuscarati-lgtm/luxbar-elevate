import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ChevronDown, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { LuxButton } from "./Button";
import { courses } from "@/data/courses";
import { site, whatsappLink, whatsappMessageForPath, trackEvent } from "@/data/site";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Início", to: "/" },
  { label: "A LuxBar", to: "/a-luxbar" },
  { label: "Cursos", to: "/cursos", children: true },
  { label: "Consultoria", to: "/consultoria" },
  { label: "Eventos", to: "/eventos" },
  { label: "Contato", to: "/contato" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled ? "border-border bg-background/95 backdrop-blur" : "border-transparent bg-background",
      )}
    >
      <div className="container-lux flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="/" onClick={() => setOpen(false)} className="flex items-center gap-3" aria-label={`${site.name} — página inicial`}>
          <img
            src="/assets/luxbar-logo-202610.png"
            alt="LuxBar — Luxo e inovação em eventos"
            className="h-11 w-11 shrink-0 object-contain mix-blend-multiply md:h-14 md:w-14"
            width={56}
            height={56}
          />
          <span className="hidden text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground sm:inline">
            O Espaço do Bartender
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <div key={item.to} className="group relative">
              <Link
                to={item.to}
                className="flex items-center gap-1 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
                activeProps={{ className: "text-accent" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
                {"children" in item ? <ChevronDown className="size-3.5" aria-hidden /> : null}
              </Link>
              {"children" in item ? (
                <div className="invisible absolute left-0 top-full w-72 translate-y-1 border border-border bg-card p-2 opacity-0 shadow-lg transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {courses.map((c) => (
                    <Link
                      key={c.slug}
                      to="/cursos/$slug"
                      params={{ slug: c.slug }}
                      className="block px-3 py-2.5 transition-colors hover:bg-secondary"
                    >
                      <span className="block text-sm font-semibold">{c.title}</span>
                      <span className="block text-xs text-muted-foreground">{c.modality}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <a
            href={site.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent"
          >
            Blog
          </a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LuxButton asChild variant="solid" size="sm">
            <Link to="/cursos">Conheça os cursos</Link>
          </LuxButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex size-11 items-center justify-center border border-border lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 top-16 z-50 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav aria-label="Navegação mobile" className="container-lux flex flex-col py-4">
            {nav.map((item) => (
              <div key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-4 font-display text-lg"
                >
                  {item.label}
                </Link>
                {"children" in item ? (
                  <div className="border-b border-border py-2 pl-4">
                    {courses.map((c) => (
                      <Link
                        key={c.slug}
                        to="/cursos/$slug"
                        params={{ slug: c.slug }}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm text-muted-foreground"
                      >
                        {c.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <a
              href={site.blogUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block border-b border-border py-4 font-display text-lg"
            >
              Blog
            </a>
            <div className="mt-6 flex flex-col gap-3 pb-10">
              <LuxButton asChild size="lg">
                <Link to="/cursos" onClick={() => setOpen(false)}>
                  Quero ser bartender
                </Link>
              </LuxButton>
              <LuxButton asChild variant="outline" size="lg">
                <a
                  href={whatsappLink(whatsappMessageForPath(pathname))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { origin: "menu_mobile" })}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  WhatsApp {site.phoneDisplay}
                </a>
              </LuxButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}