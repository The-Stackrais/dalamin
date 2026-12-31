'use client';

import { useRef } from 'react';
import type { Texts } from '@/content';
import { gsap, isRtl, useGSAP } from '@/lib/gsap';
import { Heading } from '../heading';
import { Pen } from '../pen';

type Props = { words: Texts['ui']['home']['demo']; chat: Texts['home']['sampleChat']; notes: Texts['home']['sampleNotes'] };

/** A sample chat that comes in as you scroll, while the notes beside it fill in. */
export function AiDemo({ words, chat, notes }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // A line of text opens from the side where it starts.
        const closed = isRtl() ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
        // Everything follows the scroll wheel, so nobody has to wait for it and all of it is there before the section fills the screen.
        const arrive = (trigger: Element | string, start: string, end: string) => ({ trigger, start, end, scrub: 0.3 });

        gsap.utils.toArray<HTMLElement>('[data-message]').forEach((message) => {
          gsap.from(message.firstElementChild, { y: 40, scale: 0.9, opacity: 0, ease: 'power1.out', scrollTrigger: arrive(message, 'top 98%', 'top 82%') });
        });
        gsap.utils.toArray<HTMLElement>('[data-note]').forEach((note) => {
          gsap.from(note, { clipPath: closed, ease: 'none', scrollTrigger: arrive(note, 'top 94%', 'top 78%') });
        });
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: arrive('[data-pen]', 'bottom 104%', 'bottom 88%') })
          .from('[data-pen] path', { strokeDashoffset: 1.02, stagger: 0.35, duration: 0.6 })
          .from('[data-hand]', { opacity: 0, rotate: 4, duration: 0.4 });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="night on-dark text-white">
      <div className="lg:flex lg:min-h-svh lg:items-center">
        <div className="shell grid gap-12 py-24 lg:grid-cols-[1fr_1.05fr_0.9fr] lg:items-center lg:gap-14 lg:py-28 xl:gap-20">
          <div>
            <Heading voice={words.voice} size="text-[clamp(2.6rem,4.6vw,4.6rem)] leading-[0.96]" voiceColor="text-violet-light">
              {words.title}
            </Heading>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-pretty text-haze">
              {words.text}
            </p>
            <p className="mt-7 w-fit rounded-full border border-white/25 px-4 py-1.5 text-haze">{words.label}</p>
          </div>

          <div className="flex flex-col gap-3 text-[1.05rem] leading-snug">
            {chat.map((message) => (
              <div key={message.text} data-message className="flex">
                <p
                  className={`w-fit max-w-[86%] rounded-3xl px-5 py-3.5 ${
                    message.from === 'ai'
                      ? 'ms-auto origin-bottom-right rtl:origin-bottom-left rounded-ee-md bg-violet text-white'
                      : 'origin-bottom-left rtl:origin-bottom-right rounded-es-md bg-white/12'
                  }`}
                >
                  <span className="sr-only">{message.from === 'ai' ? words.assistant : words.customer}</span>
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          <div className="relative rotate-[1.5deg] rounded-lg bg-paper max-lg:mx-auto max-lg:w-full max-lg:max-w-md p-7 pb-28 text-ink shadow-2xl lg:p-8 lg:pb-32">
            <p className="font-display text-xl font-bold">{words.notes}</p>
            <dl className="mt-5">
              {notes.map((note) => (
                <div key={note.term} className="border-b border-line py-3">
                  <dt className="text-slate">{note.term}</dt>
                  <dd data-note className="text-lg font-semibold">
                    {note.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div data-pen className="pointer-events-none absolute inset-0">
              <Pen mark="circle" className="absolute start-[2%] bottom-[7.1rem] w-[62%] max-w-52 text-coral lg:max-w-none lg:bottom-[8.1rem]" />
              <Pen mark="arrow" className="absolute start-[52%] bottom-14 w-14 -scale-x-100 rotate-[20deg] text-coral rtl:scale-x-100 rtl:rotate-[-20deg] lg:bottom-[4.4rem]" />
            </div>
            <p data-hand className="absolute start-8 bottom-7 font-hand text-4xl leading-none font-bold text-coral-dark">
              {words.hand}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
