import type { APIRoute, GetStaticPaths } from 'astro';
import { openapi } from '@/lib/openapi';

export const prerender = true;

export const getStaticPaths = (async () => {
  return Object.keys(await openapi.getSchemas()).map((id) => ({ params: { id } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  return Response.json((await openapi.getSchema(params.id!)).bundled);
};
