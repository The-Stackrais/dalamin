import type { ReactNode } from 'react';
import { getTexts } from '@/lib/texts';
import { Analytics } from './analytics';
import { SmoothScroll } from './motion/smooth-scroll';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

/** Everything around a public page. */
export async function SiteFrame({ children }: { children: ReactNode }) {
  const { ui } = await getTexts();
  return (
    <>
      <a
        href="#main"
        className="sr-only z-60 rounded-full bg-violet px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {ui.nav.skip}
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <SmoothScroll />
      <Analytics />
    </>
  );
}
