import instructor from "@/assets/20260625_125819.jpg.asset.json";
import turmaJunho from "@/assets/20260626_120727.jpg.asset.json";
import turmaJulho1 from "@/assets/20260720_125433.jpg.asset.json";
import turmaJulho2 from "@/assets/20260720_125457.jpg.asset.json";
import turmaJulho3 from "@/assets/20260731_120833.jpg.asset.json";
import turmaJulho4 from "@/assets/20260731_120843.jpg.asset.json";
import turmaAgosto from "@/assets/20260731_221540.jpg.asset.json";
import balcao1 from "@/assets/20260814_224900.jpg.asset.json";
import balcao2 from "@/assets/20260814_224919.jpg.asset.json";
import cursoIniciante from "@/assets/curso-iniciante.jpg.asset.json";
import cursoIntensivo from "@/assets/curso-intensivo.jpg.asset.json";
import cursoMixologia from "@/assets/curso-mixologia.jpg.asset.json";
import cursoFlair from "@/assets/curso-flair.jpg.asset.json";
import cursoOnline from "@/assets/curso-online.jpg.asset.json";
import eventoCasamento from "@/assets/evento-casamento.jpg.asset.json";
import eventoCorporativo from "@/assets/evento-corporativo.jpg.asset.json";
import eventoBarMontado from "@/assets/evento-bar-montado.jpg.asset.json";
import eventoDrinks from "@/assets/evento-drinks-autorais.jpg.asset.json";
import consultoriaCarta from "@/assets/consultoria-carta.jpg.asset.json";
import consultoriaTreinamento from "@/assets/consultoria-treinamento.jpg.asset.json";

export type LuxPhoto = { src: string; alt: string };


export const photos = {
  instructor: {
    src: instructor.url,
    alt: "Instrutor da LuxBar atrás do balcão com um drink finalizado em taça",
  },
  turmaJunho: {
    src: turmaJunho.url,
    alt: "Turma de bartender da LuxBar exibindo os certificados no bar-escola",
  },
  turmaJulho1: {
    src: turmaJulho1.url,
    alt: "Alunos de coquetelaria e mixologia com certificados após a formação",
  },
  turmaJulho2: {
    src: turmaJulho2.url,
    alt: "Formandos do curso de coquetelaria e mixologia da LuxBar",
  },
  turmaJulho3: {
    src: turmaJulho3.url,
    alt: "Turma de bartender profissional iniciante com os certificados LuxBar",
  },
  turmaJulho4: {
    src: turmaJulho4.url,
    alt: "Instrutor comemorando com a turma certificada da LuxBar",
  },
  turmaAgosto: {
    src: turmaAgosto.url,
    alt: "Turma cheia de alunos certificados no bar-escola da LuxBar",
  },
  balcao1: {
    src: balcao1.url,
    alt: "Alunos em aula prática atrás da bancada de bar da LuxBar",
  },
  balcao2: {
    src: balcao2.url,
    alt: "Alunos e instrutor durante aula prática com garrafas e utensílios de bar",
  },
} satisfies Record<string, LuxPhoto>;

/**
 * Imagens ilustrativas (banco de imagens) usadas em cursos, eventos e consultoria.
 * Podem ser substituídas por fotos reais assim que a LuxBar enviar o material.
 */
export const stockPhotos = {
  cursoIniciante: {
    src: cursoIniciante.url,
    alt: "Bartender iniciante preparando um coquetel na coqueteleira atrás do balcão",
  },
  cursoIntensivo: {
    src: cursoIntensivo.url,
    alt: "Bartender servindo coquetéis clássicos em ritmo acelerado de serviço",
  },
  cursoMixologia: {
    src: cursoMixologia.url,
    alt: "Bartender finalizando um coquetel de mixologia molecular com espuma e defumação",
  },
  cursoFlair: {
    src: cursoFlair.url,
    alt: "Bartender executando movimentos de working flair com garrafas atrás do bar",
  },
  cursoOnline: {
    src: cursoOnline.url,
    alt: "Aluno assistindo à aula online de bartender com utensílios de bar sobre a bancada",
  },
  eventoCasamento: {
    src: eventoCasamento.url,
    alt: "Bar de casamento à noite com bartender servindo drinks autorais aos convidados",
  },
  eventoCorporativo: {
    src: eventoCorporativo.url,
    alt: "Bartenders servindo coquetéis em evento corporativo de networking",
  },
  eventoBarMontado: {
    src: eventoBarMontado.url,
    alt: "Estrutura de bar montada para evento, com garrafas, cristaleria, gelo e frutas",
  },
  eventoDrinks: {
    src: eventoDrinks.url,
    alt: "Três coquetéis autorais finalizados sobre o balcão de um bar",
  },
  consultoriaCarta: {
    src: consultoriaCarta.url,
    alt: "Carta de drinks impressa sobre o balcão ao lado de um coquetel finalizado",
  },
  consultoriaTreinamento: {
    src: consultoriaTreinamento.url,
    alt: "Consultor treinando a equipe de bar de um restaurante atrás do balcão",
  },
} satisfies Record<string, LuxPhoto>;

export const eventGalleryPhotos: LuxPhoto[] = [
  stockPhotos.eventoCasamento,
  stockPhotos.eventoCorporativo,
  stockPhotos.eventoBarMontado,
  stockPhotos.eventoDrinks,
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
