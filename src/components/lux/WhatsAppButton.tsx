import { useRouterState } from "@tanstack/react-router";
import { whatsappLink, whatsappMessageForPath, trackEvent } from "@/data/site";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden className={className}>
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.257.594 4.463 1.72 6.404L3.2 28.8l6.57-1.68a12.75 12.75 0 0 0 6.234 1.606h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.332-6.635-3.75-9.053a12.71 12.71 0 0 0-9.055-3.673Zm0 23.09h-.004a10.62 10.62 0 0 1-5.41-1.482l-.389-.23-4.02 1.028 1.072-3.918-.253-.402a10.6 10.6 0 0 1-1.626-5.666c0-5.868 4.775-10.643 10.643-10.643 2.843 0 5.514 1.108 7.523 3.12a10.57 10.57 0 0 1 3.116 7.53c0 5.868-4.775 10.663-10.652 10.663Zm5.84-7.977c-.32-.16-1.894-.934-2.187-1.04-.293-.107-.507-.16-.72.16-.214.32-.827 1.04-1.014 1.254-.187.213-.373.24-.693.08-.32-.16-1.352-.498-2.575-1.589-.952-.849-1.594-1.897-1.781-2.217-.187-.32-.02-.493.14-.652.144-.144.32-.373.48-.56.16-.187.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.736-.987-2.376-.26-.624-.524-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.669 0 1.574 1.147 3.095 1.307 3.309.16.213 2.257 3.446 5.468 4.832.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.894-.774 2.16-1.522.267-.747.267-1.387.187-1.52-.08-.134-.293-.214-.613-.374Z" />
    </svg>
  );
}

export function WhatsAppButton({
  message,
  origin = "floating",
}: {
  message?: string;
  origin?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const text = message ?? whatsappMessageForPath(pathname);
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { origin, path: pathname })}
      aria-label="Está com dúvidas? Fale com a LuxBar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-display text-[0.72rem] font-semibold tracking-wide text-white shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="size-5" />
      <span className="whitespace-nowrap">Está com dúvidas?</span>
    </a>
  );
}