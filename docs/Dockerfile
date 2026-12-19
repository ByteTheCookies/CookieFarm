# syntax=docker.io/docker/dockerfile:1

# see all versions at https://hub.docker.com/r/oven/bun/tags
FROM oven/bun:1.5.0-alpine AS base

FROM base AS deps
WORKDIR /app
COPY ./docs/package.json ./docs/bun.lock ./
RUN bun install --frozen-lockfile

FROM base AS builder
WORKDIR /app
RUN apk add --no-cache git
COPY --from=deps /app/node_modules ./node_modules
COPY ./docs .
COPY ./cookiefarm/server/api/docs/swagger.json /cookiefarm/server/api/docs/swagger.json
ENV ASTRO_TELEMETRY_DISABLED=1
RUN bun run build && bun run compile

# Same libc (musl) as the builder: bun compile doesn't cross-compile.
FROM alpine:3.22 AS runner
WORKDIR /app
# Bun's musl build links libstdc++ dynamically.
RUN apk add --no-cache libstdc++ && adduser -S -u 1001 docs
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8882
COPY --from=builder /app/dist/docs-server ./docs-server
# the MCP route builds the source, OpenAPI pages included, at runtime
COPY --from=builder /cookiefarm/server/api/docs/swagger.json /cookiefarm/server/api/docs/swagger.json
USER docs
EXPOSE 8882
CMD ["./docs-server"]
