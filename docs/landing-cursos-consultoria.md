# Landing de cursos + consultoria — o que falta configurar

Branch `feat/landing-cursos-consultoria`. Nada publicado sem aprovação do Steeven.

## Páginas
- Nova rota `/cursos-de-bartender` (`src/routes/cursos-de-bartender.tsx`), no endereço dos anúncios, com âncoras `#bartender-iniciante`, `#bartender-intensivo`, `#mixologia`, `#curso-particular`, `#aluxbar` e `#working-flair`.
- `/consultoria` atualizada (`src/routes/consultoria.tsx`), CTAs para https://form.respondi.app/8zSFkTrf
- `/cursos` não foi alterada.
- Visual igual ao da mentoria: fundo preto, dourado, botões amarelos/dourados, fontes Archivo (títulos) e Manrope (textos), reaproveitando `Section`, `SectionHeader` e `LuxButton`.

## Vídeo da Mixologia — confirmação pendente
- Hoje na landing legada: https://www.youtube.com/watch?v=bkDtsVTPURE (mantido no código)
- Shorts de referência que o Steeven manda aos leads: https://youtube.com/shorts/rOu_x49pgTE
- Não trocar até ele confirmar. A troca é só mudar o `youtubeId` da seção Mixologia.

## Formulário (nome, WhatsApp, curso)
Código pronto em `src/components/lux/LeadForm.tsx` + `src/lib/lead.functions.ts`.
Sem os secrets abaixo, o envio mostra o caminho alternativo do WhatsApp.

Configurar nos secrets do ambiente (Cloudflare Worker e/ou GitHub Actions), nunca em chat:

Kommo — uma das opções:
- `KOMMO_WEBHOOK_URL` (webhook que recebe o lead em JSON), ou
- `KOMMO_SUBDOMAIN` + `KOMMO_ACCESS_TOKEN` (opcionais: `KOMMO_PIPELINE_ID`, `KOMMO_STATUS_ID`)

E-mail — uma das opções:
- `LEAD_EMAIL_WEBHOOK_URL` (webhook que dispara o e-mail), ou
- `RESEND_API_KEY` + `LEAD_EMAIL_TO` + `LEAD_EMAIL_FROM`

## Conversão do Google
No envio confirmado, o formulário dispara no GTM (GTM-WDWWRNR8, já no site)
os eventos `form_submit` e `generate_lead` no dataLayer.
Falta, no GTM/Google Ads: criar o acionador pelo evento `generate_lead`
e ligar à tag de conversão da campanha dos cursos.

## Antes de publicar
1. Aprovação do Steeven no pull request.
2. Secrets do Kommo e do e-mail configurados e envio de teste conferido nos dois canais.
3. Acionador de conversão criado no GTM.
4. Confirmar a troca (ou não) do vídeo da Mixologia.
5. Rodar build/lint do projeto (a rota nova entra na árvore de rotas gerada no build).
