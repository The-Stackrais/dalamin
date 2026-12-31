'use client';

import { useRef, type ReactNode } from 'react';
import { gsap, moving, useGSAP } from '@/lib/gsap';

/** Paper that opens towards you as it scrolls in. */
export function Unfold({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(moving, () => {
      gsap.from(ref.current, {
        rotationX: -58,
        y: 140,
        scale: 0.88,
        transformPerspective: 1200,
        transformOrigin: '50% 0%',
        ease: 'power1.out',
        scrollTrigger: { trigger: ref.current!.parentElement, start: 'top 75%', end: 'top 5%', scrub: 0.5 },
      });
    });
  });

  return <div ref={ref}>{children}</div>;
}
