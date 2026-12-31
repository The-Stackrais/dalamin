import type { Metadata, Viewport } from 'next';
import { preload } from 'react-dom';
import { SiteFrame } from '@/components/site-frame';
import { isPreview, site } from '@/content/site';
import { languageInfo, languages, type Language } from '@/lib/language';
import { shareCard } from '@/lib/page-metadata';
import { getLanguage, getTexts } from '@/lib/texts';
import '../globals.css';

// Pages are made again once a day, so the year in the footer stays right.
export const revalidate = 86400;

/** The letters at the top of every page, asked for early. The rest of the fonts are in fonts.css. */
const firstFonts: Record<Language, string[]> = {
  ar: ['alexandria-arabic', 'plex-400-arabic', 'aref-ruqaa-arabic', 'instrument-sans-latin'],
  en: ['bricolage-latin', 'instrument-sans-latin', 'instrument-serif-italic-latin'],
};

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = (await getTexts()).ui;
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title, template: `%s | ${site.name}` },
    description: meta.description,
    openGraph: await shareCard('/', meta.title, meta.description),
    twitter: { card: 'summary_large_image' },
    ...(isPreview && { robots: { index: false, follow: false } }),
  };
}

export const viewport: Viewport = { themeColor: '#ffffff' };

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const language = await getLanguage();
  const { tag, dir } = languageInfo[language];
  for (const font of firstFonts[language]) preload(`/fonts/${font}.woff2`, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang={tag} dir={dir}>
      {/* Browser extensions like to write their own attributes here, which React would report as an error. */}
      <body suppressHydrationWarning>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
