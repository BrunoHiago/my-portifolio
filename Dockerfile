# syntax=docker/dockerfile:1

FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
RUN corepack prepare pnpm@11.6.0 --activate

FROM base AS dependencies
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
RUN pnpm build && node scripts/csp.mjs out csp.conf

# Static site only: no Node.js runtime in production.
FROM nginxinc/nginx-unprivileged:1-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/security-headers.conf deploy/common-headers.conf deploy/legacy-headers.conf /etc/nginx/security/
COPY --from=builder /app/csp.conf /etc/nginx/security/csp.conf
COPY --from=builder /app/out /usr/share/nginx/html
EXPOSE 8080
