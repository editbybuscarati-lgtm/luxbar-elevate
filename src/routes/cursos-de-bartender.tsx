import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, Instagram, MapPin, MessageCircle, Star, Users } from "lucide-react";
import { Section, SectionHeader } from "@/components/lux/Section";
import { LuxButton } from "@/components/lux/Button";
import { VerticalVideo } from "@/components/lux/VerticalVideo";
import { LeadForm } from "@/components/lux/LeadForm";
import { site, trackEvent, whatsappLink } from "@/data/site";

/**
 * Landing dos cursos no endereço dos anúncios: /cursos-de-bartender
 * Mesmo layout/identidade da mentoria e da consultoria: fundo preto,
 * dourado, botões amarelos/dourados, fontes Archivo (títulos) e Manrope.
 * Âncoras dos sitelinks: #bartender-iniciante #bartender-intensivo
 * #mixologia #curso-particular #aluxbar #working-flair
 *
 * VÍDEO DA MIXOLOGIA — CONFIRMAÇÃO PENDENTE DO STEEVEN (não trocar ainda):
 * - Hoje na landing legada: https://www.youtube.com/watch?v=bkDtsVTPURE
 * - Shorts de referência que ele manda aos leads: https://youtube.com/shorts/rOu_x49pgTE
 * Só substituir o youtubeId abaixo depois da confirmação dele.
 */
export const Route = createFileRoute("/cursos-de-bartender")({
  head: () => ({
    meta: [
      { title: "Cursos de Bartender e Mixologia em São Paulo | LuxBar" },
      { name: "description", content: "Cursos presenciais de bartender e mixologia no Tatuapé, São Paulo: Iniciante 15h, Mixologia 40h, Intensivo 8h, Particular e Working Flair. Turmas pequenas, prática real de bar." },
    ],
    links: [{ rel: "canonical", href: "https://luxbar.com.br/cursos-de-bartender/" }],
  }),
  component: LandingCursos,
});

type Curso = {
  id: string; nome: string; carga: string; turma?: string; resumo: string;
  itens: string[]; youtubeId?: string; videoSrc?: string; videoTitulo: string;
};
const CURSOS: Curso[] = [
  {
    id: "bartender-iniciante", nome: "Bartender Iniciante", carga: "15h", turma: "Turmas reduzidas",
    resumo: "Para quem está começando do zero ou quer entrar no mercado: base completa de bar, com prática desde a primeira aula.",
    itens: ["História e fundamentos da coquetelaria", "Utensílios, dosagem e técnicas de preparo", "Coquetéis clássicos mais pedidos", "Postura, atendimento e rotina de bar"],
    youtubeId: "cqQEq13GYWI", videoTitulo: "Curso Bartender Iniciante — LuxBar",
  },
  {
    id: "mixologia", nome: "Mixologia", carga: "40h", turma: "Turma de até 10 alunos",
    resumo: "Formação completa para quem quer dominar a criação de drinks e trabalhar com carta autoral, com acompanhamento próximo em turma pequena.",
    itens: ["Destilados, licores e construção de sabor", "Xaropes, infusões e preparos autorais", "Criação e precificação de carta de drinks", "Prática intensiva atrás do balcão"],
    // CONFIRMAÇÃO PENDENTE: ver comentário no topo do arquivo.
    youtubeId: "bkDtsVTPURE", videoTitulo: "Curso de Mixologia — LuxBar",
  },
  {
    id: "bartender-intensivo", nome: "Bartender Intensivo", carga: "8h", turma: "Imersão prática",
    resumo: "Um dia de imersão para quem já tem noção de bar e quer acelerar técnica, velocidade e repertório.",
    itens: ["Técnicas avançadas de preparo", "Velocidade e organização da estação", "Clássicos e variações contemporâneas", "Correção individual de execução"],
    videoSrc: "/assets/video-009.mp4", videoTitulo: "Bartender Intensivo — LuxBar",
  },
  {
    id: "curso-particular", nome: "Curso Particular", carga: "Sob medida", turma: "Individual ou dupla",
    resumo: "Conteúdo montado para o seu objetivo: entrar no mercado, montar o bar em casa ou se preparar para uma vaga específica.",
    itens: ["Roteiro personalizado", "Horários combinados com você", "Atenção total do instrutor", "Prática nos drinks que você escolher"],
    youtubeId: "nXD34PuVfXM", videoTitulo: "Curso Particular — LuxBar",
  },
  {
    id: "working-flair", nome: "Working Flair", carga: "Prática de balcão", turma: "Turmas reduzidas",
    resumo: "Os movimentos de flair que funcionam no trabalho real: show para o cliente sem perder velocidade nem quebrar garrafa.",
    itens: ["Movimentos básicos e intermediários", "Flair aplicado ao serviço", "Segurança e controle de garrafa", "Sequências para o balcão"],
    videoSrc: "/assets/video-006.mp4", videoTitulo: "Working Flair — LuxBar",
  },
];

function BotaoWhats({ curso, children }: { curso: string; children: string }) {
  return (
    <LuxButton asChild variant="copper" size="lg">
      <a href={whatsappLink(`Olá! Tenho interesse no curso ${curso}. Pode me passar datas, valores e como funciona?`)} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { curso, pagina: "landing-cursos" })}>
        <MessageCircle className="h-5 w-5" aria-hidden /> {children}
      </a>
    </LuxButton>
  );
}

