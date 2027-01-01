import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type CSSProperties } from "react";
import { ArrowRight, Check, TrendingDown } from "lucide-react";
import { LuxButton } from "@/components/lux/Button";
import { Section, SectionHeader } from "@/components/lux/Section";
import { site, trackInterestEvent } from "@/data/site";
/** Consultoria — conteúdo fechado com o Steeven em 17/12/2026.
 * Mesmo layout/identidade da mentoria: fundo preto, dourado #f5cc68,
 * botões amarelos/dourados, fontes Archivo (títulos) e Manrope,
 * sem o botão verde flutuante do site. */
const FORM_URL = "https://form.respondi.app/8zSFkTrf";
const title = "Consultoria para Bares: menos custo, mais lucro | LuxBar";
const description = "Consultoria de bar da LuxBar: padronização de doses e preparos para reduzir custo e desperdício e, com isso, aumentar o lucro da operação.";
const GOLD = { "--accent": "#f5cc68", "--accent-foreground": "#000000" } as CSSProperties;
const SEC = "!py-9 sm:!py-16";
export const Route = createFileRoute("/consultoria")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: `${site.url}/consultoria` }, { property: "og:image", content: "https://luxbar.com.br/assets/consultoria-carta.jpg" }], links: [{ rel: "canonical", href: `${site.url}/consultoria` }] }),
  component: ConsultoriaPage,
});
// Evento de clique para a aplicação da consultoria (evento de interesse,
// não é lead nem conversão): um único disparo por exibição de página,
// mesmo com vários botões na página e cliques repetidos. A trava é zerada
// a cada exibição da página (montagem do ConsultoriaPage, abaixo).
let aplicacaoClickTracked = false;
function handleAplicacaoClick() {
  if (aplicacaoClickTracked) return;
  aplicacaoClickTracked = true;
  trackInterestEvent("clique_aplicacao_consultoria", { origin: "consultoria" });
}
function Cta({ children = "Quero reduzir o custo do meu bar" }: { children?: string }) {
  return (<LuxButton asChild variant="copper" size="lg"><a href={FORM_URL} target="_blank" rel="noreferrer" onClick={handleAplicacaoClick}>{children} <ArrowRight className="h-5 w-5" aria-hidden /></a></LuxButton>);
}
const ERROS = [
  { titulo: "Dose no olho, sem dosador", texto: "Cada bartender serve uma medida. No fim do mês, a garrafa acaba antes do que a ficha técnica previa — e ninguém sabe para onde foi." },
  { titulo: "Fruta da caipirinha sem medir nem pesar", texto: "Um limão a mais aqui, metade a menos ali. O custo por drink muda a cada preparo e o sabor nunca é o mesmo." },
  { titulo: "Caipirinha batida que gasta água à toa", texto: "Bater a caipirinha na coqueteleira obriga a lavar o utensílio a cada drink: mais água, mais tempo e mais fila no balcão." },
  { titulo: "Decoração fora do custo", texto: "A decoração do drink entra no copo, mas não entra na conta. Se ela não está na ficha, ela está saindo do seu lucro." },
  { titulo: "Desperdício que vira lixo", texto: "Suco de limão que sobra e azeda, casca que vai para o lixo, fruta que estraga na geladeira. Tudo isso já foi pago." },
];
const RECEBE = ["Diagnóstico da operação do bar: onde o custo está vazando", "Padronização de doses, medidas e preparos da carta", "Ficha técnica com custo real de cada drink, decoração incluída", "Reaproveitamento inteligente: suco de limão, cascas em oleo saccharum e frutas em purê congelado", "Treinamento da equipe para executar o padrão todos os dias", "Carta ajustada à realidade e ao público da sua casa"];
function ConsultoriaPage() {
  useEffect(() => {
    aplicacaoClickTracked = false;
  }, []);

  return (
    <main style={GOLD} className="bg-black font-sans text-bone">
      <style>{`a[href*="wa.me"].fixed{display:none!important}`}</style>
      <Section tone="dark" className={`bg-black ${SEC} !pt-8 sm:!pt-20`}>
        <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-accent">Consultoria de bar · LuxBar</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] text-bone sm:text-5xl">Seu bar não precisa vender mais. Precisa <span className="text-accent">gastar menos</span> para lucrar mais.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-bone/80">A consultoria da LuxBar reduz o custo da sua operação com padronização de doses, preparos e fichas técnicas. Com custo menor e padrão consistente, o lucro aumenta — sem promessa milagrosa, com conta feita drink a drink.</p>
        <div className="mt-6"><Cta /></div>
        <p className="mt-4 text-sm text-bone/60">Mais de 20 anos de experiência em bares, eventos e formação de bartenders.</p>
      </Section>
      <Section tone="dark" className={`bg-ink ${SEC}`}>
        <SectionHeader eyebrow="Você se reconhece?" title="Os erros que comem o lucro do bar" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ERROS.map((e) => (<article key={e.titulo} className="rounded-2xl border border-accent/40 bg-black p-5"><h2 className="font-display text-xl font-extrabold text-accent">{e.titulo}</h2><p className="mt-2 text-sm leading-relaxed text-bone/80">{e.texto}</p></article>))}
          <article className="flex flex-col justify-center rounded-2xl border border-accent bg-accent/10 p-5"><p className="font-display text-xl font-extrabold text-bone">Reconheceu algum?</p><p className="mt-2 text-sm text-bone/80">É exatamente aí que a consultoria entra.</p><div className="mt-4"><Cta>Quero corrigir isso</Cta></div></article>
        </div>
      </Section>
      <Section tone="dark" className={`bg-black ${SEC}`}>
        <div className="rounded-3xl border border-accent/60 bg-ink p-6 text-center sm:p-10">
          <TrendingDown className="mx-auto h-10 w-10 text-accent" aria-hidden />
          <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-accent">Exemplo do que o desperdício custa</p>
          <p className="mt-2 font-display text-5xl font-extrabold text-bone sm:text-6xl">R$ 21.600</p>
          <p className="mx-auto mt-3 max-w-xl text-bone/80">É o que somam, em um ano, apenas R$ 60 por dia de desperdício e dose acima do padrão. Pequeno no copo, enorme no caixa. A consultoria encontra esses vazamentos e fecha um a um.</p>
          <div className="mt-6"><Cta>Quero fazer essa conta no meu bar</Cta></div>
        </div>
      </Section>
      <Section tone="dark" className={`bg-ink ${SEC}`}>
        <SectionHeader eyebrow="O que você recebe" title="Padronização que aparece no caixa" />
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">{RECEBE.map((item) => (<li key={item} className="flex gap-3 rounded-2xl border border-accent/40 bg-black p-5 text-bone/90"><span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"><Check className="h-5 w-5" aria-hidden /></span><span>{item}</span></li>))}</ul>
        <p className="mt-6 max-w-3xl leading-relaxed text-bone/80">Xaropes e bitter autorais podem entrar no trabalho quando fizerem sentido para a sua casa e para a sua carta — como possibilidade avaliada caso a caso, nunca como pacote fechado.</p>
        <div className="mt-6"><Cta /></div>
      </Section>
      <Section tone="dark" className={`bg-black ${SEC} !pb-24 sm:!pb-16`}>
        <SectionHeader eyebrow="Experiência" title="Quem já confiou na LuxBar" />
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 leading-relaxed text-bone/80">
            <p>São mais de 20 anos de experiência atrás do balcão, em eventos e na formação de bartenders.</p>
            <p>Adidas, Kawasaki e Kaspersky contrataram o bar da LuxBar para os eventos delas, assim como a rede Accor e o escritório LBCA Advogados — com carta criada pela LuxBar e equipe levada para trabalhar no evento.</p>
            <p>A LuxBar já realizou consultorias e treinamentos para Hookan Lounge e Tabacaria, Jambô VGA, Blend Bar e Handz Burger.</p>
          </div>
          <div className="rounded-2xl border border-accent/50 bg-ink p-6"><p className="font-display text-2xl font-extrabold text-bone">Pronto para reduzir o custo do seu bar?</p><p className="mt-2 text-bone/80">Preencha o formulário e conte como é a sua operação. Respondemos com os próximos passos.</p><div className="mt-5"><Cta>Preencher o formulário</Cta></div></div>
        </div>
      </Section>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-accent/50 bg-black/95 p-3 backdrop-blur sm:hidden"><a href={FORM_URL} target="_blank" rel="noreferrer" onClick={handleAplicacaoClick} className="flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-base font-extrabold uppercase tracking-wide text-accent-foreground">Quero reduzir meu custo <ArrowRight className="h-5 w-5" aria-hidden /></a></div>
    </main>
  );
}
