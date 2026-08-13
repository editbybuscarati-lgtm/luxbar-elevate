import { MessageCircle } from "lucide-react";
import { whatsappLink, whatsappMessages, trackEvent } from "@/data/site";

export function WhatsAppButton({
  message = whatsappMessages.general,
  origin = "floating",
}: {
  message?: string;
  origin?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { origin })}
      aria-label="Falar com a LuxBar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 font-display text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-bone shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <MessageCircle className="size-4" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}