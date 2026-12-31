import type { ReactNode } from 'react';
import { Link } from './link';
import { RiseArrow } from './rise-arrow';

const looks = {
  violet: { box: 'bg-violet text-white hover:bg-violet-dark', dot: 'bg-white text-violet' },
  white: { box: 'bg-white text-ink hover:bg-lilac', dot: 'bg-violet text-white' },
  line: { box: 'bg-white/70 text-ink ring-2 ring-ink ring-inset hover:bg-ink hover:text-white', dot: null },
};

type Props = { href: string; look?: keyof typeof looks; className?: string; children: ReactNode };

export function Button({ href, look = 'violet', className = '', children }: Props) {
  const { box, dot } = looks[look];
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-14 items-center gap-3 rounded-full ps-7 text-lg font-semibold transition-colors ${dot ? 'pe-2' : 'pe-7'} ${box} ${className}`}
    >
      {children}
      {dot && (
        <span className={`grid size-10 place-items-center overflow-hidden rounded-full ${dot}`}>
          <RiseArrow className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110" />
        </span>
      )}
    </Link>
  );
}
