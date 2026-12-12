import type { APIRoute, GetStaticPaths } from 'astro';
import { docsLlms } from '@/lib/source';

export const prerender = true;

// `/llms.txt`, `/llms-full.txt` and `<page>.md` for every docs page
export const getStaticPaths = (async () => {
  return (await docsLlms.files()).map((path) => ({ params: { path: decodeURI(path.slice(1)) } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => (await docsLlms.serve(`/${params.path}`))!;
