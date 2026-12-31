import type { CSSProperties } from 'react';
import { Watch } from './motion/watch';
import { RiseArrow } from './rise-arrow';

type Props = { items: string[]; seconds?: number; className?: string };

/** A line of words that keeps moving. Only the first copy is read aloud. */
export function Ticker({ items, seconds = 36, className = '' }: Props) {
  const copies = [0, 1, 2, 3];
  return (
    <Watch amount={0} className="overflow-hidden">
      <div className={`ticker flex w-max ${className}`} style={{ '--dur': `${seconds}s` } as CSSProperties}>
        {copies.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                {item}
                <RiseArrow className="mx-7 size-[0.8em] opacity-55 sm:mx-10" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Watch>
  );
}
