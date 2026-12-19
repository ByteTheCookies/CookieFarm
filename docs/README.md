# CookieFarm Documentation

This directory contains architecture and protocol documentation for CookieFarm.

## Reference Documents

- [System Understanding Document](../tech-docs/system-understanding.md)
- [Dependency Graph](../tech-docs/dependency-graph.md)
- [CKP Protocol](../tech-docs/ckp-protocol.md)

## Documentation App

The `docs` project is a [Fumadocs](https://fumadocs.dev) site on [Astro](https://astro.build).

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # static pages + Node server in dist/
bun run start    # serve dist/ (PORT, HOST env vars)
bun run compile  # after build: one executable, dist/docs-server (needs Bun 1.5), what the Docker image ships
```

The OpenAPI pages are generated from `../cookiefarm/server/api/docs/swagger.json`.
The feedback forms (page and selected-text feedback) send emails through Resend and need `RESEND_API_KEY` at runtime.

AI agents can read and search the docs through the MCP server at `/api/mcp`:

```json
{ "mcpServers": { "cookiefarm-docs": { "url": "https://cookiefarm.bytethecookies.org/api/mcp" } } }
```

## Project Notes

- `content/docs` holds the MDX pages, loaded by `src/content.config.ts`.
- `astro.config.mjs` configures the Fumadocs integration (MDX plugins, last modified dates).
- `src/lib/source.ts` builds the content source (MDX + OpenAPI) and the `llms.txt` files.
- `src/components/docs.tsx` and `src/components/home.tsx` are the React islands of the layouts.
- `src/pages` holds the routes: docs, search index, OG images, `llms.txt`/`.md` files, sitemap, feedback, MCP and `install.sh`.
