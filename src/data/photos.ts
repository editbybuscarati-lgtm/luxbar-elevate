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
    src: "/assets/curso-iniciante.jpg",
    alt: "Bartender jovem preparando um coquetel com a coqueteleira em um bar elegante",
  },
  cursoIntensivo: {
    src: "/assets/curso-intensivo.jpg",
    alt: "Bartender preparando vários drinks em um bar movimentado",
  },
  cursoMixologia: {
    src: "/assets/curso-mixologia.jpg",
    alt: "Bartender de colete misturando um coquetel em um ambiente sofisticado",
  },
  cursoFlair: {
    src: "/assets/curso-flair.jpg",
    alt: "Bartender demonstrando técnica de despejo com garrafa e coqueteleira",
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
  photos.balcao1,
  photos.turmaJulho1,
  photos.turmaJulho3,
  photos.balcao2,
];

export const structurePhotos: LuxPhoto[] = [
  photos.balcao2,
  photos.turmaJunho,
  photos.turmaJulho2,
  photos.turmaJulho4,
  photos.turmaAgosto,
  photos.instructor,
];
