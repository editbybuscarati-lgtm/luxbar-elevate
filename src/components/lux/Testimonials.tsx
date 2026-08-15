import { Star } from "lucide-react";
import { testimonials } from "@/data/content";

export function TestimonialCard({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <article className="flex h-full flex-col border border-border bg-card p-6">
      <div className="flex items-center gap-1" aria-label={`${item.rating} de 5 estrelas`}>
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} className="size-4 fill-accent text-accent" aria-hidden />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{item.text}</p>
      <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-sm font-semibold uppercase text-accent"
        >
          {item.name.trim().charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{item.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {item.course} · {item.source}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialGrid({ limit }: { limit?: number }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <TestimonialCard key={i} item={t} />
      ))}
    </div>
  );
}