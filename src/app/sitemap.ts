import type { MetadataRoute } from 'next';
import { en } from '@/content/en';
import { site } from '@/content/site';
import { languageInfo, languages, localPath, mainLanguage } from '@/lib/language';
import { getProjects } from '@/lib/projects';

const address = (path: string, language = mainLanguage) => `${site.url}${localPath(language, path).replace(/^\/$/, '')}`;

/** Every page in both languages, and each one says where its twin is. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    '/',
    '/services',
    ...en.services.map(({ slug }) => `/services/${slug}`),
    '/who-we-help',
    ...en.industries.map(({ slug }) => `/who-we-help/${slug}`),
    '/projects',
    ...(await getProjects('en')).map(({ slug }) => `/projects/${slug}`),
    '/how-we-work',
    '/about',
    '/contact',
  ];
  return languages.flatMap((language) =>
    pages.map((path) => ({
      url: address(path, language),
      alternates: {
        languages: { ...Object.fromEntries(languages.map((other) => [languageInfo[other].tag, address(path, other)])), 'x-default': address(path) },
      },
    })),
  );
}
