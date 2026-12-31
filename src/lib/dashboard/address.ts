import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';

/** The secret first part of the dashboard address. Without a long one the dashboard is closed. */
export const adminPath = /^[\w-]{24,}$/.test(process.env.ADMIN_PATH ?? '') ? process.env.ADMIN_PATH! : null;

/** proxy.ts adds this header after it checked the address. Pages without it answer with a 404. */
export const passHeader = 'x-dashboard-pass';

const digest = (text: string) => createHash('sha256').update(text).digest();
export const isAdminPath = (text: string | null | undefined) => adminPath !== null && timingSafeEqual(digest(text ?? ''), digest(adminPath));

const live = process.env.NODE_ENV === 'production';
/** The __Host- prefix makes browsers insist on HTTPS and on this exact domain. */
export const sessionCookie = {
  name: live ? '__Host-session' : 'session',
  options: { httpOnly: true, secure: live, sameSite: 'strict', path: '/' } as const,
};
