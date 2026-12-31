import type { Language } from '@/lib/language';
import { ar } from './ar';
import { en, type Texts } from './en';

export const texts: Record<Language, Texts> = { ar, en };
export type { Texts };
