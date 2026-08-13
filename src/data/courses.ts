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
  external?: { label: string; note: string };
  imageRatio: string;
};

const commonIncluded = [
  "Apostila digital com receitas e técnicas",
  "Bebidas, insumos, frutas e utensílios utilizados nas aulas práticas",
  "Degustação dos coquetéis preparados em aula",
  "Certificado de conclusão",
  "Acesso ao grupo de WhatsApp de alunos",
  "Divulgação de oportunidades de trabalho fixo e freelancer recebidas pela escola",
];

const commonFaq = [
  {
    q: "Preciso ter experiência anterior?",
    a: "Não. Os cursos de entrada da LuxBar são estruturados para quem está começando do zero, com fundamentos teóricos e prática desde a primeira aula.",
  },
  {
    q: "As aulas são práticas?",
    a: "Sim. A metodologia une teoria e prática: você executa as técnicas, prepara e degusta os coquetéis trabalhados em cada aula.",
  },
  {
    q: "O certificado é reconhecido no exterior?",
    a: "A LuxBar emite certificado de conclusão em português e, conforme o curso, também em inglês. [DETALHAMENTO A DEFINIR COM O CLIENTE]",
  },
  {
    q: "Como faço a matrícula?",
    a: "Fale com a equipe pelo WhatsApp ou envie o formulário de contato. Confirmamos disponibilidade de vagas, datas e formas de pagamento.",
  },
];

const tbdClass: UpcomingClass = {
  dates: "[DATA A DEFINIR]",
  period: "[PERÍODO A DEFINIR]",
  hours: "[HORÁRIO A DEFINIR]",
  seats: "[VAGAS A DEFINIR]",
  location: "Tatuapé — São Paulo/SP",
  status: "a-definir",
};

