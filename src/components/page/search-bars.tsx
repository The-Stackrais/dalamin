import type { CSSProperties } from 'react';
import { loop } from '../scenes/scene';
import { Watch } from '../motion/watch';

const shift = ['', 'lg:ms-20', 'lg:ms-8', 'lg:ms-28'];

/** Things people type into a search engine, typed out again and again. */
export function SearchBars({ searches }: { searches: string[] }) {
  return (
    <Watch className="scene">
      <ul className="space-y-4">
        {searches.map((search, index) => (
          <li key={search} className={`rise flex max-w-xl items-center gap-4 rounded-full bg-white px-6 py-4 text-lg text-ink sm:px-7 sm:py-5 sm:text-xl ${shift[index % 4]}`} style={{ '--i': index } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 text-violet" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5L21 21" />
            </svg>
            <span className="loop" style={loop('search-loop', { '--dur': '12s', '--ease': `steps(${search.length})`, '--delay': `${index * 0.35}s` })}>
              {search}
            </span>
          </li>
        ))}
      </ul>
    </Watch>
  );
}
