import { createFileRoute } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/lux/Breadcrumb";
import { Section } from "@/components/lux/Section";

const title = 'Termos de Uso | LuxBar';
const description = 'Termos de uso do site da LuxBar — O Espaço do Bartender: condições de navegação, matrícula em cursos e contratação de serviços.';

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: "/termos-de-uso" },
    ],
    links: [{ rel: "canonical", href: "/termos-de-uso" }],
  }),
  component: Page,
});

const sections = [
  { t: 'Aceitação', d: 'Ao navegar neste site, o usuário concorda com estes termos de uso.' },
  { t: 'Conteúdo', d: 'Textos, imagens, marcas e materiais são de titularidade da LuxBar e não podem ser reproduzidos sem autorização.' },
  { t: 'Cursos e matrículas', d: 'Datas, valores, cargas horárias e condições de pagamento podem ser alterados. As condições vigentes são confirmadas no momento da matrícula.' },
  { t: 'Serviços', d: 'Propostas de eventos e consultoria são personalizadas e formalizadas por contrato específico.' },
  { t: 'Limitação de responsabilidade', d: 'A LuxBar não garante colocação profissional ou resultados financeiros decorrentes da formação.' },
  { t: 'Cancelamento e reagendamento', d: 'Pedidos de cancelamento, transferência de turma ou reagendamento devem ser tratados diretamente com a equipe da LuxBar, conforme as condições informadas na matrícula. O curso online segue as regras da plataforma Hotmart, onde a compra é realizada.' },
  { t: 'Disposições gerais', d: 'Estes termos são regidos pela legislação brasileira. Fica eleito o foro da Comarca de São Paulo/SP para a solução de eventuais controvérsias. Última atualização: setembro de 2026.' },
];

function Page() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-lux py-10 md:py-16">
          <Breadcrumbs items={[{ label: 'Termos de Uso' }]} />
          <h1 className="mt-6 max-w-3xl text-4xl leading-[1.05] text-balance sm:text-5xl">
            {'Termos de Uso'}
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
