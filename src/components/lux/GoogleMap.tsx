import { cn } from "@/lib/utils";
import { site } from "@/data/site";

const EMBED_SRC =
  "https://maps.google.com/maps?cid=16476799720176691224&hl=pt-BR&gl=BR&z=16&output=embed";

export function GoogleMap({
  className,
  ratio = "16 / 9",
  title = "Mapa da LuxBar no Tatuapé, São Paulo",
}: {
  className?: string;
  ratio?: string;
  title?: string;
}) {
  return (
    <div className={cn("overflow-hidden border border-border bg-secondary", className)}>
      <iframe
        title={title}
        src={EMBED_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-full w-full border-0"
        style={{ aspectRatio: ratio }}
      />
      <span className="sr-only">
        {site.address.street} — {site.address.district}, {site.address.city}/{site.address.state}
      </span>
    </div>
  );
}
