import { Link, createFileRoute } from "@tanstack/react-router";
import { getBlogPostList } from "@/lib/blog.functions";
import { formatBlogDate } from "@/lib/blog-utils";
import { responsiveProps } from "@/lib/responsive-image";
import { site } from "@/data/site";

export const Route = createFileRoute("/blog/")({
  loader: async () => ({ posts: await getBlogPostList() }),
  head: () => ({
    meta: [
      { title: "LuxBar | Blog de Bartender, Barman, Mixologia e Carreira" },
      {
        name: "description",
        content:
          "Artigos sobre bartender, barman, mixologia, receitas de drinks, carreira, empreendedorismo e formação profissional para quem deseja trabalhar na área ou aprender por hobby.",
      },
      {
        property: "og:title",
        content: "LuxBar | Blog de Bartender, Barman, Mixologia e Carreira",
      },
      {
        property: "og:description",
        content:
          "Artigos sobre bartender, barman, mixologia, receitas de drinks, carreira, empreendedorismo e formação profissional.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.url}/blog` },
      {
        property: "og:image",
        content: `${site.url}/assets/curso-mixologia-202610.jpg`,
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${site.url}/blog` }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { posts } = Route.useLoaderData();

  return (
    <main className="bg-ink text-bone">
      <section className="container-lux py-16 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-copper-soft">
          Blog LuxBar
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          Blog de Bartender, Barman, Mixologia e Carreira
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone/70">
          Artigos sobre técnica, receitas de drinks, carreira, empreendedorismo
          e gestão de bar — escritos por quem vive de bar todos os dias.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-colors hover:border-copper/50"
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="block"
              >
                <img
                  src={post.coverImage}
                  alt={post.title}
                  {...responsiveProps(
                    post.coverImage,
                    "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
                  )}
                  loading="lazy"
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-bone/60">
                    <span className="font-semibold uppercase tracking-[0.18em] text-copper-soft">
                      {post.category}
                    </span>
                    <span aria-hidden>•</span>
                    <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold leading-snug group-hover:text-copper-soft">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-bone/70">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-copper-soft">
                    Ler artigo →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