function LandingCursos() {
  return (
    <main className="bg-black font-sans text-bone">
      <Section tone="dark" className="bg-black pt-10 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">Escola de Bartenders · Tatuapé, São Paulo</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] text-bone sm:text-5xl">
              Cursos de Bartender e <span className="text-accent">Mixologia</span> presenciais
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/80">
              Aprenda atrás de um bar de verdade, em turmas pequenas, com quem forma bartenders desde 2017. Do primeiro drink à carta autoral.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <BotaoWhats curso="de Bartender">Chamar no WhatsApp</BotaoWhats>
              <LuxButton asChild variant="outline" size="lg"><a href="#formulario">Prefiro deixar meu contato</a></LuxButton>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-bone/70">
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden /> Avaliações de alunos no Google · {site.address}
            </p>
          </div>
          <VerticalVideo src="/assets/video-004.mp4" title="Conheça a LuxBar" />
        </div>
      </Section>

      <Section tone="dark" className="bg-black">
        <SectionHeader eyebrow="Cursos" title="Escolha o seu próximo passo" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CURSOS.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="rounded-2xl border border-accent/40 bg-ink p-5 transition hover:border-accent">
              <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wide text-accent"><Clock className="h-4 w-4" aria-hidden /> {c.carga}{c.turma ? ` · ${c.turma}` : ""}</p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-bone">{c.nome}</h2>
              <p className="mt-2 text-sm leading-relaxed text-bone/75">{c.resumo}</p>
              <span className="mt-4 inline-block font-display text-sm font-bold text-accent">Ver o curso ↓</span>
            </a>
          ))}
          <div id="formulario" className="scroll-mt-24"><LeadForm /></div>
        </div>
      </Section>

      {CURSOS.map((c, i) => (
        <Section key={c.id} id={c.id} tone="dark" className={i % 2 ? "bg-ink" : "bg-black"}>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">{c.carga}{c.turma ? ` · ${c.turma}` : ""}</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-bone sm:text-4xl">{c.nome}</h2>
              <p className="mt-4 text-lg leading-relaxed text-bone/80">{c.resumo}</p>
              <ul className="mt-6 space-y-3">
                {c.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-bone/85"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><Check className="h-4 w-4" aria-hidden /></span>{item}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <BotaoWhats curso={c.nome}>Quero esse curso</BotaoWhats>
                <LuxButton asChild variant="outline" size="lg"><a href="#formulario">Deixar meu contato</a></LuxButton>
              </div>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}>
              <VerticalVideo youtubeId={c.youtubeId} src={c.videoSrc} title={c.videoTitulo} />
            </div>
          </div>
        </Section>
      ))}

      <Section id="aluxbar" tone="dark" className="bg-black">
        <SectionHeader eyebrow="A LuxBar" title="Desde 2017 formando bartenders" />
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <p className="text-lg leading-relaxed text-bone/80">
            A LuxBar nasceu em 2017 como escola e bar de eventos no Tatuapé. Aqui você aprende com estrutura profissional, ingredientes de verdade e instrutores que vivem o mercado de bares e eventos — não só a teoria.
          </p>
          <ul className="space-y-3 text-bone/85">
            {["Turmas pequenas, com prática em todas as aulas", "Bar completo para treino real de serviço", "Certificado ao concluir o curso", "Orientação para entrar no mercado de trabalho"].map((t) => (
              <li key={t} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><Check className="h-4 w-4" aria-hidden /></span>{t}</li>
            ))}
          </ul>
        </div>
        <div className="mt-8 rounded-2xl border border-accent/50 bg-ink p-6 text-center">
          <p className="flex justify-center gap-1" aria-label="Avaliação cinco estrelas">{[1,2,3,4,5].map((n) => (<Star key={n} className="h-6 w-6 fill-accent text-accent" aria-hidden />))}</p>
          <p className="mt-3 font-display text-xl font-bold text-bone">Alunos avaliam a LuxBar no Google</p>
          <p className="mt-1 text-sm text-bone/70">Veja as avaliações de quem já fez os cursos antes de decidir.</p>
        </div>
      </Section>

      <Section tone="dark" className="bg-ink pb-28 sm:pb-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Contato" title="Fale com a LuxBar" />
            <ul className="mt-6 space-y-4 text-lg text-bone/85">
              <li className="flex gap-3"><MessageCircle className="mt-1 h-5 w-5 text-accent" aria-hidden /><a className="underline decoration-accent/60" href={whatsappLink("Olá! Quero informações sobre os cursos de bartender.")} target="_blank" rel="noreferrer">WhatsApp {site.phoneDisplay}</a></li>
              <li className="flex gap-3"><Instagram className="mt-1 h-5 w-5 text-accent" aria-hidden /><a className="underline decoration-accent/60" href={site.instagram} target="_blank" rel="noreferrer">@luxbaroficial</a></li>
              <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 text-accent" aria-hidden />{site.address}</li>
              <li className="flex gap-3"><Users className="mt-1 h-5 w-5 text-accent" aria-hidden />Turmas presenciais no Tatuapé, São Paulo</li>
            </ul>
          </div>
          <LeadForm />
        </div>
      </Section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-accent/50 bg-black/95 p-3 backdrop-blur sm:hidden">
        <a href={whatsappLink("Olá! Quero informações sobre os cursos de bartender.")} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { pagina: "landing-cursos", posicao: "fixo-mobile" })} className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-base font-extrabold uppercase tracking-wide text-accent-foreground">
          <MessageCircle className="h-5 w-5" aria-hidden /> Chamar no WhatsApp
        </a>
      </div>
    </main>
  );
}
