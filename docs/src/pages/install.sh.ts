import type { APIRoute } from 'astro';

export const prerender = false;

const BRANCH = process.env.BRANCH || 'dev';
const GITHUB_RAW_URL = `https://raw.githubusercontent.com/ByteTheCookies/CookieFarm/${BRANCH}/install.sh`;

export const GET: APIRoute = async () => {
  const res = await fetch(GITHUB_RAW_URL);
  if (!res.ok) return new Response('Failed to fetch script', { status: 502 });

  return new Response(await res.text(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
