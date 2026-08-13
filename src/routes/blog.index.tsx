import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/lux/Breadcrumb";
import { BlogCard } from "@/components/lux/BlogCard";
import { CTASection } from "@/components/lux/CTASection";
import { Section } from "@/components/lux/Section";
import { blogPosts } from "@/data/content";

const title = "Blog LuxBar | Coquetelaria, Mixologia e Carreira de Bartender";
const description =
  "Artigos sobre coquetelaria, mixologia, técnicas de bar, mercado e carreira de bartender, produzidos pela equipe da LuxBar.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbJsonLd([{ name: "Blog", item: "/blog" }])),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            Conteúdo para quem vive de bar.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Técnicas, mercado e carreira — textos escritos a partir da prática da escola.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <CTASection origin="blog" />
    </>
  );
}
