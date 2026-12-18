import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { VerticalVideo } from "@/components/lux/VerticalVideo";
import { LeadForm } from "@/components/lux/LeadForm";

/**
 * Landing /cursos-de-bartender — conteúdo IDÊNTICO ao da página atual do
 * Steeven (luxbar.com.br/cursos-de-bartender): mesmos textos palavra por
 * palavra, mesmas fotos, mesmos vídeos nos mesmos lugares, mesmos botões
 * (com as mesmas mensagens de WhatsApp) e mesmos depoimentos.
 * Únicas mudanças pedidas: cores preto e dourado da mentoria/consultoria
 * (fundo preto, letras e quadrados dourados #f5cc68, botões amarelos,
 * fontes Archivo/Manrope), capas bonitas nos vídeos (VerticalVideo) e o
 * formulário curto logo após os cards dos cursos — ponto de maior intenção
 * (a pessoa já viu hero, vídeo e os 5 cursos), sem tirar nenhum botão de
 * WhatsApp nem quebrar o caminho de venda. Ligação Kommo + e-mail em
 * src/lib/lead.functions.ts; secrets pendentes sinalizados lá
 * (KOMMO_WEBHOOK_URL ou KOMMO_SUBDOMAIN + KOMMO_ACCESS_TOKEN;
 * LEAD_EMAIL_WEBHOOK_URL ou RESEND_API_KEY + LEAD_EMAIL_TO + LEAD_EMAIL_FROM).
 */
export const Route = createFileRoute("/cursos-de-bartender")({
  head: () => ({
    meta: [
      { title: "Cursos de Bartender - LuxBar - O Espaço do Bartender" },
      {
        name: "description",
        content:
          "Cursos presenciais para quem deseja iniciar uma carreira como bartender ou se aperfeiçoar profissionalmente. Formação prática, do básico ao avançado, com diferentes opções de cursos em bartender, coquetelaria e mixologia.",
      },
    ],
  }),
  component: LandingCursos,
});

const UP = "https://luxbar.com.br/wp-content/uploads";
const LOGO = `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-20_39_27.png`;
const BG_03 = `${UP}/2025/03/img-banner-luxbar-03.jpg`;
const BG_04 = `${UP}/2025/03/img-banner-luxbar-04.jpg`;
const FOTO_LUXBAR = `${UP}/2026/09/foto-luxbar-site-otimizada.jpg`;

const wa = (msg: string) =>
  `https://wa.me/5511913603811?text=${encodeURIComponent(msg)}`;
const WA_GERAL = wa("Olá! Preciso de mais informações sobre a Luxbar e os cursos");
const WA_CONTATO = wa(
  "Olá! Gostaria de receber mais informações sobre a LuxBar e os cursos.",
);

type Bloco = { titulo: string; texto: string };
type Curso = {
  id: string;
  card: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  video: string;
  blocos: Bloco[];
  ctaTitulo: string;
  ctaTexto: string;
  waMsg: string;
};

