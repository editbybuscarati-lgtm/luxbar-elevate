export const site = {
  name: "LuxBar",
  fullName: "LuxBar — O Espaço do Bartender",
  instagram: "@luxbaroficial",
  instagramUrl: "https://instagram.com/luxbaroficial",
  email: "contato@luxbar.com.br",
  phoneDisplay: "(11) 96351-0952",
  phoneE164: "5511963510952",
  address: {
    street: "Rua Martim Soares, 135",
    district: "Tatuapé",
    city: "São Paulo",
    state: "SP",
  },
};

export const whatsappMessages = {
  general: "Olá! Gostaria de falar com a equipe da LuxBar.",
  home: "Olá! Vim pelo site da LuxBar e gostaria de saber mais sobre os cursos de bartender.",
  about:
    "Olá! Conheci a LuxBar pelo site e gostaria de saber mais sobre a escola e a estrutura de vocês.",
  courses:
    "Olá! Estou vendo a página de cursos da LuxBar e gostaria de ajuda para escolher o curso ideal para mim.",
  events: "Olá! Gostaria de solicitar um orçamento de bar/bartenders para meu evento.",
  consulting:
    "Olá! Gostaria de saber mais sobre a consultoria da LuxBar para o meu negócio (carta de drinks, equipe e operação).",
  testimonials:
    "Olá! Vi os depoimentos dos alunos no site da LuxBar e gostaria de saber como começar.",
  contact: "Olá! Gostaria de falar com o atendimento da LuxBar.",
  blog: "Olá! Estava lendo o blog da LuxBar e gostaria de saber mais sobre os cursos.",
  blogPost: (title: string) =>
    `Olá! Li o artigo "${title}" no blog da LuxBar e gostaria de saber mais sobre os cursos.`,
  course: (courseName: string) =>
    `Olá! Gostaria de saber mais sobre o curso ${courseName} da LuxBar (valores, datas e forma de pagamento).`,
  courseClass: (courseName: string, date: string) =>
    `Olá! Quero garantir minha vaga no curso ${courseName} — turma de ${date}. Pode me passar os detalhes?`,
};

/** Mensagem contextual do WhatsApp a partir da rota atual. */
export function whatsappMessageForPath(pathname: string) {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return whatsappMessages.home;
  if (p.startsWith("/a-luxbar")) return whatsappMessages.about;
  if (p === "/cursos") return whatsappMessages.courses;
  if (p.startsWith("/cursos/")) {
    const slug = p.split("/")[2] ?? "";
    const name = slug.replace(/-/g, " ");
    return whatsappMessages.course(name);
  }
  if (p.startsWith("/consultoria")) return whatsappMessages.consulting;
  if (p.startsWith("/eventos")) return whatsappMessages.events;
  if (p.startsWith("/depoimentos")) return whatsappMessages.testimonials;
  if (p.startsWith("/contato")) return whatsappMessages.contact;
  if (p.startsWith("/blog")) return whatsappMessages.blog;
  return whatsappMessages.general;
}

export function whatsappLink(message: string = whatsappMessages.general) {
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(message)}`;
}

/**
 * Analytics placeholders — substituir pelos IDs reais do cliente.
 * GTM_ID / GA4_ID / META_PIXEL_ID
 */
export const analyticsIds = {
  gtm: "[GTM-ID A DEFINIR]",
  ga4: "[GA4-ID A DEFINIR]",
  metaPixel: "[META-PIXEL-ID A DEFINIR]",
};

type ConversionEvent =
  | "whatsapp_click"
  | "form_submit"
  | "enroll_click"
  | "course_view";

/** Camada de eventos de conversão — pronta para GTM/GA4/Meta Pixel. */
export function trackEvent(event: ConversionEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}