import { createServerFn } from "@tanstack/react-start";
import type { BlogPost } from "@/data/blog";

/**
 * Leitura dos artigos do blog SOMENTE no servidor.
 *
 * Os dados completos dos artigos ficam em `src/data/blog.ts` (fonte única,
 * usada também pela rotina de publicação e pelo gerador de sitemap). As
 * rotas do blog NÃO importam esse arquivo direto: elas chamam as funções
 * abaixo, cujo código roda só no servidor (o `import()` dinâmico dentro do
 * handler nunca entra no pacote do cliente). Assim, o pacote principal do
 * site não carrega o corpo dos artigos em páginas que não são do blog.
 */

export type BlogPostMeta = Omit<BlogPost, "content">;

/** Metadados de todos os artigos (sem o corpo), para a listagem /blog. */
export const getBlogPostList = createServerFn({ method: "GET" }).handler(
  async (): Promise<BlogPostMeta[]> => {
    const { blogPosts } = await import("@/data/blog");
    return blogPosts.map((post) => ({
      slug: post.slug,
      title: post.title,
      date: post.date,
      category: post.category,
      excerpt: post.excerpt,
      coverImage: post.coverImage,
    }));
  },
);

/** Artigo completo por slug, para a página /blog/$slug. `null` se não existir. */
export const getBlogPostBySlug = createServerFn({ method: "GET" })
  .inputValidator((slug: string) => slug)
  .handler(async ({ data: slug }): Promise<BlogPost | null> => {
    const { getBlogPost } = await import("@/data/blog");
    return getBlogPost(slug) ?? null;
  });
