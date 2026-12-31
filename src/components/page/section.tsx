import type { ReactNode } from 'react';
import { Heading } from '../heading';

const tones = {
  white: 'bg-paper',
  mist: 'bg-mist',
  night: 'night on-dark text-white',
};

/** The size of the headings on inner pages. */
export const headingSize = 'text-[clamp(2.3rem,4.6vw,4.2rem)] leading-[0.98]';

type Props = {
  title: string;
  voice: string;
  text?: string;
  tone?: keyof typeof tones;
  children: ReactNode;
};

/** One part of an inner page: a heading, maybe a line of text, and the content. */
export function Section({ title, voice, text, tone = 'white', children }: Props) {
  return (
    <section className={`${tones[tone]} py-20 lg:py-28`}>
      <div className="shell">
        <Heading voice={voice} size={headingSize} voiceColor={tone === 'night' ? 'text-violet-light' : 'text-violet'} className="max-w-4xl">
          {title}
        </Heading>
        {text && <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-pretty ${tone === 'night' ? 'text-haze' : 'text-slate'}`}>{text}</p>}
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}
