'use client';

import { useEffect, useRef, type ComponentProps } from 'react';

type Props = ComponentProps<'div'> & {
  /** How much must be on screen first, from 0 to 1. */
  amount?: number;
};

/**
 * Tells the CSS when something is on screen. `data-shown` starts pen marks and
 * headings, and is taken away once they have left the screen, so they play again
 * on the way back. `data-live` lets loops rest while nobody can see them.
 */
export function Watch({ amount = 0.35, className = '', ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries[entries.length - 1]!;
        element.toggleAttribute('data-live', isIntersecting);
        if (!isIntersecting) element.removeAttribute('data-shown');
        else if (intersectionRatio >= amount) element.setAttribute('data-shown', '');
      },
      { threshold: [0, amount] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [amount]);

  return <div ref={ref} className={`watch ${className}`} {...props} />;
}
