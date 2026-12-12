import path from 'node:path';
import { createOpenAPI } from 'fumadocs-openapi/server';

export const openapi = createOpenAPI({
  // IDs end up in URLs (`/api/openapi/[id]`), keep them URL-safe
  input: { cookiefarm: path.resolve(process.cwd(), '../cookiefarm/server/api/docs/swagger.json') },
  // pages load the document once from `/api/openapi/[id]` instead of embedding it
  includeDocument: false,
});
