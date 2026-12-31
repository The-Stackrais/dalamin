'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { Texts } from '@/content';
import type { Project } from '@/content/en/projects';
import { site } from '@/content/site';
import { gsap, isRtl, roomy, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { shortUrl } from '@/lib/short-url';
import { Heading } from '../heading';
import { Link } from '../link';
import { Watch } from '../motion/watch';
import { Pen } from '../pen';
import { RiseArrow } from '../rise-arrow';

// Different heights and starting points, so the row does not feel like a grid.
const shapes = [
  { card: 'roomy:w-[44rem]', photo: 'roomy:h-[56svh]' },
  { card: 'roomy:mt-[9svh] roomy:w-[31rem]', photo: 'roomy:h-[47svh]' },
  { card: 'roomy:w-[38rem]', photo: 'roomy:h-[52svh]' },
  { card: 'roomy:mt-[7svh] roomy:w-[34rem]', photo: 'roomy:h-[48svh]' },
  { card: 'roomy:w-[42rem]', photo: 'roomy:h-[55svh]' },
];

/** A row of projects that moves sideways as you scroll down. Small or still screens get a plain grid. */
export function Work({ projects, words, screenshot }: { projects: Project[]; words: Texts['ui']['home']['work']; screenshot: string }) {
  const ref = useRef<HTMLElement>(null);
  const byPartner = projects.every(({ builtBy }) => builtBy === site.partner.name);

  useGSAP(
    () => {
      gsap.matchMedia().add(roomy, () => {
        const section = ref.current!;
        const track = section.querySelector<HTMLElement>('[data-track]')!;
        // Arabic pages run the other way: the row starts on the right and moves to the right.
        const rtl = isRtl();
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const setHeight = () => (section.style.height = `${distance() + window.innerHeight}px`);

        setHeight();
        ScrollTrigger.addEventListener('refreshInit', setHeight);
        const slide = gsap.to(track, {
          x: () => (rtl ? distance() : -distance()),
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
        });
        // The page inside each frame scrolls while the frame goes by.
        gsap.utils.toArray<HTMLElement>('[data-page]', track).forEach((photo) => {
          gsap.fromTo(
            photo,
            { y: 0 },
            { y: () => -Math.max(0, photo.offsetHeight - photo.parentElement!.offsetHeight) * 0.6, ease: 'none', scrollTrigger: { trigger: photo.parentElement, containerAnimation: slide, start: rtl ? 'right 30%' : 'left 70%', end: rtl ? 'left right' : 'right left', scrub: true, invalidateOnRefresh: true } },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-idea]', track).forEach((idea, index) => {
          gsap.fromTo(
            idea,
            { rotation: (index % 2 ? 6 : 4) * (rtl ? -1 : 1), y: () => window.innerHeight * 0.05 },
            { rotation: rtl ? 3 : -3, y: 0, ease: 'none', scrollTrigger: { trigger: idea, containerAnimation: slide, start: rtl ? 'right left' : 'left right', end: rtl ? 'left right' : 'right left', scrub: true } },
          );
        });

        // Bring a link into the middle of the row when someone tabs to it.
        const showFocused = ({ target }: FocusEvent) => {
          const link = target as HTMLElement;
          if (!link.matches(':focus-visible')) return;
          const box = link.getBoundingClientRect();
          const shift = Number(gsap.getProperty(track, 'x'));
          const before = rtl ? window.innerWidth - box.right + shift : box.left - shift;
          const move = gsap.utils.clamp(0, distance(), before - (window.innerWidth - box.width) / 2);
          const top = slide.scrollTrigger!.start + move;
          requestAnimationFrame(() => window.scrollTo({ top, behavior: 'instant' }));
        };
        track.addEventListener('focusin', showFocused);

        return () => {
          track.removeEventListener('focusin', showFocused);
          ScrollTrigger.removeEventListener('refreshInit', setHeight);
          section.style.removeProperty('height');
        };
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="work" className="chart-paper bg-paper roomy:-scroll-mt-22">
      <div className="top-0 overflow-clip roomy:sticky roomy:h-svh">
        <div
          data-track
          className="mx-auto flex max-w-[84rem] flex-wrap gap-x-5 gap-y-10 px-5 py-24 sm:px-10 roomy:h-full roomy:w-max roomy:max-w-none roomy:flex-nowrap roomy:items-start roomy:gap-16 roomy:px-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))] roomy:pt-28 roomy:pb-0"
        >
          <Watch className="w-full shrink-0 roomy:w-[31rem] roomy:self-center">
            <Heading voice={words.voice}>{words.title}</Heading>
            <p className="mt-7 max-w-sm text-lg leading-relaxed text-pretty text-slate">
              {byPartner ? words.partnerText : words.text}
            </p>
            <Pen mark="arrow" className="mt-6 hidden w-24 rotate-[-28deg] text-coral rtl:-scale-x-100 rtl:rotate-[28deg] roomy:block" />
          </Watch>

          {projects.map((project, index) => {
            const shape = shapes[index % shapes.length]!;
            return (
              <article key={project.slug} data-idea className={`w-full shrink-0 sm:w-[calc(50%-0.625rem)] ${shape.card}`}>
                <Link href={`/projects/${project.slug}`} className="group block rounded-[1.75rem]">
                  <div className="overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_1.5rem_3.5rem_-1.5rem_rgb(23_13_56/0.5)] ring-1 ring-ink/10">
                    <p dir="ltr" className="flex items-center gap-1.5 px-5 py-3 text-sm text-white">
                      <span className="size-2.5 rounded-full bg-coral" />
                      <span className="size-2.5 rounded-full bg-violet-light" />
                      <span className="ms-2 rounded-full bg-white/14 px-3 py-0.5">{shortUrl(project.url)}</span>
                    </p>
                    <div className={`relative overflow-hidden aspect-[4/3] roomy:aspect-auto ${shape.photo}`}>
                      <Image data-page src={project.image} alt={`${screenshot} ${project.name}`} sizes="(min-width: 64rem) 44rem, (min-width: 40rem) 50vw, 100vw" className="h-auto w-full" />
                    </div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <h3 className="text-2xl underline decoration-transparent decoration-3 underline-offset-6 transition-colors group-hover:decoration-violet"><bdi lang="en">{project.name}</bdi></h3>
                    <span className="mt-1 shrink-0 rounded-full border border-ink/25 px-3 py-0.5 text-sm">{project.platform}</span>
                  </div>
                  <p className="mt-2 max-w-md text-lg leading-snug text-pretty text-slate">{project.summary}</p>
                </Link>
              </article>
            );
          })}

          <Link
            href="/projects"
            className="group on-dark grid aspect-square w-full shrink-0 place-content-center gap-4 self-center rounded-full bg-violet p-10 text-center text-white transition-colors hover:bg-violet-dark mx-auto max-w-80 roomy:mx-0 roomy:w-[25rem] roomy:max-w-none"
          >
            <span className="font-display text-5xl leading-none font-bold tracking-tight">
              {words.all} <span className="voice text-lilac">{words.allVoice}</span>
            </span>
            <RiseArrow className="mx-auto size-12 text-lilac transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
