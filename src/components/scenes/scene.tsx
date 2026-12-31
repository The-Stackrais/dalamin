import type { CSSProperties, ReactNode } from 'react';
import { Watch } from '../motion/watch';

/*
 * Parts for the small moving pictures. They loop with CSS, rest when off screen,
 * and look finished when motion is turned off. All of them are decoration.
 */

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export const loop = (anim: string, vars: Vars = {}): Vars => ({ '--anim': anim, ...vars });

export function Scene({ children }: { children: ReactNode }) {
  return (
    <Watch aria-hidden="true" className="scene relative grid size-full place-items-center">
      {children}
    </Watch>
  );
}

/** A note in a person's handwriting. */
export function Hand({ className = '', color = 'text-coral-dark', children }: { className?: string; color?: string; children: ReactNode }) {
  return (
    <p className={`hand absolute font-hand text-[1.6rem] leading-none font-bold lg:text-3xl ${color} ${className}`}>{children}</p>
  );
}
