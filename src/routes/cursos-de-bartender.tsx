import { createFileRoute } from "@tanstack/react-router";
import { Check, Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { VerticalVideo } from "@/components/lux/VerticalVideo";
import { LeadForm } from "@/components/lux/LeadForm";

/**
 * Landing /cursos-de-bartender — espelho da landing atual do Steeven
 * (luxbar.com.br/cursos-de-bartender): mesmo caminho, mesma ordem, mesmas
 * fotos, mesmos vídeos nas mesmas seções, mesmos textos e mesmos botões de
 * WhatsApp com a mensagem de cada curso. A ÚNICA mudança é a identidade
 * visual da mentoria/consultoria: fundo preto, letras e quadrados dourados
 * (#f5cc68), botões amarelos e as mesmas fontes (Archivo/Manrope).
 *
 * Formulário curto (nome, WhatsApp, curso de interesse) logo APÓS os cards
 * dos cursos: é o ponto de maior intenção — a pessoa já viu hero, vídeo e
 * os 5 cursos e escolheu (ou quase) um deles — sem interromper o caminho
 * de venda (hero → vídeo → cards → detalhe de cada curso → WhatsApp) e sem
 * tirar nenhum botão de WhatsApp. Quem prefere não abrir o WhatsApp deixa
 * o contato ali e continua rolando para os detalhes. Ligação Kommo + e-mail
 * preparada em src/lib/lead.functions.ts; secrets pendentes sinalizados lá
 * (KOMMO_ACCESS_TOKEN, KOMMO_SUBDOMAIN, LEAD_EMAIL_TO, RESEND_API_KEY).
 * Sem botão verde flutuante: só a barra fixa inferior no celular.
 */
export const Route = createFileRoute("/cursos-de-bartender")({
  head: () => ({
    meta: [
      { title: "Cursos de Bartender - LuxBar - O Espaço do Bartender" },
      {
        name: "description",
        content:
          "Cursos de Bartender e Mixologia em São Paulo. Formação presencial com prática real em bar profissional. Conheça os cursos da LuxBar.",
      },
    ],
  }),
  component: LandingCursos,
});

const UP = "https://luxbar.com.br/wp-content/uploads";
const LOGO = `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-20_39_27.png`;
const BG_HERO = `${UP}/2025/03/img-banner-luxbar-03.jpg`;
const BG_CARDS = `${UP}/2025/03/img-banner-luxbar-04.jpg`;
const FOTO_LUXBAR = `${UP}/2026/09/foto-luxbar-site-otimizada.jpg`;

/** Mesmas mensagens de WhatsApp da landing atual, uma por seção. */
const wa = (msg: string) =>
  `https://wa.me/5511913603811?text=${encodeURIComponent(msg)}`;
const WA_GERAL = wa("Olá! Preciso de mais informações sobre a Luxbar e os cursos");
const WA_CONTATO = wa(
  "Olá! Gostaria de receber mais informações sobre a LuxBar e os cursos.",
);

type Item = [titulo: string, descricao: string];
type Bloco = { titulo: string; intro?: string; itens: Item[] };
type Curso = {
  id: string;
  card: string;
  cardAlt: string;
  titulo: string;
  subtitulo: string;
  descricao: string[];
  video: string;
  videoTitulo: string;
  blocos: Bloco[];
  ctaTitulo: string;
  ctaTexto: string;
  waMsg: string;
};

const CURSOS: Curso[] = [
  {
    id: "bartender-iniciante",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_17_23.png`,
    cardAlt: "Bartender Profissional Iniciante",
    titulo: "BARTENDER PROFISSIONAL INICIANTE",
    subtitulo: "Formação Profissional",
    descricao: [
      "O curso ideal para quem está começando do zero e quer entrar no mercado de trabalho como bartender. Você aprende as técnicas fundamentais, os clássicos da coquetelaria e a rotina real de um bar profissional — com prática em todas as aulas.",
    ],
    video: "cqQEq13GYWI",
    videoTitulo: "Curso de Bartender Profissional Iniciante - LuxBar",
    blocos: [
      {
        titulo: "O que você vai aprender",
        itens: [
          ["Técnicas fundamentais", "Postura, pegada, dosagem e organização da estação de trabalho."],
          ["Coquetéis clássicos", "Os drinks que todo bartender precisa dominar para trabalhar."],
          ["Destilados e insumos", "Conhecimento das bebidas, xaropes, bitters e guarnições."],
          ["Atendimento ao cliente", "Como se portar, vender e encantar no balcão."],
          ["Prática em bar real", "Você treina na estrutura profissional da LuxBar."],
        ],
      },
      {
        titulo: "Materiais inclusos",
        itens: [
          ["Apostila completa", "Todo o conteúdo do curso para consultar sempre que precisar."],
          ["Certificado", "Certificado de conclusão da formação."],
          ["Insumos das aulas práticas", "Bebidas e materiais utilizados durante o curso."],
        ],
      },
      {
        titulo: "Como funciona",
        itens: [
          ["15 horas de formação", "Carga horária total do curso."],
          ["Presencial em São Paulo", "Aulas na sede da LuxBar, no Tatuapé, perto do metrô Tatuapé."],
          ["Turmas reduzidas", "Acompanhamento próximo de cada aluno."],
          ["Aulas práticas", "Você coloca a mão na massa desde a primeira aula."],
          ["Horários flexíveis", "Turmas em diferentes dias e horários."],
          ["Suporte pós-curso", "Orientação para os primeiros trabalhos na área."],
        ],
      },
    ],
    ctaTitulo: "Pronto para começar sua carreira de bartender?",
    ctaTexto:
      "Fale com nossa equipe no WhatsApp e receba todas as informações sobre turmas, horários e investimento do curso de Bartender Profissional Iniciante.",
    waMsg: "Olá! Quero saber mais sobre o Curso de Bartender Profissional Iniciante da LuxBar.",
  },
  {
    id: "mixologia",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_32_02.png`,
    cardAlt: "Coquetelaria e Mixologia",
    titulo: "COQUETELARIA E MIXOLOGIA",
    subtitulo: "Formação de Bartender",
    descricao: [
      "Para quem já tem base ou quer se aprofundar: técnicas avançadas de coquetelaria, criação de drinks autorais, harmonização de sabores e o repertório completo para se destacar nos melhores bares.",
    ],
    video: "bkDtsVTPURE",
    videoTitulo: "Curso de Coquetelaria e Mixologia - LuxBar",
    blocos: [
      {
        titulo: "O que você vai aprender",
        intro:
          "Um mergulho completo na arte da coquetelaria: da história dos clássicos às técnicas contemporâneas de mixologia.",
        itens: [
          ["História da coquetelaria", "A evolução dos drinks e dos grandes clássicos."],
          ["Técnicas avançadas", "Stir, shake, throw, fat wash e muito mais."],
          ["Criação de drinks autorais", "Como desenvolver receitas próprias com equilíbrio."],
          ["Harmonização de sabores", "Combinações, ácidos, dulçor e amargor na medida."],
          ["Xaropes e infusões artesanais", "Produção de insumos exclusivos para o seu bar."],
          ["Gelo e diluição", "O papel do gelo no resultado final do drink."],
          ["Apresentação e guarnições", "Estética e finalização que valorizam o coquetel."],
          ["Cardápio de bar", "Como montar uma carta de drinks que vende."],
          ["Tendências da mixologia", "O que os melhores bares do mundo estão fazendo."],
        ],
      },
      {
        titulo: "Materiais inclusos",
        itens: [
          ["Apostila completa", ""],
          ["Receituário de clássicos", ""],
          ["Certificado", ""],
          ["Insumos premium", ""],
          ["Kit de utensílios para as aulas", ""],
          ["Degustações guiadas", ""],
          ["Acesso à comunidade LuxBar", ""],
        ],
      },
      {
        titulo: "Como funciona",
        itens: [
          ["Formação presencial", "Aulas práticas na estrutura da LuxBar."],
          ["Turmas reduzidas", ""],
          ["Prática em todas as aulas", ""],
          ["Certificado de conclusão", ""],
        ],
      },
    ],
    ctaTitulo: "Pronto para elevar o nível da sua coquetelaria?",
    ctaTexto:
      "Fale com nossa equipe no WhatsApp e receba todas as informações sobre turmas, horários e investimento do curso de Coquetelaria e Mixologia.",
    waMsg: "Olá! Quero saber mais sobre o Curso de Coquetelaria e Mixologia da LuxBar.",
  },
  {
    id: "bartender-intensivo",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_34_27.png`,
    cardAlt: "Bartender Intensivo",
    titulo: "BARTENDER INTENSIVO",
    subtitulo: "Formação Intensiva",
    descricao: [
      "Pouco tempo e muita vontade de aprender? O intensivo concentra o essencial da formação de bartender em um formato direto ao ponto, para você sair pronto para trabalhar.",
    ],
    video: "0-LKvVTg8Kw",
    videoTitulo: "Curso de Bartender Intensivo - LuxBar",
    blocos: [
      {
        titulo: "O que você vai aprender",
        itens: [
          ["Fundamentos do bar", "Organização, técnicas e rotina profissional."],
          ["Clássicos essenciais", "Os drinks mais pedidos nos bares e eventos."],
          ["Velocidade e produção", "Como trabalhar com agilidade sem perder qualidade."],
          ["Atendimento", "Postura e relacionamento com o cliente."],
          ["8 horas de imersão prática", "Formato intensivo, direto ao ponto."],
        ],
      },
      {
        titulo: "Materiais inclusos",
        itens: [
          ["Apostila", ""],
          ["Certificado", ""],
          ["Insumos das práticas", ""],
        ],
      },
    ],
    ctaTitulo: "Quer se formar bartender em tempo recorde?",
    ctaTexto:
      "Fale com nossa equipe no WhatsApp e receba todas as informações sobre as próximas turmas do curso de Bartender Intensivo.",
    waMsg: "Olá! Quero saber mais sobre o Curso de Bartender Intensivo da LuxBar.",
  },
  {
    id: "curso-particular",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_36_51.png`,
    cardAlt: "Curso Particular",
    titulo: "CURSO PARTICULAR",
    subtitulo: "Treinamento Personalizado",
    descricao: [
      "Aulas individuais, no seu ritmo e focadas nos seus objetivos: seja começar do zero, se preparar para um evento, montar o bar da sua casa ou aperfeiçoar técnicas específicas.",
    ],
    video: "nXD34PuVfXM",
    videoTitulo: "Curso Particular de Bartender - LuxBar",
    blocos: [
      {
        titulo: "Um treinamento feito para você",
        itens: [
          ["Conteúdo sob medida", "Montamos o programa de acordo com o seu objetivo."],
          ["Horário flexível", "Você escolhe os dias e horários das aulas."],
          ["Atenção exclusiva", "Professor dedicado somente a você."],
          ["No seu ritmo", "Sem pressa e sem ficar para trás."],
          ["Objetivos específicos", "Eventos, bar em casa, carreira ou hobby."],
        ],
      },
      {
        titulo: "Materiais inclusos",
        itens: [
          ["Material de apoio", ""],
          ["Certificado", ""],
          ["Insumos das práticas", ""],
          ["Receituário personalizado", ""],
        ],
      },
    ],
    ctaTitulo: "Quer um treinamento só seu?",
    ctaTexto:
      "Fale com nossa equipe no WhatsApp, conte seu objetivo e montamos o Curso Particular ideal para você.",
    waMsg: "Olá! Quero saber mais sobre o Curso Particular de Bartender da LuxBar.",
  },
  {
    id: "working-flair",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_38_34.png`,
    cardAlt: "Working Flair",
    titulo: "WORKING FLAIR",
    subtitulo: "Técnicas de Flair Bartending",
    descricao: [
      "Aprenda as técnicas de flair que transformam o preparo do drink em espetáculo: movimentos, malabarismo com garrafas e a presença de palco que encanta o cliente e valoriza o seu trabalho.",
    ],
    video: "omttiD_19oU",
    videoTitulo: "Curso de Working Flair - LuxBar",
    blocos: [
      {
        titulo: "O que você vai aprender",
        itens: [
          ["Fundamentos do flair", "Pegadas, giros e controle da garrafa."],
          ["Movimentos de trabalho", "Flair aplicado à rotina real do bar."],
          ["Sequências e rotinas", "Combinações que impressionam o público."],
          ["Segurança e postura", "Técnica para evoluir sem se machucar."],
          ["Presença de palco", "Carisma e interação com o cliente."],
          ["Treino de precisão", "Consistência nos movimentos e nas dosagens."],
          ["Performance em eventos", "Como se apresentar e vender seu show."],
        ],
      },
      {
        titulo: "Como funciona",
        itens: [
          ["Aulas presenciais", "Na estrutura da LuxBar, em São Paulo."],
          ["Turmas reduzidas", ""],
          ["Prática intensiva", ""],
        ],
      },
      {
        titulo: "Materiais inclusos",
        itens: [
          ["Garrafa de treino", ""],
          ["Certificado", ""],
          ["Material de apoio", ""],
        ],
      },
    ],
    ctaTitulo: "Pronto para virar o espetáculo do bar?",
    ctaTexto:
      "Fale com nossa equipe no WhatsApp e receba todas as informações sobre turmas e investimento do curso de Working Flair.",
    waMsg: "Olá! Quero saber mais sobre o Curso de Working Flair da LuxBar.",
  },
];

const AVALIACOES = [
  {
    nome: "Alex Marques",
    data: "26/02/2025",
    texto:
      "Esse lugar é incrível! Estrutura completa, profissionais altamente qualificados e um ambiente que inspira. Fiz o curso de bartender e saí de lá pronto para o mercado. Recomendo de olhos fechados!",
  },
  {
    nome: "Gabriela Dias de Souza",
    data: "12/01/2025",
    texto:
      "Melhor escola de bartenders de São Paulo! O Steeven e toda a equipe são atenciosos, o conteúdo é completo e a prática faz toda a diferença. Vale cada centavo investido.",
  },
  {
    nome: "Rodrigo. br",
    data: "08/11/2024",
    texto:
      "Fiz o curso intensivo e em poucos dias já estava trabalhando em eventos. Didática excelente, material de qualidade e suporte mesmo depois do curso. Nota mil!",
  },
  {
    nome: "Bruno F.Jr",
    data: "15/09/2024",
    texto:
      "Ambiente profissional, equipamentos de primeira e professores que realmente vivem o bar. Aprendi técnicas que nenhum curso online ensina. Experiência transformadora.",
  },
  {
    nome: "Agnaldo Bovi",
    data: "22/07/2024",
    texto:
      "Indico para quem quer entrar na área ou se aperfeiçoar. Turmas reduzidas, muita prática e um networking incrível com outros profissionais do setor.",
  },
  {
    nome: "igor souza dos santos",
    data: "30/05/2024",
    texto:
      "Comecei do zero e hoje trabalho em um dos bares mais movimentados da cidade. A LuxBar mudou minha vida profissional. Gratidão eterna a toda a equipe!",
  },
];

/** Galeria da landing atual (oculta no celular/tablet, como no original). */
const GALERIA = [
  "IMG_20240217_154215_939.jpg",
  "IMG_20240217_154215_977.jpg",
  "IMG_20240217_154216_004.jpg",
  "IMG_20240217_154216_036.jpg",
  "IMG_20240217_154216_058.jpg",
  "IMG_20240217_154216_089.jpg",
  "IMG_20240217_154216_116.jpg",
  "IMG_20240217_154216_143.jpg",
  "IMG_20240217_154216_174.jpg",
  "IMG_20240217_154216_199.jpg",
  "IMG_20240217_154216_227.jpg",
  "IMG_20240217_154216_255.jpg",
  "IMG_20240217_154216_282.jpg",
  "IMG_20240217_154216_310.jpg",
  "IMG_20240217_154216_338.jpg",
  "IMG_20240217_154216_365.jpg",
  "IMG_20240217_154216_392.jpg",
  "IMG_20240217_154216_420.jpg",
  "IMG_20240217_154216_447.jpg",
  "IMG_20240217_154216_474.jpg",
  "IMG_20240217_154216_502.jpg",
];

const btnAmarelo =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#f5cc68] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wide text-black transition hover:brightness-110";

function BotaoWhats({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={btnAmarelo}>
      <MessageCircle className="h-5 w-5" aria-hidden />
      {children}
    </a>
  );
}

function SecaoCurso({ curso }: { curso: Curso }) {
  return (
    <section id={curso.id} className="scroll-mt-6 border-t border-[#f5cc68]/25 bg-black">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
        <h2 className="font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
          {curso.titulo}
        </h2>
        <p className="mt-2 font-display text-lg font-bold uppercase tracking-wide text-[#f5cc68]">
          {curso.subtitulo}
        </p>
        {curso.descricao.map((p) => (
          <p key={p.slice(0, 32)} className="mt-4 max-w-3xl leading-relaxed text-white/80">
            {p}
          </p>
        ))}
        <div className="mt-7 flex justify-center">
          <VerticalVideo youtubeId={curso.video} title={curso.videoTitulo} />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {curso.blocos.map((bloco) => (
            <div
              key={bloco.titulo}
              className="rounded-2xl border border-[#f5cc68]/50 bg-[#0d0d0d] p-5 sm:p-6"
            >
              <h3 className="font-display text-xl font-bold uppercase text-[#f5cc68]">
                {bloco.titulo}
              </h3>
              {bloco.intro ? (
                <p className="mt-3 leading-relaxed text-white/75">{bloco.intro}</p>
              ) : null}
              <ul className="mt-4 space-y-3">
                {bloco.itens.map(([titulo, descricao]) => (
                  <li key={titulo} className="flex gap-2.5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#f5cc68]" aria-hidden />
                    <span className="leading-snug text-white/85">
                      <strong className="font-semibold text-white">{titulo}</strong>
                      {descricao ? (
                        <span className="block text-sm text-white/65">{descricao}</span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-[#f5cc68] bg-[#111] p-6 text-center sm:p-8">
          <h3 className="font-display text-2xl font-extrabold uppercase text-white">
            {curso.ctaTitulo}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-white/75">
            {curso.ctaTexto}
          </p>
          <div className="mt-5">
            <BotaoWhats href={wa(curso.waMsg)}>
              Quero receber as informações do curso
            </BotaoWhats>
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingCursos() {
  return (
    <div className="bg-black pb-20 text-white sm:pb-0">
      {/* Logo — mesma da landing atual, agora sobre fundo preto */}
      <header className="bg-black px-5 pb-2 pt-5 text-center">
        <img
          src={LOGO}
          alt="LuxBar - O Espaço do Bartender"
          className="mx-auto h-28 w-28 rounded-full object-cover sm:h-32 sm:w-32"
        />
      </header>

      {/* Hero — mesma foto de fundo, mesmo texto e mesmo botão */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_HERO})` }}
      >
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-12 text-center sm:py-16">
          <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-[#f5cc68]">
            Escola de Bartenders
          </p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-extrabold uppercase leading-tight sm:text-5xl">
            Cursos de Bartender e Mixologia em São Paulo
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Aprenda com quem vive o bar: formação presencial, prática real em bar
            profissional e turmas reduzidas no Tatuapé, em São Paulo, perto do metrô Tatuapé.
          </p>
          <div className="mt-7">
            <BotaoWhats href={WA_GERAL}>Tire suas dúvidas</BotaoWhats>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Prefere que a gente te chame?{" "}
            <a href="#formulario" className="font-semibold text-[#f5cc68] underline">
              Deixe seu contato
            </a>
          </p>
        </div>
      </section>

      {/* Vídeo de apresentação — o mesmo, no mesmo lugar */}
      <section className="bg-black">
        <div className="mx-auto max-w-4xl px-5 py-8 sm:py-10">
          <div className="overflow-hidden rounded-2xl border border-[#f5cc68]/50">
            <iframe
              src="https://www.youtube.com/embed/AlBxiyquSCg"
              title="Conheça a LuxBar"
              className="aspect-video w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Cards dos cursos — mesmas artes, mesma ordem, mesmas âncoras */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_CARDS})` }}
      >
        <div className="absolute inset-0 bg-black/85" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-extrabold uppercase sm:text-4xl">
            Conheça Nossos Cursos
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 bg-[#f5cc68]" aria-hidden />
          <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-white/80">
            Escolha a formação ideal para o seu momento e toque no card para ver todos
            os detalhes do curso.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-5">
            {CURSOS.map((curso) => (
              <a
                key={curso.id}
                href={`#${curso.id}`}
                className="group overflow-hidden rounded-2xl border border-[#f5cc68]/50 transition hover:border-[#f5cc68]"
              >
                <img
                  src={curso.card}
                  alt={curso.cardAlt}
                  loading="lazy"
                  className="w-full transition duration-300 group-hover:scale-[1.03]"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Formulário curto — caminho alternativo logo após os cards,
          sem tirar os botões de WhatsApp nem quebrar o caminho de venda */}
      <section id="formulario" className="scroll-mt-6 bg-black">
        <div className="mx-auto max-w-3xl px-5 py-10 sm:py-12">
          <div className="rounded-2xl border border-[#f5cc68] bg-[#0d0d0d] p-6 sm:p-8">
            <h2 className="text-center font-display text-2xl font-extrabold uppercase sm:text-3xl">
              Prefere que a LuxBar te chame?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center leading-relaxed text-white/75">
              Deixe seu nome, WhatsApp e o curso de interesse que nossa equipe entra
              em contato com todas as informações. Se preferir, continue rolando para
              ver os detalhes de cada curso ou fale direto no WhatsApp.
            </p>
            <div className="mt-6">
              <LeadForm origem="Landing cursos — após os cards" />
            </div>
          </div>
        </div>
      </section>

      {/* Seções de cada curso, na mesma ordem da landing atual */}
      {CURSOS.map((curso) => (
        <SecaoCurso key={curso.id} curso={curso} />
      ))}

      {/* A LuxBar — mesma foto e mesmo texto */}
      <section id="aluxbar" className="scroll-mt-6 border-t border-[#f5cc68]/25 bg-black">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="font-display text-3xl font-extrabold uppercase sm:text-4xl">
            A LuxBar
          </h2>
          <div className="mt-6 grid items-center gap-6 md:grid-cols-2">
            <img
              src={FOTO_LUXBAR}
              alt="Estrutura da LuxBar, escola de bartenders em São Paulo"
              loading="lazy"
              className="w-full rounded-2xl border border-[#f5cc68]/50 object-cover"
            />
            <div className="space-y-4 leading-relaxed text-white/80">
              <p>
                A LuxBar é o espaço do bartender em São Paulo: uma escola criada por
                quem vive o bar todos os dias, com estrutura profissional completa
                para você aprender na prática, do primeiro drink à alta coquetelaria.
              </p>
              <p>
                Aqui, você treina em um bar de verdade, com os equipamentos e insumos
                usados nos melhores estabelecimentos, acompanhado de perto por
                professores que atuam no mercado.
              </p>
              <p>
                Seja para começar uma nova profissão, se aperfeiçoar ou impressionar
                em casa e nos eventos, existe um curso da LuxBar para o seu momento.
              </p>
              <div className="pt-2">
                <BotaoWhats href={WA_GERAL}>Fale com nossa equipe</BotaoWhats>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avaliações — as mesmas da landing atual */}
      <section className="border-t border-[#f5cc68]/25 bg-black">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-extrabold uppercase sm:text-4xl">
            O que nossos alunos dizem
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 bg-[#f5cc68]" aria-hidden />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AVALIACOES.map((a) => (
              <figure
                key={a.nome}
                className="rounded-2xl border border-[#f5cc68]/50 bg-[#0d0d0d] p-5"
              >
                <div className="flex gap-1 text-[#f5cc68]" aria-label="Avaliação 5 de 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-3 leading-relaxed text-white/85">
                  {a.texto}
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-white">{a.nome}</span>
                  <span className="block text-white/55">{a.data}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          {/* Galeria — só no desktop, como na landing atual */}
          <div className="mt-8 hidden gap-3 md:grid md:grid-cols-4 lg:grid-cols-5">
            {GALERIA.map((foto) => (
              <img
                key={foto}
                src={`${UP}/2025/08/${foto}`}
                alt="Alunos da LuxBar em aula prática"
                loading="lazy"
                className="aspect-square w-full rounded-xl border border-[#f5cc68]/30 object-cover"
              />
            ))}
          </div>
          <div className="mt-8 text-center">
            <BotaoWhats href={WA_GERAL}>Fale com nossa equipe</BotaoWhats>
          </div>
        </div>
      </section>

      {/* Contato — mesmo texto, mesmo mapa */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_CARDS})` }}
      >
        <div className="absolute inset-0 bg-black/88" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-extrabold uppercase sm:text-4xl">
            Fale com a LuxBar
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 bg-[#f5cc68]" aria-hidden />
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-center sm:grid-cols-3">
            <a
              href={WA_CONTATO}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#f5cc68]/50 bg-black/60 p-5 transition hover:border-[#f5cc68]"
            >
              <MessageCircle className="mx-auto h-6 w-6 text-[#f5cc68]" aria-hidden />
              <span className="mt-2 block font-display font-bold uppercase">WhatsApp</span>
              <span className="mt-1 block text-white/75">(11) 91360-3811</span>
            </a>
            <a
              href="https://www.instagram.com/luxbaroficial/"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-[#f5cc68]/50 bg-black/60 p-5 transition hover:border-[#f5cc68]"
            >
              <Instagram className="mx-auto h-6 w-6 text-[#f5cc68]" aria-hidden />
              <span className="mt-2 block font-display font-bold uppercase">Instagram</span>
              <span className="mt-1 block text-white/75">@luxbaroficial</span>
            </a>
            <div className="rounded-2xl border border-[#f5cc68]/50 bg-black/60 p-5">
              <MapPin className="mx-auto h-6 w-6 text-[#f5cc68]" aria-hidden />
              <span className="mt-2 block font-display font-bold uppercase">Endereço</span>
              <span className="mt-1 block text-white/75">
                Rua Martin Soares, 135 - Tatuapé, São Paulo - SP · perto do metrô Tatuapé
              </span>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-2xl border border-[#f5cc68]/50">
            <iframe
              src="https://www.google.com/maps?q=Rua+Martin+Soares,+135+-+Tatuap%C3%A9,+S%C3%A3o+Paulo+-+SP&output=embed"
              title="Mapa da LuxBar - Rua Martin Soares, 135, Tatuapé, São Paulo"
              className="h-72 w-full grayscale"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#f5cc68]/25 bg-black px-5 py-6 text-center text-sm text-white/60">
        © 2026 LuxBar. Todos os direitos reservados.
      </footer>

      {/* Barra fixa no celular — sem botão verde flutuante por cima */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[#f5cc68]/40 bg-black/95 p-2.5 backdrop-blur sm:hidden">
        <a
          href={WA_GERAL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5cc68] px-4 py-3 font-display text-sm font-bold uppercase text-black"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          WhatsApp
        </a>
        <a
          href="#formulario"
          className="inline-flex items-center justify-center rounded-full border border-[#f5cc68] px-4 py-3 font-display text-sm font-bold uppercase text-[#f5cc68]"
        >
          Deixar contato
        </a>
      </div>
    </div>
  );
}
