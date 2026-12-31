import { api } from '@/lib/dashboard/api';
import type { Picture } from '@/lib/dashboard/types';

const largest = 8 * 1024 * 1024;

/** Takes a picture from the project form. The backend opens it and writes a clean copy. */
export async function POST(request: Request) {
  // The session cookie is never sent from another site (SameSite=Strict). This is the second lock.
  const origin = request.headers.get('origin');
  if (!origin || new URL(origin).host !== request.headers.get('host')) return Response.json({ ok: false, error: 'not_allowed' }, { status: 403 });
  if (Number(request.headers.get('content-length') ?? Infinity) > largest) return Response.json({ ok: false, error: 'too_large' }, { status: 413 });
  const answer = await api<Picture>('POST', '/media', { file: await request.arrayBuffer() });
  return Response.json(answer, { status: answer.ok ? 200 : answer.error === 'signed_out' ? 401 : 422 });
}
