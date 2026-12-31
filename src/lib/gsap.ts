'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * When scroll effects may run. globals.css has `moving:` and `roomy:` variants
 * with the same rules, so keep the two in step.
 */

/** Any screen that is not very short, for people who are fine with motion. */
export const moving = '(min-height: 30rem) and (prefers-reduced-motion: no-preference)';

/** Wide and tall screens only. */
export const roomy =
  '(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)';

/** Arabic pages run from right to left. */
export const isRtl = () => document.documentElement.dir === 'rtl';

export { gsap, ScrollTrigger, useGSAP };
