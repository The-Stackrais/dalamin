import type { ComponentType } from 'react';
import { getTexts } from '@/lib/texts';
import { Heading } from '../heading';
import { RiseArrow } from '../rise-arrow';
import { FullStackScene, HeadlessScene, SaasScene, ShopifyScene, WordPressScene } from '../scenes/website-scenes';
import { RisingPanels } from './rising-panels';

const looks: Record<string, { Scene: ComponentType; color: string; soft: string; row: string }> = {
  wordpress: { Scene: WordPressScene, color: 'bg-sky', soft: 'text-ink/80', row: 'border-ink/20 hover:bg-ink hover:text-white' },
  shopify: { Scene: ShopifyScene, color: 'bg-leaf', soft: 'text-ink/80', row: 'border-ink/20 hover:bg-ink hover:text-white' },
  'full-stack': { Scene: FullStackScene, color: 'bg-ink text-white on-dark', soft: 'text-haze', row: 'border-white/25 hover:bg-white hover:text-ink' },
  saas: { Scene: SaasScene, color: 'bg-violet text-white on-dark', soft: 'text-white', row: 'border-white/35 hover:bg-white hover:text-ink' },
  headless: { Scene: HeadlessScene, color: 'bg-pink', soft: 'text-ink/85', row: 'border-ink/25 hover:bg-ink hover:text-white' },
};

export async function Websites() {
  const { ui, websiteKinds } = await getTexts();
  const t = ui.home.websites;
  return (
    <section id="websites" className="bg-paper">
      <div className="shell flex flex-wrap items-end justify-between gap-8 pt-24 pb-14 lg:pt-36 lg:pb-20">
        <Heading voice={t.voice} className="max-w-[60rem]">
          {t.title}
        </Heading>
        <p className="max-w-sm text-lg leading-relaxed text-pretty text-slate">
          {t.text}
        </p>
      </div>

      <RisingPanels label={t.label} names={websiteKinds.map((kind) => kind.name)}>
        {websiteKinds.map(({ slug, name, best, text, examples }) => {
          const { Scene, color, soft, row } = looks[slug]!;
          return (
            <article key={slug} data-panel className={`overflow-clip roomy:absolute roomy:inset-0 ${color}`}>
              <div data-inner className="shell flex flex-col py-14 lg:py-20 roomy:h-full roomy:pt-[max(6rem,12svh)] roomy:pb-24">
                <h3 data-name dir="ltr" lang="en" className="w-fit text-[17.5vw] leading-[0.85] whitespace-nowrap sm:text-[min(15.5vw,31svh)] 2xl:text-[min(17rem,31svh)]">
                  {name}
                </h3>
                <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:mt-auto lg:grid-cols-[1fr_1fr_1.15fr] lg:items-end lg:gap-14 lg:pt-10">
                  <div>
                    <p className="font-voice text-[2.1rem] leading-none italic xl:text-[2.6rem]">{best}</p>
                    <p className={`mt-5 max-w-sm text-lg leading-relaxed text-pretty ${soft}`}>{text}</p>
                  </div>
                  <div className="h-[19rem] roomy:h-[min(38svh,21rem)] xl:[@media(min-height:52rem)]:origin-bottom xl:[@media(min-height:52rem)]:scale-120">
                    <Scene />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1">
                    <p className="font-semibold">{t.visit}</p>
                    <ul className="mt-3">
                      {examples.map((site) => (
                        <li key={site.name} data-row>
                          <a
                            href={site.href}
                            target="_blank"
                            rel="noopener"
                            className={`group flex items-center gap-4 rounded-lg border-b px-2 py-3 transition-[padding,background-color,color] duration-300 hover:ps-5 roomy:py-[min(1.05svh,0.8rem)] ${row}`}
                          >
                            <bdi lang="en" className="font-display text-xl leading-tight font-bold tracking-tight">{site.name}</bdi>
                            <span className="ms-auto text-end leading-tight max-sm:text-sm">{site.what}</span>
                            <RiseArrow className="size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            <span className="sr-only">{ui.common.newTab}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </RisingPanels>
    </section>
  );
}
