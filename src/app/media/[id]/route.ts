import { backend, hasBackend } from '@/lib/backend';

/** Pictures that were uploaded in the dashboard. They never change, so browsers may keep them. */
export async function GET(_request: Request, { params }: RouteContext<'/media/[id]'>) {
  const { id } = await params;
  if (!hasBackend || !/^[0-9a-f-]{36}$/.test(id)) return new Response('Not found', { status: 404 });
  const response = await backend(`/api/media/${id}`, { cache: 'no-store' });
  if (!response.ok) return new Response('Not found', { status: response.status === 404 ? 404 : 502 });
  return new Response(response.body, {
    headers: { 'content-type': 'image/webp', 'cache-control': 'public, max-age=31536000, immutable', 'content-security-policy': "default-src 'none'; sandbox" },
  });
}
