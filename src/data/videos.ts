import video004 from "@/assets/video-004.mp4.asset.json";
import poster004 from "@/assets/video-004-poster.jpg.asset.json";
import video014 from "@/assets/video-014.mp4.asset.json";
import poster014 from "@/assets/video-014-poster.jpg.asset.json";
import video019 from "@/assets/video-019.mp4.asset.json";
import poster019 from "@/assets/video-019-poster.jpg.asset.json";
import video063 from "@/assets/video-063.mp4.asset.json";
import poster063 from "@/assets/video-063-poster.jpg.asset.json";
import video117 from "@/assets/video-117.mp4.asset.json";
import poster117 from "@/assets/video-117-poster.jpg.asset.json";
import video257 from "@/assets/video-257.mp4.asset.json";
import poster257 from "@/assets/video-257-poster.jpg.asset.json";

export type LuxVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
};

export const videos = {
  reel: {
    src: video014.url,
    poster: poster014.url,
    title: "Drinks autorais da LuxBar",
    description:
      "Mojito, Basil Smash, Whisky Sour e Pisco Sour preparados na bancada do bar-escola.",
  },
  espressoMartini: {
    src: video004.url,
    poster: poster004.url,
    title: "Finalização de um Espresso Martini",
    description:
      "Close da finalização: espuma perfeita e o toque final de cacau sobre a taça.",
  },
  margarita: {
    src: video019.url,
    poster: poster019.url,
    title: "Frozen Margarita com borda de sal",
    description:
      "Textura, borda de sal e apresentação — detalhes que separam o amador do profissional.",
  },
  flambe: {
    src: video063.url,
    poster: poster063.url,
    title: "Técnica de flambar as raspas de laranja",
    description:
      "Instrutor demonstrando o flambado do óleo da casca de laranja sobre o coquetel.",
  },
  molecular: {
    src: video117.url,
    poster: poster117.url,
    title: "Mixologia molecular: esferificação",
    description:
      "Aula de esferificação — uma das técnicas avançadas do módulo de coquetelaria e mixologia.",
  },
  mojito: {
    src: video257.url,
    poster: poster257.url,
    title: "Mojito finalizado no balcão",
    description: "Drink pronto para o serviço, com o padrão de apresentação da casa.",
  },
} satisfies Record<string, LuxVideo>;

export const homeVideos: LuxVideo[] = [
  videos.reel,
  videos.espressoMartini,
  videos.margarita,
];

export const practiceVideos: LuxVideo[] = [
  videos.molecular,
  videos.flambe,
  videos.mojito,
];
