import type { ReactNode } from 'react';
import { breadcrumbList, type Crumb } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';
import { JsonLd } from '../json-ld';
import { Link } from '../link';

type Props = {
  /** The path from the homepage to here. The last one is this page. */
  crumbs: Crumb[];
  title: string;
  /** The end of the title, in the softer italic font. */
  voice?: string;
  text: string;
  /** Buttons under the text. */
  actions?: ReactNode;
  /** Something to look at beside the text. */
  aside?: ReactNode;
  /** How the text and the aside share the width. */
  columns?: string;
};

/** The top of every page except the homepage. */
export async function PageHero({ crumbs, title, voice, text, actions, aside, columns = 'lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16' }: Props) {
  const { common } = (await getTexts()).ui;
  const path = [{ label: common.home, href: '/' }, ...crumbs];
  return (
    <section className="page-top">
      <JsonLd graph={[breadcrumbList(await getLanguage(), path)]} />
      <div className={`shell grid grid-cols-[minmax(0,1fr)] gap-12 pt-32 pb-16 lg:pt-40 lg:pb-24 ${aside ? columns : ''}`}>
        <div>
          <nav aria-label={common.breadcrumb}>
            <ol className="flex flex-wrap items-center gap-x-2 text-slate">
              {path.map((crumb, index) =>
                index === path.length - 1 ? (
                  <li key={crumb.href} aria-current="page" className="text-ink">
                    {crumb.label}
                  </li>
                ) : (
                  <li key={crumb.href} className="flex items-center gap-x-2">
                    <Link href={crumb.href} className="underline decoration-line underline-offset-4 hover:decoration-violet">
                      {crumb.label}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </li>
                ),
              )}
            </ol>
          </nav>
          <h1 className={`hero-line mt-7 max-w-[17ch] leading-[0.96] ${aside ? 'text-[clamp(2.7rem,5.4vw,5rem)]' : 'text-[clamp(2.9rem,7vw,6.6rem)]'}`}>
            {title} {voice && <span className="voice text-violet">{voice}</span>}
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-pretty text-slate">{text}</p>
          {actions && <div className="mt-9 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
