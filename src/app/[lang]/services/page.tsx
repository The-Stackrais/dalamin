import { AiLine } from '@/components/ai-line';
import { Link } from '@/components/link';
import { CallBand } from '@/components/page/call-band';
import { PageHero } from '@/components/page/page-hero';
import { RiseArrow } from '@/components/rise-arrow';
import { worlds } from '@/components/scenes/worlds';
import { pageMetadata } from '@/lib/page-metadata';
import { getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/services', (await getTexts()).ui.servicesPage.meta);

export default async function ServicesPage() {
  const { ui, services } = await getTexts();
  const t = ui.servicesPage;
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.common.services, href: '/services' }]}
        title={t.title}
        voice={t.voice}
        text={t.text}
      />
      <section className="bg-paper pb-24 lg:pb-32">
        <h2 className="sr-only">{t.all}</h2>
        <ul className="shell grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 lg:gap-7">
          {services.map((service) => {
            const { color, dark } = worlds[service.slug]!;
            return (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className={`group flex h-full flex-col rounded-[2rem] p-8 lg:min-h-[24rem] lg:p-11 ${color}`}>
                  <h3 className="flex items-start justify-between gap-6 text-4xl leading-none lg:text-5xl">
                    {service.name}
                    <RiseArrow className="size-9 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h3>
                  <p className={`mt-5 max-w-md text-lg leading-relaxed text-pretty ${dark ? 'text-white' : 'text-ink/80'}`}>{service.summary}</p>
                  <AiLine label={ui.home.services.ai} text={service.ai} dark={dark} className="mt-6 max-w-lg" />
                  <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                    {service.includes.map((item) => (
                      <li key={item} className={`rounded-full border px-4 py-1.5 ${dark ? 'border-white/35' : 'border-ink/25'}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <CallBand {...t.band} />
    </>
  );
}
