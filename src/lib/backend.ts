import 'server-only';

/** Without BACKEND_URL the live site runs on its own: the starter projects show, and the contact form says that it could not send. */
export const hasBackend = Boolean(process.env.BACKEND_URL) || process.env.NODE_ENV !== 'production';

const url = (process.env.BACKEND_URL || 'http://127.0.0.1:4010').replace(/\/$/, '');

/** Calls the Hono backend. It only answers to those who know INTERNAL_API_KEY, so this must stay on the server. */
export const backend = (path: string, { headers, ...init }: RequestInit = {}) =>
  fetch(`${url}${path}`, {
    signal: AbortSignal.timeout(30_000),
    ...init,
    headers: { ...(headers as Record<string, string>), 'x-internal-key': process.env.INTERNAL_API_KEY ?? '' },
  });
