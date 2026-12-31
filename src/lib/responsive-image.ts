import { imageVariants } from "@/data/image-variants";

/**
 * Props responsivas de uma imagem local do site (Correção 4 da auditoria):
 * `srcSet` com as variantes geradas + o arquivo original, `sizes` e as
 * dimensões intrínsecas (`width`/`height`) para o navegador reservar o
 * espaço antes da imagem carregar (sem deslocamento de layout, CLS).
 * Para imagens fora do mapa (externas ou ainda sem variantes), devolve só
 * o que existir — no pior caso, nada muda.
 */
export function responsiveProps(
  src: string,
  sizes?: string,
): {
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
} {
  const info = imageVariants[src];
  if (!info) return {};
  const out: { srcSet?: string; sizes?: string; width?: number; height?: number } = {
    width: info.width,
    height: info.height,
  };
  if (info.variants.length) {
    out.srcSet = [
      ...info.variants.map((v) => `${v.src} ${v.w}w`),
      `${src} ${info.width}w`,
    ].join(", ");
    if (sizes) out.sizes = sizes;
  }
  return out;
}
