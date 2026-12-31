import Image from 'next/image';
import { site } from '@/content/site';
import { contactLinks } from '@/lib/contact-links';
import { navigation } from '@/lib/navigation';
import { getTexts } from '@/lib/texts';
import { LanguageMenu } from './language-switch';
import { Link } from './link';
import { MainNav } from './main-nav';
import { MobileMenu } from './mobile-menu';

export async function SiteHeader() {
  const texts = await getTexts();
  const { nav, common } = texts.ui;
  const items = navigation(texts);
  return (
    <header className="sticky top-0 z-50 h-0">
      <div className="shell pt-3 sm:pt-4">
        <div className="relative flex h-16 items-center justify-between gap-3 rounded-full xl:gap-4 bg-white ps-6 pe-2 text-ink shadow-[0_0.75rem_2.5rem_-1rem_rgb(23_13_56/0.35)] ring-1 ring-ink/8">
          <Link href="/" className="shrink-0 rounded-md">
            <Image src="/brand/logo.svg" alt={site.fullName} width={160} height={32} loading="eager" className="h-8 w-auto" />
          </Link>

          <MainNav items={items} label={nav.main} openPart={nav.openPart} />

          <div className="flex items-center gap-1 sm:gap-2">
            {/* The smallest phones have it in the menu. */}
            <LanguageMenu label={common.language} className="max-[22.5rem]:hidden" />
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-violet px-5 font-semibold whitespace-nowrap text-white xl:px-6 transition-colors hover:bg-violet-dark max-sm:hidden">
              {common.contactUs}
            </Link>
            <MobileMenu items={items} words={nav} contact={common.contactUs} ways={contactLinks(texts.ui)} />
          </div>
        </div>
      </div>
    </header>
  );
}
