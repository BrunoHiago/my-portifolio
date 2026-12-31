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
