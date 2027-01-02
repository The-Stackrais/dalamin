import type { CSSProperties } from 'react';
import { getTexts } from '@/lib/texts';
import { Button } from '../button';
import { Watch } from '../motion/watch';
import { Skyline } from '../saudi/skyline';
import { heroCards } from './hero-cards';
import { HeroStage } from './hero-stage';
import { Opening } from './opening';

/** New York and Riyadh at night. Scroll, and samples of our work fly up while the first sentence lights up. */
export async function Hero() {
  const { ui } = await getTexts();
  const t = ui.hero;
  const cards = heroCards(ui);
  return (
    <HeroStage places={cards.map(({ start, thrown, phone }) => ({ start, thrown, phone }))}>
      <div data-hello className="relative min-h-svh px-5 pt-28 pb-56 text-center sm:pt-[max(7.5rem,17svh)] lg:pt-[max(6.5rem,13svh)] moving:pb-0">
        <div data-city className="hero-city absolute inset-x-0">
          <Skyline />
        </div>
        <Watch amount={0}>
          <h1 className="hero-title mx-auto w-fit text-[15.5vw] leading-[0.88] sm:text-[min(9.6vw,16.5svh)]">
            <span data-line="-1" className="hero-line block">
              {t.line[0]} <span className="max-sm:block">{t.line[1]}</span>
            </span>{' '}
            <span data-line="1" className="hero-line relative mx-auto block w-fit [animation-delay:90ms]">
              <span className="voice inline-block px-[0.14em] pb-[0.06em] text-violet-light">{t.voice}</span>
              <Selection name={t.cursor} />
            </span>
          </h1>
        </Watch>
        <div data-lead className="relative z-20">
          <p className="mx-auto mt-8 max-w-[33rem] text-lg leading-snug text-balance text-haze sm:mt-[max(2.5rem,5.5svh)] xl:text-xl xl:leading-snug">{t.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/contact">{ui.common.freeTalk}</Button>
            <Button href="/projects" look="white" className="max-sm:[@media(max-height:50rem)]:hidden">
              {t.projects}
            </Button>
          </div>
        </div>
      </div>

      <Watch amount={0} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-svh [direction:ltr] [perspective:90rem] moving:block">
        <div data-fan className="size-full transform-3d">
          {cards.map(({ id, start, phone, card }, index) => {
            const fromMiddle = Math.abs(index - 3);
            return (
              <div
                key={id}
                className="hero-spot"
                style={
                  {
                    '--x': start.x,
                    '--y': start.y,
                    '--px': phone.start.x,
                    '--py': phone.start.y,
                    transform: `translateZ(${(3 - fromMiddle) * 2}rem)`,
                  } as CSSProperties
                }
              >
                <div data-fly className="size-0" style={{ transform: `rotate(${start.turn}deg) scale(var(--card))` }}>
                  <div className="bob w-max" style={{ '--dur': `${5 + (index % 3)}s`, '--delay': `${-index * 1.3}s` } as CSSProperties}>
                    <div className="-translate-1/2">{card}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Watch>

      <Opening />
    </HeroStage>
  );
}

/** The frame a design tool draws around the layer that is being worked on, and who is working on it: the AI. */
function Selection({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="absolute inset-0 text-coral">
      <span className="select-frame absolute inset-x-0 top-[0.06em] bottom-[-0.02em] border-[max(2px,0.018em)] border-coral">
        {['left-0 top-0', 'left-full top-0', 'left-0 top-full', 'left-full top-full'].map((corner) => (
          <span key={corner} className={`absolute size-[max(9px,0.09em)] -translate-1/2 border-[max(2px,0.018em)] border-coral bg-white ${corner}`} />
        ))}
      </span>
      <span className="select-cursor absolute start-[calc(100%-0.05em)] top-[calc(100%-0.12em)]">
        <svg viewBox="0 0 24 24" className="size-[max(1.5rem,0.24em)] fill-current stroke-white rtl:-scale-x-100" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M4 3l15 8.5-7 1.7-3.4 6.4z" />
        </svg>
        <span data-name={name} className="absolute start-[max(1.2rem,0.2em)] top-[max(1.3rem,0.2em)] rounded-full rounded-ss-sm bg-coral px-3 py-1 font-sans text-base leading-tight font-semibold tracking-normal text-ink before:content-[attr(data-name)] max-sm:hidden" />
      </span>
    </span>
  );
}
