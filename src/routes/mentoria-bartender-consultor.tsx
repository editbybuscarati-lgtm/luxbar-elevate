import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  FileText,
  MessageCircle,
  MonitorPlay,
  Presentation,
  Table2,
  Video,
} from "lucide-react";
import { LuxButton } from "@/components/lux/Button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { googleReviews, mentoria } from "@/data/mentoria";

const applicationUrl = "https://form.respondi.app/aG5aRNoP";
const assets = "/assets/mentoria-bartender-consultor";
const pageUrl = "https://luxbar.com.br/mentoria-bartender-consultor";
const title = "Mentoria Bartender Consultor | LuxBar";
const description = mentoria.hero.subtitle;
const gold = "text-[#f5cc68]";
const section = "mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-22 lg:px-10";
const heading =
  "text-balance text-[2rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.625rem] lg:text-[3.125rem]";

export const Route = createFileRoute("/mentoria-bartender-consultor")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: pageUrl },
      {
        property: "og:image",
        content: `https://luxbar.com.br${assets}/fotos/03-aula-pratica.webp`,
      },
      { property: "og:image:alt", content: "Aula prática de coquetelaria na LuxBar" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: MentoriaPage,
});

function ApplicationButton() {
  return (
    <LuxButton
      asChild
      size="lg"
      className="h-auto min-h-14 w-full gap-3 rounded-sm bg-[#f5cc68] px-5 py-3 text-center text-sm font-bold whitespace-normal text-ink hover:bg-[#ffdc86] focus-visible:ring-[#f5cc68] sm:w-fit"
    >
      <a href={applicationUrl}>
        {mentoria.hero.cta}
        <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
      </a>
    </LuxButton>
  );
}

