/**
 * Utilidades leves do blog, sem nenhum dado de artigo.
 *
 * Este arquivo existe separado de `src/data/blog.ts` de propósito: as rotas
 * do blog importam `formatBlogDate` daqui para o pacote do cliente não
 * carregar o array de artigos (que só é lido no servidor, via
 * `src/lib/blog.functions.ts`).
 */
export function formatBlogDate(date: string): string {
  const [year = 0, month = 1, day = 1] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
