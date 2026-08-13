import { Link } from "@tanstack/react-router";
import type { blogPosts } from "@/data/content";
import { MediaPlaceholder } from "./Media";

export function BlogCard({ post }: { post: (typeof blogPosts)[number] }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-ink/40">
      <MediaPlaceholder ratio="4 / 3" label={`Imagem do artigo — ${post.category}`} className="rounded-none" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="eyebrow">{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h3 className="mt-3 text-lg leading-snug">
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="after:absolute group-hover:text-accent">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink group-hover:text-accent">
          Ler artigo
        </p>
      </div>
    </article>
  );
}