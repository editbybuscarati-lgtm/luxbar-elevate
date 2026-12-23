import { createFileRoute } from "@tanstack/react-router";
import { Check, Instagram, MapPin, MessageCircle, Star } from "lucide-react";
import { VerticalVideo } from "@/components/lux/VerticalVideo";
import { LeadForm } from "@/components/lux/LeadForm";
import { WhatsAppButton } from "@/components/lux/WhatsAppButton";
import { useEffect, useRef } from "react";import { trackEvent } from "@/data/site";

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
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=AW-831110552",
        async: true,
      },
      {
        children:
          "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'AW-831110552');",
      },
    ],
  }),
  component: LandingCursos,
});

const UP = "https://luxbar.com.br/wp-content/uploads";
const LOGO = `/imagens-cursos/logo-luxbar.webp`;
const BG_03 = `${UP}/2025/03/img-banner-luxbar-03.jpg`;
const BG_04 = `${UP}/2025/03/img-banner-luxbar-04.jpg`;
const FOTO_LUXBAR = `${UP}/2026/09/foto-luxbar-site-otimizada.jpg`;
const MAPA =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.8442037208906!2d-46.57852369999999!3d-23.538105299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5775cbaf4dc9%3A0xe4a95a0c34632818!2sLuxBar%20-%20Cursos%20e%20Eventos!5e0!3m2!1spt-BR!2sbr!4v1741197615664!5m2!1spt-BR!2sbr";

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
  titulo: string;
  subtitulo: string;
  descricao: string;
  video: string; capa?: string;
  blocos: Bloco[];
  ctaTitulo: string;
  ctaTexto: string[];
  waMsg: string;
};

