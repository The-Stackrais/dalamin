import type { Project } from '@/content/en/projects';

export type Failure = { ok: false; error: string; fields?: Record<string, string> };
export type Answer<T = object> = ({ ok: true } & T) | Failure;

export type Role = 'owner' | 'editor';
export type Me = { id: string; name: string; email: string; role: Role; sessionId: string; unread: number; canEmail: boolean };

export type MessageStatus = 'new' | 'open' | 'won' | 'closed';
export type Counts = Record<MessageStatus | 'unread', number>;
export type Message = { id: string; createdAt: string; name: string; email: string; phone: string | null; service: string | null; message: string | null; status: MessageStatus; read: boolean };
export type Reply = { id: string; kind: 'email' | 'note'; who: string; createdAt: string; text: string };

export type ProjectContent = Omit<Project, 'slug' | 'image'>;
export type Picture = { id: string; width: number; height: number };
export type StaffProject = { id: string; slug: string; published: boolean; updatedAt: string; updatedBy: string; content: ProjectContent; image: Picture | null };
export type ProjectInput = { content: ProjectContent; published: boolean; mediaId: string | null };

export type Person = { id: string; email: string; name: string; role: Role; blocked: boolean; ready: boolean; lastLoginAt: string | null; inviteUntil: string | null };
export type Device = { id: string; device: string; ip: string; createdAt: string; usedAt: string; current: boolean };
export type ActivityRow = { id: number; at: string; who: string; action: string; about: string; ip: string };
