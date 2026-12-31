import type { CSSProperties } from 'react';
import { Watch } from './motion/watch';
import { Pen } from './pen';

type Props = {
  children: string;
  /** The end of the sentence, in the softer italic font. */
  voice: string;
  underline?: boolean;
  className?: string;
  size?: string;
  voiceColor?: string;
  as?: 'h1' | 'h2';
};

/** A section heading. Its words climb into place one after another. */
export function Heading({ children, voice, underline, className, size = 'h-section', voiceColor = 'text-violet', as: Tag = 'h2' }: Props) {
  const words = children.split(' ');
  const softWords = voice.split(' ');
  return (
    <Watch className={className} amount={0.5}>
      <Tag className={size}>
        <Words words={words} />
        <span className={`voice ${voiceColor} ${underline ? 'relative inline-block' : ''}`}>
          <Words words={softWords} from={words.length} />
          {underline && <Pen mark="underline" className="absolute start-0 top-[94%] w-full text-coral [--wait:0.8s]" />}
        </span>
      </Tag>
    </Watch>
  );
}

function Words({ words, from = 0 }: { words: string[]; from?: number }) {
  return words.map((word, index) => (
    <span key={index}>
      <span className="word">
        <span style={{ '--i': from + index } as CSSProperties}>{word}</span>
      </span>{' '}
    </span>
  ));
}
