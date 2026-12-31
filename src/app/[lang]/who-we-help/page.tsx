import type { CSSProperties } from 'react';
import { Link } from '@/components/link';
import { Watch } from '@/components/motion/watch';
import { CallBand } from '@/components/page/call-band';
import { PageHero } from '@/components/page/page-hero';
import { Shopfront } from '@/components/page/shopfront';
import { RiseArrow } from '@/components/rise-arrow';
import { pageMetadata } from '@/lib/page-metadata';
import { getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/who-we-help', (await getTexts()).ui.industriesPage.meta);

export default async function WhoWeHelpPage() {
  const { ui, industries } = await getTexts();
  const t = ui.industriesPage;
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.common.whoWeHelp, href: '/who-we-help' }]}
        title={t.title}
        voice={t.voice}
        text={t.text}
      />
      <section className="overflow-clip bg-paper pb-10 lg:pb-16">
        {/* Each door takes two rows, the building and the text, so the street stays level. */}
        <ul className="shell grid sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <li key={industry.slug} className="row-span-2 grid grid-rows-subgrid">
              <Link href={`/who-we-help/${industry.slug}`} className="group row-span-2 grid grid-rows-subgrid">
                <Watch amount={0.2} className="flex items-end border-b-6 border-ink px-3 lg:px-4" style={{ '--i': index % 3 } as CSSProperties}>
                  <div className="rise w-full">
                    <Shopfront industry={industry} sign="h2" />
                  </div>
                </Watch>
                <div className="flex items-start gap-5 px-3 pt-6 pb-16 lg:px-4 lg:pb-20">
                  <p className="text-lg leading-snug text-pretty text-slate">{industry.summary}</p>
                  <RiseArrow className="mt-0.5 size-8 shrink-0 text-violet transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CallBand {...t.band} />
    </>
  );
}
