export type LuxPhoto = { src: string; alt: string };

export const photos = {
  instructor: {
    src: "/assets/20260625_125819.jpg",
    alt: "Instrutor da LuxBar atrás do balcão com um drink finalizado em taça",
  },
  turmaJunho: {
    src: "/assets/20260626_120727.jpg",
    alt: "Turma de bartender da LuxBar exibindo os certificados no bar-escola",
  },
  turmaJulho1: {
    src: "/assets/20260720_125433.jpg",
    alt: "Alunos de coquetelaria e mixologia com certificados após a formação",
  },
  turmaJulho2: {
    src: "/assets/20260720_125457.jpg",
    alt: "Formandos do curso de coquetelaria e mixologia da LuxBar",
  },
  turmaJulho3: {
    src: "/assets/20260731_120833.jpg",
    alt: "Turma de bartender profissional iniciante com os certificados LuxBar",
  },
  turmaJulho4: {
    src: "/assets/20260731_120843.jpg",
    alt: "Instrutor comemorando com a turma certificada da LuxBar",
  },
  turmaAgosto: {
    src: "/assets/20260731_221540.jpg",
    alt: "Turma cheia de alunos certificados no bar-escola da LuxBar",
  },
  balcao1: {
    src: "/assets/20260814_224900.jpg",
    alt: "Alunos em aula prática atrás da bancada de bar da LuxBar",
  },
  balcao2: {
    src: "/assets/20260814_224919.jpg",
    alt: "Alunos e instrutor durante aula prática com garrafas e utensílios de bar",
  },
} satisfies Record<string, LuxPhoto>;

export const stockPhotos = {
  cursoIniciante: {
    src: "/assets/curso-iniciante-202610.jpg",
    alt: "Aluna finalizando um coquetel com orientação do instrutor na LuxBar",
  },
  cursoIntensivo: {
    src: "/assets/curso-intensivo-202610.png",
    alt: "Aluno preparando drinks durante o curso intensivo da LuxBar",
  },
  cursoMixologia: {
    src: "/assets/curso-mixologia-202610.jpg",
    alt: "Aluno preparando um coquetel em camadas na aula de coquetelaria e mixologia",
  },
  cursoFlair: {
    src: "/assets/curso-flair-202610.png",
    alt: "Turma da LuxBar com certificados no bar-escola",
  },
  cursoOnline: {
    src: "/assets/curso-online.jpg",
    alt: "Bancada com ingredientes e utensílios organizados para o preparo de coquetéis",
  },
  eventoCasamento: {
    src: "/assets/evento-casamento.jpg",
    alt: "Bar decorado em recepção de casamento com iluminação ambiente e folhagens",
  },
  eventoCorporativo: {
    src: "/assets/evento-corporativo.jpg",
    alt: "Convidados confraternizando durante um evento social com serviço de bebidas",
  },
  eventoBarMontado: {
    src: "/assets/evento-bar-montado.jpg",
    alt: "Estrutura de bar montada ao ar livre com garrafas e copos de cristal",
  },
  eventoDrinks: {
    src: "/assets/evento-drinks-autorais.jpg",
    alt: "Coquetéis coloridos com guarnições frescas dispostos sobre o balcão",
  },
  consultoriaCarta: {
    src: "/assets/consultoria-carta.jpg",
    alt: "Cardápio de bebidas aberto sobre a mesa de um bar",
  },
  consultoriaTreinamento: {
    src: "/assets/consultoria-treinamento.jpg",
    alt: "Bartender preparando um coquetel em um bar, demonstrando técnica de mixologia",
  },
} satisfies Record<string, LuxPhoto>;

/** Fotos reais da LuxBar primeiro; as ilustrativas completam a galeria. */
export const eventGalleryPhotos: LuxPhoto[] = [
  photos.balcao2,
  photos.instructor,
  photos.balcao1,
  stockPhotos.eventoBarMontado,
];

export const galleryPhotos: LuxPhoto[] = [
  { src: "/assets/galeria-aula-01.png", alt: "Aluna apresentando o drink preparado em aula" },
  { src: "/assets/galeria-aula-02.png", alt: "Aluno com coquetel e coqueteleiras na bancada" },
  { src: "/assets/galeria-aula-03.png", alt: "Aluno praticando o serviço de bar" },
  { src: "/assets/galeria-aula-04.png", alt: "Coquetéis preparados durante a aula prática" },
];

export const structurePhotos: LuxPhoto[] = [
  { src: "/assets/galeria-turma-01.jpg", alt: "Turma reunida com certificados na LuxBar" },
  { src: "/assets/galeria-turma-02.png", alt: "Alunos certificados no bar-escola" },
  { src: "/assets/galeria-pratica-01.png", alt: "Alunos acompanhando a aula na bancada" },
  { src: "/assets/galeria-pratica-02.png", alt: "Aula prática de corte e preparo de frutas" },
  { src: "/assets/galeria-pratica-03.jpg", alt: "Turma durante a formação presencial" },
  { src: "/assets/galeria-pratica-04.jpg", alt: "Preparação de drinks em aula prática" },
];
