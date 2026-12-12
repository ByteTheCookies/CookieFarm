import type { APIRoute } from 'astro';
import { pageFeedback } from '@/components/feedback/schema';
import { sendEmail } from '@/lib/email';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const result = pageFeedback.safeParse(await request.json().catch(() => null));
  if (!result.success) return Response.json({ error: 'invalid feedback' }, { status: 400 });

  try {
    await sendEmail(result.data);
  } catch (e) {
    console.error(e);
  }
  return Response.json({});
};
