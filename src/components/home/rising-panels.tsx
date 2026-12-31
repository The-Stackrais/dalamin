'use client';

import { useRef, type CSSProperties, type FocusEvent, type ReactNode } from 'react';
import { gsap, isRtl, roomy, ScrollTrigger, useGSAP } from '@/lib/gsap';

// A slanted edge that climbs over the panel before it.
const below = 'polygon(0% 100%, 100% 135%, 100% 135%, 0% 135%)';
const over = 'polygon(0% -35%, 100% 0%, 100% 135%, 0% 135%)';

// How long a panel rests before the next one comes, compared with one full step.
const hold = 0.3;

/** Full-screen panels that rise over each other. Small or still screens show them one after another. */
export function RisingPanels({ names, label, children }: { names: string[]; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const length = names.length - 1 + hold;

  useGSAP(
    () => {
      gsap.matchMedia().add(roomy, () => {
        const root = ref.current!;
        const side = isRtl() ? -1 : 1;
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', root);
        const buttons = gsap.utils.toArray<HTMLElement>('[data-tab]', root);
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            onUpdate: ({ progress }) => {
              const now = Math.max(0, Math.round(progress * length - 0.2));
              buttons.forEach((button, index) => button.setAttribute('aria-current', String(index === Math.min(now, panels.length - 1))));
            },
          },
        });
        trigger.current = timeline.scrollTrigger ?? null;

        panels.forEach((panel, index) => {
          if (index === 0) return;
          const at = index - 1 + hold;
          const move = 1 - hold;
          const part = (name: string) => panel.querySelectorAll(`[data-${name}]`);
          timeline
            .fromTo(panel, { clipPath: below }, { clipPath: over, duration: move }, at)
            .to(panels[index - 1]!.querySelector('[data-inner]'), { yPercent: -16, scale: 0.94, duration: move }, at)
            .fromTo(part('name'), { xPercent: 45 * side, rotation: 5 * side }, { xPercent: 0, rotation: 0, duration: move * 1.15, ease: 'power2.out' }, at)
            .fromTo(part('row'), { y: 90 }, { y: 0, stagger: 0.035, duration: move, ease: 'power2.out' }, at + 0.08);
        });
        timeline.to({}, { duration: hold }, length - hold);
        return () => (trigger.current = null);
      });
    },
    { scope: ref },
  );

  const goTo = (index: number) => {
    const scroll = trigger.current;
    if (!scroll) return;
    const place = index === 0 ? 0 : (index + hold * 0.3) / length;
    window.scrollTo({ top: scroll.start + (scroll.end - scroll.start) * place, behavior: 'instant' });
  };

  // A panel may still be waiting below when someone tabs to a link in it.
  const showFocused = ({ target }: FocusEvent<HTMLElement>) => {
    if (!target.matches('[data-panel] :focus-visible')) return;
    const index = [...ref.current!.querySelectorAll('[data-panel]')].findIndex((panel) => panel.contains(target));
    requestAnimationFrame(() => goTo(index));
  };

  return (
    <div ref={ref} onFocus={showFocused} style={{ '--panels': names.length } as CSSProperties} className="roomy:h-[calc(var(--panels)*82svh)]">
      <div className="relative roomy:sticky roomy:top-0 roomy:h-svh roomy:overflow-clip">
        {children}
        <div role="group" aria-label={label} className="absolute inset-x-0 bottom-6 z-10 hidden justify-center roomy:flex">
          <div className="on-dark flex gap-1 rounded-full bg-ink p-1.5 text-white shadow-xl ring-1 ring-white/15">
            {names.map((name, index) => (
              <button
                key={name}
                type="button"
                data-tab
                aria-current={index === 0}
                onClick={() => goTo(index)}
                className="min-h-10 rounded-full px-5 font-semibold transition-colors hover:bg-white/14 aria-[current=true]:bg-violet"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
