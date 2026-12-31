/** Arabic is the main site and has the short addresses. English lives under /en. */
export const languages = ['ar', 'en'] as const;
export type Language = (typeof languages)[number];

export const mainLanguage: Language = 'ar';

export const languageInfo: Record<Language, { tag: string; dir: 'rtl' | 'ltr'; share: string; name: string }> = {
  ar: { tag: 'ar-SA', dir: 'rtl', share: '/brand/share-ar.png', name: 'العربية' },
  en: { tag: 'en', dir: 'ltr', share: '/opengraph-image.png', name: 'English' },
};

export const isLanguage = (value: unknown): value is Language => languages.includes(value as Language);

/** The address of a page in one language: "/about" stays "/about" in Arabic and becomes "/en/about" in English. */
export function localPath(language: Language, href: string): string {
  if (language === mainLanguage || !href.startsWith('/')) return href;
  return `/${language}${href.replace(/^\/(?=#|$)/, '')}`;
}

/** The address without its language: "/en/about" and "/ar/about" both become "/about". */
export const plainPath = (path: string) => path.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';
