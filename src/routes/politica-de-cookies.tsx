import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/lux/Breadcrumb";
import { Section } from "@/components/lux/Section";
import { site } from "@/data/site";

const title = 'Política de Cookies | LuxBar';
const description = 'Política de cookies da LuxBar: quais cookies utilizamos, para quais finalidades e como o usuário pode gerenciá-los.';

export const Route = createFileRoute("/politica-de-cookies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${site.url}/politica-de-cookies` },
    ],
    links: [{ rel: "canonical", href: `${site.url}/politica-de-cookies` }],
  }),
  component: Page,
});

const sections = [
  { t: 'O que são cookies', d: 'Cookies são pequenos arquivos armazenados no navegador que permitem reconhecer o dispositivo e melhorar a experiência de navegação.' },
  { t: 'Cookies utilizados', d: 'Utilizamos cookies necessários ao funcionamento do site e cookies de análise e publicidade (Google Analytics, Google Ads e Meta Pixel), quando ativos.' },
  { t: 'Finalidades', d: 'Medir audiência, entender a origem das visitas e mensurar campanhas de divulgação dos cursos e serviços.' },
  { t: 'Gerenciamento', d: 'O usuário pode bloquear ou excluir cookies nas configurações do navegador. O bloqueio de alguns cookies pode afetar funcionalidades do site.' },
  { t: 'Consentimento', d: 'Ao continuar navegando no site, o usuário concorda com o uso de cookies conforme descrito nesta política. É possível revogar essa escolha a qualquer momento apagando os cookies no navegador.' },
  { t: 'Atualizações', d: 'Esta política poderá ser revisada periodicamente. A versão vigente é sempre a publicada nesta página. Última atualização: setembro de 2026.' },
];

function Page() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: 'Política de Cookies' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            {'Política de Cookies'}
          </h1>
        </div>
      </section>

      <Section>
        <div className="max-w-2xl space-y-10">
          {sections.map((s) => (
            <div key={s.t}>
              <h2 className="font-display text-xl">{s.t}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
