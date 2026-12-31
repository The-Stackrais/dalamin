import 'server-only';
import { cookies, headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { cache } from 'react';
import { backend } from '@/lib/backend';
import { adminPath, isAdminPath, passHeader, sessionCookie } from './address';
import type { Answer, Me } from './types';

/** Answers with a 404 unless the visitor came through the secret address. */
export async function guard() {
  if (!isAdminPath((await headers()).get(passHeader))) notFound();
}

type Options = { body?: unknown; file?: ArrayBuffer };

/** One call to the backend, in the name of the person who is signed in. The backend checks every one of them. */
export async function api<T = object>(method: string, path: string, { body, file }: Options = {}): Promise<Answer<T>> {
  await guard();
  const incoming = await headers();
  const token = (await cookies()).get(sessionCookie.name)?.value;
  try {
    const response = await backend(`/admin${path}`, {
      method,
      cache: 'no-store',
      body: file ?? (body === undefined ? undefined : JSON.stringify(body)),
      headers: {
        'content-type': file ? 'application/octet-stream' : 'application/json',
        'x-forwarded-for': incoming.get('x-forwarded-for') ?? '',
        'x-device': (incoming.get('user-agent') ?? 'Unknown device').replace(/[^\x20-\x7e]/g, '').slice(0, 300),
        ...(token && { authorization: `Bearer ${token}` }),
      },
    });
    return (await response.json()) as Answer<T>;
  } catch (error) {
    console.error(`Dashboard: ${method} ${path} failed:`, (error as Error).message);
    return { ok: false, error: 'offline' };
  }
}

/** The data for a page. Sends people without a session to the login. */
export async function load<T>(path: string): Promise<T> {
  const answer = await api<T>('GET', path);
  if (answer.ok) return answer;
  if (answer.error === 'signed_out') redirect(`/${adminPath}/login`);
  if (answer.error === 'not_found' || answer.error === 'owners_only') notFound();
  throw new Error(answer.error);
}

export const getMe = cache(() => load<Me>('/me'));
