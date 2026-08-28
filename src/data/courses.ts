import { stockPhotos, type LuxPhoto } from "./photos";

export type UpcomingClass = {
  dates: string;
  period: string;
  hours: string;
  seats: string;
  location: string;
  status: "aberta" | "ultimas-vagas" | "a-definir";
};

export type CourseModule = {
  label: string;
  title: string;
  topics: string[];
};

export type Course = {
  slug: string;
  title: string;
  subtitle: string;
  modality: string;
  duration: string;
  location: string;
  shortDescription: string;
  mainBenefit: string;
  description: string[];
  targetAudience: { title: string; text: string }[];
  learningOutcomes: string[];
  contentModules: CourseModule[];
  howItWorks: string[];
  includedItems: string[];
  certification: string;
  upcomingClasses: UpcomingClass[];
  price: string;
  paymentOptions: string[];
  faq: { q: string; a: string }[];
  external?: { label: string; note: string; url?: string };
  image: LuxPhoto;
  imageRatio: string;
};

const ADDRESS = "Rua Martim Soares, 135 — Tatuapé, São Paulo/SP";

const commonIncluded = [
  "Todas as bebidas, utensílios de bar, insumos e frutas utilizados durante o curso",
  "Apostila digital com mais de 70 receitas de coquetéis",
  "Preparação e degustação de todos os coquetéis ensinados",
  "Certificado de conclusão em português/inglês",
  "Participação no grupo de WhatsApp com divulgação de vagas de trabalho",
];

const commonFaq = [
  {
    q: "Esse curso é para mim?",
    a: "Se você quer iniciar ou se desenvolver na carreira de bartender, dentro ou fora do Brasil, sim. Os cursos capacitam para atuar em eventos, baladas, cruzeiros, hotéis, bares e restaurantes.",
  },
  {
    q: "Preciso ter experiência anterior?",
    a: "Não. Os cursos de entrada da LuxBar são estruturados para quem está começando do zero, com fundamentos teóricos e prática desde a primeira aula.",
  },
  {
    q: "O que vou aprender?",
    a: "As principais técnicas de preparo dos drinks clássicos catalogados pela IBA — International Bartender Association, técnicas de degustação, organização do bar segundo as normas da ANVISA e o desenvolvimento de coquetéis autorais.",
  },
  {
    q: "As turmas são grandes?",
    a: "Não. As turmas são exclusivas, com até 15 alunos, para garantir prática e acompanhamento individual.",
  },
  {
    q: "Vocês indicam para trabalhos após o curso?",
    a: "Sim. Temos um grupo de alunos no WhatsApp para troca de experiências e divulgação das vagas fixas e freelancer que recebemos semanalmente. Muitos ex-alunos conseguiram o primeiro trabalho de bartender por lá.",
  },
  {
    q: "Quanto custa e como faço a matrícula?",
    a: "Trabalhamos com o melhor custo-benefício do mercado e formas de pagamento facilitadas. Fale com a equipe pelo WhatsApp para confirmar valores, vagas e datas da próxima turma.",
  },
];

const priceCta = "Consulte valores e condições";
const paymentOptions = [
  "Formas de pagamento facilitadas",
  "Valores, parcelamento e disponibilidade confirmados no atendimento",
];