const CURSOS: Curso[] = [
  {
    id: "bartender-iniciante",
    card: `/imagens-cursos/card-iniciante.webp`,
    titulo: "BARTENDER PROFISSIONAL INICIANTE",
    subtitulo: "FORMAÇÃO PROFISSIONAL",
    descricao:
      "Formação presencial para quem quer aprender bartender do zero e começar a trabalhar com segurança, técnica e prática.",
    video: "cqQEq13GYWI", capa: "https://i.ytimg.com/vi/cqQEq13GYWI/oar3.jpg",
    blocos: [       {         titulo: "O CURSO EM RESUMO",         itens: [           ["Próxima turma: 25 a 29 de janeiro de 2027", "5 dias de aula, 15 horas no total. Manhã, das 9h às 12h, ou noite, das 19h às 22h."],           ["Do zero à prática de bar", "Técnicas fundamentais, drinks clássicos e modernos, destilados, licores e rotina profissional do bar."],           ["Turmas reduzidas", "Prática desde a primeira aula, com acompanhamento próximo do instrutor."],           ["Tudo incluso no curso", "Apostila impressa, certificado em português e inglês e degustação dos drinks preparados nas aulas."],           ["Suporte após o curso", "Grupo de alunos e ex-alunos no WhatsApp, onde também compartilhamos oportunidades de trabalho."],           ["No Tatuapé, perto do metrô", "Curso presencial na LuxBar, em São Paulo."],           ["Investimento sob consulta", "Valores e formas de pagamento pelo WhatsApp, no botão abaixo."],         ],       },     ],
    ctaTitulo: "Pronto para começar sua formação como bartender?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, horários disponíveis, valores e formas de pagamento.",
      "Vamos entender o seu objetivo e te orientar sobre a melhor opção para começar.",
    ],
    waMsg:
      "Olá! Tenho interesse no curso de Bartender Profissional Iniciante e gostaria de receber mais informações.",
  },
  {
    id: "mixologia",
    card: `/imagens-cursos/card-mixologia.webp`,
    titulo: "CURSO DE COQUETELARIA E MIXOLOGIA",
    subtitulo: "FORMAÇÃO DE BARTENDER",
    descricao:
      "A formação mais completa da LuxBar, para iniciantes e profissionais: dos fundamentos da coquetelaria às técnicas avançadas de mixologia, mixologia molecular, criação de drinks e gestão de bar.",
    video: "bkDtsVTPURE", capa: "https://i.ytimg.com/vi/bkDtsVTPURE/oar1.jpg",
    blocos: [       {         titulo: "O CURSO EM RESUMO",         itens: [           ["Próximas turmas: 11 a 22 de janeiro e 1 a 18 de fevereiro de 2027", "Janeiro de manhã, das 9h às 13h. Fevereiro à noite, das 19h às 23h."],           ["40 horas em 10 dias", "4 horas de aula por dia, dos fundamentos às técnicas avançadas."],           ["Formação completa", "Coquetelaria clássica e contemporânea, criação de drinks e produção de xaropes, infusões e tinturas."],           ["Mixologia molecular", "Técnicas de texturas e apresentações aplicadas à coquetelaria."],           ["Carta de drinks e gestão de bar", "Criação de carta, ficha técnica, precificação e CMV."],           ["Turmas com no máximo 10 alunos", "Aulas práticas e presenciais na LuxBar, no Tatuapé, em São Paulo."],           ["Tudo incluso no curso", "Apostila, certificado em português e inglês, planilhas de ficha técnica e precificação e material complementar de mixologia molecular."],           ["Investimento sob consulta", "Valores e formas de pagamento pelo WhatsApp, no botão abaixo."],         ],       },     ],
    ctaTitulo: "Pronto para levar sua formação em coquetelaria para outro nível?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, horários, valores e formas de pagamento. Vamos entender o seu objetivo e tirar suas dúvidas sobre a formação.",
    ],
    waMsg:
      "Olá! Tenho interesse no curso de Coquetelaria e Mixologia e gostaria de receber mais informações.",
  },
  {
    id: "bartender-intensivo",
    card: `/imagens-cursos/card-intensivo.webp`,
    titulo: "CURSO INTENSIVO DE BARTENDER",
    subtitulo: "FORMAÇÃO INTENSIVA",
    descricao:
      "Formação presencial e intensiva para quem quer aprender os fundamentos da profissão em um único dia, com uma experiência prática e objetiva. Ideal tanto para quem deseja começar na área quanto para quem busca aprender coquetelaria por hobby.",
    video: "0-LKvVTg8Kw", capa: "https://i.ytimg.com/vi/0-LKvVTg8Kw/oar3.jpg",
    blocos: [       {         titulo: "O CURSO EM RESUMO",         itens: [           ["Próxima turma: 30 de janeiro de 2027", "Um único dia, das 9h às 18h. Formação concentrada e prática, ideal para hobby ou primeiro contato com a coquetelaria."],           ["Aula prática do começo ao fim", "Utensílios de bar, copos e taças, técnicas de preparo e preparo de diversos coquetéis com o instrutor."],           ["Tudo incluso no curso", "Apostila, certificado em português e inglês e degustação dos drinks preparados na aula."],           ["Investimento sob consulta", "Valores e formas de pagamento pelo WhatsApp, no botão abaixo."],         ],       },     ],
    ctaTitulo: "Pronto para aprender coquetelaria de forma prática e intensiva?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, horários, valores e formas de pagamento. Vamos entender o seu objetivo e tirar suas dúvidas sobre o treinamento.",
    ],
    waMsg:
      "Olá! Tenho interesse no Curso Intensivo de Bartender e gostaria de receber mais informações.",
  },
  {
    id: "curso-particular",
    card: `/imagens-cursos/card-particular.webp`,
    titulo: "CURSO PARTICULAR DE BARTENDER",
    subtitulo: "TREINAMENTO PERSONALIZADO",
    descricao:
      "Um treinamento exclusivo e personalizado, desenvolvido de acordo com o objetivo e a necessidade de cada aluno ou empresa. O conteúdo, a carga horária e o formato do treinamento são definidos de forma personalizada, permitindo trabalhar desde fundamentos da coquetelaria até técnicas específicas e conteúdos avançados.",
    video: "nXD34PuVfXM", capa: "https://i.ytimg.com/vi/nXD34PuVfXM/oar3.jpg",
    blocos: [       {         titulo: "O CURSO EM RESUMO",         itens: [           ["Agendamento personalizado", "Datas definidas conforme o seu objetivo e a sua disponibilidade."],           ["Feito para o seu objetivo", "Conteúdo, carga horária e formato definidos de acordo com o que você quer aprender ou aperfeiçoar."],           ["Individual ou para pequenos grupos", "Também desenvolvemos treinamentos para bares, restaurantes, buffets e empresas."],           ["Do básico às técnicas avançadas", "Fundamentos, coquetelaria, desenvolvimento de drinks, mixologia e técnicas específicas."],           ["Tudo incluso no curso", "Utensílios, equipamentos, bebidas e ingredientes das aulas são fornecidos pela LuxBar."],           ["Investimento sob consulta", "Valores e formas de pagamento pelo WhatsApp, no botão abaixo."],         ],       },     ],
    ctaTitulo: "Pronto para fazer um treinamento desenvolvido para o seu objetivo?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para montar um treinamento personalizado de acordo com o seu objetivo, nível de conhecimento e disponibilidade. Vamos entender o que você precisa e tirar suas dúvidas sobre o treinamento.",
    ],
    waMsg:
      "Olá! Tenho interesse no Curso Particular de Bartender e gostaria de receber mais informações.",
  },
  {
    id: "working-flair",
    card: `/imagens-cursos/card-flair.webp`,
    titulo: "CURSO DE WORKING FLAIR",
    subtitulo: "TÉCNICAS DE FLAIR BARTENDING (PARTICULAR)",
    descricao:
      "Treinamento prático de Working Flair para bartenders que desejam desenvolver movimentos funcionais com garrafas e utensílios de bar, incorporando técnica, agilidade e estilo à rotina de trabalho.",
    video: "omttiD_19oU",
    blocos: [       {         titulo: "O CURSO EM RESUMO",         itens: [           ["Turmas agendadas", "Datas marcadas sob consulta, por ser treinamento particular agendado."],           ["12 horas em 2 dias", "6 horas de treinamento prático por dia, com foco total na prática."],           ["Flair funcional para o trabalho", "Dosagem e free pour, cortes, servidas, postura, contato, arremessos e equilíbrio aplicados ao preparo de coquetéis."],           ["Treino gravado para você", "Os movimentos podem ser gravados no seu celular para continuar praticando depois do curso."],           ["Tudo incluso no curso", "Materiais e equipamentos fornecidos e certificado em português e inglês."],           ["Investimento sob consulta", "Valores e formas de pagamento pelo WhatsApp, no botão abaixo."],         ],       },     ],
    ctaTitulo: "Pronto para desenvolver suas habilidades com Working Flair?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, valores e formas de pagamento. Vamos entender o seu objetivo e tirar suas dúvidas sobre o treinamento.",
    ],
    waMsg:
      "Olá! Tenho interesse no Curso de Working Flair e gostaria de receber mais informações.",
  },
];

