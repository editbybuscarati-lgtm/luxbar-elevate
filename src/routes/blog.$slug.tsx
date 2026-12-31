import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import type { BlogContentBlock } from "@/data/blog";
import { getBlogPostBySlug } from "@/lib/blog.functions";
import { formatBlogDate } from "@/lib/blog-utils";
import { responsiveProps } from "@/lib/responsive-image";
import { site, whatsappLink } from "@/data/site";
import { LeadForm } from "@/components/lux/LeadForm";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getBlogPostBySlug({ data: params.slug });
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post.title} | Blog LuxBar` },
      { name: "description", content: loaderData?.post.excerpt },
      {
        property: "og:title",
        content: `${loaderData?.post.title} | Blog LuxBar`,
      },
      { property: "og:description", content: loaderData?.post.excerpt },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${site.url}/blog/${loaderData?.post.slug}` },
      {
        property: "og:image",
        content: loaderData?.post.coverImage.startsWith("http")
          ? loaderData.post.coverImage
          : `${site.url}${loaderData?.post.coverImage}`,
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${site.url}/blog/${loaderData?.post.slug}` }],
    scripts: loaderData?.post
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.post.title,
              description: loaderData.post.excerpt,
              image: [
                loaderData.post.coverImage.startsWith("http")
                  ? loaderData.post.coverImage
                  : `${site.url}${loaderData.post.coverImage}`,
              ],
              datePublished: loaderData.post.date,
              author: {
                "@type": "Organization",
                name: "LuxBar — O Espaço do Bartender",
                url: site.url,
              },
              publisher: {
                "@type": "Organization",
                name: "LuxBar — O Espaço do Bartender",
                url: site.url,
              },
              mainEntityOfPage: `${site.url}/blog/${loaderData.post.slug}`,
            }),
          },
        ]
      : [],
  }),
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const { post } = Route.useLoaderData();

  return (
    <main className="bg-ink text-bone">
      <article className="container-lux py-16 md:py-20">
        <Link
          to="/blog"
          className="text-sm font-semibold text-copper-soft transition-colors hover:text-bone"
        >
          ← Voltar para o blog
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-copper-soft">
          {post.category}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-bone/60">
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
          {" · Blog LuxBar"}
        </p>

        <img
          src={post.coverImage}
          alt={post.title}
          {...responsiveProps(post.coverImage, "(max-width: 768px) 100vw, 768px")}
          className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover"
        />

        {post.content ? (
          <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-bone/80">
            {post.content.map((block, index) => (
              <BlogBlock key={index} block={block} />
            ))}
          </div>
        ) : (
          <div className="mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold">
              Artigo em migração para o novo blog
            </h2>
            <p className="mt-3 leading-relaxed text-bone/70">
              O corpo completo deste artigo ainda está sendo migrado do blog
              antigo para o novo blog da LuxBar. Enquanto isso, fale com a
              gente no WhatsApp ou deixe seus dados abaixo para receber
              informações sobre os cursos.
            </p>
          </div>
        )}

        <section className="mt-14 max-w-3xl rounded-2xl border border-copper/30 bg-white/5 p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold">
            Quer se profissionalizar atrás do bar?
          </h2>
          <p className="mt-3 leading-relaxed text-bone/70">
            Aprenda com quem vive de bar todos os dias. Fale com a LuxBar no
            WhatsApp ou deixe seus dados no formulário abaixo.
          </p>
          <a
            href={whatsappLink(
              `Olá! Li o artigo "${post.title}" no blog da LuxBar e quero informações sobre os cursos.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-5" aria-hidden />
            Falar no WhatsApp
          </a>
          <div className="mt-8 border-t border-white/10 pt-8">
            <LeadForm origem={`Blog — ${post.slug}`} />
          </div>
        </section>
      </article>
    </main>
  );
}

function BlogBlock({ block }: { block: BlogContentBlock }) {
  if (block.type === "image") {
    return (
      <img
        src={block.src}
        alt={block.alt}
        width={block.width}
        height={block.height}
        loading="lazy"
        className="h-auto w-full rounded-2xl"
      />
    );
  }
  if (block.type === "heading2") {
    return (
      <h2 className="pt-6 font-display text-2xl font-semibold text-bone md:text-3xl">
        {block.text}
      </h2>
    );
  }
  if (block.type === "heading3") {
    return (
      <h3 className="pt-4 font-display text-xl font-semibold text-bone">
        {block.text}
      </h3>
    );
  }
  if (block.type === "list") {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}
