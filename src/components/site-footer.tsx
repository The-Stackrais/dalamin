import Image from 'next/image';
import { site } from '@/content/site';
import { contactLinks } from '@/lib/contact-links';
import { getTexts } from '@/lib/texts';
import { Button } from './button';
import { Link } from './link';
import { RiseArrow } from './rise-arrow';
import { Sadu } from './saudi/sadu';
import { StackraisLogo } from './stackrais-logo';
import { Ticker } from './ticker';
import { Wordmark } from './wordmark';

export async function SiteFooter() {
  const { ui, services, industries } = await getTexts();
  const { common, footer: t } = ui;
  const company = [
    { label: common.home, href: '/' },
    { label: common.projects, href: '/projects' },
    { label: common.howWeWork, href: '/how-we-work' },
    { label: common.about, href: '/about' },
    { label: common.questions, href: '/#faq' },
    { label: common.contactUs, href: '/contact' },
  ];
  const contact = [...contactLinks(ui).map(({ text, href }) => ({ label: text, href })), ...site.social];

  return (
    <footer className="on-dark overflow-hidden bg-ink text-haze">
      <Link href="/contact" className="block bg-violet py-5 text-white">
        <span className="sr-only">{t.book}</span>
        <span aria-hidden="true">
          <Ticker items={t.ticker} seconds={44} className="font-voice text-4xl leading-tight italic sm:text-5xl sm:leading-tight" />
        </span>
      </Link>
      <Sadu />

      <div className="shell pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
          <div className="on-light flex flex-col rounded-[2rem] bg-white p-8 text-ink lg:p-10">
            <Image src="/brand/logo.svg" alt="" width={160} height={32} className="h-8 w-auto self-start" />
            <p className="mt-10 font-display text-3xl leading-[1.05] font-bold tracking-[-0.04em] text-balance xl:text-4xl xl:leading-[1.05]">
              {t.line} <span className="voice text-violet">{t.lineVoice}</span>
            </p>
            {contact.length > 0 && (
              <ul className="mt-8 space-y-1.5 text-lg">
                {contact.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-violet">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto pt-10">
              <Button href="/contact">{common.contactUs}</Button>
            </div>
          </div>

          <nav aria-label={t.label} className="grid rounded-[2rem] bg-white/[0.06] ring-1 ring-white/10 ring-inset max-sm:divide-y sm:grid-cols-3 sm:divide-x divide-white/10">
            <FooterList title={common.services} href="/services" links={services.map(({ name, slug }) => ({ label: name, href: `/services/${slug}` }))} />
            <FooterList title={common.whoWeHelp} href="/who-we-help" links={industries.map(({ name, slug }) => ({ label: name, href: `/who-we-help/${slug}` }))} />
            <FooterList title={t.company} links={company} />
          </nav>
        </div>
      </div>

      <div className="shell">
        <Wordmark />
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/12 py-6">
          <p>
            &copy; {new Date().getFullYear()} <bdi>{site.fullName}</bdi> · {ui.meta.city}
          </p>
          <PoweredBy words={t.poweredBy} />
          <a href="#main" className="group flex min-h-11 items-center gap-2 font-semibold text-white">
            {t.top}
            <RiseArrow className="size-5 transition-transform group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/** The partner that builds and runs the site. */
function PoweredBy({ words }: { words: string }) {
  return (
    <a href={site.partner.href} target="_blank" rel="noopener" className="group flex min-h-12 items-center gap-3 rounded-full bg-white/8 px-5 ring-1 ring-white/15 transition-colors ring-inset hover:bg-white/14 hover:ring-white/35">
      {words}
      <StackraisLogo className="h-6 w-auto" />
    </a>
  );
}

function FooterList({ title, href, links }: { title: string; href?: string; links: { label: string; href: string }[] }) {
  return (
    <div className="p-8 lg:p-7 xl:p-10">
      <h2 className="font-display text-2xl leading-none text-white">
        {href ? (
          <Link href={href} className="hover:text-violet-light">
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>
      <ul className="mt-6 space-y-1 text-lg leading-snug">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group flex items-start gap-2 py-1.5 transition-colors hover:text-white">
              {link.label}
              <RiseArrow className="mt-1 size-4 shrink-0 -translate-x-1 translate-y-1 text-violet-light opacity-0 transition group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