const AVALIACOES = [
  {
    nome: "Alex Marques",
    data: "26/02/2025",
    texto:
      "Esse lugar une o simples e o sofisticado; O tradicional e o tecnológico; O simples e o especial e por fim o descontraído e o formal. Podem haver cursos muito bons e até mais baratos, mas melhor que esse, desconheço. Agradeço imensamente ao Steeven e seu vasto conhecimento de simplicidade no repassar tudo e ao Rodrigo, melhor bar back tá pra existir. Extremamente compromissado, focado, pro-ativo e mega bem humorado. A experiência com ambos, não se trata de 15 dias, mas do Antes de Lux Bar e depois de Lux Bar.\nParabéns a vocês que não apenas criam profissionais, mas realizam sonhos e desbloqueiam mentes. Grande abç, sucesso, vocês merecem demais !",
  },
  {
    nome: "Gabriela Dias de Souza",
    data: "25/02/2025",
    texto:
      "Curso incrível! Extremamente completo e professor com muita experiência para compartilhar. Recomendo a todos que querem se formar como bartender.",
  },
  {
    nome: "Rodrigo. br",
    data: "25/02/2025",
    texto:
      "Um curso completo abrangente e muito esclarecedor ! O Steeven e a equipe são muito atenciosos e simpáticos e sempre dispostos a ajudar! Recomendo muito desde iniciantes a profissionais, tanto para hobby como para interessados a trabalhar na área!",
  },
  {
    nome: "Bruno F.Jr",
    data: "25/02/2025",
    texto: "Fiz o curso de mixologia com o Steeven. Mto bom, faria de novo e recomendo",
  },
  {
    nome: "Agnaldo Bovi",
    data: "22/02/2025",
    texto:
      "Foi um excelente curso, as aulas são bem explicativas, tanto na base teórica quanto na prática, não somente aprende a produzir os drinks e degusta,  eu me divirto na aula interage com os colegas.\nParabéns! Show de bola as aulas",
  },
  {
    nome: "igor souza dos santos",
    data: "21/02/2025",
    texto: "Um ótimo local de aprendizado, super recomendo!!!!",
  },
];

