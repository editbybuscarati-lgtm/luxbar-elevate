export const site = {
  name: "LuxBar",
  fullName: "LuxBar — O Espaço do Bartender",
  instagram: "@luxbaroficial",
  instagramUrl: "https://instagram.com/luxbaroficial",
  email: "contato@luxbar.com.br",
  phoneDisplay: "(11) 91360-3811",
  phoneE164: "5511913603811",
  address: {
    street: "Rua Martim Soares, 135",
    district: "Tatuapé",
    city: "São Paulo",
    state: "SP",
  },
};

export const whatsappMessages = {
  general: "Olá! Gostaria de falar com a equipe da LuxBar.",
  events: "Olá! Gostaria de solicitar um orçamento para meu evento.",
  consulting: "Olá! Gostaria de saber mais sobre a consultoria da LuxBar.",
  course: (courseName: string) =>
    `Olá! Gostaria de saber mais sobre o curso ${courseName} da LuxBar.`,
};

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