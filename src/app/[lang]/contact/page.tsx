import Image from 'next/image';
import type { CSSProperties } from 'react';
import notes from '@/assets/photos/taking-notes.jpg';
import { Envelope } from '@/components/contact/envelope';
import { Flight } from '@/components/contact/flight';
import { FaqList } from '@/components/faq-list';
import { Heading } from '@/components/heading';
import { JsonLd } from '@/components/json-ld';
import { Watch } from '@/components/motion/watch';
import { PageHero } from '@/components/page/page-hero';
import { Section } from '@/components/page/section';
import { Pen } from '@/components/pen';
import { site } from '@/content/site';
import { contactLinks } from '@/lib/contact-links';
import { pageMetadata } from '@/lib/page-metadata';
import { contactStructuredData } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/contact', (await getTexts()).ui.contactPage.meta);

export default async function ContactPage() {
  const texts = await getTexts();
  const { ui, contact } = texts;
  const t = ui.contactPage;
  return (
    <>
      <JsonLd graph={contactStructuredData(await getLanguage(), texts)} />
      <PageHero
        crumbs={[{ label: ui.common.contactUs, href: '/contact' }]}
        title={t.title}
        voice={t.voice}
        text={t.text}
        columns="lg:grid-cols-[1fr_1.2fr] lg:gap-10 xl:gap-16"
        actions={<Ways />}
        aside={<Envelope />}
      />

      <Flight words={t.flight} steps={contact.noteSteps} />

      <section className="overflow-clip bg-mist py-24 lg:py-32">
        <div className="shell grid gap-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-24">
          <div>
            <Heading voice={t.good.voice} size="text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98]">
              {t.good.title}
            </Heading>
            <Watch amount={0.4}>
              <ul className="mt-10 border-t-2 border-ink/12">
                {contact.goodToKnow.map((item, index) => (
                  <li key={item} className="flex items-center gap-5 border-b-2 border-ink/12 py-5 font-display text-2xl leading-tight font-semibold tracking-tight">
                    <Pen mark="tick" className="size-9 shrink-0 text-coral" style={{ '--wait': `${0.3 + index * 0.35}s` } as CSSProperties} />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-lg text-slate">{t.good.text}</p>
            </Watch>
          </div>
          <Watch className="relative mx-auto w-full max-w-lg">
            <Image src={notes} alt={t.good.photo} sizes="(min-width: 64rem) 34rem, 90vw" className="aspect-[5/4] rotate-2 rounded-[2rem] object-cover" />
            <p className="hand absolute start-2 bottom-[-3.4rem] rotate-[-3deg] font-hand text-3xl leading-none font-bold text-coral-dark lg:text-4xl">{t.good.note}</p>
          </Watch>
        </div>
      </section>

      <Section {...t.faq}>
        <FaqList faqs={contact.contactFaqs} className="max-w-4xl" />
      </Section>
    </>
  );
}

/** Other ways to reach us. Shows only the details we really have. */
async function Ways() {
  const { ui } = await getTexts();
  const t = ui.contactPage;
  const place = site.contact.address ?? ui.meta.city;
  return (
    <dl className="w-full max-w-md border-t-2 border-ink/12 text-xl">
      {contactLinks(ui).map((link) => (
        <div key={link.label} className="flex flex-wrap justify-between gap-x-6 border-b-2 border-ink/12 py-4">
          <dt className="text-slate">{link.label}</dt>
          <dd>
            <a href={link.href} className="font-semibold text-violet-dark underline decoration-2 underline-offset-5">
              {link.text}
            </a>
          </dd>
        </div>
      ))}
      <div className="flex flex-wrap justify-between gap-x-6 border-b-2 border-ink/12 py-4">
        <dt className="text-slate">{t.basedIn}</dt>
        <dd className="font-semibold">{place}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 border-b-2 border-ink/12 py-4">
        <dt className="text-slate">{t.meet}</dt>
        <dd className="font-semibold">{t.online}</dd>
      </div>
    </dl>
  );
}