export const courses: Course[] = [
  {
    slug: "bartender-profissional-iniciante",
    title: "Bartender Profissional Iniciante",
    subtitle: "A formação de entrada para quem quer atuar como bartender",
    modality: "Presencial",
    duration: "15 horas — 5 dias",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "Formação de entrada com teoria e prática para começar a atuar em bares, restaurantes, hotéis e eventos.",
    mainBenefit: "Do zero à primeira atuação profissional em 5 dias",
    description: [
      "O curso Bartender Profissional Iniciante reúne os fundamentos necessários para atuar atrás do balcão: organização de bar, equipamentos, grupos de bebidas, técnicas de preparo e execução de coquetéis clássicos, contemporâneos e sem álcool.",
      "São 15 horas divididas em cinco dias, em turmas exclusivas e reduzidas, com teoria aplicada e prática em todas as aulas.",
    ],
    targetAudience: [
      {
        title: "Quem quer começar do zero",
        text: "Não exige experiência anterior. O conteúdo parte dos fundamentos da profissão.",
      },
      {
        title: "Quem busca uma nova profissão",
        text: "Para quem pretende atuar em bares, restaurantes, hotéis, eventos ou como freelancer.",
      },
      {
        title: "Quem quer trabalhar fora do país",
        text: "Formação com certificado e vocabulário técnico aplicáveis a oportunidades internacionais.",
      },
    ],
    learningOutcomes: [
      "História da coquetelaria e a profissão de bartender",
      "Áreas de atuação e mercado de trabalho",
      "Equipamentos, copos e taças e suas aplicações",
      "Ficha técnica e checklist de operação de bar",
      "Grupos de bebidas e suas características",
      "Técnicas de bartending e dosagem",
      "Coquetéis clássicos, contemporâneos e sem álcool",
      "Degustação e análise sensorial",
    ],
    contentModules: [
      {
        label: "Dia 01",
        title: "Fundamentos e profissão",
        topics: [
          "História da coquetelaria",
          "A profissão bartender",
          "Áreas de atuação",
          "Postura e atendimento",
        ],
      },
      {
        label: "Dia 02",
        title: "Bar, equipamentos e organização",
        topics: ["Equipamentos", "Copos e taças", "Ficha técnica", "Checklist de bar"],
      },
      {
        label: "Dia 03",
        title: "Bebidas e técnicas",
        topics: [
          "Grupos de bebidas",
          "Técnicas de bartending",
          "Dosagem e proporções",
          "Prática dirigida",
        ],
      },
      {
        label: "Dia 04",
        title: "Coquetéis clássicos e contemporâneos",
        topics: [
          "Coquetéis clássicos",
          "Coquetéis contemporâneos",
          "Coquetéis sem álcool",
          "Prática de preparo",
        ],
      },
      {
        label: "Dia 05",
        title: "Degustação e fechamento",
        topics: [
          "Degustação",
          "Análise sensorial",
          "Avaliação prática",
          "Entrega de certificado",
        ],
      },
    ],
    howItWorks: [
      "Turmas exclusivas e reduzidas, com acompanhamento próximo do professor",
      "Aulas presenciais no espaço da LuxBar, no Tatuapé",
      "Teoria aplicada seguida de prática em bancada em todos os encontros",
      "Material, bebidas e utensílios fornecidos pela escola",
    ],
    includedItems: commonIncluded,
    certification: "Certificado de conclusão emitido pela LuxBar ao final do curso.",
    upcomingClasses: [tbdClass],
    price: "[INVESTIMENTO A DEFINIR]",
    paymentOptions: [
      "[FORMAS DE PAGAMENTO A DEFINIR]",
      "Condições e parcelamento confirmados no atendimento",
    ],
    faq: commonFaq,
    imageRatio: "16 / 9",
  },
  {
    slug: "bartender-intensivo",
    title: "Bartender Intensivo",
    subtitle: "Formação concentrada para entrar no mercado rapidamente",
    modality: "Presencial",
    duration: "[CARGA_HORARIA A DEFINIR]",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "Formação intensiva para quem precisa aprender o essencial da profissão em pouco tempo.",
    mainBenefit: "Conteúdo essencial da profissão em formato concentrado",
    description: [
      "O Bartender Intensivo concentra os fundamentos da profissão em um formato reduzido, voltado para quem precisa iniciar rapidamente ou não tem disponibilidade para uma formação mais longa.",
      "O curso atende também entusiastas que querem uma imersão prática no universo dos drinks.",
    ],
    targetAudience: [
      {
        title: "Iniciantes com pouco tempo",
        text: "Para quem quer entrar no mercado com uma formação rápida e prática.",
      },
      {
        title: "Entusiastas",
        text: "Para quem quer uma imersão consistente em coquetelaria sem cursar uma formação longa.",
      },
    ],
    learningOutcomes: [
      "Fundamentos da profissão bartender",
      "Equipamentos e copos utilizados no bar",
      "Técnicas de preparo e dosagem",
      "Coquetéis clássicos e contemporâneos",
      "Degustação e análise sensorial",
    ],
    contentModules: [
      {
        label: "Módulo 01",
        title: "Teoria aplicada",
        topics: ["A profissão bartender", "Equipamentos", "Copos e taças", "Grupos de bebidas"],
      },
      {
        label: "Módulo 02",
        title: "Prática",
        topics: [
          "Técnicas de preparo",
          "Coquetéis clássicos",
          "Coquetéis contemporâneos",
          "Prática em bancada",
        ],
      },
      {
        label: "Módulo 03",
        title: "Degustação",
        topics: ["Degustação", "Análise sensorial", "Fechamento e certificado"],
      },
    ],
    howItWorks: [
      "Formato intensivo, presencial, com turmas reduzidas",
      "Teoria e prática integradas em cada encontro",
      "Carga horária, horário e datas confirmados a cada turma",
    ],
    includedItems: commonIncluded,
    certification: "Certificado de conclusão emitido pela LuxBar ao final do curso.",
    upcomingClasses: [tbdClass],
    price: "[INVESTIMENTO A DEFINIR]",
    paymentOptions: ["[FORMAS DE PAGAMENTO A DEFINIR]"],
    faq: commonFaq,
    imageRatio: "16 / 9",
  },
  {
    slug: "coquetelaria-e-mixologia",
    title: "Coquetelaria e Mixologia",
    subtitle: "A formação mais completa da LuxBar",
    modality: "Presencial",
    duration: "40 horas — 10 dias",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "40 horas de formação aprofundada: da operação de bar à mixologia molecular e criação de cartas.",
    mainBenefit: "Formação completa, da operação de bar à criação autoral",
    description: [
      "O curso de Coquetelaria e Mixologia é a formação mais completa da LuxBar: 40 horas distribuídas em 10 dias, unindo operação profissional de bar, técnicas clássicas, produção de insumos e mixologia molecular.",
      "Além da execução, o curso trabalha criação de cartas de drinks, precificação e desenvolvimento de coquetéis autorais — conhecimentos essenciais para quem quer se especializar ou empreender.",
    ],
    targetAudience: [
      {
        title: "Profissionais em atuação",
        text: "Para quem já trabalha na área e busca aprofundamento técnico e atualização.",
      },
      {
        title: "Quem quer empreender",
        text: "Para quem vai abrir um bar e precisa dominar carta, custos e precificação.",
      },
      {
        title: "Iniciantes que querem profundidade",
        text: "Para quem prefere começar por uma formação longa e completa.",
      },
    ],
    learningOutcomes: [
      "Operação e gestão de bar, brigada e estoque",
      "Normas e boas práticas (ANVISA)",
      "Técnicas de dosagem e preparo",
      "Coquetéis clássicos, contemporâneos, nacionais e sem álcool",
      "Produção de licores artesanais, xaropes, bitters, tinturas e aromatizadores",
      "Mixologia molecular: clarificação, espumas, ares, gelificação e esferificação",
      "Criação de cartas, precificação e custo de drinks",
      "Desenvolvimento de coquetéis autorais",
    ],
    contentModules: [
      {
        label: "Dia 01",
        title: "Profissão e mercado",
        topics: ["A profissão bartender", "Áreas de atuação", "Brigada de bar"],
      },
      {
        label: "Dia 02",
        title: "Estrutura e equipamentos",
        topics: ["Equipamentos", "Copos e taças", "Montagem de estação"],
      },
      {
        label: "Dia 03",
        title: "Operação profissional",
        topics: ["Fichas técnicas", "Checklists", "Gerenciamento de estoque", "ANVISA"],
      },
      {
        label: "Dia 04",
        title: "Bebidas e dosagem",
        topics: ["Grupos de bebidas", "Técnicas de dosagem", "Prática dirigida"],
      },
      {
        label: "Dia 05",
        title: "Coquetéis clássicos",
        topics: ["Clássicos essenciais", "Execução e padronização"],
      },
      {
        label: "Dia 06",
        title: "Contemporâneos e nacionais",
        topics: ["Coquetéis contemporâneos", "Coquetéis nacionais", "Coquetéis sem álcool"],
      },
      {
        label: "Dia 07",
        title: "Produção de insumos",
        topics: ["Licores artesanais", "Xaropes", "Bitters", "Tinturas", "Aromatizadores"],
      },
      {
        label: "Dia 08",
        title: "Mixologia molecular",
        topics: ["Clarificação", "Espumas", "Ares", "Gelificação", "Esferificação"],
      },
      {
        label: "Dia 09",
        title: "Carta e custos",
        topics: ["Criação de cartas", "Precificação", "Custo de drinks"],
      },
      {
        label: "Dia 10",
        title: "Autoral e avaliação",
        topics: [
          "Criação de coquetéis autorais",
          "Apresentação",
          "Degustação e análise sensorial",
        ],
      },
    ],
    howItWorks: [
      "10 encontros presenciais, 40 horas no total",
      "Turmas reduzidas com prática em todas as aulas",
      "Projeto final com criação de coquetéis autorais",
    ],
    includedItems: commonIncluded,
    certification:
      "Certificado de conclusão emitido pela LuxBar. Emissão em inglês conforme o curso.",
    upcomingClasses: [tbdClass],
    price: "[INVESTIMENTO A DEFINIR]",
    paymentOptions: ["[FORMAS DE PAGAMENTO A DEFINIR]"],
    faq: commonFaq,
    imageRatio: "16 / 9",
  },
  {
    slug: "working-flair",
    title: "Working Flair",
    subtitle: "Técnica, ritmo e performance atrás do balcão",
    modality: "Presencial / Particular",
    duration: "12 horas",
    location: "Tatuapé — São Paulo/SP",
    shortDescription:
      "Curso prático e particular de Working Flair: equilíbrio, arremessos, free pour e formas de servir.",
    mainBenefit: "Performance aplicada ao serviço real de bar",
    description: [
      "O Working Flair trabalha os movimentos aplicados ao serviço: manipulação de garrafas e coqueteleiras com ritmo, precisão e segurança, sem perder a eficiência da operação.",
      "O curso é prático e conduzido em formato particular, com 12 horas de treinamento.",
    ],
    targetAudience: [
      {
        title: "Bartenders em atuação",
        text: "Para quem quer agregar performance e diferenciação ao serviço.",
      },
      {
        title: "Alunos formados",
        text: "Para quem concluiu uma formação e quer especialização prática.",
      },
    ],
    learningOutcomes: [
      "Técnicas de flair aplicadas ao serviço",
      "Equilíbrio e controle de garrafas",
      "Arremessos com segurança",
      "Manipulação de coqueteleiras e utensílios",
      "Dosagem e free pour com bicos dosadores",
      "Cortes e formas de servir",
    ],
    contentModules: [
      {
        label: "Módulo 01",
        title: "Base e equilíbrio",
        topics: ["Postura", "Equilíbrio", "Controle de garrafas"],
      },
      {
        label: "Módulo 02",
        title: "Movimentos e arremessos",
        topics: ["Arremessos", "Coqueteleiras", "Utensílios"],
      },
      {
        label: "Módulo 03",
        title: "Serviço",
        topics: ["Free pour", "Bicos dosadores", "Dosagem", "Cortes e formas de servir"],
      },
    ],
    howItWorks: [
      "Formato particular, com agenda combinada diretamente com a escola",
      "12 horas de treinamento prático",
      "Foco em execução segura e aplicável ao dia a dia do bar",
    ],
    includedItems: [
      "Utensílios e materiais utilizados no treinamento",
      "Acompanhamento individual do professor",
      "Certificado de conclusão",
      "Acesso ao grupo de WhatsApp de alunos",
    ],
    certification: "Certificado de conclusão emitido pela LuxBar.",
    upcomingClasses: [
      { ...tbdClass, dates: "Agenda particular", period: "A combinar", hours: "12 horas" },
    ],
    price: "[INVESTIMENTO A DEFINIR]",
    paymentOptions: ["[FORMAS DE PAGAMENTO A DEFINIR]"],
    faq: commonFaq,
    imageRatio: "16 / 9",
  },
  {
    slug: "bartender-profissional-online",
    title: "Bartender Profissional Online",
    subtitle: "Formação a distância, no seu ritmo",
    modality: "Online",
    duration: "[CARGA_HORARIA A DEFINIR]",
    location: "Online — de qualquer lugar",
    shortDescription:
      "Formação online para quem quer aprender os fundamentos da profissão sem depender de deslocamento.",
    mainBenefit: "Estude de qualquer lugar, no seu tempo",
    description: [
      "O Bartender Profissional Online leva os fundamentos da formação LuxBar para quem não pode frequentar as aulas presenciais.",
      "O conteúdo cobre a base da profissão, equipamentos, grupos de bebidas, técnicas de preparo e coquetéis essenciais. [DETALHAMENTO DO CONTEÚDO A DEFINIR COM O CLIENTE]",
    ],
    targetAudience: [
      {
        title: "Quem mora fora de São Paulo",
        text: "Para quem quer a formação LuxBar sem depender de deslocamento.",
      },
      {
        title: "Quem tem agenda irregular",
        text: "Para quem precisa estudar em horários flexíveis.",
      },
    ],
    learningOutcomes: [
      "Fundamentos da profissão bartender",
      "Equipamentos e utensílios",
      "Grupos de bebidas",
      "Técnicas de preparo",
      "Coquetéis essenciais",
    ],
    contentModules: [
      {
        label: "Módulo 01",
        title: "Fundamentos",
        topics: ["A profissão bartender", "Mercado e áreas de atuação"],
      },
      {
        label: "Módulo 02",
        title: "Bar e bebidas",
        topics: ["Equipamentos", "Copos e taças", "Grupos de bebidas"],
      },
      {
        label: "Módulo 03",
        title: "Técnicas e coquetéis",
        topics: ["Técnicas de preparo", "Coquetéis clássicos", "Coquetéis contemporâneos"],
      },
    ],
    howItWorks: [
      "Aulas online, acessíveis de qualquer lugar",
      "Estudo no seu próprio ritmo",
      "Acesso e plataforma confirmados no momento da inscrição",
    ],
    includedItems: [
      "Aulas online",
      "Material de apoio digital",
      "Certificado de conclusão",
      "[DEMAIS ITENS A DEFINIR]",
    ],
    certification: "Certificado de conclusão emitido pela LuxBar.",
    upcomingClasses: [
      { ...tbdClass, dates: "Inscrições abertas", period: "Online", hours: "No seu ritmo", location: "Online", seats: "Sem limite de vagas" },
    ],
    price: "[INVESTIMENTO A DEFINIR]",
    paymentOptions: ["[FORMAS DE PAGAMENTO A DEFINIR]"],
    faq: commonFaq,
    external: {
      label: "Plataforma de inscrição",
      note: "A compra do curso online é concluída em plataforma externa. [LINK A DEFINIR]",
    },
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
    note: "Formação de entrada, presencial, com teoria e prática em 5 dias.",
  },
  {
    goal: "Quero uma formação intensiva",
    slug: "bartender-intensivo",
    note: "Conteúdo essencial da profissão em formato concentrado.",
  },
  {
    goal: "Quero estudar online",
    slug: "bartender-profissional-online",
    note: "Formação a distância, sem depender de deslocamento.",
  },
  {
    goal: "Quero me aprofundar em coquetelaria e mixologia",
    slug: "coquetelaria-e-mixologia",
    note: "40 horas: operação, mixologia molecular, carta e precificação.",
  },
  {
    goal: "Quero dominar Working Flair",
    slug: "working-flair",
    note: "Treinamento prático e particular de 12 horas.",
  },
  {
    goal: "Quero aprender por hobby",
    slug: "bartender-intensivo",
    note: "Imersão prática no universo dos drinks, sem foco em carreira.",
  },
];