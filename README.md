# Portfólio — Bruno Hiago Xavier

Portfólio de Bruno Hiago Xavier, desenvolvedor full stack em fintech. O destaque é o InvestTrack, controle de investimentos em Go e Next.js, com [demo ao vivo](https://demo-investtrack.brunoxavier.dev.br).

## Tecnologias

- Next.js, React, TypeScript e Tailwind CSS
- MinIO para disponibilização temporária do certificado público

## Conteúdo

Todos os textos, em português e inglês, ficam em `src/content.ts`. Os componentes só exibem o que está lá.

## Desenvolvimento

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Abra `http://localhost:3000`. Para validar antes do deploy:

```bash
pnpm lint
pnpm build
```

## Variáveis de ambiente

Configure `NEXT_PUBLIC_SITE_URL` com o domínio de produção e as variáveis `MINIO_*` somente se desejar servir o certificado pelo storage. A rota aceita apenas o certificado cadastrado no código e produz URLs temporárias de cinco minutos.

## Publicação

URL de produção: [brunoxavier.dev.br](https://brunoxavier.dev.br).

## Cabeçalhos de segurança

O nginx da imagem manda CSP, HSTS (`max-age` de 2 anos, sem `includeSubDomains`, para não valer para os outros apps do domínio) e os demais cabeçalhos de `deploy/`. O CSP lista os scripts inline do build pelo hash (`scripts/csp.mjs`, gerado no `docker build`), sem `'unsafe-inline'`. As páginas antigas de `public/legacy` e `public/projects`, que não têm mais link, carregam scripts de terceiros e por isso rodam em `sandbox`, sem acesso à origem do site. O job `Security headers` da CI confere tudo isso na imagem.