const GALERIA = [
  "WhatsApp-Image-2025-02-26-at-15.53.47.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.52-1.jpeg",
  "WhatsApp-Image-2025-02-26-at-16.06.48.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.52-2.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.42.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.45-2.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.44.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.43-3.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.49-1.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.08-1.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.49-2.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.07-5.jpeg",
  "WhatsApp-Image-2025-02-26-at-16.06.54.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.06-4.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.07-1.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.06-2.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.06.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.03-4.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.03-1-scaled.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.02-1-scaled.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.01-4.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.54.00-scaled.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.59-2-scaled.jpeg",
  "WhatsApp-Image-2025-02-26-at-15.53.58-2.jpeg",
];

const btnAmarelo =
  "inline-flex items-center justify-center gap-2 rounded-md bg-[#f5cc68] px-7 py-3.5 font-display text-base font-bold uppercase text-black transition hover:brightness-110";

function dispararConversaoContatoSite() { const w = window as unknown as { gtag?: (...args: unknown[]) => void }; if (typeof w.gtag === "function") { w.gtag("event", "conversion", { send_to: "AW-831110552/JcwwCP7v6KMZEJj7powD" }); } } function dispararConversaoWhats() {
  trackEvent("whatsapp_click", { origin: "landing-cursos" });
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", "conversion", {
      send_to: "AW-831110552/6SgaCPvv6KMZEJj7powD",
    });
  }
}

