# LuxBar

Site da LuxBar — O Espaço do Bartender.

## Fonte principal

Este repositório é a fonte principal do site. As alterações são feitas diretamente no GitHub e publicadas no Cloudflare Workers.

O projeto não depende do Lovable para build, hospedagem ou mídias.

## Desenvolvimento

Requisitos: Node.js e npm.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Deploy no Cloudflare Workers

```sh
npm run deploy
```

O Worker configurado é `luxbar-elevate`.

## Mídias

Fotos, vídeos e posters devem ficar em `public/assets/` e ser referenciados no código por caminhos como:

```text
/assets/arquivo.jpg
/assets/video.mp4
```

Não usar URLs internas de editores externos para as mídias do site.
