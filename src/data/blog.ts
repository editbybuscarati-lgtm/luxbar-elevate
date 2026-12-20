// Blog da LuxBar — todos os artigos ficam só neste arquivo.
// Para publicar um artigo novo, adicione um objeto ao array `blogPosts`
// (slug, title, date no formato AAAA-MM-DD, category, excerpt, coverImage
// e content). Artigos com `content: null` exibem a página com um aviso de
// migração e o formulário de contato; o corpo completo entra numa etapa
// seguinte. As capas dos artigos antigos são fotos do próprio site
// (public/assets) até a migração das capas originais; a exceção é o
// artigo de exemplo, que usa a capa original do blog.

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading2"; text: string }
  | { type: "heading3"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  /** Data de publicação no formato AAAA-MM-DD. */
  date: string;
  category: string;
  excerpt: string;
  coverImage: string;
  /** Blocos do corpo do artigo. `null` enquanto o corpo não foi migrado. */
  content: BlogContentBlock[] | null;
}

// Fotos do próprio site usadas como capa temporária dos artigos antigos.
const IMG = [
  "/assets/curso-mixologia-202610.jpg",
  "/assets/curso-iniciante-202610.jpg",
  "/assets/curso-intensivo-202610.png",
  "/assets/curso-flair-202610.png",
  "/assets/curso-online.jpg",
  "/assets/20250625_125819.jpg",
  "/assets/20250626_120727.jpg",
  "/assets/20260720_125433.jpg",
  "/assets/20260720_125457.jpg",
  "/assets/20260731_120833.jpg",
  "/assets/20260731_120843.jpg",
  "/assets/20260731_221540.jpg",
  "/assets/20260814_224900.jpg",
  "/assets/20260814_224919.jpg",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "xaropes-para-drinks-tipos-e-como-preparar",
    title: "Xaropes para drinks: tipos e como preparar",
    date: "2026-10-28",
    category: "Mixologia",
    excerpt:
      "Aprenda quais são os principais tipos de xarope para drinks, como preparar em casa e como usar cada um para equilibrar receitas clássicas e autorais.",
    coverImage:
      "https://cdn.automarticles.com/generated/bancada-de-bar-com-utensilios-e-potes-de-xaropes-artesanais--82fe22ff.webp",
    content: [
      { type: "paragraph", text: "O xarope é um dos ingredientes mais simples do bar — e um dos que mais fazem diferença no resultado final de um drink. Ele adoça, equilibra a acidez e ajuda a dar corpo a receitas clássicas e autorais. Neste artigo, você vai conhecer os principais tipos de xarope para drinks, aprender a preparar cada um em casa e entender quanto usar para não errar na dose." },
      { type: "heading2", text: "O que é xarope para drink?" },
      { type: "paragraph", text: "O xarope para drink é uma solução de açúcar dissolvido em água, usada para adoçar coquetéis de forma homogênea. Diferente do açúcar granulado, que pode não dissolver por completo em bebidas geladas, o xarope se mistura com facilidade e permite dosar a doçura com precisão. É ele que equilibra a acidez do limão, a força do destilado e o amargor de outros ingredientes." },
      { type: "paragraph", text: "Além de adoçar, o xarope influencia a textura do drink: um xarope mais concentrado deixa a bebida com mais corpo, enquanto um xarope leve apenas arredonda o sabor. Por isso, bartenders profissionais tratam o xarope como ingrediente de receita — com proporção, validade e armazenamento controlados — e não como um improviso." },
      { type: "heading2", text: "Xarope simples: a base de tudo" },
      { type: "paragraph", text: "O xarope simples é feito apenas com água e açúcar, na proporção de 1:1, e é a base da maioria dos drinks. Para preparar, aqueça partes iguais de água e açúcar refinado em fogo baixo, mexendo até dissolver por completo, sem deixar ferver. Depois de frio, transfira para uma garrafa limpa e guarde na geladeira por até 30 dias." },
      { type: "heading3", text: "Proporções mais usadas" },
      { type: "list", items: ["1:1 — uma parte de água para uma de açúcar: o xarope simples clássico, ideal para o dia a dia.", "2:1 — duas partes de açúcar para uma de água: o xarope rico, mais doce e com mais corpo, usado em doses menores.", "1:2 — mais água do que açúcar: um xarope leve, para quem quer apenas arredondar a bebida sem adoçar demais."] },
      { type: "heading2", text: "Xarope demerara: o que é e quando usar" },
      { type: "paragraph", text: "O xarope demerara é preparado com açúcar demerara, que tem sabor mais profundo, com notas de caramelo. Ele combina muito bem com drinks à base de rum, bourbon e cachaça, como o Old Fashioned e a Caipirinha. Prepare na mesma proporção 1:1 do xarope simples, com água quente." },
      { type: "heading2", text: "Xarope de mel: como preparar e quando usar" },
      { type: "paragraph", text: "O xarope de mel leva mel e água morna, geralmente na proporção de 2:1 ou 3:1, e precisa ser bem misturado para não separar. Ele traz dulçor floral e combina com gin, bourbon e drinks cítricos, como o Bee's Knees e o Gold Rush. Use sempre mel de boa qualidade e consuma em até duas semanas." },
      { type: "heading2", text: "Xarope de agave: o que é e quando usar" },
      { type: "paragraph", text: "O xarope de agave é feito com o néctar da planta agave e é mais doce que o açúcar, então rende mais: use cerca de dois terços da quantidade de um xarope simples. É o adoçante tradicional da Margarita e funciona bem em drinks com tequila e mezcal." },
      { type: "heading2", text: "Xarope de grenadine: o que é e como usar" },
      { type: "paragraph", text: "A grenadine tradicional é um xarope de romã com açúcar, usado para adoçar e dar cor a drinks como o Tequila Sunrise. Prefira versões feitas com suco de romã de verdade: as industriais costumam ser apenas corante e açúcar. Use em pequenas doses, de 10 a 15 ml por drink." },
      { type: "heading2", text: "Xarope de orgeat: o que é e como usar" },
      { type: "paragraph", text: "O orgeat é um xarope de amêndoas com açúcar e um toque de flor de laranjeira. É indispensável no Mai Tai e em outros clássicos tiki, trazendo sabor de amêndoa e textura aveludada. Por conter oleaginosas, guarde na geladeira e consuma em até 30 dias." },
      { type: "heading2", text: "Xarope de açúcar mascavo: quando usar" },
      { type: "paragraph", text: "O xarope de açúcar mascavo tem sabor marcante, com notas de melaço. Ele funciona bem em drinks de inverno e em receitas com rum e bourbon, mas pode dominar drinks mais delicados — use com moderação e prefira a proporção 1:1." },
      { type: "heading2", text: "Xaropes aromatizados: quando usar e como preparar" },
      { type: "paragraph", text: "Xaropes aromatizados são xaropes simples infusionados com ervas, especiarias ou frutas, como hortelã, gengibre e baunilha. Eles permitem criar drinks autorais com um ingrediente que você mesmo preparou. A regra é simples: prepare o xarope simples, adicione o aromatizante ainda quente e deixe infusionar até esfriar." },
      { type: "heading3", text: "Xarope de hortelã" },
      { type: "paragraph", text: "Para o xarope de hortelã, adicione um maço de hortelã fresca ao xarope simples quente, abafe por 30 minutos e coe. Ele é a base do Mojito e combina com gin e rum." },
      { type: "heading3", text: "Xarope de gengibre" },
      { type: "paragraph", text: "O xarope de gengibre é feito com gengibre fresco ralado, água e açúcar, fervidos por alguns minutos e coados. Traz picância e frescor, e funciona em drinks com bourbon, gin e cachaça." },
      { type: "heading3", text: "Xarope de baunilha" },
      { type: "paragraph", text: "Para o xarope de baunilha, adicione uma fava de baunilha aberta ao xarope simples quente e deixe infusionar por algumas horas. É ideal para drinks com café, rum e sobremesas líquidas." },
      { type: "heading2", text: "Xaropes prontos: quando valem a pena" },
      { type: "paragraph", text: "Xaropes prontos são práticos para eventos e para quem está começando, mas costumam ter sabor mais artificial e menos controle sobre a doçura. Se optar por eles, escolha marcas com ingredientes simples e evite os que listam apenas corante e aromatizante." },
      { type: "heading2", text: "Quanto de xarope colocar no drink?" },
      { type: "paragraph", text: "A maioria dos drinks clássicos usa entre 10 e 20 ml de xarope simples por dose. Comece com 15 ml, prove e ajuste: drinks mais ácidos pedem mais doçura, e drinks com licores doces pedem menos. Anote as proporções que funcionam — a ficha técnica é o que garante que o drink saia igual todas as vezes." },
      { type: "heading2", text: "Dicas práticas para preparar xaropes em casa" },
      { type: "paragraph", text: "Use sempre água filtrada e utensílios limpos, deixe o xarope esfriar antes de engarrafar e etiquete a garrafa com o sabor e a data de preparo. Guarde na geladeira e descarte ao primeiro sinal de turvação ou cheiro estranho." },
      { type: "heading3", text: "Como armazenar o xarope" },
      { type: "paragraph", text: "Guarde o xarope em garrafa de vidro limpa e bem fechada, na geladeira. O xarope simples dura cerca de 30 dias; xaropes com frutas frescas ou mel, cerca de 15 dias. Uma colher de chá de vodka por litro ajuda a prolongar a validade sem alterar o sabor." },
      { type: "heading2", text: "Erros comuns ao preparar xaropes para drinks" },
      { type: "paragraph", text: "Os erros mais comuns são ferver o xarope por muito tempo, usar açúcar de má qualidade, não medir as proporções e guardar o xarope fora da geladeira. Outro erro frequente é adoçar demais: o xarope deve equilibrar o drink, não dominar o sabor do destilado." },
      { type: "heading2", text: "FAQ: perguntas frequentes sobre xaropes para drinks" },
      { type: "heading3", text: "Qual xarope usar no lugar do açúcar?" },
      { type: "paragraph", text: "O xarope simples 1:1 é o substituto direto do açúcar em drinks: 15 ml de xarope equivalem a aproximadamente duas colheres de chá de açúcar." },
      { type: "heading3", text: "Qual a validade de um xarope caseiro?" },
      { type: "paragraph", text: "O xarope simples dura cerca de 30 dias na geladeira. Xaropes com ingredientes frescos, como hortelã e gengibre, duram cerca de 15 dias." },
      { type: "heading3", text: "Posso usar xarope pronto em drinks clássicos?" },
      { type: "paragraph", text: "Pode, mas o sabor tende a ser menos natural. Para drinks clássicos, prefira o xarope caseiro — o preparo leva poucos minutos e o resultado é muito superior." },
    ],
  },
  { slug: "tecnicas-de-bar-7-habilidades-essenciais", title: "Técnicas de bar: 7 habilidades essenciais para trabalhar atrás do bar", date: "2026-10-27", category: "Mixologia", excerpt: "Veja as 7 habilidades mais importantes no bar, da organização ao preparo e atendimento, e entenda como evoluir mais rápido na coquetelaria.", coverImage: IMG[0], content: null },
  { slug: "utensilios-de-bar-o-que-voce-realmente-precisa", title: "Utensílios de bar: o que você realmente precisa", date: "2026-10-26", category: "Mixologia", excerpt: "Descubra quais utensílios de bar realmente valem a pena, o que comprar primeiro e como montar um kit funcional para casa ou uso profissional.", coverImage: IMG[1], content: null },
  { slug: "equipamentos-de-bar-guia-para-montar-seu-kit", title: "Equipamentos de bar: guia para montar seu kit", date: "2026-10-23", category: "Mixologia", excerpt: "Veja os equipamentos essenciais para montar seu kit de bar, o que priorizar e como escolher cada item.", coverImage: IMG[2], content: null },
  { slug: "drinks-sem-alcool-10-receitas-faceis-em-casa", title: "Drinks sem álcool: 10 receitas fáceis para fazer em casa", date: "2026-10-21", category: "Mixologia", excerpt: "Aprenda 10 receitas de drinks sem álcool fáceis de fazer em casa, com ingredientes simples e muito sabor.", coverImage: IMG[3], content: null },
  { slug: "destilados-conheca-os-tipos-e-como-usa-los", title: "Destilados: conheça os tipos e como usá-los", date: "2026-10-20", category: "Mixologia", excerpt: "Conheça os principais tipos de destilados, suas características e como usá-los em drinks clássicos e autorais.", coverImage: IMG[4], content: null },
  { slug: "licores-tipos-sabores-e-como-usar-em-drinks", title: "Licores: tipos, sabores e como usar em drinks", date: "2026-10-19", category: "Mixologia", excerpt: "Descubra os principais tipos de licores, seus sabores e como usá-los para dar personalidade aos seus drinks.", coverImage: IMG[5], content: null },
  { slug: "bitters-o-que-sao-e-como-usar-em-drinks", title: "Bitters: o que são e como usar em drinks", date: "2026-10-16", category: "Mixologia", excerpt: "Entenda o que são bitters, para que servem e como usar algumas gotas para transformar um drink.", coverImage: IMG[6], content: null },
  { slug: "guia-completo-de-markdown-sintaxe-e-dicas-essenciais", title: "Guia completo de Markdown: sintaxe e dicas essenciais", date: "2026-10-15", category: "Carreira", excerpt: "Aprenda a sintaxe do Markdown com este guia completo e dicas essenciais para escrever e formatar textos.", coverImage: IMG[7], content: null },
  { slug: "como-montar-uma-carta-de-drinks-profissional-e-atrativa", title: "Como montar uma carta de drinks profissional e atrativa", date: "2026-10-14", category: "Consultoria", excerpt: "Aprenda a montar uma carta de drinks profissional e atrativa, que valorize o bar e venda mais.", coverImage: IMG[8], content: null },
  { slug: "bartender-para-eventos-como-garantir-drinks-profissionais-na-sua-festa", title: "Bartender para eventos: como garantir drinks profissionais na sua festa", date: "2026-10-13", category: "Eventos", excerpt: "Descubra como garantir drinks profissionais na sua festa com um bartender para eventos e o que avaliar na contratação.", coverImage: IMG[9], content: null },
  { slug: "mercado-de-trabalho-para-bartender-caminhos-salarios-e-tendencias", title: "Mercado de trabalho para bartender: caminhos, salários e tendências", date: "2026-10-12", category: "Carreira", excerpt: "Entenda os caminhos, salários e tendências do mercado de trabalho para bartender e planeje sua carreira.", coverImage: IMG[10], content: null },
  { slug: "como-ser-bartender-em-cruzeiro-requisitos-e-dicas-profissionais", title: "Como ser bartender em cruzeiro: requisitos e dicas profissionais", date: "2026-10-09", category: "Carreira", excerpt: "Veja os requisitos, a rotina e as dicas para trabalhar como bartender em cruzeiro.", coverImage: IMG[11], content: null },
  { slug: "como-abrir-um-bar-guia-pratico-do-planejamento-a-inauguracao", title: "Como abrir um bar: guia prático do planejamento à inauguração", date: "2026-10-08", category: "Empreendedorismo", excerpt: "Do planejamento à inauguração: veja o passo a passo para abrir um bar com mais segurança.", coverImage: IMG[12], content: null },
  { slug: "como-montar-uma-carta-de-drinks-profissional-e-coerente", title: "Como montar uma carta de drinks profissional e coerente", date: "2026-10-07", category: "Consultoria", excerpt: "Aprenda a montar uma carta de drinks profissional e coerente com o conceito do seu bar.", coverImage: IMG[13], content: null },
  { slug: "mercado-de-trabalho-para-bartender-oportunidades-e-desafios", title: "Mercado de trabalho para bartender: oportunidades e desafios", date: "2026-10-06", category: "Carreira", excerpt: "Conheça as oportunidades e os desafios do mercado de trabalho para bartender.", coverImage: IMG[0], content: null },
  { slug: "diferenca-entre-bartender-e-barman-funcoes-perfil-e-mercado", title: "Diferença entre bartender e barman: funções, perfil e mercado", date: "2026-10-05", category: "Carreira", excerpt: "Entenda a diferença entre bartender e barman: funções, perfil e mercado de cada um.", coverImage: IMG[1], content: null },
  { slug: "quanto-ganha-um-bartender-em-eventos-salario-e-fatores", title: "Quanto ganha um bartender em eventos: salário e fatores", date: "2026-10-02", category: "Carreira", excerpt: "Descubra quanto ganha um bartender em eventos e quais fatores influenciam o salário.", coverImage: IMG[2], content: null },
  { slug: "como-montar-um-curriculo-de-bartender-guia-pratico-e-exemplos", title: "Como montar um currículo de bartender: guia prático e exemplos", date: "2026-10-01", category: "Carreira", excerpt: "Guia prático com exemplos para montar um currículo de bartender que chama a atenção de contratantes.", coverImage: IMG[3], content: null },
  { slug: "curso-de-bartender-online-teoria-pratica-e-certificacao", title: "Curso de bartender online: teoria, prática e certificação", date: "2026-09-30", category: "Carreira", excerpt: "Entenda como funciona um curso de bartender online: teoria, prática e certificação.", coverImage: IMG[4], content: null },
  { slug: "como-abrir-um-bar-guia-pratico-do-conceito-a-inauguracao", title: "Como abrir um bar: guia prático do conceito à inauguração", date: "2026-09-29", category: "Empreendedorismo", excerpt: "Do conceito à inauguração: o guia prático para abrir um bar do zero.", coverImage: IMG[5], content: null },
  { slug: "como-montar-um-servico-de-open-bar", title: "Como montar um serviço de open bar", date: "2026-09-09", category: "Eventos", excerpt: "Veja como montar um serviço de open bar para festas e eventos, do cálculo à operação.", coverImage: IMG[6], content: null },
  { slug: "como-calcular-quantidade-de-bebidas-para-festa", title: "Como calcular quantidade de bebidas para festa", date: "2026-09-09", category: "Eventos", excerpt: "Aprenda a calcular a quantidade de bebidas para festa sem faltar e sem sobrar demais.", coverImage: IMG[7], content: null },
  { slug: "como-fazer-cordial-para-drinks", title: "Como fazer cordial para drinks", date: "2026-09-09", category: "Mixologia", excerpt: "Aprenda o que é cordial, como preparar e como usar em drinks clássicos e autorais.", coverImage: IMG[8], content: null },
  { slug: "como-aumentar-o-lucro-de-um-bar-7-estrategias-praticas", title: "Como aumentar o lucro de um bar: 7 estratégias práticas", date: "2026-09-09", category: "Empreendedorismo", excerpt: "7 estratégias práticas para aumentar o lucro do seu bar sem complicar a operação.", coverImage: IMG[9], content: null },
  { slug: "mixologia-molecular-tecnicas-inovacoes-coquetelaria", title: "Mixologia molecular: técnicas, inovações e coquetelaria", date: "2026-09-09", category: "Mixologia", excerpt: "Conheça as técnicas e inovações da mixologia molecular e como elas transformam a coquetelaria.", coverImage: IMG[10], content: null },
  { slug: "controle-estoque-para-bar-guia-pratico", title: "Controle de estoque para bar: guia prático", date: "2026-09-09", category: "Consultoria", excerpt: "Guia prático de controle de estoque para bar: organização, perdas e margem.", coverImage: IMG[11], content: null },
  { slug: "como-montar-um-bar-para-casamento", title: "Como montar um bar para casamento", date: "2026-09-09", category: "Eventos", excerpt: "Veja como montar um bar para casamento, da carta de drinks à operação no dia.", coverImage: IMG[12], content: null },
  { slug: "como-montar-uma-empresa-de-bartender-para-eventos", title: "Como montar uma empresa de bartender para eventos", date: "2026-09-09", category: "Empreendedorismo", excerpt: "Passo a passo para montar uma empresa de bartender para eventos.", coverImage: IMG[13], content: null },
  { slug: "quanto-cobrar-como-bartender-freelancer", title: "Quanto cobrar como bartender freelancer", date: "2026-09-09", category: "Empreendedorismo", excerpt: "Aprenda a precificar seu trabalho como bartender freelancer sem cobrar pouco nem espantar clientes.", coverImage: IMG[0], content: null },
  { slug: "como-fazer-drinks-autorais", title: "Como fazer drinks autorais", date: "2026-09-09", category: "Mixologia", excerpt: "Aprenda a criar drinks autorais, do conceito à receita equilibrada.", coverImage: IMG[1], content: null },
  { slug: "como-treinar-equipe-de-bar", title: "Como treinar equipe de bar", date: "2026-09-09", category: "Consultoria", excerpt: "Veja como treinar a equipe de bar para padronizar o atendimento e a qualidade dos drinks.", coverImage: IMG[2], content: null },
  { slug: "como-trabalhar-como-bartender-freelancer", title: "Como trabalhar como bartender freelancer", date: "2026-09-09", category: "Eventos", excerpt: "Como trabalhar como bartender freelancer: onde encontrar clientes e como organizar a agenda.", coverImage: IMG[3], content: null },
  { slug: "quanto-custa-contratar-bartender-para-festa", title: "Quanto custa contratar bartender para festa", date: "2026-09-09", category: "Eventos", excerpt: "Descubra quanto custa contratar um bartender para festa e o que está incluído no valor.", coverImage: IMG[4], content: null },
  { slug: "como-ganhar-dinheiro-com-coquetelaria", title: "Como ganhar dinheiro com coquetelaria", date: "2026-09-09", category: "Empreendedorismo", excerpt: "Formas práticas de ganhar dinheiro com coquetelaria, além do balcão.", coverImage: IMG[5], content: null },
  { slug: "como-conseguir-clientes-como-bartender", title: "Como conseguir clientes como bartender", date: "2026-09-09", category: "Carreira", excerpt: "Estratégias para conseguir clientes como bartender e manter a agenda cheia.", coverImage: IMG[6], content: null },
  { slug: "curso-de-mixologia-tecnicas-receitas-formacao-profissional", title: "Curso de mixologia: técnicas, receitas e formação profissional", date: "2026-09-09", category: "Mixologia", excerpt: "Técnicas, receitas e formação profissional: o que aprender em um curso de mixologia.", coverImage: IMG[7], content: null },
  { slug: "como-abrir-um-bar-guia-completo", title: "Como abrir um bar: guia completo", date: "2026-09-09", category: "Empreendedorismo", excerpt: "O guia completo para abrir um bar, do planejamento financeiro à inauguração.", coverImage: IMG[8], content: null },
  { slug: "como-montar-uma-carta-de-drinks", title: "Como montar uma carta de drinks lucrativa", date: "2026-09-09", category: "Empreendedorismo", excerpt: "Aprenda a montar uma carta de drinks lucrativa, com precificação e giro.", coverImage: IMG[9], content: null },
  { slug: "mercado-de-trabalho-para-bartender-salarios-areas-oportunidades", title: "Mercado de trabalho para bartender: salários, áreas e oportunidades", date: "2026-09-09", category: "Carreira", excerpt: "Salários, áreas de atuação e oportunidades no mercado de trabalho para bartender.", coverImage: IMG[10], content: null },
  { slug: "bartender-para-eventos-guia-completo-contratar-trabalhar", title: "Bartender para eventos: guia completo para contratar e trabalhar", date: "2026-09-09", category: "Eventos", excerpt: "Guia completo para contratar ou trabalhar como bartender para eventos.", coverImage: IMG[11], content: null },
  { slug: "consultoria-para-bares-aumentar-lucros", title: "Consultoria para bares: aumentar lucros", date: "2026-09-09", category: "Consultoria", excerpt: "Como uma consultoria para bares ajuda a aumentar lucros e organizar a operação.", coverImage: IMG[12], content: null },
  { slug: "curso-de-caipirinha-guia-completo-aprender-trabalhar", title: "Curso de caipirinha: guia completo para aprender e trabalhar", date: "2026-09-09", category: "Mixologia", excerpt: "Guia completo para aprender caipirinha e trabalhar com o drink mais famoso do Brasil.", coverImage: IMG[13], content: null },
  { slug: "gestao-de-bar-guia-completo-aumentar-lucros-reduzir-custos", title: "Gestão de bar: guia completo para aumentar lucros e reduzir custos", date: "2026-09-09", category: "Consultoria", excerpt: "Guia completo de gestão de bar para aumentar lucros e reduzir custos.", coverImage: IMG[0], content: null },
  { slug: "treinamento-para-bartender-guia-completo", title: "Treinamento para bartender: guia completo", date: "2026-09-09", category: "Carreira", excerpt: "O guia completo de treinamento para bartender, do básico à operação real.", coverImage: IMG[1], content: null },
  { slug: "ficha-tecnica-de-drinks-guia-completo", title: "Ficha técnica de drinks: guia completo", date: "2026-09-09", category: "Mixologia", excerpt: "O guia completo de ficha técnica de drinks: padronização, custo e margem.", coverImage: IMG[2], content: null },
  { slug: "como-precificar-drinks-guia-completo", title: "Como precificar drinks: guia completo", date: "2026-09-09", category: "Empreendedorismo", excerpt: "Guia completo para precificar drinks com margem, sem afastar o cliente.", coverImage: IMG[3], content: null },
  { slug: "como-reduzir-desperdicio-em-bar", title: "Como reduzir desperdício em bar", date: "2026-09-09", category: "Consultoria", excerpt: "Veja como reduzir o desperdício no bar e transformar perda em lucro.", coverImage: IMG[4], content: null },
  { slug: "menu-de-drinks-para-casamento-guia-completo", title: "Menu de drinks para casamento: guia completo", date: "2026-09-09", category: "Eventos", excerpt: "Guia completo de menu de drinks para casamento, do clássico ao autoral.", coverImage: IMG[5], content: null },
  { slug: "drinks-para-eventos-corporativos-guia-completo", title: "Drinks para eventos corporativos: guia completo", date: "2026-09-09", category: "Eventos", excerpt: "Guia completo de drinks para eventos corporativos.", coverImage: IMG[6], content: null },
  { slug: "como-montar-um-bar-para-eventos-guia-completo", title: "Como montar um bar para eventos: guia completo", date: "2026-09-09", category: "Eventos", excerpt: "Guia completo para montar um bar para eventos, da estrutura à carta.", coverImage: IMG[7], content: null },
  { slug: "como-trabalhar-em-cruzeiro-como-bartender-2026", title: "Como trabalhar em cruzeiro como bartender em 2026", date: "2026-09-09", category: "Carreira", excerpt: "Como trabalhar em cruzeiro como bartender em 2026: requisitos e processo.", coverImage: IMG[8], content: null },
  { slug: "como-montar-curriculo-para-bartender", title: "Como montar currículo para bartender", date: "2026-09-09", category: "Carreira", excerpt: "Como montar um currículo para bartender mesmo sem experiência formal.", coverImage: IMG[9], content: null },
  { slug: "curso-de-mixologia-como-escolher-o-melhor-curso-2026", title: "Curso de mixologia: como escolher o melhor curso em 2026", date: "2026-09-09", category: "Mixologia", excerpt: "Como escolher o melhor curso de mixologia em 2026 e não errar na decisão.", coverImage: IMG[10], content: null },
  { slug: "curso-de-bartender-online-vale-a-pena-2026", title: "Curso de bartender online: vale a pena em 2026?", date: "2026-09-09", category: "Carreira", excerpt: "Curso de bartender online vale a pena em 2026? Veja prós, contras e o que avaliar.", coverImage: IMG[11], content: null },
  { slug: "salario-de-bartender-2026-media-salarial-2", title: "Salário de bartender em 2026: média salarial e faixas", date: "2026-09-09", category: "Carreira", excerpt: "Confira a média salarial de bartender em 2026, quanto ganha um iniciante e um profissional experiente.", coverImage: IMG[12], content: null },
  { slug: "diferenca-entre-bartender-e-barman", title: "Bartender vs barman: diferenças, funções e perfil profissional", date: "2026-09-09", category: "Carreira", excerpt: "Bartender ou barman? Entenda as diferenças, funções e o perfil de cada profissional.", coverImage: IMG[13], content: null },
  { slug: "quanto-ganha-um-bartender-em-sao-paulo-2026", title: "Quanto ganha um bartender em São Paulo em 2026", date: "2026-09-09", category: "Carreira", excerpt: "Quanto ganha um bartender em São Paulo em 2026? Veja as médias por área e formato de trabalho.", coverImage: IMG[0], content: null },
  { slug: "como-se-tornar-bartender-em-2026-guia-completo", title: "Como se tornar bartender em 2026: guia completo", date: "2026-09-09", category: "Carreira", excerpt: "O guia completo para se tornar bartender em 2026, do primeiro curso ao primeiro emprego.", coverImage: IMG[1], content: null },
  { slug: "curso-de-bartender-profissional-guia-completo", title: "Curso de bartender profissional: guia completo", date: "2026-09-09", category: "Carreira", excerpt: "O guia completo do curso de bartender profissional: o que aprender e como escolher.", coverImage: IMG[2], content: null },
  { slug: "quanto-ganha-um-bartender-2026", title: "Quanto ganha um bartender em 2026? Salário, carreira e mercado", date: "2026-09-09", category: "Carreira", excerpt: "Quanto ganha um bartender em 2026? Salário, carreira e mercado.", coverImage: IMG[3], content: null },
  { slug: "como-conseguir-emprego-como-bartender-sem-experiencia", title: "Como conseguir emprego como bartender sem experiência", date: "2026-09-09", category: "Carreira", excerpt: "Como conseguir emprego como bartender sem experiência: por onde começar.", coverImage: IMG[4], content: null },
  { slug: "salario-de-bartender-2026-media-salarial", title: "Vale a pena ser bartender em 2026? Prós, contras e mercado", date: "2026-09-09", category: "Carreira", excerpt: "Vale a pena ser bartender em 2026? Veja os prós, contras e o que esperar do mercado.", coverImage: IMG[5], content: null },
  { slug: "bartender-ganha-bem-2026", title: "Bartender ganha bem em 2026?", date: "2026-09-09", category: "Carreira", excerpt: "Bartender ganha bem em 2026? Veja as médias salariais e os fatores que pesam no bolso.", coverImage: IMG[6], content: null },
  { slug: "quanto-ganha-um-barman-2026", title: "Quanto ganha um barman em 2026", date: "2026-09-09", category: "Carreira", excerpt: "Quanto ganha um barman em 2026? Veja as médias e as diferenças para o bartender.", coverImage: IMG[7], content: null },
  { slug: "mercado-de-trabalho-para-bartender-2026", title: "Mercado de trabalho para bartender em 2026", date: "2026-09-09", category: "Carreira", excerpt: "Como está o mercado de trabalho para bartender em 2026 e onde estão as vagas.", coverImage: IMG[8], content: null },
  { slug: "melhor-curso-bartender-sao-paulo-escola-coquetelaria", title: "Como escolher o melhor curso de bartender em São Paulo?", date: "2026-09-09", category: "Carreira", excerpt: "Como escolher o melhor curso de bartender em São Paulo: o que avaliar antes de se matricular.", coverImage: IMG[9], content: null },
  { slug: "calcular-custo-drinks-eventos", title: "Calcular custo de drinks para eventos", date: "2026-09-09", category: "Eventos", excerpt: "Guia prático para calcular o custo de drinks em eventos e precificar com margem.", coverImage: IMG[10], content: null },
  { slug: "como-montar-bar-itinerante-festas-casamentos", title: "Como montar um bar itinerante para festas e casamentos", date: "2026-09-09", category: "Eventos", excerpt: "Aprenda a montar um bar itinerante para festas e casamentos, da estrutura ao atendimento.", coverImage: IMG[11], content: null },
  { slug: "consultoria-para-bares-quando-buscar-beneficios", title: "Quando buscar consultoria para bares e quais os benefícios", date: "2026-09-09", category: "Consultoria", excerpt: "Quando buscar consultoria para bares e quais os benefícios para o seu negócio.", coverImage: IMG[12], content: null },
  { slug: "sete-tendencias-de-coquetelaria-para-2026", title: "Sete tendências de coquetelaria para ficar de olho em 2026", date: "2026-09-09", category: "Mixologia", excerpt: "Sete tendências de coquetelaria para ficar de olho em 2026, do low-ABV aos drinks autorais.", coverImage: IMG[13], content: null },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatBlogDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
