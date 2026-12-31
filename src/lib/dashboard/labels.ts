import { services } from '@/content/en/services';
import type { MessageStatus } from './types';

export const statusLabels: Record<MessageStatus, string> = { new: 'New', open: 'In talks', won: 'Won', closed: 'Closed' };
export const statusTones = { new: 'violet', open: 'lilac', won: 'leaf', closed: 'plain' } as const;

export const serviceName = (slug: string | null) => services.find((service) => service.slug === slug)?.name ?? slug ?? 'Not sure yet';
