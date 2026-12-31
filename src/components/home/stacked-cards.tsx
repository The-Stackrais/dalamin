'use client';

import { useRef, type FocusEvent, type ReactNode } from 'react';
import { gsap, roomy, useGSAP } from '@/lib/gsap';

/** Cards that tip up out of the page and slide over each other. The ones underneath sink back. */
export function StackedCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(roomy, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-stack]', ref.current);
        cards.forEach((card) => {
          gsap.from(card.firstElementChild, {
            rotationX: -32,
            scale: 0.9,
            transformPerspective: 1500,
            transformOrigin: '50% 0%',
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 20%', scrub: true },
          });
        });
        cards.slice(0, -1).forEach((card, index) => {
          gsap.to(card.querySelector('article'), {
            scale: 0.9,
            ease: 'none',
            scrollTrigger: { trigger: cards[index + 1], start: 'top bottom', end: 'top 12%', scrub: true },
          });
        });
      });
    },
    { scope: ref },
  );

  // A later card may cover the link someone tabs to, so scroll to where its own card is on top.
  const bringForward = ({ target }: FocusEvent<HTMLElement>) => {
    const stack = ref.current!;
    const cards = [...stack.children] as HTMLElement[];
    const index = cards.findIndex((card) => card.contains(target));
    const card = cards[index];
    if (!card || !target.matches(':focus-visible')) return;

    const { position, top } = getComputedStyle(card);
    if (position !== 'sticky') return;
    const above = cards.slice(0, index).reduce((sum, item) => sum + item.offsetHeight + parseFloat(getComputedStyle(item).marginBottom), 0);
    const place = stack.getBoundingClientRect().top + window.scrollY + above - parseFloat(top);
    requestAnimationFrame(() => window.scrollTo({ top: place, behavior: 'instant' }));
  };

  return (
    <div ref={ref} onFocus={bringForward}>
      {children}
    </div>
  );
}