export const courses: Course[] = [
  {
    slug: "bartender-profissional-iniciante",
    title: "Bartender Profissional Iniciante",
    subtitle: "A porta de entrada para quem quer iniciar a carreira",
    modality: "Presencial",
    duration: "15 horas — 5 dias corridos",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "15 horas em 5 dias corridos, manhã ou noite, com teoria e prática para atuar em bares, restaurantes, hotéis, cruzeiros e eventos.",
    mainBenefit: "Capacitação técnica completa para atuar como bartender em 5 dias",
    description: [
      "O curso Iniciante de Bartender Profissional é a porta de entrada para quem deseja iniciar uma carreira nesta área. O objetivo é capacitar tecnicamente o aluno para executar todas as funções de um bartender profissional, tanto em restaurantes como em bares, hotéis, cruzeiros e eventos — inclusive para quem pretende trabalhar fora do país.",
      "São 15 horas ministradas em cinco dias corridos, no período da manhã ou da noite. A programação inclui teoria — da história da coquetelaria à abertura e fechamento do bar — e prática, da degustação de bebidas puras ao preparo dos coquetéis com técnicas clássicas e modernas.",
    ],
    targetAudience: [
      {
        title: "Quem quer começar do zero",
        text: "Não exige experiência anterior. O conteúdo parte dos fundamentos da profissão.",
      },
      {
        title: "Quem busca uma nova profissão",
        text: "Para quem pretende atuar em bares, restaurantes, hotéis, cruzeiros, eventos ou como freelancer.",
      },
      {
        title: "Quem quer trabalhar fora do país",
        text: "Certificado em português/inglês e vocabulário técnico aplicáveis a oportunidades internacionais.",
      },
    ],
    learningOutcomes: [
      "Mercado de alimentos e bebidas: conceitos e tendências",
      "História da coquetelaria e as atribuições do bartender",
      "Hierarquia da brigada de bar e escolas mundiais de coquetelaria",
      "Equipamentos de bar, copos e taças e seu manuseio correto",
      "Ficha técnica de drinks, checklist de bar e padronização de receitas",
      "Grupos de bebidas e técnicas de conversão de dosagem",
      "Coquetéis batidos, mexidos e montados — clássicos, contemporâneos e sem álcool",
      "Preparo de xaropes e degustação com análise sensorial",
    ],
    contentModules: [
      {
        label: "Dia 01",
        title: "Mercado, história e a profissão",
        topics: [
          "Apresentação da turma e início do curso",
          "Introdução ao mercado de alimentos e bebidas: conceitos e tendências",
          "História da coquetelaria: como tudo começou",
          "O bartender: principais atribuições e áreas de atuação",
          "Padronização de receitas e carta de drinks",
          "Classificação, finalidade e modalidade dos coquetéis",
          "Os coquetéis modernos mais preparados da atualidade",
        ],
      },
      {
        label: "Dia 02",
        title: "Brigada de bar, equipamentos e bebidas",
        topics: [
          "Hierarquia da brigada de bar: chefe de bar, bartender e barback",
          "Escolas mundiais de coquetelaria",
          "Equipamentos de bar e manuseio correto dos utensílios",
          "Nomenclatura dos principais copos e taças",
          "Criação e desenvolvimento de ficha técnica de drinks",
          "Criação de checklist de bar",
          "Grupos de bebidas: fermentadas, destiladas e compostas",
          "Técnicas de conversão de dosagem",
        ],
      },
      {
        label: "Dia 03",
        title: "Técnicas de bartending e coquetéis clássicos",
        topics: [
          "Técnica de bartending",
          "Principais técnicas de preparo dos coquetéis clássicos",
          "Produção de coquetéis batidos, mexidos e montados",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 04",
        title: "Contemporâneos e clássicos nacionais",
        topics: [
          "Técnica de bartending",
          "Técnicas modernas e produção de coquetéis contemporâneos",
          "Clássicos nacionais",
          "Produção de coquetéis batidos, mexidos e montados",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 05",
        title: "Aprimoramento, sem álcool e certificação",
        topics: [
          "Aprimoramento das técnicas dos clássicos e contemporâneos mais populares",
          "Produção de coquetéis sem álcool e soft drinks",
          "Método de preparo de xarope de açúcar e de gengibre",
          "Degustação e análise sensorial",
          "Entrega dos certificados e encerramento",
        ],
      },
    ],
    howItWorks: [
      "Turma exclusiva com até 15 alunos e acompanhamento próximo do professor",
      "Cinco dias corridos, de 2ª a 6ª feira, no período da manhã ou da noite",
      `Aulas presenciais na ${ADDRESS}`,
      "Teoria aplicada seguida de prática em bancada em todos os encontros",
    ],
    includedItems: commonIncluded,
    certification:
      "Certificado de conclusão emitido pela LuxBar, em português/inglês, entregue no último dia de aula.",
    upcomingClasses: [
      {
        dates: "23 a 27 de fevereiro de 2026",
        period: "2ª a 6ª feira",
        hours: "Manhã: 09h às 12h ou Noite: 19h às 22h",
        seats: "Até 15 alunos",
        location: "Tatuapé — São Paulo/SP",
        status: "aberta",
      },
    ],
    price: priceCta,
    paymentOptions,
    faq: commonFaq,
    image: stockPhotos.cursoIniciante,
    imageRatio: "16 / 9",
  },
  {
    slug: "bartender-intensivo",
    title: "Bartender Intensivo",
    subtitle: "Formação concentrada em um único sábado",
    modality: "Presencial",
    duration: "8 horas — 1 sábado",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "Curso intensivo aos sábados, das 09h às 18h, para quem quer iniciar rápido na área de eventos, bares, hotéis e cruzeiros.",
    mainBenefit: "O essencial da profissão em um único dia de imersão",
    description: [
      "O curso Intensivo de Bartender Profissional é ideal para quem deseja iniciar uma carreira rápida na área de eventos, bares, hotéis e cruzeiros, e também para entusiastas da coquetelaria.",
      "Também é uma ótima opção para grupos de amigos que querem uma experiência exclusiva, com data e hora pré-agendadas, unindo lazer, descontração e conhecimento regado a bons drinks.",
      "São 8 horas de curso, ministradas intensivamente aos sábados, das 09h às 18h, com 1 hora de intervalo. A programação inclui teoria — da história da coquetelaria à abertura e fechamento do bar — e prática, com degustação de bebidas puras e preparo de coquetéis com técnicas clássicas e modernas.",
    ],
    targetAudience: [
      {
        title: "Iniciantes com pouco tempo",
        text: "Para quem quer entrar no mercado com uma formação rápida, prática e em um único dia.",
      },
      {
        title: "Entusiastas da coquetelaria",
        text: "Para quem quer uma imersão consistente em drinks sem cursar uma formação longa.",
      },
      {
        title: "Grupos de amigos",
        text: "Experiência exclusiva, com data e horário pré-agendados, para grupos fechados.",
      },
    ],
    learningOutcomes: [
      "As atribuições do bartender e a hierarquia da brigada de bar",
      "Coquetéis clássicos e modernos mais preparados da atualidade",
      "Equipamentos de bar, copos e taças",
      "Técnicas de preparo, dosagem e mise en place",
      "Abertura e fechamento do bar",
      "Degustação de bebidas puras e análise sensorial",
    ],
    contentModules: [
      {
        label: "Manhã",
        title: "Teoria aplicada",
        topics: [
          "Apresentação da turma e início do curso",
          "O bartender: principais atribuições e áreas de atuação",
          "Hierarquia da brigada de bar: chefe de bar, bartender e barback",
          "Coquetéis clássicos e modernos mais preparados da atualidade",
          "Equipamentos de bar, copos e taças",
        ],
      },
      {
        label: "Tarde",
        title: "Prática em bancada",
        topics: [
          "Mise en place e dosagem",
          "Técnicas de preparo: batidos, mexidos e montados",
          "Preparo de coquetéis clássicos e contemporâneos",
          "Abertura e fechamento do bar",
        ],
      },
      {
        label: "Encerramento",
        title: "Degustação e certificado",
        topics: [
          "Degustação de bebidas puras",
          "Degustação dos coquetéis preparados e análise sensorial",
          "Entrega dos certificados",
        ],
      },
    ],
    howItWorks: [
      "Sábado, das 09h às 18h, com 1 hora de intervalo",
      "Turma exclusiva com até 15 alunos",
      `Aulas presenciais na ${ADDRESS}`,
      "Formato também disponível para grupos fechados, com data pré-agendada",
    ],
    includedItems: commonIncluded,
    certification: "Certificado de conclusão emitido pela LuxBar em português/inglês.",
    upcomingClasses: [
      {
        dates: "25 de abril de 2026",
        period: "Sábado",
        hours: "09h às 18h (1 hora de intervalo)",
        seats: "Até 15 alunos",
        location: "Tatuapé — São Paulo/SP",
        status: "aberta",
      },
    ],
    price: priceCta,
    paymentOptions,
    faq: commonFaq,
    image: stockPhotos.cursoIntensivo,
    imageRatio: "16 / 9",
  },
  {
    slug: "coquetelaria-e-mixologia",
    title: "Coquetelaria e Mixologia",
    subtitle: "Formação de Bartender — a mais completa do mercado",
    modality: "Presencial",
    duration: "40 horas — 10 dias úteis",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "40 horas em 10 dias úteis: operação de bar, licores e bitters artesanais, mixologia molecular, criação de carta e precificação.",
    mainBenefit: "Da operação de bar à criação autoral e ao empreendimento",
    description: [
      "O curso de Coquetelaria e Mixologia — Formação de Bartender é o mais completo do mercado. É direcionado tanto para quem deseja iniciar uma carreira como bartender quanto para quem quer se aperfeiçoar ou empreender nesse segmento.",
      "Com carga horária de 40 horas, é ministrado ao longo de dez dias úteis, no período da manhã ou da noite. A programação inclui a parte teórica, com tudo relacionado à profissão, e a prática de como aplicar a mixologia no dia a dia do bar.",
      "O curso ensina ainda a criar suas próprias bebidas — licores, xaropes e bitters —, a desenvolver a própria carta de drinks com precificação, e a dominar as principais técnicas de mixologia molecular.",
    ],
    targetAudience: [
      {
        title: "Profissionais em atuação",
        text: "Para quem já trabalha na área e busca aprofundamento técnico e atualização.",
      },
      {
        title: "Quem quer empreender",
        text: "Para quem vai abrir um bar ou produzir bebidas autorais e precisa dominar carta, custos e precificação.",
      },
      {
        title: "Iniciantes que querem profundidade",
        text: "Para quem prefere começar por uma formação longa e completa.",
      },
    ],
    learningOutcomes: [
      "Operação e gestão de bar, brigada, checklists e controle de estoque",
      "ANVISA: cuidados sanitários, limpeza e organização do bar",
      "Grupos de bebidas e técnicas de conversão de dosagem",
      "Coquetéis clássicos, contemporâneos, nacionais e sem álcool",
      "Produção de licores artesanais, xaropes, tinturas, bitters e aromatizadores",
      "Mixologia molecular: clarificação, espumas, ares, gelificação e esferificação",
      "Criação de carta de drinks, cálculo de custo e precificação",
      "Brainstorming e criação de coquetéis autorais",
    ],
    contentModules: [
      {
        label: "Dia 01",
        title: "Profissão, mercado e empreendedorismo",
        topics: [
          "Apresentação da turma e início do curso",
          "Introdução à coquetelaria e mixologia",
          "O bartender: atribuições e áreas de atuação",
          "A importância do bartender no setor gastronômico",
          "Oportunidades de empreendimento na profissão",
          "Classificação, modalidades e finalidades dos coquetéis",
        ],
      },
      {
        label: "Dia 02",
        title: "Brigada, fichas técnicas e estoque",
        topics: [
          "Hierarquia da brigada de bar: chefe de bar, bartender e barback",
          "Escolas mundiais de coquetelaria",
          "Como desenvolver uma ficha técnica de drinks",
          "Criação e aprovisionamento de checklists",
          "Gerenciamento e controle de estoques",
          "Equipamentos de bar, copos e taças e seu manuseio",
        ],
      },
      {
        label: "Dia 03",
        title: "ANVISA, dosagem e grupos de bebidas",
        topics: [
          "ANVISA: cuidados sanitários aplicados ao bar",
          "Pontos de atenção na limpeza e organização do bar",
          "Medindo os ingredientes do coquetel",
          "Técnicas de conversão de dosagem",
          "Grupos de bebidas: fermentadas, destiladas e compostas",
        ],
      },
      {
        label: "Dia 04",
        title: "Coquetéis clássicos",
        topics: [
          "Técnica de bartending",
          "Principais técnicas de preparo dos coquetéis clássicos",
          "Produção de coquetéis batidos, mexidos e montados",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 05",
        title: "Contemporâneos e clássicos nacionais",
        topics: [
          "Técnica de bartending",
          "Técnicas modernas e produção de coquetéis contemporâneos",
          "Clássicos nacionais",
          "Produção de coquetéis batidos, mexidos e montados",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 06",
        title: "Sem álcool e xaropes",
        topics: [
          "Aprimoramento das técnicas dos clássicos e contemporâneos mais populares",
          "Produção de coquetéis sem álcool",
          "Método de preparo do xarope de açúcar e de gengibre",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 07",
        title: "Licores artesanais e xaropes",
        topics: [
          "Produção de licores artesanais",
          "Seleção e utilização de variedades de álcool",
          "Criação de licores e xaropes tradicionais de mercado",
          "Técnicas para licores e xaropes personalizados e exclusivos",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 08",
        title: "Tinturas, bitters e aromatizadores",
        topics: [
          "Desenvolvimento de tinturas e aplicações na coquetelaria",
          "Desenvolvimento de bitters e suas aplicações",
          "Ervas, botânicos e ingredientes para bitters potáveis e não potáveis",
          "Como criar aromatizador de coquetéis",
          "Produção de bitters artesanais",
          "Degustação e análise sensorial",
        ],
      },
      {
        label: "Dia 09",
        title: "Mixologia molecular",
        topics: [
          "Introdução à mixologia molecular e a ciência por trás dos coquetéis",
          "Utensílios necessários e produtos utilizados",
          "Clarificação e produção de coquetéis clarificados",
          "Espumas e ares",
          "Gelificação e coquetéis gelificados",
          "Esferificação direta: caviar molecular",
          "Esferificação reversa: esferas alcoólicas comestíveis",
        ],
      },
      {
        label: "Dia 10",
        title: "Carta, precificação e autorais",
        topics: [
          "Como criar uma carta de drinks atrativa que impulsione as vendas",
          "Como definir preço e calcular o custo de cada drink",
          "Novas combinações para coquetéis personalizados",
          "Brainstorming de coquetéis e criação de receitas autorais",
          "Entrega dos certificados e encerramento",
        ],
      },
    ],
    howItWorks: [
      "10 dias úteis, de 2ª a 6ª feira, ao longo de duas semanas",
      "40 horas no total, no período da manhã ou da noite",
      "Turmas exclusivas com até 15 alunos e prática em todas as aulas",
      "Projeto final com criação de coquetéis autorais",
    ],
    includedItems: commonIncluded,
    certification:
      "Certificado de conclusão emitido pela LuxBar, em português/inglês, entregue no último dia de aula.",
    upcomingClasses: [
      {
        dates: "02 a 13 de março de 2026",
        period: "2ª a 6ª feira (duas semanas)",
        hours: "Manhã: 09h às 13h",
        seats: "Até 15 alunos",
        location: "Tatuapé — São Paulo/SP",
        status: "aberta",
      },
      {
        dates: "30 de março a 10 de abril de 2026",
        period: "2ª a 6ª feira (duas semanas)",
        hours: "Noite: 19h às 23h",
        seats: "Até 15 alunos",
        location: "Tatuapé — São Paulo/SP",
        status: "aberta",
      },
    ],
    price: priceCta,
    paymentOptions,
    faq: commonFaq,
    image: stockPhotos.cursoMixologia,
    imageRatio: "16 / 9",
  },
  {
    slug: "working-flair",
    title: "Working Flair",
    subtitle: "Curso prático de floreio, arremesso e equilíbrio",
    modality: "Presencial / Particular",
    duration: "12 horas",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "Curso prático e particular de 12 horas: floreio, arremesso, equilíbrio, free pour e formas elegantes de servir.",
    mainBenefit: "Flair funcional aplicado ao serviço real de bar",
    description: [
      "O curso prático de Working Flair tem como objetivo capacitar tecnicamente o aluno para atuar como bartender free style em eventos ou restaurantes e empregar todos os movimentos de working flair durante o preparo dos coquetéis.",
      "O aluno aprende as principais técnicas de floreio, arremesso e equilíbrio utilizando garrafas cheias, coqueteleiras e todos os demais utensílios do bar. São 12 horas ministradas no formato particular, sob disponibilidade de agenda.",
      "Todos os movimentos do aluno podem ser gravados com o próprio celular para que ele continue treinando em casa após a conclusão do curso.",
    ],
    targetAudience: [
      {
        title: "Bartenders em atuação",
        text: "Para quem quer agregar performance, aumentar as vendas e se diferenciar no serviço.",
      },
      {
        title: "Alunos formados",
        text: "Para quem concluiu uma formação e quer especialização prática em flair.",
      },
      {
        title: "Bartenders free style",
        text: "Para quem quer atuar em eventos e restaurantes com performance atrás do balcão.",
      },
    ],
    learningOutcomes: [
      "Dosagem, contagem com o dosador e free pour",
      "Manuseio dos dosadores e bicos dosadores",
      "Cortes e formas elegantes e simples de servir",
      "Flair funcional para destacar-se e aumentar as vendas",
      "Postura, condução, floreio, contato, arremessos e equilíbrio",
      "Como encaixar os movimentos de flair na produção dos coquetéis",
    ],
    contentModules: [
      {
        label: "Módulo 01",
        title: "Dosagem e serviço",
        topics: [
          "Dosagem e contagem com o dosador",
          "Free pour: dosagem livre",
          "Manuseio dos dosadores e bicos dosadores",
          "Cortes e servidas",
          "Formas elegantes e simples de servir em qualquer lugar",
        ],
      },
      {
        label: "Módulo 02",
        title: "Técnicas de working flair",
        topics: [
          "Flair funcional: destaque-se e aumente as vendas",
          "Postura",
          "Condução e floreio",
          "Contato",
          "Arremessos e equilíbrio",
        ],
      },
      {
        label: "Módulo 03",
        title: "Flair aplicado ao coquetel",
        topics: [
          "Processo de produção de coquetéis: batidos, mexidos e montados",
          "Como encaixar os movimentos de flair na produção dos coquetéis",
          "Gravação dos movimentos para treino em casa",
        ],
      },
    ],
    howItWorks: [
      "Formato particular, com agenda combinada diretamente com a escola",
      "12 horas de treinamento prático",
      `Aulas presenciais na ${ADDRESS}`,
      "Foco em execução segura e aplicável ao dia a dia do bar",
    ],
    includedItems: [
      "Garrafas, coqueteleiras e utensílios utilizados no treinamento",
      "Acompanhamento individual do professor",
      "Gravação dos movimentos para treino posterior",
      "Certificado de conclusão",
      "Participação no grupo de WhatsApp de alunos",
    ],
    certification: "Certificado de conclusão emitido pela LuxBar.",
    upcomingClasses: [
      {
        dates: "Agenda particular",
        period: "A combinar",
        hours: "12 horas",
        seats: "Aula individual",
        location: "Tatuapé — São Paulo/SP",
        status: "aberta",
      },
    ],
    price: priceCta,
    paymentOptions,
    faq: commonFaq,
    image: stockPhotos.cursoFlair,
    imageRatio: "16 / 9",
  },
  {
    slug: "bartender-profissional-online",
    title: "Bartender Profissional Online",
    subtitle: "Formação a distância, no seu ritmo, com mentoria ao final",
    modality: "Online",
    duration: "38 aulas — acesso no seu ritmo",
    location: "Online — de qualquer lugar",
    shortDescription:
      "Formação online completa: teoria do bar e o passo a passo em vídeo dos principais coquetéis clássicos da IBA, com mentoria ao final.",
    mainBenefit: "Estude de qualquer lugar e receba mentoria exclusiva ao concluir",
    description: [
      "O Curso Online de Bartender Profissional é a porta de entrada para quem deseja iniciar uma carreira nesta área. Capacita tecnicamente o aluno para executar todas as funções de um bartender profissional em restaurantes, bares, hotéis, cruzeiros e eventos — e também para quem está abrindo o próprio negócio ou vai trabalhar fora do país.",
      "A programação inclui teoria — da abertura e fechamento do bar a dicas para criar coquetéis autorais — e prática, com o preparo correto dos coquetéis classificados pela IBA (International Bartenders Association), utilizando técnicas clássicas e modernas.",
      "Ao concluir o curso, o aluno ganha uma mentoria com os especialistas da LuxBar: um acompanhamento exclusivo para tirar dúvidas e orientar sobre a melhor forma de atingir o seu objetivo.",
    ],
    targetAudience: [
      {
        title: "Quem mora fora de São Paulo",
        text: "Para quem quer a formação LuxBar sem depender de deslocamento.",
      },
      {
        title: "Quem tem agenda irregular",
        text: "Para quem precisa estudar em horários flexíveis e no próprio ritmo.",
      },
      {
        title: "Quem vai empreender",
        text: "Para quem está abrindo o próprio negócio e precisa dominar a base da coquetelaria.",
      },
    ],
    learningOutcomes: [
      "O bartender, escolas mundiais de coquetelaria, funções e hierarquias",
      "Brigada de bar: chefe de bar, bartender e barback",
      "A imagem do bartender e a tipologia de bares e restaurantes",
      "Bar tools: copos, taças e utensílios de bar",
      "Mise en place, dosagens e grupos de bebidas",
      "Classificação dos coquetéis, o coquetel perfeito e drink x coquetel",
      "Preparo em vídeo dos principais coquetéis clássicos da IBA",
      "Mentoria exclusiva após a conclusão do curso",
    ],
    contentModules: [
      {
        label: "Módulo 01",
        title: "Introdução ao universo do bartender",
        topics: [
          "Apresentação do curso",
          "O bartender",
          "Escolas mundiais de coquetelaria",
          "Funções e hierarquias",
          "Brigada de bar: chefe de bar, bartender e barback",
          "O bartender e a sua imagem",
        ],
      },
      {
        label: "Módulo 02",
        title: "Estrutura, bar tools e bebidas",
        topics: [
          "Copos e taças",
          "Utensílios de bar",
          "Tipologia de bares e restaurantes",
          "Mise en place",
          "Dosagens",
          "Grupos de bebidas",
        ],
      },
      {
        label: "Módulo 03",
        title: "Teoria da coquetelaria",
        topics: [
          "Classificação dos coquetéis",
          "O coquetel perfeito",
          "Drink x coquetel",
          "Avaliação final — parte teórica",
        ],
      },
      {
        label: "Módulo 04",
        title: "Prática — clássicos da IBA em vídeo",
        topics: [
          "Mise en place na prática e xarope de açúcar",
          "Caipirinha, Cosmopolitan, Piña Colada e Singapore Sling",
          "Daiquiri, Margarita, Mary Pickford e Garibaldi",
          "Whisky Sour, Vesper, Dry Martini e Negroni",
          "Old Fashioned, Americano, John Collins e Manhattan",
          "Bloody Mary, Irish Coffee, Gin & Tônica e Aperol Spritz",
          "Cuba Libre, Sex on the Beach e Xupito",
        ],
      },
      {
        label: "Módulo 05",
        title: "Mentoria",
        topics: [
          "Acompanhamento exclusivo com os especialistas da LuxBar",
          "Orientação de carreira e próximos passos",
        ],
      },
    ],
    howItWorks: [
      "38 aulas em vídeo, acessíveis de qualquer lugar",
      "Estudo no seu próprio ritmo, sem data marcada",
      "Avaliação final da parte teórica",
      "Mentoria com os especialistas da LuxBar ao concluir o curso",
    ],
    includedItems: [
      "38 aulas em vídeo (teoria e prática)",
      "Passo a passo dos principais coquetéis clássicos da IBA",
      "Material de apoio digital",
      "Mentoria exclusiva após a conclusão",
      "Certificado de conclusão",
    ],
    certification: "Certificado de conclusão emitido pela LuxBar ao final do curso online.",
    upcomingClasses: [
      {
        dates: "Inscrições abertas",
        period: "Online",
        hours: "No seu ritmo",
        seats: "Sem limite de vagas",
        location: "Online",
        status: "aberta",
      },
    ],
    price: priceCta,
    paymentOptions: [
      "Compra e pagamento pela plataforma Hotmart",
      "Parcelamento no cartão conforme as condições da plataforma",
    ],
    faq: commonFaq,
    external: {
      label: "Inscrição pela Hotmart",
      note: "A compra do curso online é concluída na plataforma Hotmart, com acesso imediato às aulas.",
      url: "https://hotmart.com/pt-br/marketplace/produtos/cursoonlinedebartenderprofissional/M28226768C",
    },
    image: stockPhotos.cursoOnline,
    imageRatio: "16 / 9",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export const courseSelectorOptions: { goal: string; slug: string; note: string }[] = [
  {
    goal: "Quero começar do zero",
    slug: "bartender-profissional-iniciante",
    note: "Formação de entrada, presencial, 15 horas em 5 dias corridos.",
  },
  {
    goal: "Quero uma formação intensiva",
    slug: "bartender-intensivo",
    note: "8 horas em um único sábado, das 09h às 18h.",
  },
  {
    goal: "Quero estudar online",
    slug: "bartender-profissional-online",
    note: "38 aulas em vídeo, no seu ritmo, com mentoria ao final.",
  },
  {
    goal: "Quero me aprofundar em coquetelaria e mixologia",
    slug: "coquetelaria-e-mixologia",
    note: "40 horas: operação, licores, mixologia molecular, carta e precificação.",
  },
  {
    goal: "Quero dominar Working Flair",
    slug: "working-flair",
    note: "Treinamento prático e particular de 12 horas.",
  },
  {
    goal: "Quero aprender por hobby",
    slug: "bartender-intensivo",
    note: "Imersão prática de um dia, ideal também para grupos de amigos.",
  },
];
