import Image from 'next/image';
import type { CSSProperties } from 'react';
import developer from '@/assets/photos/developer.jpg';
import statistics from '@/assets/photos/statistics.jpg';
import { Button } from '@/components/button';
import { FaqList } from '@/components/faq-list';
import { JsonLd } from '@/components/json-ld';
import { Link } from '@/components/link';
import { Watch } from '@/components/motion/watch';
import { CallBand } from '@/components/page/call-band';
import { Comparison } from '@/components/page/comparison';
import { PageHero } from '@/components/page/page-hero';
import { PartsList } from '@/components/page/parts-list';
import { Section } from '@/components/page/section';
import { StepLine } from '@/components/page/step-line';
import { TickList } from '@/components/page/tick-list';
import { ToolList } from '@/components/page/tool-list';
import { RiseArrow } from '@/components/rise-arrow';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/page-metadata';
import { aboutStructuredData } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/about', (await getTexts()).ui.aboutPage.meta);

export default async function AboutPage() {
  const texts = await getTexts();
  const { ui, services, process } = texts;
  const { aboutFaqs, beliefs, oneTeam, partnership, promises, shortVersion, sides, toolGroups } = texts.about;
  const t = ui.aboutPage;
  return (
    <>
      <JsonLd graph={aboutStructuredData(await getLanguage(), texts)} />
      <PageHero
        crumbs={[{ label: ui.common.about, href: '/about' }]}
        title={t.title}
        voice={t.voice}
        text={t.text}
        actions={
          <>
            <Button href="/contact">{ui.common.contactUs}</Button>
            <Button href="/projects" look="line">
              {ui.common.seeProjects}
            </Button>
          </>
        }
        aside={
          <Watch className="relative pb-16 lg:pb-24">
            <Image src={developer} alt={t.photos[0]!} placeholder="blur" loading="eager" fetchPriority="high" sizes="(min-width: 64rem) 36rem, 90vw" className="aspect-[5/4] w-[92%] rounded-[2rem] object-cover" />
            <Image src={statistics} alt={t.photos[1]!} placeholder="blur" loading="eager" sizes="(min-width: 64rem) 20rem, 55vw" className="rise absolute end-0 bottom-0 aspect-[4/3] w-[56%] rounded-[1.5rem] border-8 border-white object-cover object-left" style={{ '--i': 4 } as CSSProperties} />
          </Watch>
        }
      />

      <Section {...t.short} tone="mist">
        <dl className="grid gap-x-16 border-t-2 border-ink/12 lg:grid-cols-2">
          {shortVersion.map(({ label, text }) => (
            <div key={label} className="grid gap-x-6 gap-y-1 border-b-2 border-ink/12 py-6 sm:grid-cols-[11rem_1fr]">
              <dt className="font-display text-xl leading-snug font-bold tracking-tight">{label}</dt>
              <dd className="text-lg leading-relaxed text-pretty text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section {...t.services}>
        <ul className="border-t-2 border-ink/12">
          {services.map(({ slug, name, summary }) => (
            <li key={slug} className="border-b-2 border-ink/12">
              <Link href={`/services/${slug}`} className="group grid gap-x-10 gap-y-3 py-7 transition-colors hover:text-violet-dark lg:grid-cols-[1fr_1.2fr_auto] lg:items-center lg:py-8">
                <h3 className="flex items-center justify-between gap-4 text-3xl leading-none lg:text-4xl">
                  {name}
                  <RiseArrow className="size-7 shrink-0 text-violet lg:hidden" />
                </h3>
                <span className="text-lg leading-relaxed text-pretty text-slate">{summary}</span>
                <span className="grid size-14 place-items-center rounded-full bg-lilac text-violet-dark transition-colors group-hover:bg-violet group-hover:text-white max-lg:hidden">
                  <RiseArrow className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.team.title} voice={t.team.voice} text={t.team.text} tone="mist">
        <Comparison caption={t.team.caption} columns={oneTeam.columns} rows={oneTeam.rows} />
      </Section>

      <Section title={t.partner.title} voice={t.partner.voice} text={partnership.text}>
        <div className="grid gap-5 md:grid-cols-2">
          {partnership.duties.map(({ name, items, look }) => (
            <DutyCard key={name} title={name} items={items} look={look} />
          ))}
        </div>
        <a href={site.partner.href} target="_blank" rel="noopener" className="group mt-10 inline-flex items-center gap-2 py-2 text-lg font-semibold underline decoration-violet decoration-2 underline-offset-6">
          {t.partner.link}
          <RiseArrow className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Section>

      <Section title={t.process.title} voice={t.process.voice} tone="mist">
        <StepLine steps={process.steps} ring="ring-mist" />
        <Link href="/how-we-work" className="mt-14 inline-block py-2 text-lg font-semibold underline decoration-violet decoration-2 underline-offset-6">
          {t.process.link}
        </Link>
      </Section>

      <Section {...t.beliefs}>
        <PartsList items={beliefs} />
      </Section>

      <Section {...t.ai} tone="mist">
        <div className="grid gap-5 md:grid-cols-2">
          {sides.map((side) => (
            <DutyCard key={side.title} {...side} />
          ))}
        </div>
        <div className="mt-20 grid gap-12 lg:grid-cols-3 lg:gap-14">
          {toolGroups.map(({ name, tools }) => (
            <div key={name}>
              <h3 className="text-2xl">{name}</h3>
              <ToolList tools={tools} className="mt-5" />
            </div>
          ))}
        </div>
      </Section>

      <Section {...t.promises} tone="night">
        <TickList items={promises} dark columns="md:grid-cols-2" />
      </Section>

      <Section {...t.faq}>
        <FaqList faqs={aboutFaqs} className="max-w-4xl" />
      </Section>
      <CallBand {...t.band} />
    </>
  );
}

function DutyCard({ title, items, look }: { title: string; items: string[]; look: string }) {
  return (
    <div className={`rounded-[2rem] p-8 lg:p-12 ${look}`}>
      <h3 className="text-3xl lg:text-4xl">{title}</h3>
      <ul className="mt-6 space-y-3 text-xl leading-snug">
        {items.map((item) => (
          <li key={item} className="border-t border-ink/20 pt-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
