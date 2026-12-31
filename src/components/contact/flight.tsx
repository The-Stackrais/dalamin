'use client';

import { useRef } from 'react';
import type { Texts } from '@/content';
import { gsap, roomy, useGSAP } from '@/lib/gsap';
import { Heading } from '../heading';

// One curve between every two stops. The stops sit above the four columns of text.
const legs = [
  'M30 226C96 96 236 92 330 196',
  'M330 196C392 268 528 262 520 160C513 78 412 88 424 162C437 236 560 226 630 128',
  'M630 128C700 32 838 30 930 84',
];
const stops = [[30, 226], [330, 196], [630, 128], [930, 84]] as const;

/** A paper plane that carries the note from stop to stop while you scroll. */
type Props = { words: { title: string; voice: string }; steps: Texts['contact']['noteSteps'] };

export function Flight({ words, steps }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(roomy, () => {
        const paths = gsap.utils.toArray<SVGPathElement>('[data-leg]', ref.current);
        const plane = ref.current!.querySelector('[data-plane]')!;
        const landed = plane.getAttribute('transform')!;
        const flight = { at: 0 };

        const place = () => {
          const leg = Math.min(paths.length - 1, Math.floor(flight.at));
          const path = paths[leg]!;
          const length = path.getTotalLength();
          const ahead = Math.min(length, Math.max(1, (flight.at - leg) * length));
          const from = path.getPointAtLength(ahead - 1);
          const to = path.getPointAtLength(ahead);
          const angle = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
          plane.setAttribute('transform', `translate(${to.x} ${to.y}) rotate(${angle})`);
        };
        place();

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '[data-sky]', start: 'top 78%', end: 'top 14%', scrub: 0.6 },
        });
        timeline.to(flight, { at: paths.length, duration: paths.length, onUpdate: place }, 0);
        gsap.utils.toArray<SVGPathElement>('[data-trail]', ref.current).forEach((trail, index) => {
          timeline.from(trail, { strokeDashoffset: 1.001, duration: 1 }, index);
        });
        gsap.utils.toArray<HTMLElement>('[data-stop]', ref.current).forEach((stop, index) => {
          if (index > 0) timeline.from(stop, { opacity: 0.15, y: 36, duration: 0.45, ease: 'power2.out' }, index - 0.35);
        });
        gsap.utils.toArray<SVGCircleElement>('[data-dot]', ref.current).forEach((dot, index) => {
          if (index > 0) timeline.from(dot, { scale: 0, transformOrigin: '50% 50%', duration: 0.25, ease: 'back.out(3)' }, index - 0.1);
        });
        return () => plane.setAttribute('transform', landed);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="overflow-clip bg-paper py-24 lg:py-32">
      <div className="shell">
        <Heading voice={words.voice} className="max-w-4xl">
          {words.title}
        </Heading>
        <div data-sky className="mt-12 lg:-mt-4">
          <svg viewBox="0 0 1200 290" aria-hidden="true" className="hidden w-full overflow-visible lg:block rtl:-scale-x-100">
            <defs>
              <mask id="flown" maskUnits="userSpaceOnUse" x="-20" y="-20" width="1240" height="330">
                {legs.map((d) => (
                  <path key={d} data-trail d={d} pathLength="1" strokeDasharray="1 2" fill="none" stroke="#fff" strokeWidth="14" />
                ))}
              </mask>
            </defs>
            <g mask="url(#flown)">
              {legs.map((d) => (
                <path key={d} data-leg d={d} fill="none" className="stroke-violet" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 13" />
              ))}
            </g>
            {stops.map(([x, y]) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="13" className="fill-white stroke-line" strokeWidth="4" />
                <circle data-dot r="13" className="fill-coral" />
              </g>
            ))}
            <g data-plane transform="translate(930 84) rotate(29)">
              <path d="M44 0L-30 -30L-16 0Z" className="fill-violet" />
              <path d="M44 0L-30 30L-16 0Z" className="fill-violet-dark" />
              <path d="M44 0L-16 0L-22 14Z" className="fill-violet-light" />
            </g>
          </svg>
          <ol className="max-lg:ms-2 max-lg:border-s-3 max-lg:border-dotted max-lg:border-violet lg:grid lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <li key={step.name} data-stop className="relative max-lg:ps-9 max-lg:pb-12 max-lg:last:pb-0">
                <span aria-hidden="true" className="absolute start-[-0.72rem] top-1 size-5 rounded-full bg-coral lg:hidden" />
                <h3 className="text-3xl leading-none lg:text-4xl">{step.name}</h3>
                <p className="mt-3 max-w-xs text-lg leading-snug text-pretty text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
