import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/lux/Breadcrumb";
import { Section } from "@/components/lux/Section";

const title = 'Política de Privacidade | LuxBar';
const description = 'Política de privacidade da LuxBar — O Espaço do Bartender: como coletamos, usamos e protegemos os dados pessoais dos usuários.';

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/politica-de-privacidade" },
    ],
    links: [{ rel: "canonical", href: "/politica-de-privacidade" }],
  }),
  component: Page,
});

const sections = [
  { t: 'Coleta de dados', d: 'Coletamos dados fornecidos voluntariamente em formulários de contato e orçamento (nome, e-mail, telefone e informações sobre o interesse), além de dados de navegação coletados por ferramentas de análise.' },
  { t: 'Uso dos dados', d: 'Os dados são utilizados para responder solicitações, enviar informações sobre cursos e serviços e melhorar a experiência no site.' },
  { t: 'Compartilhamento', d: 'Não vendemos dados pessoais. O compartilhamento ocorre apenas com prestadores necessários à operação do site e do atendimento.' },
  { t: 'Direitos do titular (LGPD)', d: 'O titular pode solicitar confirmação, acesso, correção, portabilidade ou exclusão dos seus dados a qualquer momento pelos canais de contato.' },
  { t: 'Contato', d: 'Solicitações relacionadas a dados pessoais podem ser enviadas para os canais informados na página de contato.' },
  { t: 'Atualizações', d: '[TEXTO JURÍDICO DEFINITIVO A VALIDAR] — esta política poderá ser revisada e a data da última atualização será indicada nesta página.' },
];

function Page() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: 'Política de Privacidade' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            {'Política de Privacidade'}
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
