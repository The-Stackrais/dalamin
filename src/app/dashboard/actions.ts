'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { adminPath, sessionCookie } from '@/lib/dashboard/address';
import { api, guard } from '@/lib/dashboard/api';
import type { Answer, MessageStatus, ProjectInput, Role } from '@/lib/dashboard/types';

// Anybody could call these with made-up values. The backend checks who is asking and what they send.

const home = `/${adminPath}`;

/** Ids become part of an address, so nothing but an id may get through. */
function safeId(id: string) {
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id)) throw new Error('Not an id');
  return id;
}

async function call<T = object>(method: string, path: string, body?: unknown): Promise<Answer<T>> {
  const answer = await api<T>(method, path, { body });
  if (!answer.ok && answer.error === 'signed_out') redirect(`${home}/login`);
  return answer;
}

const keepSession = async (token: string) => (await cookies()).set(sessionCookie.name, token, sessionCookie.options);
const forgetSession = async () => (await cookies()).set(sessionCookie.name, '', { ...sessionCookie.options, maxAge: 0 });

/** Shows the change on the dashboard and on every public page with projects. */
function refreshSite() {
  updateTag('projects');
  revalidatePath('/', 'layout');
}

// ---------- Signing in and out ----------

export async function login(input: { email: string; password: string; code: string }): Promise<Answer> {
  const answer = await api<{ token: string }>('POST', '/login', { body: input });
  if (!answer.ok) return answer;
  await keepSession(answer.token);
  redirect(home);
}

export async function openInvite(token: string) {
  return api<{ name: string; email: string; secret: string; qr: string }>('POST', '/invite/open', { body: { token } });
}

export async function acceptInvite(input: { token: string; password: string; code: string }): Promise<Answer<{ codes: string[] }>> {
  const answer = await api<{ token: string; codes: string[] }>('POST', '/invite/accept', { body: input });
  if (!answer.ok) return answer;
  await keepSession(answer.token);
  return { ok: true, codes: answer.codes };
}

export async function logout() {
  await guard();
  await api('POST', '/logout');
  await forgetSession();
  redirect(`${home}/login`);
}

export async function confirmCode(code: string) {
  return call('POST', '/confirm', { code });
}

// ---------- Messages ----------

export async function setStatus(id: string, status: MessageStatus) {
  const answer = await call('PATCH', `/messages/${safeId(id)}`, { status });
  revalidatePath(home, 'layout');
  return answer;
}

export async function sendReply(id: string, input: { kind: 'email' | 'note'; text: string }) {
  const answer = await call('POST', `/messages/${safeId(id)}/replies`, input);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}

export async function deleteMessage(id: string) {
  return call('DELETE', `/messages/${safeId(id)}`);
}

// ---------- Projects ----------

export async function saveProject(id: string | null, input: ProjectInput) {
  const answer = await call<{ id: string }>(id ? 'PUT' : 'POST', id ? `/projects/${safeId(id)}` : '/projects', input);
  if (answer.ok) refreshSite();
  return answer;
}

export async function deleteProject(id: string) {
  const answer = await call('DELETE', `/projects/${safeId(id)}`);
  if (answer.ok) refreshSite();
  return answer;
}

export async function sortProjects(ids: string[]) {
  const answer = await call('POST', '/projects/order', { ids });
  if (answer.ok) refreshSite();
  return answer;
}

// ---------- People ----------

export async function inviteUser(input: { name: string; email: string; role: Role }) {
  const answer = await call<{ invite: string }>('POST', '/users', input);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}

export async function changeUser(id: string, change: { role?: Role; blocked?: boolean }) {
  const answer = await call('PATCH', `/users/${safeId(id)}`, change);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}

export async function resetUser(id: string) {
  const answer = await call<{ invite: string }>('POST', `/users/${safeId(id)}/reset`);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}

export async function removeUser(id: string) {
  const answer = await call('DELETE', `/users/${safeId(id)}`);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}

// ---------- My account ----------

export async function changePassword(input: { current: string; password: string }) {
  return call('POST', '/account/password', input);
}

export async function newRecoveryCodes() {
  return call<{ codes: string[] }>('POST', '/account/codes');
}

export async function endSession(id: string) {
  const answer = await call('DELETE', `/account/sessions/${safeId(id)}`);
  if (answer.ok) revalidatePath(home, 'layout');
  return answer;
}
