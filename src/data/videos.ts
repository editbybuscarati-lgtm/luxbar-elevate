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
import video301 from "@/assets/video-301.mp4.asset.json";
import poster301 from "@/assets/video-301-poster.jpg.asset.json";

export type LuxVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
  /** Proporção original do vídeo (largura / altura). */
  ratio: string;
};

export const videos = {
  reel: {
    src: video014.url,
    ratio: "720 / 1280",
    poster: poster014.url,
    title: "Drinks autorais da LuxBar",
    description:
      "Mojito, Basil Smash, Whisky Sour e Pisco Sour preparados na bancada do bar-escola.",
  },
  espressoMartini: {
    src: video004.url,
    ratio: "720 / 1280",
    poster: poster004.url,
    title: "Finalização de um Espresso Martini",
    description:
      "Close da finalização: espuma perfeita e o toque final de cacau sobre a taça.",
  },
  margarita: {
    src: video019.url,
    ratio: "720 / 1280",
    poster: poster019.url,
    title: "Frozen Margarita com borda de sal",
    description:
      "Textura, borda de sal e apresentação — detalhes que separam o amador do profissional.",
  },
  flambe: {
    src: video063.url,
    ratio: "478 / 850",
    poster: poster063.url,
    title: "Técnica de flambar as raspas de laranja",
    description:
      "Instrutor demonstrando o flambado do óleo da casca de laranja sobre o coquetel.",
  },
  molecular: {
    src: video117.url,
    ratio: "480 / 848",
    poster: poster117.url,
    title: "Mixologia molecular: esferificação",
    description:
      "Aula de esferificação — uma das técnicas avançadas do módulo de coquetelaria e mixologia.",
  },
  stirred: {
    src: video301.url,
    ratio: "480 / 864",
    poster: poster301.url,
    title: "Aluna preparando um coquetel batido no mixing glass",
    description:
      "Do stir ao coado na taça: execução completa de um clássico durante a aula prática.",
  },
  mojito: {
    src: video257.url,
    ratio: "1 / 1",
    poster: poster257.url,
    title: "Mojito finalizado no balcão",
    description: "Drink pronto para o serviço, com o padrão de apresentação da casa.",
  },
} satisfies Record<string, LuxVideo>;

// Prioridade: alunos e instrutores executando técnicas e coquetéis.
export const homeVideos: LuxVideo[] = [
  videos.espressoMartini,
  videos.margarita,
  videos.mojito,
];

// Página "A LuxBar": pessoas executando técnicas e preparando os drinks.
export const practiceVideos: LuxVideo[] = [
  videos.stirred,
  videos.flambe,
  videos.molecular,
];
