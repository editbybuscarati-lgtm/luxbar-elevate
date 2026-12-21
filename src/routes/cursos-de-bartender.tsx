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
const LOGO = `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-20_39_27.png`;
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
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_17_23.png`,
    titulo: "BARTENDER PROFISSIONAL INICIANTE",
    subtitulo: "FORMAÇÃO PROFISSIONAL",
    descricao:
      "Formação presencial para quem quer aprender bartender do zero e começar a trabalhar com segurança, técnica e prática.",
    video: "cqQEq13GYWI", capa: "https://i.ytimg.com/vi/cqQEq13GYWI/oar3.jpg",
    blocos: [
      {
        titulo: "O que você vai aprender",
        intro:
          "Em 5 dias de treinamento prático, você aprende os fundamentos essenciais para começar na profissão, mesmo que nunca tenha trabalhado em um bar.",
        itens: [
          ["Técnicas fundamentais de coquetelaria", "Uso correto dos utensílios, montagem da estação de trabalho e principais métodos de preparo."],
          ["Preparo de drinks clássicos e modernos", "Aprenda na prática receitas e técnicas que fazem parte da rotina profissional de um bartender."],
          ["Destilados, licores e outros ingredientes", "Entenda as principais bebidas utilizadas no bar e como aplicá-las corretamente nos coquetéis."],
          ["Organização e rotina profissional do bar", "Mise en place, agilidade, postura profissional e boas práticas para trabalhar com segurança e eficiência."],
          ["Prática voltada para o mercado de trabalho", "Treinamento pensado para você sair do curso com uma base sólida para começar a trabalhar em bares, restaurantes e eventos."],
        ],
      },
      {
        titulo: "MATERIAIS E FERRAMENTAS INCLUÍDOS",
        itens: [
          ["Apostila impressa do curso", "Material de apoio para acompanhar as aulas e consultar os conteúdos após a formação."],
          ["Certificado em português e inglês", "Certificação bilíngue para comprovação da formação no Brasil e no exterior."],
          ["Degustação dos drinks preparados durante as aulas", "Os alunos podem degustar os coquetéis preparados durante as atividades práticas do curso."],
        ],
      },
      {
        titulo: "Como funciona o curso",
        itens: [
          ["15 horas de treinamento presencial", "5 dias de aula, com 3 horas de treinamento por dia."],
          ["Turmas reduzidas", "Acompanhamento próximo durante as aulas e prática das técnicas ensinadas."],
          ["Duas opções de horário", "Turmas no período da manhã, das 9h às 12h, ou à noite, das 19h às 22h."],
          ["Certificado em português e inglês", "Certificado de conclusão que pode ser utilizado no Brasil e no exterior."],
          ["Localização", "Curso presencial na LuxBar, no Tatuapé, São Paulo, próximo ao metrô."],
          ["Suporte após o curso", "Acesso ao grupo de alunos e ex-alunos no WhatsApp, onde também compartilhamos oportunidades de trabalho."],
        ],
      },
    ],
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
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_32_02.png`,
    titulo: "CURSO DE COQUETELARIA E MIXOLOGIA",
    subtitulo: "FORMAÇÃO DE BARTENDER",
    descricao:
      "Uma formação completa para iniciantes e profissionais da área, que aborda desde os fundamentos do trabalho do bartender e as técnicas da coquetelaria clássica até técnicas avançadas de mixologia, mixologia molecular, criação de drinks e gestão de bar.",
    video: "bkDtsVTPURE", capa: "https://i.ytimg.com/vi/bkDtsVTPURE/oar1.jpg",
    blocos: [
      {
        titulo: "O QUE VOCÊ VAI APRENDER",
        intro:
          "Durante 40 horas de treinamento prático, você desenvolve uma formação completa em coquetelaria, passando dos fundamentos essenciais do trabalho do bartender às técnicas avançadas de mixologia, criação de coquetéis e gestão de bar.",
        itens: [
          ["Fundamentos profissionais da coquetelaria", "Utensílios, organização da estação de trabalho, mise en place, métodos de preparo e técnicas essenciais para a rotina profissional do bartender."],
          ["Coquetelaria clássica e contemporânea", "Preparo de coquetéis clássicos e modernos, aplicação correta das técnicas e compreensão da estrutura e equilíbrio dos drinks."],
          ["Destilados, licores e ingredientes", "Características e aplicações das principais bebidas utilizadas na coquetelaria, além do uso de bitters, xaropes, infusões, tinturas e outros insumos."],
          ["Produção de insumos para coquetelaria", "Preparo e aplicação de xaropes, infusões, tinturas e outros ingredientes utilizados na construção de coquetéis."],
          ["Criação e desenvolvimento de coquetéis", "Princípios para desenvolver receitas autorais, equilibrar sabores, estruturar drinks e transformar uma ideia em um coquetel profissional."],
          ["Mixologia molecular", "Introdução e prática de técnicas de mixologia molecular, explorando diferentes texturas, apresentações e possibilidades aplicadas à coquetelaria."],
          ["Criação de carta de drinks", "Como estruturar uma carta de coquetéis, organizar as opções e desenvolver um menu adequado à proposta do estabelecimento."],
          ["Ficha técnica, precificação e CMV", "Como montar fichas técnicas, calcular custos, definir preços de venda e compreender o CMV dos coquetéis."],
          ["Organização e gestão de bar", "Rotinas de operação, organização, checklists, padronização de processos e ferramentas importantes para uma operação de bar mais eficiente."],
        ],
      },
      {
        titulo: "MATERIAIS E FERRAMENTAS INCLUÍDOS",
        itens: [
          ["Apostila impressa do curso", "Material de apoio para acompanhar as aulas e consultar os conteúdos após a formação."],
          ["Certificado em português e inglês", "Certificação bilíngue para comprovação da formação no Brasil e no exterior."],
          ["Degustação dos drinks preparados durante as aulas", "Os alunos podem degustar os coquetéis preparados durante as atividades práticas do curso."],
          ["Planilhas de ficha técnica e precificação", "Ferramentas para calcular custos, CMV, definir preços de venda e criar suas próprias fichas técnicas."],
          ["Modelos de checklists para operação de bar", "Planilhas para auxiliar na organização, padronização e controle das rotinas do bar."],
          ["Material complementar de mixologia molecular", "Conteúdo em PDF para consulta das técnicas e aplicações trabalhadas durante a formação."],
          ["Material para criação e precificação de carta de drinks", "Material em PDF para auxiliar no desenvolvimento, estruturação e precificação da sua própria carta de coquetéis."],
        ],
      },
      {
        titulo: "COMO FUNCIONA O CURSO",
        itens: [
          ["40 horas de formação presencial", "São 10 dias de treinamento, com 4 horas de aula por dia."],
          ["Turmas com no máximo 10 alunos", "Turmas reduzidas para proporcionar maior acompanhamento durante as aulas e atividades práticas."],
          ["Aulas práticas e presenciais", "A formação acontece presencialmente na LuxBar, no Tatuapé, em São Paulo."],
          ["Opções de turmas em diferentes períodos", "Consulte as próximas turmas e os horários disponíveis para encontrar a opção que melhor se encaixa na sua rotina."],
        ],
      },
    ],
    ctaTitulo: "Pronto para levar sua formação em coquetelaria para outro nível?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, horários, valores e formas de pagamento. Vamos entender o seu objetivo e tirar suas dúvidas sobre a formação.",
    ],
    waMsg:
      "Olá! Tenho interesse no curso de Coquetelaria e Mixologia e gostaria de receber mais informações.",
  },
  {
    id: "bartender-intensivo",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_34_27.png`,
    titulo: "CURSO INTENSIVO DE BARTENDER",
    subtitulo: "FORMAÇÃO INTENSIVA",
    descricao:
      "Formação presencial e intensiva para quem quer aprender os fundamentos da profissão em um único dia, com uma experiência prática e objetiva. Ideal tanto para quem deseja começar na área quanto para quem busca aprender coquetelaria por hobby.",
    video: "0-LKvVTg8Kw", capa: "https://i.ytimg.com/vi/0-LKvVTg8Kw/oar3.jpg",
    blocos: [
      {
        titulo: "O QUE VOCÊ VAI APRENDER",
        itens: [
          ["Fundamentos para trabalhar com os utensílios de bar", "Conheça os principais utensílios utilizados pelo bartender e aprenda como utilizá-los corretamente durante o preparo dos drinks."],
          ["Copos e taças utilizados na coquetelaria", "Conheça os principais tipos de copos e taças e entenda sua utilização no serviço dos diferentes coquetéis."],
          ["Técnicas básicas de preparo", "Aprenda os principais métodos utilizados pelo bartender para preparar e finalizar diferentes tipos de drinks."],
          ["Aula prática com preparo de diversos coquetéis", "Coloque as técnicas em prática preparando diferentes coquetéis durante o treinamento, com acompanhamento do instrutor."],
          ["8 horas de treinamento intensivo e prático", "Uma formação concentrada em um único dia, desenvolvida para quem busca aprender coquetelaria de forma prática e objetiva."],
        ],
      },
      {
        titulo: "MATERIAIS E FERRAMENTAS INCLUÍDOS",
        itens: [
          ["Apostila impressa do curso", "Material de apoio para acompanhar o treinamento e consultar os conteúdos após a aula."],
          ["Certificado em português e inglês", "Certificação bilíngue para comprovação da participação no treinamento no Brasil e no exterior."],
          ["Degustação dos drinks preparados durante a aula", "Durante a parte prática, os alunos podem degustar os coquetéis preparados no treinamento."],
        ],
      },
    ],
    ctaTitulo: "Pronto para aprender coquetelaria de forma prática e intensiva?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para consultar as próximas turmas, horários, valores e formas de pagamento. Vamos entender o seu objetivo e tirar suas dúvidas sobre o treinamento.",
    ],
    waMsg:
      "Olá! Tenho interesse no Curso Intensivo de Bartender e gostaria de receber mais informações.",
  },
  {
    id: "curso-particular",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_36_51.png`,
    titulo: "CURSO PARTICULAR DE BARTENDER",
    subtitulo: "TREINAMENTO PERSONALIZADO",
    descricao:
      "Um treinamento exclusivo e personalizado, desenvolvido de acordo com o objetivo e a necessidade de cada aluno ou empresa. O conteúdo, a carga horária e o formato do treinamento são definidos de forma personalizada, permitindo trabalhar desde fundamentos da coquetelaria até técnicas específicas e conteúdos avançados.",
    video: "nXD34PuVfXM", capa: "https://i.ytimg.com/vi/nXD34PuVfXM/oar3.jpg",
    blocos: [
      {
        titulo: "UM TREINAMENTO FEITO PARA O SEU OBJETIVO",
        itens: [
          ["Conteúdo personalizado", "O treinamento é desenvolvido de acordo com o seu objetivo, nível de conhecimento e técnicas que deseja aprender ou aperfeiçoar."],
          ["Carga horária personalizada", "A duração do treinamento é definida de acordo com o conteúdo e as necessidades de cada projeto."],
          ["Treinamento individual ou para pequenos grupos", "Uma experiência mais exclusiva, com acompanhamento próximo e treinamento direcionado às necessidades dos participantes."],
          ["Do básico às técnicas avançadas", "O conteúdo pode abordar fundamentos da profissão, coquetelaria, desenvolvimento de drinks, mixologia e técnicas específicas de acordo com o objetivo do treinamento."],
          ["Treinamentos personalizados para empresas", "Também desenvolvemos treinamentos para bares, restaurantes, buffets e empresas que desejam capacitar suas equipes e padronizar técnicas e processos."],
        ],
      },
      {
        titulo: "MATERIAIS E FERRAMENTAS INCLUÍDOS",
        itens: [
          ["Utensílios e equipamentos de bar", "Todos os utensílios e equipamentos necessários para a realização das atividades práticas são disponibilizados durante o treinamento."],
          ["Bebidas e ingredientes utilizados nas aulas", "Destilados, licores, frutas, insumos e demais ingredientes necessários para os preparos definidos no treinamento estão incluídos."],
          ["Materiais necessários para as atividades práticas", "A estrutura e os materiais utilizados durante o treinamento são definidos de acordo com o conteúdo personalizado de cada formação."],
          ["Treinamentos realizados fora da LuxBar", "Para treinamentos realizados em empresas ou outros locais, condições de deslocamento, logística e eventuais necessidades adicionais são definidas previamente na proposta."],
        ],
      },
    ],
    ctaTitulo: "Pronto para fazer um treinamento desenvolvido para o seu objetivo?",
    ctaTexto: [
      "Fale com a nossa equipe pelo WhatsApp para montar um treinamento personalizado de acordo com o seu objetivo, nível de conhecimento e disponibilidade. Vamos entender o que você precisa e tirar suas dúvidas sobre o treinamento.",
    ],
    waMsg:
      "Olá! Tenho interesse no Curso Particular de Bartender e gostaria de receber mais informações.",
  },
  {
    id: "working-flair",
    card: `${UP}/2026/09/Imagem-do-ChatGPT-25-de-set.-de-2026-21_38_34.png`,
    titulo: "CURSO DE WORKING FLAIR",
    subtitulo: "TÉCNICAS DE FLAIR BARTENDING",
    descricao:
      "Treinamento prático de Working Flair para bartenders que desejam desenvolver movimentos funcionais com garrafas e utensílios de bar, incorporando técnica, agilidade e estilo à rotina de trabalho.",
    video: "omttiD_19oU",
    blocos: [
      {
        titulo: "O QUE VOU APRENDER",
        itens: [
          ["Dosagem e Free Pour", "Dosagem, contagem com o dosador, dosagem livre (free pour) e manuseio correto de dosadores e bicos dosadores."],
          ["Cortes, servidas e técnicas de serviço", "Aprenda cortes, servidas e diferentes formas elegantes e funcionais de servir bebidas durante o trabalho."],
          ["Flair funcional e Working Flair", "Desenvolva técnicas de Working Flair aplicáveis à rotina profissional do bartender, incorporando movimentos ao serviço de forma funcional."],
          ["Postura, condução e floreio", "Trabalhe postura, condução e floreios para desenvolver maior controle, naturalidade e apresentação durante a execução dos movimentos."],
          ["Contato, arremessos e equilíbrio", "Pratique técnicas de contato, arremessos e equilíbrio utilizadas no Working Flair, desenvolvendo coordenação e domínio dos movimentos."],
          ["Produção de coquetéis com Working Flair", "Aprenda os processos de preparo de coquetéis batidos, mexidos e montados e como encaixar os movimentos de flair durante a produção dos drinks."],
          ["Movimentos podem ser gravados para treino", "Durante o treinamento, os movimentos realizados pelo aluno poderão ser gravados com o próprio celular para continuar praticando após a conclusão do curso."],
        ],
      },
      {
        titulo: "COMO FUNCIONA O CURSO",
        itens: [
          ["12 horas de treinamento prático", "O curso é realizado em 2 dias de treinamento, com 6 horas de aula por dia."],
          ["Treinamento focado na prática", "As técnicas e movimentos são desenvolvidos na prática durante as aulas, permitindo que o aluno treine e aperfeiçoe cada execução."],
          ["Aplicação profissional", "O treinamento é voltado para a aplicação do Working Flair na rotina do bartender, integrando os movimentos ao preparo e serviço dos coquetéis."],
        ],
      },
      {
        titulo: "MATERIAIS E FERRAMENTAS INCLUÍDOS",
        itens: [
          ["Materiais e equipamentos para o treinamento", "Todos os materiais e equipamentos necessários para a realização das atividades práticas são disponibilizados durante o curso."],
          ["Gravação das aulas práticas", "Durante o treinamento, as técnicas e os movimentos são gravados diretamente no celular do aluno, permitindo rever o conteúdo e continuar praticando após o curso."],
          ["Certificado em português e inglês", "Certificação bilíngue para comprovação da formação no Brasil e no exterior."],
        ],
      },
    ],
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

function LandingCursos() { const formRef = useRef<HTMLDivElement | null>(null); const conversaoContatoDisparada = useRef(false); useEffect(() => { const el = formRef.current; if (!el || typeof MutationObserver === "undefined") return; const verificarSucessoForm = () => { if (conversaoContatoDisparada.current) return; if (el.textContent?.includes("Recebido,")) { conversaoContatoDisparada.current = true; dispararConversaoContatoSite(); } }; verificarSucessoForm(); const observer = new MutationObserver(verificarSucessoForm); observer.observe(el, { childList: true, subtree: true, characterData: true }); return () => observer.disconnect(); }, []);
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
              <BotaoWhats href={WA_GERAL}>Tire suas dúvidas</BotaoWhats>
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
