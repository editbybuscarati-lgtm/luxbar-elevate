export type LuxVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
};

const cdn = (id: string) => ({
  src: `https://res.cloudinary.com/kogd4h0i/video/upload/${id}.mp4`,
  poster: `https://res.cloudinary.com/kogd4h0i/video/upload/so_2/${id}.jpg`,
});

export const videos = {
  coador: {
    ...cdn("v1787768163/VID_20260529_103605"),
    title: "Técnica de coar e finalizar o drink",
    description: "Aula prática: preparo, coagem e finalização de um clássico na bancada da LuxBar.",
  },
  finalizacao: {
    ...cdn("v1787768157/VID_20260529_103141"),
    title: "Finalização e apresentação em taça",
    description: "Aluno finalizando o drink com garnish, direto do balcão do bar-escola.",
  },
  servico: {
    ...cdn("v1787768155/VID_20260529_104528"),
    title: "Serviço e apresentação do coquetel",
    description: "Postura de bar, serviço e apresentação do coquetel pronto para o cliente.",
  },
  brinde: {
    ...cdn("v1787768140/VID_20260529_202110"),
    title: "Turma brindando os próprios drinks",
    description: "Alunas brindando os coquetéis que prepararam durante a aula prática.",
  },
  aulaPratica: {
    ...cdn("v1787768149/VID_20260527_194127"),
    title: "Aula prática com a turma",
    description: "Turma em atividade nas bancadas durante o módulo prático.",
  },
  turmaBancada: {
    ...cdn("v1787768142/VID_20260609_192235"),
    title: "Bancadas em operação",
    description: "Alunos operando as estações de bar em ritmo real de serviço.",
  },
} satisfies Record<string, LuxVideo>;

export const homeVideos: LuxVideo[] = [videos.coador, videos.brinde, videos.finalizacao];

export const practiceVideos: LuxVideo[] = [
  videos.aulaPratica,
  videos.servico,
  videos.turmaBancada,
];
