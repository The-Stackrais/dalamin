import type { Metadata } from 'next';
import { site } from '@/content/site';
import { languageInfo, languages, localPath, mainLanguage } from './language';
import { getLanguage } from './texts';

/** What a page looks like when someone shares its link. */
export async function shareCard(path: string, title: string, description: string) {
  const language = await getLanguage();
  return {
    type: 'website' as const,
    siteName: site.name,
    locale: language === 'ar' ? 'ar_SA' : 'en_US',
    url: localPath(language, path),
    title,
    description,
    images: { url: languageInfo[language].share, width: 1200, height: 630, alt: site.fullName },
  };
}

/** The address of a page, and where its other language is. */
export async function addresses(path: string): Promise<Metadata['alternates']> {
  return {
    canonical: localPath(await getLanguage(), path),
    languages: {
      ...Object.fromEntries(languages.map((language) => [languageInfo[language].tag, localPath(language, path)])),
      'x-default': localPath(mainLanguage, path),
    },
  };
}

/** Title, description, addresses and share card for one page. */
export async function pageMetadata(path: string, { title, description }: { title: string; description: string }): Promise<Metadata> {
  return {
    title,
    description,
    alternates: await addresses(path),
    openGraph: await shareCard(path, `${title} | ${site.name}`, description),
  };
}
