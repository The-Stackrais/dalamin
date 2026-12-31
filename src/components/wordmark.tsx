import type { CSSProperties } from 'react';
import { Watch } from './motion/watch';
import { letters } from './wordmark-paths';

/** The name across the whole footer. Its letters climb into place one by one. */
export function Wordmark() {
  return (
    <Watch amount={0.2} className="overflow-hidden" aria-hidden="true">
      <svg viewBox="0 -114 872 116" className="block w-full text-white">
        {letters.map((letter, index) => (
          <g key={index} className="rise" style={{ '--i': index } as CSSProperties}>
            <path d={letter.d} fill="currentColor" />
            {letter.peak && <path d={letter.peak} className="fill-violet" />}
          </g>
        ))}
      </svg>
    </Watch>
  );
}
