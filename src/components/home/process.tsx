'use client';

import { useRef } from 'react';
import type { Texts } from '@/content';
import { gsap, roomy, useGSAP } from '@/lib/gsap';
import { Heading } from '../heading';

// The words get bigger as the project grows, and each one stands higher than the last.
const places = [
  { spot: 'lg:start-0 lg:bottom-[11%] lg:w-[min(16.5vw,15.5rem)]', word: 'text-4xl lg:text-5xl' },
  { spot: 'lg:start-[21%] lg:bottom-[19%] lg:w-[min(16.5vw,15.5rem)]', word: 'text-5xl lg:text-7xl' },
  { spot: 'lg:start-[41%] lg:bottom-[28%] lg:w-[min(20vw,17rem)]', word: 'text-6xl lg:text-8xl' },
  { spot: 'lg:start-[62%] lg:bottom-[55%] lg:w-[17rem]', word: 'text-8xl text-violet-dark lg:text-[clamp(8rem,12vw,11rem)]' },
];

type Props = { words: { title: string; voice: string }; steps: Texts['process']['steps'] };

export function Process({ words, steps }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(roomy, () => {
        const section = ref.current!;
        section.style.height = '145svh';
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top 80%', end: 'bottom bottom', scrub: 0.5 },
        });
        timeline.from('[data-line]', { strokeDashoffset: 1.001, duration: 4 }, 0).from('[data-tip]', { opacity: 0, scale: 0, transformOrigin: '20% 80%', duration: 0.3 }, 3.8);
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step, index) => {
          timeline.from(step, { opacity: 0.08, y: 50, duration: 0.8 }, index * 1.05);
        });
        timeline.to({}, { duration: 0.3 });
        return () => section.style.removeProperty('height');
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="process" className="overflow-clip roomy:-scroll-mt-22 bg-paper">
      <div className="shell relative top-0 py-24 lg:h-svh lg:min-h-[40rem] lg:py-0 lg:[@media(min-height:40rem)]:sticky">
        <Heading voice={words.voice} className="max-w-2xl lg:absolute lg:top-[16%]">
          {words.title}
        </Heading>

        <div className="relative mt-14 lg:mt-0 lg:h-full">
          <svg viewBox="0 0 1200 896" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 hidden size-full overflow-visible lg:block rtl:-scale-x-100">
            <defs>
              <linearGradient id="growth" gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="1180" y2="180">
                <stop offset="0" stopColor="#DCD2FF" />
                <stop offset="1" stopColor="#A18CFF" />
              </linearGradient>
            </defs>
            <path data-line d="M-120 905C420 905 930 700 1132 262" pathLength="1" strokeDasharray="1 2" fill="none" stroke="url(#growth)" strokeWidth="64" />
            <path data-tip d="M1030 258 1196 112 1232 330 1132 284Z" fill="#A18CFF" />
          </svg>

          <ol className="relative grid gap-12 sm:grid-cols-2 lg:block lg:h-full">
            {steps.map((step, index) => (
              <li key={step.name} data-step className={`lg:absolute ${places[index]!.spot}`}>
                <h3 className={`leading-[0.9] rtl:pb-[0.24em] ${places[index]!.word}`}>{step.name}</h3>
                <p className="relative mt-4 max-w-[17rem] text-lg leading-snug text-pretty text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
