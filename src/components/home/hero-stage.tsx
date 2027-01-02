'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, moving, useGSAP } from '@/lib/gsap';
import type { HeroCard } from './hero-cards';

type Props = { places: Pick<HeroCard, 'start' | 'thrown' | 'phone'>[]; children: ReactNode };

/** Holds the hero still while the page scrolls. The city sinks, and the cards fly up from behind it. */
export function HeroStage({ places, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add({ moving, wide: '(min-width: 48rem)' }, ({ conditions }) => {
        if (!conditions?.moving) return;
        const section = ref.current!;
        const stage = section.firstElementChild as HTMLElement;
        const size = () => parseFloat(getComputedStyle(stage).getPropertyValue('--card'));
        // On narrow screens the thrown cards stay small enough to leave the sentence free.
        const thrownSize = () => Math.min(size() * 1.08, stage.clientWidth / (conditions.wide ? 960 : 460));
        const vw = (value: number) => (value * stage.clientWidth) / 100;
        const vh = (value: number) => (value * stage.clientHeight) / 100;

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true },
        });

        gsap.utils.toArray<HTMLElement>('[data-fly]').forEach((card, index) => {
          const place = places[index]!;
          const { start, thrown } = conditions.wide ? place : place.phone;
          const x = () => vw(thrown.x - start.x);
          const y = () => vh(thrown.y - start.y);
          const late = Math.abs(index - 3) * 0.08;
          // Away from the middle, so the cards never cross the sentence.
          const out = { x: thrown.x, y: thrown.y - 50 };
          timeline
            .fromTo(
              card,
              { x: 0, y: 0, rotation: start.turn, scale: size },
              { x, y, rotation: thrown.turn, scale: thrownSize, duration: 2.1, ease: 'sine.inOut' },
              late,
            )
            .to(card, { x: () => x() + vw(out.x * 0.3), y: () => y() + vh(out.y * 0.3), rotation: thrown.turn * 2.4, duration: 4 }, 2.1 + late);
        });

        gsap.utils.toArray<HTMLElement>('[data-line]').forEach((line) => {
          timeline.to(line, { x: () => vw(Number(line.dataset.line) * 38), opacity: 0, duration: 1.5, ease: 'power1.in' }, 0);
        });
        gsap.set('[data-word]', { opacity: 0.22 });
        gsap.set('[data-pill]', { scale: 0, rotation: -25 });
        timeline
          .to('[data-lead]', { autoAlpha: 0, y: 40, duration: 1 }, 0)
          .to('[data-city]', { yPercent: 110, duration: 2, ease: 'power1.in' }, 0)
          .fromTo('[data-opening]', { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 1.7)
          .to('[data-word]', { opacity: 1, stagger: { amount: 3.2 }, duration: 0.4 }, 2.1)
          .to('[data-pill]', { scale: 1, rotation: 0, stagger: 1.05, duration: 0.7, ease: 'back.out(2)' }, 2.3)
          // The last words light up just as the page starts to move on.
          .to({}, { duration: 0.2 }, 6);
      });

      // The cards lean a little towards the mouse.
      media.add(`${moving} and (hover: hover) and (pointer: fine)`, () => {
        const fan = ref.current!.querySelector('[data-fan]');
        const leanX = gsap.quickTo(fan, 'rotationX', { duration: 0.8, ease: 'power3.out' });
        const leanY = gsap.quickTo(fan, 'rotationY', { duration: 0.8, ease: 'power3.out' });
        const lean = (event: PointerEvent) => {
          leanY((event.clientX / window.innerWidth - 0.5) * 9);
          leanX((0.5 - event.clientY / window.innerHeight) * 7);
        };
        const section = ref.current!;
        section.addEventListener('pointermove', lean);
        return () => section.removeEventListener('pointermove', lean);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="on-dark relative text-white moving:h-[290svh]">
      <div className="hero-stage relative isolate overflow-clip moving:sticky moving:top-0 moving:h-svh">{children}</div>
    </section>
  );
}
