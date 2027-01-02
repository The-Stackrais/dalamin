import { getTexts } from '@/lib/texts';
import { Heading } from '../heading';
import { Link } from '../link';
import { Watch } from '../motion/watch';
import { AiLine } from '../ai-line';
import { RiseArrow } from '../rise-arrow';
import { worlds } from '../scenes/worlds';
import { StackedCards } from './stacked-cards';

export async function Services() {
  const { ui, services } = await getTexts();
  const t = ui.home.services;
  return (
    <section id="services" className="bg-paper pt-20 pb-16 lg:pt-32 lg:pb-20">
      <div className="shell">
        <Watch className="flex flex-wrap items-end justify-between gap-8 pb-14 lg:pb-20">
          <Heading voice={t.voice} underline className="max-w-[56rem]">
            {t.title}
          </Heading>
          <p className="hand max-w-64 rotate-[-2deg] font-hand text-3xl leading-none font-bold text-coral-dark">
            {t.note}
          </p>
        </Watch>

        <StackedCards>
          {services.map((service, index) => {
            const { Scene, color, dark } = worlds[service.slug]!;
            return (
              <div
                key={service.slug}
                data-stack
                style={{ top: `calc(5.75rem + ${index * 0.55}rem)` }}
                className="mb-6 lg:mb-10 lg:[@media(min-height:40rem)]:sticky"
              >
                <div>
                <article
                  className={`grid origin-top overflow-hidden rounded-[2rem] shadow-[0_-1rem_3rem_-1.5rem_rgb(23_13_56/0.35)] lg:h-[min(82svh,46rem)] lg:grid-cols-[1fr_1.1fr] lg:rounded-[3rem] ${color}`}
                >
                  <div className="flex flex-col p-7 sm:p-10 lg:p-14 lg:[@media(max-height:46rem)]:py-9">
                    <h3 className={`text-lg tracking-normal ${dark ? 'text-white' : 'text-ink/75'}`}>{service.name}</h3>
                    <p className="mt-5 font-display text-[clamp(2.1rem,3.7vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.04em] text-balance">
                      {service.line}
                    </p>
                    <p className={`mt-6 max-w-md text-lg leading-relaxed text-pretty ${dark ? 'text-white' : 'text-ink/80'}`}>
                      {service.summary}
                    </p>
                    <AiLine label={t.ai} text={service.ai} dark={dark} className="mt-7 max-w-md" />
                    <ul className="mt-7 flex flex-wrap gap-2 lg:mt-auto lg:pt-6 lg:[@media(max-height:56rem)]:hidden">
                      {service.includes.map((item) => (
                        <li key={item} className={`rounded-full border px-4 py-1.5 ${dark ? 'border-white/30' : 'border-ink/25'}`}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}`} className="group mt-7 flex w-fit items-center gap-2 text-lg lg:[@media(max-height:56rem)]:mt-auto lg:[@media(max-height:56rem)]:pt-5 font-semibold underline decoration-2 underline-offset-8">
                      {t.link}
                      <span className="sr-only">: {service.name}</span>
                      <RiseArrow className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                  <div className="min-h-[29rem] pb-8 lg:min-h-0 lg:pb-0">
                    <Scene />
                  </div>
                </article>
                </div>
              </div>
            );
          })}
        </StackedCards>
      </div>
    </section>
  );
}