function BotaoWhats({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={btnAmarelo}
      onClick={dispararConversaoWhats}
    >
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
        <p className="mt-2 font-display text-lg font-bold text-[#f5cc68] sm:text-[22px]">
          {curso.subtitulo}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/85">
          {curso.descricao}
        </p>
        <div className="mt-7 flex justify-center">
          <VerticalVideo youtubeId={curso.video} poster={curso.capa} title="" />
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
              {bloco.intro ? (
                <p className="mt-3 leading-relaxed text-white/80">{bloco.intro}</p>
              ) : null}
              <ul className="mt-4 space-y-4">
                {bloco.itens.map(([titulo, descricao]) => (
                  <li key={titulo} className="flex gap-2.5">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#f5cc68]" aria-hidden />
                    <span className="leading-snug">
                      <strong className="font-bold text-white">{titulo}</strong>
                      <span className="block text-[#d9d9d9]">{descricao}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-[#f5cc68] bg-[#111] p-6 text-center sm:p-8">
          <h3 className="font-display text-2xl font-bold text-white">{curso.ctaTitulo}</h3>
          {curso.ctaTexto.map((p) => (
            <p key={p.slice(0, 32)} className="mx-auto mt-3 max-w-2xl leading-relaxed text-white/80">
              {p}
            </p>
          ))}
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

function LandingCursos() { const formRef = useRef<HTMLDivElement | null>(null); const conversaoContatoDisparada = useRef(false); useEffect(() => { const el = formRef.current; if (!el || typeof MutationObserver === "undefined") return; const verificarSucessoForm = () => { if (conversaoContatoDisparada.current) return; if (el.textContent?.includes("Recebido,")) { conversaoContatoDisparada.current = true; dispararConversaoContatoSite(); } }; verificarSucessoForm(); const observer = new MutationObserver(verificarSucessoForm); observer.observe(el, { childList: true, subtree: true, characterData: true }); return () => observer.disconnect(); }, []); useEffect(() => { if (!window.location.hash) return; let tentativas = 0; const tentar = () => { const el = document.querySelector(window.location.hash); if (el) { el.scrollIntoView(); return; } tentativas += 1; if (tentativas < 10) setTimeout(tentar, 300); }; tentar(); }, []);
  return (
    <div className="bg-black text-white">
      <header className="bg-black px-5 pb-2 pt-5 text-center">
        <img
          src={LOGO}
          alt=""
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
              <BotaoWhats href={WA_GERAL}>Chamar no WhatsApp</BotaoWhats>
            </div>
          </div>
          <div className="flex justify-center">
            <VerticalVideo youtubeId="AlBxiyquSCg" poster="https://i.ytimg.com/vi/AlBxiyquSCg/oar1.jpg" title="" />
          </div>
        </div>
      </section>

      <section
        id="cursos-luxbar"
        className="relative scroll-mt-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_04})` }}
      >
        <div className="absolute inset-0 bg-black/70" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 py-10 sm:py-14">
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
            Conheça Nossos Cursos
          </h2>
          <div className="mx-auto mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
          <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-white/85">
            Escolha o curso que mais combina com o seu objetivo e clique para
            conhecer todos os detalhes da formação.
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
                  alt=""
                  loading="lazy"
                  className="w-full transition duration-300 group-hover:scale-[1.03]"
                />
              </a>
            ))}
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
            <h2 className="font-display text-3xl font-bold sm:text-[32px]">A LUXBAR</h2>
            <div className="mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
            <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-white/85">
              <p>
                <strong className="text-white">
                  Desde 2017, a LuxBar é especializada na formação e aperfeiçoamento
                  de bartenders, unindo conhecimento técnico, prática e experiência
                  de mercado.
                </strong>
              </p>
              <p>
                À frente da escola, Steeven Wells reúne 20 anos de experiência no
                setor e 9 anos dedicados continuamente ao ensino da coquetelaria. Ao
                longo dessa trajetória, já capacitou profissionais de todos os
                estados brasileiros e também alunos de diversos países.
              </p>
              <p>
                Com sede no Tatuapé, em São Paulo, a LuxBar oferece diferentes
                formações presenciais, do primeiro contato com a profissão ao
                aperfeiçoamento em coquetelaria, mixologia e técnicas avançadas.
              </p>
            </div>
            <div className="mt-6">
              <BotaoWhats href={WA_GERAL}>Fale com nossa equipe</BotaoWhats>
            </div>
          </div>
          <img
            src={FOTO_LUXBAR}
            alt=""
            loading="lazy"
            className="w-full rounded-[20px] border border-[#f5cc68] object-cover"
          />
        </div>
      </section>

      <section id="avaliacoes-alunos" className="scroll-mt-6 bg-black">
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
                <blockquote className="mt-3 whitespace-pre-line leading-relaxed text-white/85">
                  {a.texto}
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-white">{a.nome}</span>
                  <span className="block text-white/55">{a.data}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 hidden gap-3 lg:grid lg:grid-cols-8">
            {GALERIA.map((foto) => (
              <a key={foto} href={`${UP}/2025/03/${foto}`} target="_blank" rel="noreferrer">
                <img
                  src={`${UP}/2025/03/${foto.replace(".jpeg", "-150x150.jpeg")}`} onError={(e) => { const i = e.currentTarget; if (!i.dataset.fallback) { i.dataset.fallback = "1"; i.src = `${UP}/2025/03/${foto}`; } }}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full rounded-xl border border-[#f5cc68]/30 object-cover"
                />
              </a>
            ))}
          </div>
          <div className="mt-8 text-center">
            <BotaoWhats href={WA_GERAL}>Fale com nossa equipe</BotaoWhats>
          </div>
        </div>
      </section>

      <section
        id="fale-conosco"
        className="relative scroll-mt-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_04})` }}
      >
        <div className="absolute inset-0 bg-black/75" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-start gap-8 px-5 py-10 sm:py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-[32px]">
              FALE COM A LUXBAR
            </h2>
            <div className="mt-4 h-[3px] w-16 bg-[#f5cc68]" aria-hidden />
            <div className="mt-8 space-y-6">
              <a href={WA_CONTATO} target="_blank" rel="noreferrer" className="flex items-start gap-4" onClick={dispararConversaoWhats}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5cc68] text-black">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">Whatsapp</span>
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
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">Instagram</span>
                  <span className="mt-1 block text-white/85">@luxbaroficial</span>
                </span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=R.+Martim+Soares,+135,+Tatuape,+Sao+Paulo,+SP"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5cc68] text-black">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-display text-xl font-bold text-[#f5cc68]">Endereço</span>
                  <span className="mt-1 block leading-relaxed text-white/85">
                    R. Martim Soares, 135 - Tatuapé - São Paulo/SP - CEP: 03065-050
                  </span>
                </span>
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#f5cc68]/50">
            <iframe
              src={MAPA}
              title="LuxBar - Cursos e Eventos"
              className="h-[450px] w-full grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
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
              em contato com todas as informações. Se preferir, fale direto no
              WhatsApp pelos botões da página.
            </p>
            <div className="mt-6">
              <div ref={formRef}><LeadForm origem="Landing cursos — fim da página" /></div>
            </div>
          </div>
        </div>
      </section>

      <div onClickCapture={dispararConversaoWhats}>
        <WhatsAppButton origin="landing-cursos" />
      </div>

      <footer className="border-t border-[#f5cc68]/25 bg-black px-5 py-6 text-center text-[13px] text-white/70">
        © 2026 LuxBar. Todos os direitos reservados.
      </footer>
    </div>
  );
}
