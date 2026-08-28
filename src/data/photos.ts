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
