import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LuxButton } from "@/components/lux/Button";
import { CTASection } from "@/components/lux/CTASection";
import { CourseGrid } from "@/components/lux/CourseCard";
import { CourseSelector } from "@/components/lux/CourseSelector";
import { Faq } from "@/components/lux/Faq";
import { InstagramGrid } from "@/components/lux/InstagramGrid";
import { LuxImage, LuxVideo } from "@/components/lux/Media";
import { homeVideos } from "@/data/videos";
import { galleryPhotos, photos, stockPhotos } from "@/data/photos";
import { Section, SectionHeader } from "@/components/lux/Section";
import { TestimonialGrid } from "@/components/lux/Testimonials";
import { courses } from "@/data/courses";
import {
  authorityStats,
  caseCategories,
  differentials,
  homeFaq,
  methodology,
} from "@/data/content";
import { whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

const title = "Curso de Bartender em São Paulo | LuxBar — Coquetelaria e Mixologia";
const description =
  "Escola de bartender no Tatuapé, São Paulo. Cursos práticos de bartender, coquetelaria e mixologia para iniciantes, profissionais e empreendedores. Certificação e turmas reduzidas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* 01 — HERO */}
      <section className="border-b border-border bg-background">
        <div className="container-lux grid gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Escola de bartender · São Paulo</p>
            <h1 className="mt-5 text-4xl leading-[1.02] text-balance sm:text-5xl lg:text-6xl">
              Sua carreira como bartender começa aqui.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Cursos práticos de bartender, coquetelaria e mixologia para quem quer começar uma
              carreira, se especializar ou transformar a paixão por drinks em profissão.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <LuxButton asChild size="lg">
                <Link to="/cursos">Escolher meu curso</Link>
              </LuxButton>
              <LuxButton asChild variant="outline" size="lg">
                <a
                  href={whatsappLink(whatsappMessages.home)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { origin: "hero" })}
                >
                  Falar pelo WhatsApp
                </a>
              </LuxButton>
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              Aulas presenciais no Tatuapé e formação online. Turmas reduzidas.
            </p>
          </div>
          <LuxImage
            src={photos.turmaAgosto.src}
            alt={photos.turmaAgosto.alt}
            ratio="4 / 5"
            priority
            className="lg:aspect-[4/5]"
          />
        </div>
      </section>

      {/* 02 — AUTORIDADE */}
      <section className="border-b border-border bg-ink text-bone">
        <div className="container-lux grid grid-cols-2 gap-8 py-10 md:grid-cols-4 md:py-14">
          {authorityStats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-semibold md:text-4xl">{s.value}</p>
              <p className="mt-2 text-xs leading-snug text-bone/60 md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 — A LUXBAR */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <LuxImage src={photos.balcao1.src} alt={photos.balcao1.alt} ratio="4 / 3" />
          <div>
            <SectionHeader
              eyebrow="A LuxBar"
              title="Mais do que aprender a fazer drinks. Aprenda uma profissão."
              text="A LuxBar nasceu com o propósito de formar profissionais preparados para a realidade do mercado de bartender, unindo conhecimento, prática e experiência."
            />
            <p className="mt-5 max-w-3xl leading-relaxed text-muted-foreground">
              Com mais de 15 anos de experiência, a escola desenvolveu uma metodologia voltada para
              quem deseja entrar no mercado, aperfeiçoar suas técnicas ou aprofundar seus
              conhecimentos em coquetelaria e mixologia.
            </p>
            <LuxButton asChild variant="outline" className="mt-8">
              <Link to="/a-luxbar">Conheça a LuxBar</Link>
            </LuxButton>
          </div>
        </div>
      </Section>

      {/* 04 — CURSOS */}
      <Section tone="muted" id="cursos">
        <SectionHeader
          eyebrow="Cursos"
          title="Encontre o curso certo para o seu objetivo"
          text="Cinco formações para perfis diferentes: quem começa do zero, quem já atua no mercado, quem quer empreender e quem quer estudar online."
        />
        <div className="mt-12">
          <CourseGrid items={courses} />
        </div>
      </Section>

      {/* 05 — SELETOR */}
      <Section>
        <SectionHeader
          eyebrow="Seletor de curso"
          title="Qual curso combina com você?"
          text="Responda uma pergunta e veja a formação mais adequada ao seu momento."
        />
        <div className="mt-12">
          <CourseSelector />
        </div>
      </Section>

      {/* 06 — POR QUE LUXBAR */}
      <Section tone="dark">
        <SectionHeader
          eyebrow="Diferenciais"
          title="Por que estudar na LuxBar?"
          tone="dark"
          text="Estrutura, material e acompanhamento pensados para que o aluno saia da formação pronto para o serviço real."
        />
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

      {/* 07 — EXPERIÊNCIA PRÁTICA */}
      <Section>
        <SectionHeader
          eyebrow="Experiência prática"
          title="Aula prática em todos os encontros"
          text="Registros reais das turmas, aulas e drinks da LuxBar."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPhotos.map((p) => (
            <LuxImage key={p.src} src={p.src} alt={p.alt} ratio="4 / 5" />
          ))}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {homeVideos.map((v) => (
            <LuxVideo
              key={v.src}
              src={v.src}
              poster={v.poster}
              title={v.title}
              description={v.description}
              ratio="16 / 9"
            />
          ))}
        </div>
      </Section>

      {/* 08 — METODOLOGIA */}
      <Section tone="muted">
        <SectionHeader eyebrow="Metodologia" title="Como funciona a formação" />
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

      {/* 09 — PROVA SOCIAL */}
      <Section>
        <SectionHeader
          eyebrow="Prova social"
          title="Quem aprende com a LuxBar, recomenda."
          text="Avaliações do Google e depoimentos de alunos. Os textos oficiais serão inseridos a partir dos materiais da escola."
        />
        <div className="mt-12">
          <TestimonialGrid limit={3} />
        </div>
        <LuxButton asChild variant="outline" className="mt-10">
          <Link to="/depoimentos">Ver todos os depoimentos</Link>
        </LuxButton>
      </Section>

      {/* 10 — HISTÓRIAS */}
      <Section tone="muted">
        <SectionHeader
          eyebrow="Resultados"
          title="Histórias de quem passou pela LuxBar"
          text="Casos reais de alunos serão publicados aqui após validação com a escola."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {caseCategories.slice(0, 3).map((c) => (
            <article key={c.category} className="border border-border bg-card p-6">
              <span className="eyebrow">{c.category}</span>
              <h3 className="mt-3 text-lg">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* 11 — INSTAGRAM */}
      <Section>
        <SectionHeader eyebrow="@luxbaroficial" title="O dia a dia da escola no Instagram" />
        <div className="mt-12">
          <InstagramGrid />
        </div>
      </Section>

      {/* 12 e 13 — EVENTOS E CONSULTORIA */}
      <Section tone="muted">
        <div className="grid gap-6 lg:grid-cols-2">
          {[
            {
              eyebrow: "Eventos",
              title: "Bar e coquetelaria para o seu evento",
              text: "Casamentos, debutantes, aniversários, corporativos e bodas, com carta desenvolvida a partir do perfil do evento.",
              to: "/eventos",
              cta: "Ver serviço de eventos",
              photo: stockPhotos.eventoCasamento,
            },
            {
              eyebrow: "Consultoria",
              title: "A melhor carta de drinks para o seu bar",
              text: "Briefing, criação da carta, indicação de materiais, custos, precificação e treinamento presencial da equipe.",
              to: "/consultoria",
              cta: "Ver consultoria",
              photo: stockPhotos.consultoriaTreinamento,
            },
          ].map((b) => (
            <article key={b.to} className="flex flex-col border border-border bg-card">
              <LuxImage src={b.photo.src} alt={b.photo.alt} ratio="16 / 9" className="rounded-none" />
              <div className="flex flex-1 flex-col p-8">
                <span className="eyebrow">{b.eyebrow}</span>
                <h3 className="mt-3 text-2xl leading-tight">{b.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{b.text}</p>
                <Link
                  to={b.to}
                  className="mt-6 inline-flex items-center gap-2 font-display text-[0.72rem] font-semibold uppercase tracking-[0.16em] hover:text-accent"
                >
                  {b.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 14 — FAQ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes" />
          <Faq items={homeFaq} id="home" />
        </div>
      </Section>

      {/* 15 — CTA FINAL */}
      <CTASection origin="home_final" />
    </>
  );
}
