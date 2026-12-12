import type { APIRoute } from 'astro';
import { z } from 'zod/mini';
import { blockFeedback, pageFeedback } from '@/components/feedback/schema';
import { sendEmail } from '@/lib/email';

export const prerender = false;

// page feedback (`<Feedback />`) and block feedback (`<FeedbackText />`) share the endpoint
const feedback = z.union([blockFeedback, pageFeedback]);

export const POST: APIRoute = async ({ request }) => {
  const result = feedback.safeParse(await request.json().catch(() => null));
  if (!result.success) return Response.json({ error: 'invalid feedback' }, { status: 400 });

  try {
    await sendEmail(result.data);
  } catch (e) {
    console.error(e);
  }
  return Response.json({});
};
