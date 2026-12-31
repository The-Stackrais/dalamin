'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

/** Eases mouse wheel scrolling, keeps the scroll effects in step and lets it push the tickers. */
export function SmoothScroll() {
  const page = usePathname();

  // Before the next page is painted. A little later, and a scroll that is still gliding would carry over to it.
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ anchors: true, lerp: 0.1 });
    const tickers = [...document.querySelectorAll('.ticker')].flatMap((element) => element.getAnimations());
    // Far from zero, so the lines can also run backwards.
    tickers.forEach((ticker) => (ticker.currentTime = Number(ticker.currentTime) + 1e7));
    let speed = 1;
    let applied = 1;
    let direction = 1;

    const tick = (seconds: number) => {
      lenis.raf(seconds * 1000);
      if (Math.abs(lenis.velocity) > 0.5) direction = Math.sign(lenis.velocity);
      speed += (direction * (1 + Math.min(Math.abs(lenis.velocity) / 7, 7)) - speed) * 0.08;
      if (Math.abs(speed - applied) < 0.05) return;
      applied = speed;
      tickers.forEach((ticker) => ticker.updatePlaybackRate(speed));
    };

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [page]);

  return null;
}
