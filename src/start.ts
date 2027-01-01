import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const CANONICAL_ORIGIN = "https://luxbar.com.br";

// URLs antigas (conhecidas do Search Console) com equivalente atual no site.
// Cada uma redireciona em 1 salto (301) direto para o destino final.
const LEGACY_REDIRECTS: Record<string, string> = {
  "/blog/undefined/blog/margem-de-lucro-de-bar": "/blog/margem-de-lucro-ou-markup-preco-do-drink",
  "/blog/undefined/blog/engenharia-de-carta-de-drinks": "/blog/engenharia-de-carta-de-drinks",
  "/blog/$slug": "/blog",
  "/curso-bartender-iniciante": "/cursos/bartender-profissional-iniciante",
  "/cursos/mixologia-avancada": "/cursos/coquetelaria-e-mixologia",
  "/cursos/coquetelaria-classica": "/cursos/coquetelaria-e-mixologia",
  "/cursos/bartender-profissional": "/cursos/bartender-profissional-iniciante",
  "/cursos/bartender-iniciante": "/cursos/bartender-profissional-iniciante",
  "/cursos/coquetelaria-basica": "/cursos/coquetelaria-e-mixologia",
  "/curso-de-coquetelaria": "/cursos/coquetelaria-e-mixologia",
  "/curso-de-bartender": "/cursos-de-bartender",
  "/eventos-corporativos": "/eventos",
  "/eventos/casamentos": "/eventos",
  "/eventos/festas": "/eventos",
  "/eventos/aniversarios": "/eventos",
  "/eventos/formaturas": "/eventos",
    "/consultoria": "/consultoria-de-bar",
  "/consultoria/carta-de-drinks": "/consultoria-de-bar",
  "/consultoria/precificacao": "/consultoria-de-bar",
  "/treinamento-de-equipe": "/consultoria-de-bar",
  "/sobre": "/a-luxbar",
  "/bar-em-sao-paulo": "/cursos-de-bartender",
  "/bar-em-casa": "/eventos",
};

// Endereço principal do site: https://luxbar.com.br. As variantes www e http
// redirecionam para ele em 1 salto, já combinadas com o redirect de URL antiga
// quando os dois se aplicam (sem cadeias). Só roda em GET/HEAD e só nos hosts
// do domínio, para não interferir em ambiente de desenvolvimento nem em
// funções de servidor (POST).
const redirectMiddleware = createMiddleware().server(async ({ next, request }) => {
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  const url = new URL(request.url);
  let path = url.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    // mantém o path original se não der para decodificar
  }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  const legacyTarget = LEGACY_REDIRECTS[path];
  const isLuxbarHost = url.hostname === "luxbar.com.br" || url.hostname === "www.luxbar.com.br";
  const needsCanonicalHost =
    isLuxbarHost && (url.protocol !== "https:" || url.hostname !== "luxbar.com.br");
  if (!legacyTarget && !needsCanonicalHost) return next();
  const finalPath = legacyTarget ?? url.pathname;
  return new Response(null, {
    status: 301,
    headers: { Location: `${CANONICAL_ORIGIN}${finalPath}${url.search}` },
  });
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [redirectMiddleware, errorMiddleware, csrfMiddleware],
}));
