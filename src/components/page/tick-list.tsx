import type { CSSProperties } from 'react';
import { Watch } from '../motion/watch';
import { Pen } from '../pen';

/** Lines on a list. A pen ticks them off one after another. */
export function TickList({ items, dark, columns = '' }: { items: string[]; dark?: boolean; columns?: string }) {
  const line = dark ? 'border-white/20' : 'border-ink/12';
  return (
    <Watch amount={0.3}>
      <ul className={`grid gap-x-14 ${columns}`}>
        {items.map((item, index) => (
          <li key={item} className={`flex items-center gap-5 border-b-2 py-5 font-display text-xl leading-tight font-semibold tracking-tight text-pretty sm:text-2xl ${line}`}>
            <Pen mark="tick" className="size-8 shrink-0 text-coral" style={{ '--wait': `${0.2 + index * 0.25}s` } as CSSProperties} />
            {item}
          </li>
        ))}
      </ul>
    </Watch>
  );
}
