# DJ Gonaato

Site do DJ Gonaato (Sorriso - MT), migrado do WordPress para Next.js (App Router), TypeScript e Tailwind CSS.

## Site desativado

Hoje todos os endereços respondem **404**. Para reativar, mude `siteDisabled` para `false` em `src/lib/features.ts` e faça push na `main`.

## Rodar

```bash
npm install
npm run dev
npm run lint && npm run build
```

## Onde editar

| Conteúdo | Arquivo |
| --- | --- |
| Contatos, links, tipos de evento, galeria e avaliações | `src/lib/site.ts` |
| Artigos do blog | `src/content/posts.ts` |
| Política de privacidade | `src/content/privacy.ts` |
| Imagens | `public/images/` |

## Domínio

O endereço usado em canonical, sitemap e JSON-LD vem do domínio de produção da Vercel.
Para fixar outro, defina `NEXT_PUBLIC_SITE_URL` (ex.: `https://djgonaato.com`) e publique novamente.

## Blog

O blog está desativado, mas o conteúdo continua no projeto. Para reativar, mude `blogEnabled` para `true` em
`src/lib/features.ts` e publique. Enquanto estiver desativado, `/blog` e as URLs antigas dos artigos redirecionam
para a home; com ele ativo, as URLs antigas redirecionam para `/blog/[slug]`.
