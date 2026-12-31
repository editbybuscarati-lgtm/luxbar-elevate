// Gera public/sitemap.xml a partir das fontes do site:
//   - rotas fixas (tabela abaixo, na mesma ordem e com os mesmos metadados do sitemap atual)
//   - cursos de src/data/courses.ts (array allCourses)
//   - artigos de src/data/blog.ts (array blogPosts; lastmod = campo date do artigo)
//
// Uso:  node scripts/generate-sitemap.mjs
// A rotina diária de publicação de artigos deve rodar este script depois de
// adicionar o artigo ao blog.ts e publicar os dois arquivos juntos
// (scripts/generate-sitemap.mjs não precisa ser republicado; só o sitemap gerado).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://luxbar.com.br";

// Rotas fixas: [caminho, lastmod, changefreq, priority]
const FIXED = [
  ["/", "2026-12-20", "weekly", "1.0"],
  ["/cursos-de-bartender", "2026-12-20", "weekly", "0.9"],
  ["/cursos", "2026-12-20", "weekly", "0.9"],
  ["/blog", "2026-12-20", "weekly", "0.9"],
  ["/consultoria", "2026-12-20", "monthly", "0.8"],
  ["/consultoria-de-bar", "2026-12-20", "monthly", "0.7"],
  ["/eventos", "2026-12-20", "monthly", "0.8"],
  ["/contato", "2026-12-20", "monthly", "0.8"],
  ["/a-luxbar", "2026-12-20", "monthly", "0.8"],
  ["/politica-de-privacidade", "2026-12-20", "yearly", "0.3"],
  ["/politica-de-cookies", "2026-12-20", "yearly", "0.3"],
  ["/termos-de-uso", "2026-12-20", "yearly", "0.3"],
];
const COURSE_META = ["2026-12-20", "monthly", "0.8"];
const POST_META = ["monthly", "0.7"]; // lastmod vem do campo date do artigo

function sliceArray(source, startMarker) {
  const start = source.indexOf(startMarker);
  if (start < 0) throw new Error(`Marcador não encontrado: ${startMarker}`);
  const end = source.indexOf("\n];", start);
  if (end < 0) throw new Error(`Fechamento do array não encontrado após: ${startMarker}`);
  return source.slice(start, end);
}

// Cursos: slugs definidos dentro de allCourses em src/data/courses.ts
const coursesSrc = readFileSync(join(root, "src/data/courses.ts"), "utf8");
const coursesSlice = sliceArray(coursesSrc, "const allCourses");
const courseSlugs = [...coursesSlice.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
if (courseSlugs.length === 0) throw new Error("Nenhum curso encontrado em allCourses.");

// Artigos: pares slug/date dentro de blogPosts em src/data/blog.ts
const blogSrc = readFileSync(join(root, "src/data/blog.ts"), "utf8");
const blogSlice = sliceArray(blogSrc, "export const blogPosts");
const posts = [];
{
  const slugRe = /slug: "([^"]+)"/g;
  let m;
  while ((m = slugRe.exec(blogSlice)) !== null) {
    const dateMatch = /date: "([^"]+)"/.exec(blogSlice.slice(m.index));
    if (!dateMatch) throw new Error(`Artigo sem date logo após o slug: ${m[1]}`);
    posts.push({ slug: m[1], date: dateMatch[1] });
  }
}
if (posts.length === 0) throw new Error("Nenhum artigo encontrado em blogPosts.");

const entries = [];
for (const [path, lastmod, changefreq, priority] of FIXED) {
  entries.push({ loc: ORIGIN + path, lastmod, changefreq, priority });
}
// Cursos entram logo depois de /blog, na ordem de allCourses, como no sitemap atual.
const courseEntries = courseSlugs.map((slug) => ({
  loc: `${ORIGIN}/cursos/${slug}`,
  lastmod: COURSE_META[0],
  changefreq: COURSE_META[1],
  priority: COURSE_META[2],
}));
entries.splice(4, 0, ...courseEntries);
for (const post of posts) {
  entries.push({
    loc: `${ORIGIN}/blog/${post.slug}`,
    lastmod: post.date,
    changefreq: POST_META[0],
    priority: POST_META[1],
  });
}

const seen = new Set();
for (const e of entries) {
  if (seen.has(e.loc)) throw new Error(`URL duplicada no sitemap gerado: ${e.loc}`);
  seen.add(e.loc);
}

const body = entries
  .map(
    (e) =>
      `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Sitemap da LuxBar — GERADO por scripts/generate-sitemap.mjs a partir de src/data/blog.ts, src/data/courses.ts e das rotas fixas. Não edite à mão: rode o script. -->
<!-- A página /links não entra aqui: ela não é página de índice do site. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(
  `sitemap.xml gerado: ${entries.length} URLs (${FIXED.length} fixas, ${courseSlugs.length} cursos, ${posts.length} artigos).`,
);