function ReviewCarousel() {
  return (
    <Carousel
      aria-label="Avaliações do Google"
      aria-roledescription="carrossel"
      tabIndex={0}
      className="mt-8 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      opts={{
        align: "start",
        loop: true,
        breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
      }}
    >
      <CarouselContent className="touch-pan-y">
        {googleReviews.map((review, index) => (
          <CarouselItem
            key={review.slug}
            aria-label={`${index + 1} de ${googleReviews.length}`}
            aria-roledescription="avaliação"
            className="md:basis-1/2"
          >
            <figure className="h-full overflow-hidden rounded-sm border border-ink/15 bg-white">
              <img
                src={`${assets}/depoimentos_google/${review.slug}.png`}
                alt=""
                width={review.width}
                height={review.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-auto w-full"
              />
              <figcaption className="border-t border-ink/10 px-4 py-4 text-base leading-relaxed sm:px-5">
                <p className="font-semibold">{review.name}</p>
                <p>5 de 5 estrelas no Google</p>
                <blockquote className="mt-2 break-words">{review.text}</blockquote>
              </figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-5 flex justify-end gap-2">
        <CarouselPrevious
          aria-label="Avaliação anterior"
          className="static size-11 translate-y-0 border-ink/25"
        />
        <CarouselNext
          aria-label="Próxima avaliação"
          className="static size-11 translate-y-0 border-ink/25"
        />
      </div>
    </Carousel>
  );
}

const curriculumIcons = [ClipboardList, BriefcaseBusiness, Presentation, ArrowUpRight];
const formatIcons = [CalendarDays, Video, MonitorPlay, Table2, FileText, MessageCircle];

function MentoriaPage() {
  const { hero, audience, curriculum, mentor, reviews, format, invitation } = mentoria;
  const [goalStart, goalEnd] = hero.title.split("R$ 5 mil ou mais");

  return (
    <article className="bg-bone text-[1.0625rem] leading-relaxed text-ink sm:text-lg">
      <section aria-labelledby="mentoria-capa" className="overflow-hidden bg-[#171714] text-bone">
        <div className={`${section} grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-10`}>
          <div>
            <p className={`mb-5 text-sm font-bold tracking-[0.2em] ${gold}`}>{hero.eyebrow}</p>
            <h1
              id="mentoria-capa"
              className="text-balance text-[2.25rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-[3.75rem]"
            >
              {goalStart}
              <span className={gold}>R$ 5 mil ou mais</span>
              {goalEnd}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/80 sm:text-xl">
              {hero.subtitle}
            </p>
            <p className="mt-4 max-w-xl border-l-2 border-[#f5cc68] pl-3 text-base font-semibold leading-relaxed text-bone/90">
              {hero.note}
            </p>
            <div className="mt-7">
              <ApplicationButton />
            </div>
          </div>
          <img
            src={`${assets}/fotos/01-capa-retrato.webp`}
            alt="Steeven Wells de camiseta preta e braços cruzados"
            width={864}
            height={1536}
            fetchPriority="high"
            className="mx-auto h-auto w-full max-w-lg rounded-sm object-contain lg:max-w-none"
          />
        </div>
      </section>

      <section
        aria-labelledby="mentoria-publico"
        className={`${section} grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14`}
      >
        <div>
          <h2 id="mentoria-publico" className={heading}>
            {audience.title}
          </h2>
          <div className="mt-6 space-y-5 leading-relaxed text-ink/80">
            {audience.paragraphs.slice(0, -1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="border-l-2 border-[#a47216] pl-4 font-bold text-ink">
              {audience.paragraphs.at(-1)?.replaceAll("**", "")}
            </p>
          </div>
        </div>
        <figure>
          <img
            src={`${assets}/fotos/03-aula-pratica.webp`}
            alt="Demonstração de coquetelaria durante uma aula prática na LuxBar"
            width={1122}
            height={1402}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-sm"
          />
          <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
            Aula prática de coquetelaria na LuxBar
          </figcaption>
        </figure>
        <div className="lg:col-span-2"><ApplicationButton /></div>
      </section>

      <section aria-labelledby="mentoria-conteudo" className="bg-[#171714] text-bone">
        <div className={section}>
          <h2 id="mentoria-conteudo" className={`${heading} max-w-3xl`}>
            {curriculum.title}
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-bone/80">{curriculum.description}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {curriculum.summary.map((card, index) => {
              const Icon = curriculumIcons[index];
              return (
                <li
                  key={card.title}
                  className="rounded-sm border border-[#f5cc68]/25 bg-white/5 p-5"
                >
                  <Icon aria-hidden="true" className={`mb-4 size-6 ${gold}`} />
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-bone/80">{card.description}</p>
                </li>
              );
            })}
          </ul>
          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {curriculum.pillars.map((pillar) => (
              <li key={pillar.title} className="border-t border-bone/25 pt-4">
                <h3 className={`text-xl font-semibold ${gold}`}>{pillar.title}</h3>
                <p className="mt-2 leading-relaxed text-bone/80">{pillar.description}</p>
              </li>
            ))}
          </ul>
          <div className="mt-7"><ApplicationButton /></div>
        </div>
      </section>

      <section aria-labelledby="mentoria-mentor" className={section}>
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <h2 id="mentoria-mentor" className={heading}>
              {mentor.title}
            </h2>
            <p className="mt-5 text-xl font-bold leading-relaxed sm:text-[1.375rem]">
              {mentor.highlight}
            </p>
            <div className="mt-6 space-y-5 leading-relaxed text-ink/80">
              {mentor.biography.map((paragraph) => (
                <p key={paragraph}>
                  {paragraph.split("**").map((piece, index) =>
                    index % 2 ? (
                      <strong key={index} className="text-ink">
                        {piece}
                      </strong>
                    ) : (
                      piece
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>
          <figure>
            <img
              src={`${assets}/fotos/04-apresentacao-aula.webp`}
              alt="Steeven Wells apresenta uma aula na LuxBar"
              width={1122}
              height={1402}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
              Apresentação em sala de aula na LuxBar
            </figcaption>
          </figure>
        </div>
        <div className="mt-12 border-t border-ink/15 pt-9">
          <h3 className="text-balance text-[1.75rem] font-semibold leading-tight sm:text-[2.125rem]">
            {mentor.experienceTitle}
          </h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink/80">
            {mentor.experienceDescription}
          </p>
          <div className="mt-7 grid items-start gap-6 lg:grid-cols-[1fr_1.55fr]">
            <figure>
              <img
                src={`${assets}/fotos/02-treinamento-grupo.webp`}
                alt="Steeven Wells orienta participantes em uma atividade prática em grupo"
                width={1122}
                height={1402}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-sm"
              />
              <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
                Treinamento prático em grupo
              </figcaption>
            </figure>
            <figure>
              <img
                src={`${assets}/fotos/05-workshop-versao-aprovada.webp`}
                alt="Steeven Wells de blazer azul conduzindo um workshop de coquetelaria"
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-sm"
              />
              <figcaption className="mt-2 text-sm leading-relaxed text-ink/70">
                Workshop corporativo de coquetelaria
              </figcaption>
            </figure>
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {mentor.establishments.map((name) => (
              <li
                key={name}
                className="rounded-sm border border-ink/15 bg-white/45 px-4 py-3 font-semibold"
              >
                {name}
              </li>
            ))}
          </ul>
          <div className="mt-7"><ApplicationButton /></div>
        </div>
      </section>

      <section
        aria-labelledby="mentoria-avaliacoes"
        className="border-y border-ink/10 bg-[#eee7d9]"
      >
        <div className={section}>
          <h2 id="mentoria-avaliacoes" className={heading}>
            {reviews.title}
          </h2>
          <p className="mt-4 max-w-3xl font-semibold leading-relaxed text-ink/85">
            {reviews.description}
          </p>
          <ReviewCarousel />
          <div className="mt-7"><ApplicationButton /></div>
        </div>
      </section>

      <section aria-labelledby="mentoria-formato" className={section}>
        <h2 id="mentoria-formato" className={heading}>
          {format.title}
        </h2>
        <p className="mt-5 max-w-3xl leading-relaxed text-ink/80">{format.description}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {format.cards.map((card, index) => {
            const Icon = formatIcons[index];
            return (
              <li key={card.title} className="rounded-sm border border-ink/15 bg-white/60 p-5">
                <Icon aria-hidden="true" className="mb-4 size-6 text-[#77530f]" />
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/80">{card.description}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-7"><ApplicationButton /></div>
      </section>

      <section aria-labelledby="mentoria-candidatura" className="bg-[#171714] text-bone">
        <div className={`${section} text-center`}>
          <h2 id="mentoria-candidatura" className={`${heading} mx-auto max-w-3xl`}>
            {invitation.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-bone/80">
            {invitation.description}
          </p>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-bone/80">{invitation.note}</p>
          <div className="mt-7">
            <ApplicationButton />
          </div>
          <p className="mt-5 text-base leading-relaxed text-bone/75">{invitation.footer}</p>
        </div>
      </section>
      <footer className="bg-[#171714] px-5 py-8 pb-[calc(6rem+env(safe-area-inset-bottom))] text-bone md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-7 gap-y-3">
          <strong>LuxBar</strong>
          <a className="underline" href="https://wa.me/5511913603811">WhatsApp (11) 91360-3811</a>
          <a className="underline" href="mailto:steevenluxbar@gmail.com">steevenluxbar@gmail.com</a>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center bg-[#171714] px-4 pt-2 pb-[calc(.5rem+env(safe-area-inset-bottom))] md:hidden [&_a]:w-full">
        <ApplicationButton />
      </div>
    </article>
  );
}