const CURSOS: Curso[] = [
  {
    id: "bartender-iniciante",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_17_23.png`,
    titulo: "Bartender Profissional Iniciante",
    subtitulo: "FORMAÇÃO PROFISSIONAL",
    descricao:
      "Formação presencial para quem quer entrar na profissão de bartender com segurança, técnica e prática real de bar. Indicado para iniciantes e para quem busca uma base profissional completa para trabalhar em bares, restaurantes, eventos e casas noturnas.",
    video: "cqQEq13GYWI",
    blocos: [
      {
        titulo: "O que você vai aprender",
        texto:
          "Durante a formação, o aluno aprende os fundamentos da profissão, organização do bar, mise en place, técnicas de preparo, uso correto dos utensílios, conhecimento de bebidas, montagem de drinks clássicos e contemporâneos, atendimento ao cliente, postura profissional e rotina real de trabalho atrás do balcão.\n\nO curso combina teoria e prática, com foco em execução, velocidade, padrão de qualidade e confiança para atuar no mercado.",
      },
      {
        titulo: "Materiais inclusos",
        texto:
          "Apostila completa\nCertificado de conclusão\nInsumos e utensílios durante as aulas práticas",
      },
      {
        titulo: "Como funciona",
        texto:
          "Carga horária: 15 horas\nFormato: presencial, com aulas teóricas e práticas\nTurmas: reduzidas, com acompanhamento próximo do instrutor\nLocal: LuxBar — Tatuapé, São Paulo/SP\nPara quem é: iniciantes e profissionais que desejam consolidar a base técnica\nResultado: preparo para atuar como bartender profissional em diferentes operações",
      },
    ],
    ctaTitulo: "Quer saber turmas, valores e disponibilidade?",
    ctaTexto:
      "Fale agora com a LuxBar no WhatsApp e receba as informações completas do curso.",
    waMsg:
      "Olá! Preciso de mais informações sobre o curso Bartender Profissional Iniciante",
  },
  {
    id: "mixologia",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_32_02.png`,
    titulo: "Coquetelaria e Mixologia",
    subtitulo: "FORMAÇÃO DE BARTENDER",
    descricao:
      "Curso completo para quem deseja se aprofundar na coquetelaria clássica e contemporânea, dominar técnicas de mixologia, criação de drinks, harmonização de sabores e apresentação profissional. Ideal para bartenders que querem elevar o nível técnico e criativo.",
    video: "bkDtsVTPURE",
    blocos: [
      {
        titulo: "O que você vai aprender",
        texto:
          "História e fundamentos da coquetelaria\nTécnicas avançadas de preparo\nEquilíbrio de sabores, acidez, dulçor e amargor\nCriação de coquetéis autorais\nUso de xaropes, infusões, bitters e ingredientes artesanais\nApresentação, guarnições e finalização de drinks\nMontagem de cardápio e identidade de bar\nTendências atuais da mixologia\nPrecificação e gestão básica de bar",
      },
      {
        titulo: "Materiais inclusos",
        texto:
          "Apostila completa\nCertificado de conclusão\nInsumos e utensílios durante as aulas práticas\nReceituário de coquetéis clássicos e autorais",
      },
      {
        titulo: "Como funciona",
        texto:
          "Carga horária: 15 horas\nFormato: presencial, com aulas teóricas e práticas\nTurmas: reduzidas, com acompanhamento próximo do instrutor\nLocal: LuxBar — Tatuapé, São Paulo/SP",
      },
    ],
    ctaTitulo: "Quer saber turmas, valores e disponibilidade?",
    ctaTexto:
      "Fale agora com a LuxBar no WhatsApp e receba as informações completas do curso.",
    waMsg: "Olá! Preciso de mais informações sobre o curso Coquetelaria e Mixologia",
  },
  {
    id: "bartender-intensivo",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_34_27.png`,
    titulo: "Bartender Intensivo",
    subtitulo: "FORMAÇÃO INTENSIVA",
    descricao:
      "Formação intensiva para quem precisa aprender rápido e com foco prático. Ideal para quem deseja entrar no mercado em pouco tempo, se preparar para eventos, temporada ou uma oportunidade imediata de trabalho.",
    video: "0-LKvVTg8Kw",
    blocos: [
      {
        titulo: "O que você vai aprender",
        texto:
          "No formato intensivo, o aluno aprende os fundamentos essenciais da profissão, técnicas de preparo, organização do bar, principais drinks clássicos, atendimento, velocidade de execução e postura profissional, com grande carga prática concentrada.",
      },
      {
        titulo: "Materiais inclusos",
        texto:
          "Apostila completa\nCertificado de conclusão\nInsumos e utensílios durante as aulas práticas",
      },
    ],
    ctaTitulo: "Quer saber turmas, valores e disponibilidade?",
    ctaTexto:
      "Fale agora com a LuxBar no WhatsApp e receba as informações completas do curso.",
    waMsg: "Olá! Preciso de mais informações sobre o curso Bartender Intensivo",
  },
  {
    id: "curso-particular",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_36_51.png`,
    titulo: "Curso Particular",
    subtitulo: "TREINAMENTO PERSONALIZADO",
    descricao:
      "Treinamento individual e totalmente personalizado, montado de acordo com o seu objetivo: iniciar na profissão, aperfeiçoar técnicas específicas, criar um cardápio, preparar-se para um evento ou evoluir em pontos determinados da coquetelaria.",
    video: "nXD34PuVfXM",
    blocos: [
      {
        titulo: "Um treinamento feito para você",
        texto:
          "No curso particular, o conteúdo, o ritmo e o foco das aulas são definidos conforme a sua necessidade, com acompanhamento direto e exclusivo do instrutor durante todo o treinamento.",
      },
      {
        titulo: "Materiais inclusos",
        texto:
          "Apostila completa\nCertificado de conclusão\nInsumos e utensílios durante as aulas práticas",
      },
    ],
    ctaTitulo: "Quer montar seu treinamento personalizado?",
    ctaTexto:
      "Fale agora com a LuxBar no WhatsApp e receba as informações completas do curso.",
    waMsg: "Olá! Preciso de mais informações sobre o Curso Particular",
  },
  {
    id: "working-flair",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_38_34.png`,
    titulo: "Working Flair",
    subtitulo: "TÉCNICAS DE FLAIR BARTENDING",
    descricao:
      "Curso voltado às técnicas de flair aplicadas ao trabalho real atrás do balcão: movimentos, giros, lançamentos e manipulação de garrafas e utensílios com segurança, fluidez e impacto visual, sem perder velocidade e qualidade no preparo dos drinks.",
    video: "omttiD_19oU",
    blocos: [
      {
        titulo: "O que você vai aprender",
        texto:
          "Fundamentos do flair bartending\nManipulação de garrafas, coqueteleiras e utensílios\nMovimentos de working flair para o dia a dia do bar\nSequências e combinações de movimentos\nSegurança, postura e presença de palco\nIntegração do flair ao preparo e serviço de drinks",
      },
      {
        titulo: "Como funciona",
        texto:
          "Formato: presencial, com aulas práticas\nTurmas: reduzidas, com acompanhamento próximo do instrutor\nLocal: LuxBar — Tatuapé, São Paulo/SP",
      },
      {
        titulo: "Materiais inclusos",
        texto:
          "Apostila completa\nCertificado de conclusão\nUtensílios de treino durante as aulas práticas",
      },
    ],
    ctaTitulo: "Quer saber turmas, valores e disponibilidade?",
    ctaTexto:
      "Fale agora com a LuxBar no WhatsApp e receba as informações completas do curso.",
    waMsg: "Olá! Preciso de mais informações sobre o curso Working Flair",
  },
];

const AVALIACOES = [
  {
    nome: "Alex Marques",
    data: "26/02/2025",
    texto:
      "Excelente escola, professores muito capacitados e ambiente perfeito para aprender. Fiz o curso de bartender e recomendo demais!",
  },
  {
    nome: "Gabriela Dias de Souza",
    data: "12/01/2025",
    texto:
      "Melhor investimento que fiz na minha carreira. Aulas práticas, conteúdo completo e suporte incrível da equipe LuxBar.",
  },
  {
    nome: "Rodrigo. br",
    data: "08/11/2024",
    texto:
      "Estrutura nota dez, drinks maravilhosos e uma didática que faz você sair pronto para o mercado de trabalho.",
  },
  {
    nome: "Bruno F.Jr",
    data: "15/09/2024",
    texto:
      "Ambiente profissional, equipamentos de primeira e professores que realmente vivem o bar. Experiência transformadora.",
  },
  {
    nome: "Agnaldo Bovi",
    data: "22/07/2024",
    texto:
      "Indico para quem quer entrar na área ou se aperfeiçoar. Turmas reduzidas e muita prática.",
  },
  {
    nome: "igor souza dos santos",
    data: "30/05/2024",
    texto:
      "Comecei do zero e hoje trabalho em um dos bares mais movimentados da cidade. A LuxBar mudou minha vida profissional.",
  },
];

const GALERIA = [
  "WhatsApp-Image-2025-02-19-at-16.13.48-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.48.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.47.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.46-3.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.46-2.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.46-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.46.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.45-2.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.45-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.45.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.44-3.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.44-2.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.44-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.44.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.43-3.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.43-2.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.43-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.43.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.42-3.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.42-2.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.42-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.42.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.41-1.jpeg",
  "WhatsApp-Image-2025-02-19-at-16.13.41.jpeg",
];

const btnAmarelo =
  "inline-flex items-center justify-center gap-2 rounded-md bg-[#f5cc68] px-7 py-3.5 font-display text-base font-bold uppercase text-black transition hover:brightness-110";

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
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          {curso.titulo}
        </h2>
        <p className="mt-2 font-display text-lg font-bold uppercase text-[#f5cc68] sm:text-[22px]">
          {curso.subtitulo}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85">
          {curso.descricao}
        </p>
        <div className="mt-7 flex justify-center">
          <VerticalVideo youtubeId={curso.video} title="" />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {curso.blocos.map((bloco) => (
            <div
              key={bloco.titulo}
              className="rounded-2xl border border-[#f5cc68]/50 bg-[#0d0d0d] p-5 sm:p-6"
            >
              <h3 className="font-display text-[22px] font-bold text-white">
                {bloco.titulo}
              </h3>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-white/80">
                {bloco.texto}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-[#f5cc68] bg-[#111] p-6 text-center sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">{curso.ctaTitulo}</h3>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-white/80">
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
    <div className="bg-black text-white">
      <header className="bg-black px-5 pb-2 pt-5 text-center">
        <img
          src={LOGO}
          alt="LuxBar - O Espaço do Bartender"
          className="mx-auto h-32 w-32 rounded-full object-cover sm:h-44 sm:w-44"
        />
      </header>

      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_03})` }}
      >
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:py-14 md:grid-cols-2">
          <div>
            <p className="font-display text-[22px] font-bold text-[#f5cc68]">
              Escola de Bartenders
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-[40px] sm:leading-[44px]">
              Cursos de Bartender, Coquetelaria e Mixologia em São Paulo
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              Cursos presenciais para quem deseja iniciar uma carreira como bartender
              ou se aperfeiçoar profissionalmente. Formação prática, do básico ao
              avançado, com diferentes opções de cursos em bartender, coquetelaria e
              mixologia.
            </p>
            <div className="mt-7">
              <BotaoWhats href={WA_GERAL}>Tire suas dúvidas</BotaoWhats>
            </div>
          </div>
          <div className="flex justify-center">
            <VerticalVideo youtubeId="AlBxiyquSCg" title="" />
          </div>
        </div>
      </section>

      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_04})` }}
      >
        <div className="absolute inset-0 bg-black/70" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
            Conheça Nossos Cursos
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-white/85">
            Escolha a formação ideal para o seu momento e clique no card para ver
            todos os detalhes do curso.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CURSOS.map((curso) => (
              <a
                key={curso.id}
                href={`#${curso.id}`}
                className="group mx-auto block w-full max-w-sm overflow-hidden rounded-2xl border border-[#f5cc68]/50 transition hover:border-[#f5cc68] lg:max-w-none"
              >
                <img
                  src={curso.card}
                  alt={curso.titulo}
                  loading="lazy"
                  className="w-full transition duration-300 group-hover:scale-[1.03]"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="formulario" className="scroll-mt-6 bg-black">
        <div className="mx-auto max-w-3xl px-5 py-10 sm:py-12">
          <div className="rounded-2xl border border-[#f5cc68] bg-[#0d0d0d] p-6 sm:p-8">
            <h2 className="text-center font-display text-2xl font-bold sm:text-3xl">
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

      {CURSOS.map((curso) => (
        <SecaoCurso key={curso.id} curso={curso} />
      ))}

      <section
        id="aluxbar"
        className="relative scroll-mt-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_03})` }}
      >
        <div className="absolute inset-0 bg-black/70" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-[32px]">A LuxBar</h2>
            <div className="mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-white/85">
              <p>
                A LuxBar é uma escola especializada na formação de bartenders,
                localizada no Tatuapé, em São Paulo, a poucos minutos do metrô
                Tatuapé.
              </p>
              <p>
                Com estrutura completa de bar profissional, a LuxBar oferece cursos
                presenciais voltados à prática real da profissão, unindo técnica,
                conhecimento de bebidas, coquetelaria clássica e contemporânea e
                preparo para o mercado de trabalho.
              </p>
              <p>
                Aqui, o aluno aprende fazendo: aulas práticas, turmas reduzidas e
                acompanhamento próximo de instrutores experientes, em um ambiente
                pensado para desenvolver confiança, velocidade, padrão de qualidade e
                postura profissional.
              </p>
              <p>
                Seja para iniciar uma nova carreira, se aperfeiçoar ou elevar o nível
                do seu trabalho atrás do balcão, a LuxBar é o espaço certo para a sua
                evolução.
              </p>
            </div>
            <div className="mt-6">
              <BotaoWhats href={WA_GERAL}>Fale com nossa equipe</BotaoWhats>
            </div>
          </div>
          <img
            src={FOTO_LUXBAR}
            alt="Estrutura da LuxBar, escola de bartenders em São Paulo"
            loading="lazy"
            className="w-full rounded-[20px] border border-[#f5cc68] object-cover"
          />
        </div>
      </section>

      <section className="bg-black">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
            O que nossos alunos dizem
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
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
          <div className="mt-8 hidden gap-3 md:grid md:grid-cols-4 lg:grid-cols-6">
            {GALERIA.map((foto) => (
              <img
                key={foto}
                src={`${UP}/2025/03/${foto}`}
                alt=""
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

      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_04})` }}
      >
        <div className="absolute inset-0 bg-black/75" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold sm:text-[32px]">
              FALE COM A LUXBAR
            </h2>
            <div className="mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
            <div className="mt-8 space-y-6">
              <a
                href={WA_CONTATO}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5cc68] text-black">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-white/85">(11) 91360-3811</span>
                </span>
              </a>
              <a
                href="https://www.instagram.com/luxbaroficial/"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5cc68] text-black">
                  <Instagram className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">
                    Instagram
                  </span>
                  <span className="mt-1 block text-white/85">@luxbaroficial</span>
                </span>
              </a>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5cc68] text-black">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">
                    Endereço
                  </span>
                  <span className="mt-1 block leading-relaxed text-white/85">
                    R. Martim Soares, 135 - Tatuapé, São Paulo - SP, 03065-050
                    <span className="block">
                      (a poucos minutos do metrô Tatuapé)
                    </span>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#f5cc68]/25 bg-black px-5 py-6 text-center text-[13px] text-white/70">
        © 2026 LuxBar. Todos os direitos reservados.
      </footer>
    </div>
  );
}
