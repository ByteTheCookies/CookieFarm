import path from 'node:path';
import { createOpenAPI } from 'fumadocs-openapi/server';

export const openapi = createOpenAPI({
  input: [path.resolve(process.cwd(), '../cookiefarm/server/api/docs/swagger.json')],
});
