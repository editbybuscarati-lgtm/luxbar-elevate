import { createFileRoute, notFound } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { BlogCard } from "@/components/lux/BlogCard";
import { CTASection } from "@/components/lux/CTASection";
import { whatsappMessages } from "@/data/site";
import { MediaPlaceholder } from "@/components/lux/Media";
import { Section, SectionHeader } from "@/components/lux/Section";
import { blogPosts } from "@/data/content";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = blogPosts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post, related: blogPosts.filter((p) => p.slug !== params.slug).slice(0, 3) };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Artigo não encontrado — LuxBar" }, { name: "robots", content: "noindex" }] };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} | Blog LuxBar` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            author: { "@type": "Organization", name: post.author },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Blog", item: "/blog" },
              { name: post.title, item: `/blog/${params.slug}` },
            ]),
          ),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { post, related } = Route.useLoaderData();
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
          <p className="eyebrow mt-6">{post.category}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.06] text-balance sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-sm text-muted-foreground">
            {post.author} · {post.date}
          </p>
        </div>
      </section>

      <Section>
        <MediaPlaceholder ratio="16 / 9" label={`Imagem de capa — ${post.category}`} />
        <div className="mt-12 max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground">
          <p className="text-lg text-foreground">{post.excerpt}</p>
          {post.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeader eyebrow="Continue lendo" title="Outros artigos" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <CTASection origin="blog_post" whatsappMessage={whatsappMessages.blogPost(post.title)} />
    </>
  );
}
