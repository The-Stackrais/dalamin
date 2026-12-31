import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { Button } from '@/components/button';
import { FaqList } from '@/components/faq-list';
import { Heading } from '@/components/heading';
import { JsonLd } from '@/components/json-ld';
import { Link } from '@/components/link';
import { Watch } from '@/components/motion/watch';
import { CallBand } from '@/components/page/call-band';
import { LinkPills } from '@/components/page/link-pills';
import { PageHero } from '@/components/page/page-hero';
import { PageWindows } from '@/components/page/page-windows';
import { PartsList } from '@/components/page/parts-list';
import { ProjectGrid } from '@/components/page/project-grid';
import { SearchBars } from '@/components/page/search-bars';
import { headingSize, Section } from '@/components/page/section';
import { fronts, Shopfront } from '@/components/page/shopfront';
import { Pen } from '@/components/pen';
import { RiseArrow } from '@/components/rise-arrow';
import { worlds } from '@/components/scenes/worlds';
import { pageMetadata } from '@/lib/page-metadata';
import { getProjects } from '@/lib/projects';
import { faqPage } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateStaticParams = async () => (await getTexts()).industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/who-we-help/[slug]'>) {
  const { slug } = await params;
  const { ui, industries } = await getTexts();
  const industry = industries.find((one) => one.slug === slug);
  return industry ? pageMetadata(`/who-we-help/${slug}`, { title: `${ui.industryPage.title} ${industry.forWhom}`, description: industry.intro }) : {};
}

const climb = ['', 'lg:mb-14', 'lg:mb-28'];

export default async function IndustryPage({ params }: PageProps<'/[lang]/who-we-help/[slug]'>) {
  const { slug } = await params;
  const { ui, services, industries, industryDetails } = await getTexts();
  const t = ui.industryPage;
  const industry = industries.find((one) => one.slug === slug);
  if (!industry) notFound();

  const { wall, dark } = fronts[industry.slug]!;
  const { pages, mistakes, searches, watch, faqs } = industryDetails[industry.slug]!;
  const questions = [...industry.faqs, ...faqs];
  const examples = (await getProjects(await getLanguage())).filter((project) => project.audience === industry.slug);
  const others = industries.filter((other) => other !== industry);

  return (
    <>
      <JsonLd graph={[faqPage(questions)]} />
      <PageHero
        crumbs={[
          { label: ui.common.whoWeHelp, href: '/who-we-help' },
          { label: industry.name, href: `/who-we-help/${industry.slug}` },
        ]}
        title={t.title}
        voice={`${industry.forWhom}.`}
        text={industry.intro}
        actions={
          <>
            <Button href="/contact">{ui.common.freeTalk}</Button>
            <Button href="#plan" look="line">
              {t.first}
            </Button>
          </>
        }
        aside={
          <Watch className="mx-auto w-full max-w-lg border-b-6 border-ink px-5 lg:px-9">
            <Shopfront industry={industry} />
          </Watch>
        }
      />

      <Section title={t.ask.title} voice={industry.before} text={t.ask.text} tone="mist">
        <ul className="space-y-6 lg:space-y-4">
          {industry.questions.map(({ ask, answer }) => (
            <li key={ask}>
              <Watch amount={0.6} className="grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-16">
                <p className={`rise w-fit max-w-[92%] rounded-[1.75rem] rounded-es-md px-7 py-5 font-display text-2xl leading-tight font-bold tracking-tight lg:text-3xl ${wall} ${dark ? 'text-white' : ''}`}>{ask}</p>
                <p className="rise flex gap-5 text-xl leading-relaxed text-pretty max-lg:ps-8" style={{ '--i': 4 } as CSSProperties}>
                  <Pen mark="tick" className="mt-0.5 size-8 shrink-0 text-coral [--wait:0.7s]" />
                  {answer}
                </p>
              </Watch>
            </li>
          ))}
        </ul>
      </Section>

      <div id="plan">
        <Section title={t.plan.title} voice={t.plan.voice} text={t.plan.text}>
          <ol className="grid gap-5 lg:grid-cols-3 lg:items-end">
            {industry.plan.map((step, index) => {
              const { color, dark: white } = worlds[step.service]!;
              return (
                <li key={step.service} className={climb[index]}>
                  <Watch className="rise" style={{ '--i': index * 1.5 } as CSSProperties}>
                    <Link href={`/services/${step.service}`} className={`group flex min-h-80 flex-col rounded-[2rem] p-8 lg:min-h-96 lg:p-10 ${color}`}>
                      <span className="flex items-start justify-between gap-4">
                        <span className="voice text-4xl leading-none">{t.plan.when[index]}</span>
                        <RiseArrow className="size-9 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                      <h3 className="mt-auto pt-10 text-4xl leading-none">{step.name}</h3>
                      <span className={`mt-4 text-lg leading-snug text-pretty ${white ? 'text-white' : 'text-ink/80'}`}>{step.text}</span>
                      <span className="mt-6 font-semibold underline decoration-2 underline-offset-6">{services.find((one) => one.slug === step.service)!.name}</span>
                    </Link>
                  </Watch>
                </li>
              );
            })}
          </ol>
        </Section>
      </div>

      <Section {...t.pages} tone="mist">
        <PageWindows pages={pages} />
      </Section>

      <section className="night on-dark overflow-clip py-20 text-white lg:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <Heading voice={t.searches.voice} size={headingSize} voiceColor="text-violet-light">
              {t.searches.title}
            </Heading>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-pretty text-haze">{t.searches.text}</p>
            <Link href="/services/seo-and-ai-search" className="mt-7 inline-block py-2 text-lg font-semibold underline decoration-coral decoration-2 underline-offset-6">
              {t.searches.link}
            </Link>
          </div>
          <SearchBars searches={searches} />
        </div>
      </section>

      <Section title={t.mistakes.title} voice={t.mistakes.voice}>
        <ul className="border-t-2 border-ink/12">
          {mistakes.map(({ wrong, better }) => (
            <li key={wrong} className="border-b-2 border-ink/12">
              <Watch amount={0.6} className="grid gap-4 py-7 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-9">
                <p className="text-xl leading-snug text-pretty text-slate lg:text-2xl">
                  <span className="sr-only">{t.mistakes.wrong}</span>
                  {wrong}
                </p>
                <p className="rise flex items-start gap-4 font-display text-2xl leading-tight font-bold tracking-tight text-pretty lg:text-3xl" style={{ '--i': 4 } as CSSProperties}>
                  <Pen mark="tick" className="size-8 shrink-0 text-coral [--wait:0.6s] lg:size-9" />
                  <span>
                    <span className="sr-only">{t.mistakes.better}</span>
                    {better}
                  </span>
                </p>
              </Watch>
            </li>
          ))}
        </ul>
      </Section>

      <Section {...t.watch} tone="mist">
        <PartsList items={watch} />
      </Section>

      {examples.length > 0 && (
        <Section {...t.examples}>
          <ProjectGrid projects={examples} />
        </Section>
      )}

      <Section {...t.faq} tone={examples.length > 0 ? 'mist' : 'white'}>
        <FaqList faqs={questions} className="max-w-4xl" />
      </Section>

      <section className={`${examples.length > 0 ? 'bg-mist' : 'bg-paper'} pb-20 lg:pb-28`}>
        <div className="shell">
          <LinkPills title={t.others} links={others.map(({ name, slug }) => ({ label: name, href: `/who-we-help/${slug}` }))} />
        </div>
      </section>
      <CallBand />
    </>
  );
}
