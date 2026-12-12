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
```

The OpenAPI pages are generated from `../cookiefarm/server/api/docs/swagger.json`.
The feedback form sends emails through Resend and needs `RESEND_API_KEY` at runtime.

## Project Notes

- `content/docs` holds the MDX pages, loaded by `src/content.config.ts`.
- `astro.config.mjs` configures the Fumadocs integration (MDX plugins, last modified dates).
- `src/lib/source.ts` builds the content source (MDX + OpenAPI) and the `llms.txt` files.
- `src/components/docs.tsx` and `src/components/home.tsx` are the React islands of the layouts.
- `src/pages` holds the routes: docs, search index, OG images, `llms.txt`/`.md` files, feedback and `install.sh`.
