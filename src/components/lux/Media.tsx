import { cn } from "@/lib/utils";
import { responsiveProps } from "@/lib/responsive-image";

/**
 * Placeholder premium para fotos/vídeos reais da LuxBar.
 * As imagens definitivas serão inseridas depois — basta trocar o conteúdo
 * deste componente por <img src=... alt=... loading="lazy" />.
 */
export function MediaPlaceholder({
  ratio = "16 / 9",
  label,
  caption,
  className,
  dark,
}: {
  ratio?: string;
  label: string;
  caption?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      style={{ aspectRatio: ratio }}
      className={cn(
        "placeholder-media flex w-full flex-col justify-end rounded-xs p-4 sm:p-6",
        dark && "bg-ink/90",
        className,
      )}
    >
      <figcaption
        className={cn(
          "font-display text-[0.66rem] font-semibold uppercase tracking-[0.2em]",
          dark ? "text-bone/70" : "text-ink/45",
        )}
      >
        {label}
        {caption ? <span className="mt-1 block normal-case tracking-normal">{caption}</span> : null}
      </figcaption>
    </figure>
  );
}

/** Foto real da LuxBar, com o mesmo enquadramento dos placeholders.
 * Com srcset/sizes e dimensões declaradas quando a imagem tem variantes
 * geradas (Correção 4 da auditoria); `priority` marca a imagem principal
 * da página (carregamento imediato e prioridade alta, sem lazy). */
export function LuxImage({
  src,
  alt,
  ratio = "16 / 9",
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      {...responsiveProps(src, sizes)}
      style={{ aspectRatio: ratio }}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("w-full rounded-xs object-cover", className)}
    />
  );
}

/** Vídeo real da LuxBar (Cloudinary), com controles e poster. */
export function LuxVideo({
  src,
  poster,
  title,
  description,
  ratio,
  className,
}: {
  src: string;
  poster?: string;
  title: string;
  description?: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col", className)}>
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        muted
        loop
        preload="none"
        aria-label={title}
        style={ratio ? { aspectRatio: ratio } : undefined}
        className="h-auto w-full rounded-xs bg-ink object-contain"
      />

      <figcaption className="mt-3">
        <span className="font-display text-sm font-semibold">{title}</span>
        {description ? (
          <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
            {description}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}