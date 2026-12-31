export const site = {
  url: "https://luxbar.com.br",
  name: "LuxBar",
  fullName: "LuxBar — O Espaço do Bartender",
  instagram: "@luxbaroficial",
  instagramUrl: "https://instagram.com/luxbaroficial",
  facebookUrl: "https://www.facebook.com/luxbarcursos",
  email: "steevenluxbar@gmail.com",
  phoneDisplay: "(11) 91360-3811",
  phoneE164: "5511913603811",
  blogUrl: "https://blog.luxbar.com.br/",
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
  contact: "Olá! Gostaria de falar com o atendimento da LuxBar.",
  course: (courseName: string) =>
    `Olá! Gostaria de saber mais sobre o curso ${courseName} da LuxBar (valores, datas e forma de pagamento).`,
  courseAvailability: (courseName: string) =>
    `Olá! Quero consultar a disponibilidade das próximas turmas do curso ${courseName} da LuxBar.`,
};

/** Mensagem inicial exclusiva de cada curso, para identificar a origem do contato. */
export const courseWhatsappMessages: Record<string, string> = {
  "bartender-intensivo":
    "Olá! Vim pela página do curso Bartender Intensivo (8 horas, sábado) e quero saber valores e próximas datas.",
  "bartender-profissional-iniciante":
    "Olá! Vim pela página do curso Bartender Profissional Iniciante (15 horas, 5 dias úteis) e quero saber valores e próximas turmas.",
  "coquetelaria-e-mixologia":
    "Olá! Vim pela página do curso de Coquetelaria e Mixologia (40 horas) e quero saber valores e próximas turmas.",
  "bartender-profissional-online":
    "Olá! Vim pela página do Curso Bartender Profissional Online e tenho dúvidas antes de comprar.",
  "working-flair":
    "Olá! Vim pela página do curso Working Flair e quero saber valores e disponibilidade de agenda.",
};

export function courseWhatsappMessage(slug: string, courseName: string) {
  return courseWhatsappMessages[slug] ?? whatsappMessages.course(courseName);
}

/** Mensagem contextual do WhatsApp a partir da rota atual. */
export function whatsappMessageForPath(pathname: string) {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return whatsappMessages.home;
  if (p.startsWith("/a-luxbar")) return whatsappMessages.about;
  if (p === "/cursos") return whatsappMessages.courses;
  if (p.startsWith("/cursos/")) {
    const slug = p.split("/")[2] ?? "";
    return courseWhatsappMessage(slug, slug.replace(/-/g, " "));
  }
  if (p.startsWith("/consultoria")) return whatsappMessages.consulting;
  if (p.startsWith("/eventos")) return whatsappMessages.events;
  if (p.startsWith("/contato")) return whatsappMessages.contact;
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
  gtm: "GTM-WDWWRNR8",
  ga4: "[GA4-ID A DEFINIR]",
  metaPixel: "[META-PIXEL-ID A DEFINIR]",
};

type ConversionEvent =
  | "whatsapp_click"
  | "form_submit"
  | "generate_lead"
  | "enroll_click"
  | "course_view";

/** Camada de eventos de conversão — pronta para GTM/GA4/Meta Pixel. */
export function trackEvent(event: ConversionEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}

type InterestEvent = "clique_aplicacao_consultoria";

/**
 * Eventos de interesse (cliques), separados dos eventos de conversão.
 * `clique_aplicacao_consultoria` registra o clique que leva à aplicação da
 * consultoria no Respondi: é um clique de interesse, NÃO é lead e NÃO é
 * conversão. O evento de lead segue sendo só o `generate_lead`, disparado
 * apenas em envio real de formulário confirmado pelo servidor.
 */
export function trackInterestEvent(event: InterestEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
