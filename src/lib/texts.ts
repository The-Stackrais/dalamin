import { lang } from 'next/root-params';
import { texts } from '@/content';
import { isLanguage, mainLanguage, type Language } from './language';

/** The language of the page that is being made. For Server Components only. */
export async function getLanguage(): Promise<Language> {
  const value = await lang();
  return isLanguage(value) ? value : mainLanguage;
}

/** Every text of the page, in its own language. */
export const getTexts = async () => texts[await getLanguage()];
