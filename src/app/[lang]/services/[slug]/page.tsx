import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { Button } from '@/components/button';
import { FaqList } from '@/components/faq-list';
import { Heading } from '@/components/heading';
import { JsonLd } from '@/components/json-ld';
import { Watch } from '@/components/motion/watch';
import { CallBand } from '@/components/page/call-band';
import { Comparison } from '@/components/page/comparison';
import { LinkPills } from '@/components/page/link-pills';
import { PageHero } from '@/components/page/page-hero';
import { PartsList } from '@/components/page/parts-list';
import { ProjectGrid } from '@/components/page/project-grid';
import { headingSize, Section } from '@/components/page/section';
import { StepLine } from '@/components/page/step-line';
import { TickList } from '@/components/page/tick-list';
import { ToolList } from '@/components/page/tool-list';
import { worlds } from '@/components/scenes/worlds';
import { pageMetadata } from '@/lib/page-metadata';
import { getProjects } from '@/lib/projects';
import { serviceStructuredData } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateStaticParams = async () => (await getTexts()).services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/services/[slug]'>) {
  const { slug } = await params;
  const service = (await getTexts()).services.find((one) => one.slug === slug);
  return service ? pageMetadata(`/services/${slug}`, { title: service.name, description: service.intro }) : {};
}

export default async function ServicePage({ params }: PageProps<'/[lang]/services/[slug]'>) {
  const { slug } = await params;
  const language = await getLanguage();
  const { ui, services, serviceDetails, industries } = await getTexts();
  const t = ui.servicePage;
  const service = services.find((one) => one.slug === slug);
  if (!service) notFound();

  const { Scene, PageScene = Scene, color, dark } = worlds[service.slug]!;
  const { signs, kinds, steps, compare, price, checks, faqs } = serviceDetails[service.slug]!;
  const questions = [...service.faqs, ...faqs];
  const examples = (await getProjects(language)).filter((project) => project.service === service.slug);
  const usedBy = industries.filter(({ plan }) => plan.some((step) => step.service === service.slug));
  const others = services.filter((other) => other !== service);

  return (
    <>
      <JsonLd graph={serviceStructuredData(language, service, questions)} />
      <PageHero
        crumbs={[
          { label: ui.common.services, href: '/services' },
          { label: service.name, href: `/services/${service.slug}` },
        ]}
        title={service.name}
        text={service.intro}
        actions={
          <>
            <Button href="/contact">{ui.common.freeTalk}</Button>
            <Button href={examples.length > 0 ? '#examples' : '/projects'} look="line">
              {ui.common.seeProjects}
            </Button>
          </>
        }
        aside={
          <div className={`h-[31rem] overflow-hidden rounded-[2rem] lg:h-[36rem] lg:rounded-[3rem] ${color}`}>
            <PageScene />
          </div>
        }
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Heading voice={t.signs.voice} size={headingSize}>
              {t.signs.title}
            </Heading>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-pretty text-slate">{t.signs.text}</p>
          </div>
          <TickList items={signs} />
        </div>
      </section>

      <Section {...t.parts} tone="mist">
        <PartsList items={service.parts} />
      </Section>

      <section className={`py-20 lg:py-28 ${color}`}>
        <div className="shell">
          <Heading voice={t.kinds.voice} size={headingSize} voiceColor={dark ? 'text-violet-light' : 'text-violet-dark'}>
            {t.kinds.title}
          </Heading>
          <Watch amount={0.2}>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
              {kinds.map(({ name, text }, index) => (
                <li key={name} className="rise rounded-[1.75rem] bg-white p-7 text-ink lg:p-8" style={{ '--i': index * 1.4 } as CSSProperties}>
                  <h3 className="text-2xl leading-tight">{name}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-pretty text-slate">{text}</p>
                </li>
              ))}
            </ul>
          </Watch>
        </div>
      </section>

      <Section {...t.steps}>
        <StepLine steps={steps} />
      </Section>

      <Section title={compare.title} voice={compare.voice} text={compare.text} tone="mist">
        <Comparison caption={`${compare.title} ${compare.voice}`} columns={compare.columns} rows={compare.rows} />
      </Section>

      {examples.length > 0 && (
        <div id="examples">
          <Section {...t.examples}>
            <ProjectGrid projects={examples} />
          </Section>
        </div>
      )}

      <Section title={checks.title} voice={checks.voice} tone="night">
        <TickList items={checks.items} dark columns="md:grid-cols-2" />
      </Section>

      <Section title={t.price.title} voice={t.price.voice} text={t.price.text}>
        <div className="grid gap-5 md:grid-cols-2">
          <PriceList title={t.price.less} items={price.less} look="bg-leaf" />
          <PriceList title={t.price.more} items={price.more} look="bg-peach" />
        </div>
        <div className="mt-20 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h3 className="text-3xl lg:text-4xl">{t.goodFor}</h3>
            <ul className="mt-6 space-y-3 text-xl">
              {service.goodFor.map((item) => (
                <li key={item} className="flex gap-4">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-1 size-6 shrink-0 text-violet" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 12.5l5 5 10-11" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-3xl lg:text-4xl">{t.tools}</h3>
            <ToolList tools={service.tools} className="mt-6" />
          </div>
        </div>
      </Section>

      <Section {...t.faq} tone="mist">
        <FaqList faqs={questions} className="max-w-4xl" />
      </Section>

      <section className="bg-mist pb-20 lg:pb-28">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          {usedBy.length > 0 && <LinkPills title={t.usedBy} links={usedBy.map(({ name, slug }) => ({ label: name, href: `/who-we-help/${slug}` }))} />}
          <LinkPills title={t.others} links={others.map(({ name, slug }) => ({ label: name, href: `/services/${slug}` }))} />
        </div>
      </section>
      <CallBand />
    </>
  );
}

function PriceList({ title, items, look }: { title: string; items: string[]; look: string }) {
  return (
    <div className={`rounded-[2rem] p-8 lg:p-10 ${look}`}>
      <h3 className="text-3xl lg:text-4xl">{title}</h3>
      <ul className="mt-6 text-xl leading-snug">
        {items.map((item) => (
          <li key={item} className="border-t-2 border-ink/15 py-4 last:pb-0">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
