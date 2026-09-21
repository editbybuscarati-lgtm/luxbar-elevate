export type LuxVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
  ratio: string;
};

export const videos = {
  espressoMartini: {
    src: "/assets/video-004.mp4",
    ratio: "720 / 1280",
    poster: "/assets/video-004-poster.jpg",
    title: "Finalização de um Espresso Martini",
    description:
      "Close da finalização: espuma perfeita e o toque final de cacau sobre a taça.",
  },
  margarita: {
    src: "/assets/video-019.mp4",
    ratio: "720 / 1280",
    poster: "/assets/video-019-poster.jpg",
    title: "Frozen Margarita com borda de sal",
    description:
      "Textura, borda de sal e apresentação — detalhes que separam o amador do profissional.",
  },
  flambe: {
    src: "/assets/video-063.mp4",
    ratio: "478 / 850",
    poster: "/assets/video-063-poster.jpg",
    title: "Técnica de flambar as raspas de laranja",
    description:
      "Instrutor demonstrando o flambado do óleo da casca de laranja sobre o coquetel.",
  },
  molecular: {
    src: "/assets/video-117.mp4",
    ratio: "480 / 848",
    poster: "/assets/video-117-poster.jpg",
    title: "Mixologia molecular: esferificação",
    description:
      "Aula de esferificação — uma das técnicas avançadas do módulo de coquetelaria e mixologia.",
  },
  stirred: {
    src: "/assets/video-301.mp4",
    ratio: "480 / 864",
    poster: "/assets/video-301-poster.jpg",
    title: "Aluna preparando um coquetel clássico",
    description:
      "Do stir ao coado na taça: execução completa de um clássico durante a aula prática.",
  },
  mojito: {
    src: "/assets/video-257.mp4",
    ratio: "1 / 1",
    poster: "/assets/video-257-poster.jpg",
    title: "Mojito finalizado no balcão",
    description: "Drink pronto para o serviço, com o padrão de apresentação da casa.",
  },
} satisfies Record<string, LuxVideo>;

export const homeVideos: LuxVideo[] = [
  videos.espressoMartini,
  videos.margarita,
  videos.mojito,
];

export const practiceVideos: LuxVideo[] = [
  videos.stirred,
  videos.flambe,
  videos.molecular,
];
