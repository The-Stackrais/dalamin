import { CallBand } from '@/components/page/call-band';
import { PageHero } from '@/components/page/page-hero';
import { PartsList } from '@/components/page/parts-list';
import { Section } from '@/components/page/section';
import { pageMetadata } from '@/lib/page-metadata';
import { getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/how-we-work', (await getTexts()).ui.processPage.meta);

export default async function HowWeWorkPage() {
  const { ui, process } = await getTexts();
  const t = ui.processPage;
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.common.howWeWork, href: '/how-we-work' }]}
        title={t.title}
        voice={t.voice}
        text={t.text}
      />
      <section className="bg-paper pb-20 lg:pb-28">
        <h2 className="sr-only">{t.steps}</h2>
        <ol className="shell space-y-5">
          {process.steps.map((step, index) => (
            <li key={step.name} className="grid gap-8 rounded-[2rem] bg-mist p-8 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-14 lg:p-12">
              <h3 className="text-6xl leading-none lg:text-7xl">
                <span className="voice me-3 text-violet">{index + 1}</span>
                {step.name}
              </h3>
              <p className="text-xl leading-relaxed text-pretty">{step.text}</p>
              <dl className="space-y-5 text-lg leading-snug">
                <div>
                  <dt className="font-semibold text-violet-dark">{t.you}</dt>
                  <dd className="mt-1">{step.you}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-violet-dark">{t.get}</dt>
                  <dd className="mt-1">{step.get}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      </section>
      <Section {...t.every} tone="mist">
        <PartsList items={process.everyProject} />
      </Section>
      <CallBand {...t.band} />
    </>
  );
}
