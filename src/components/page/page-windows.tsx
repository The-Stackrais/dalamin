import type { CSSProperties } from 'react';
import { Watch } from '../motion/watch';

/** The pages of a website, each one in its own small browser window. */
export function PageWindows({ pages }: { pages: { name: string; text: string }[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map(({ name, text }, index) => (
        <li key={name}>
          <Watch className="rise flex h-full flex-col rounded-3xl bg-ink p-1.5" style={{ '--i': index % 3 } as CSSProperties}>
            <h3 className="flex items-center gap-1.5 px-4 pt-3 pb-3.5 font-sans text-xl leading-none font-semibold tracking-normal text-white">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-coral" />
              <span aria-hidden="true" className="me-2.5 size-2.5 rounded-full bg-violet-light" />
              {name}
            </h3>
            <p className="grow rounded-[1.2rem] bg-white p-6 text-lg leading-relaxed text-pretty text-slate">{text}</p>
          </Watch>
        </li>
      ))}
    </ul>
  );
}
