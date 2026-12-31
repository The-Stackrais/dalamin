import type { ReactNode } from 'react';

/* Drawn pieces of websites and marketing tools. They are decoration, so screen readers skip them. */

const products = {
  shoe: { color: 'bg-sky', shape: 'M6 40c0-6 1-13 3-17 4 4 9 5 14 1l3-3 15 12c5 3 13 3 15 9 1 3 0 5-3 5H12c-4 0-6-3-6-7zM26 21l4 4M31 25l4 4M36 29l4 4M6 42h50' },
  shirt: { color: 'bg-pink', shape: 'M22 10c3 5 17 5 20 0l14 8-6 12-6-3v26H20V27l-6 3-6-12z' },
  phones: { color: 'bg-leaf', shape: 'M10 40V32a22 22 0 0 1 44 0v8M10 38h8v16h-4a4 4 0 0 1-4-4zM54 38h-8v16h4a4 4 0 0 0 4-4z' },
  thobe: { color: 'bg-lilac', shape: 'M26 6h12l10 6 7 27-7 2-6-17v34H22V24l-6 17-7-2 7-27zM27 6c1 4 9 4 10 0M32 10v14' },
  bag: { color: 'bg-peach', shape: 'M12 24h40l3 30H9zM22 24v-4a10 10 0 0 1 20 0v4' },
} as const;

export type Product = keyof typeof products;

/** A product picture for the sample stores. */
export function ProductArt({ kind, className = '' }: { kind: Product; className?: string }) {
  const { color, shape } = products[kind];
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center text-ink ${color} ${className}`}>
      <svg viewBox="0 0 64 64" className="w-[62%] max-w-28 fill-white stroke-current" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d={shape} />
      </svg>
    </span>
  );
}

/** The bar on top of a browser window. */
export function BrowserBar({ address, className = 'px-4 py-2.5 text-sm' }: { address?: string; className?: string }) {
  return (
    <p dir="ltr" className={`flex items-center gap-1.5 bg-ink text-white ${className}`}>
      <span className="size-2.5 rounded-full bg-coral" />
      <span className="size-2.5 rounded-full bg-violet-light" />
      {address && <span className="ms-2 rounded-full bg-white/14 px-3 py-0.5">{address}</span>}
    </p>
  );
}

const paint = { tag: 'text-pink', name: 'text-violet-light', text: 'text-leaf', plain: 'text-white' };
type Bit = [keyof typeof paint, string];

const pageCode = (headline: string, button: string): Bit[][] => [
  [['tag', '<main>']],
  [['tag', '  <h1>'], ['text', headline], ['tag', '</h1>']],
  [['tag', '  <Button '], ['name', 'href'], ['plain', '='], ['text', '"/book"'], ['tag', '>']],
  [['plain', `    ${button}`]],
  [['tag', '  </Button>']],
  [['tag', '</main>']],
];

/** A few lines of a page's code, in the colors of a code editor. `words` are the headline and the button of that page. */
export function Code({ words: [headline, button], className = '' }: { words: [string, string]; className?: string }) {
  return (
    <span aria-hidden="true" dir="ltr" className={`block overflow-hidden font-mono leading-[1.75] whitespace-pre ${className}`}>
      {pageCode(headline, button).map((line, index) => (
        <span key={index} className="block">
          <span className="me-3 inline-block w-3 text-end text-white/35 select-none">{index + 1}</span>
          {line.map(([kind, text]) => (
            <span key={text} className={paint[kind]}>
              {text}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/** A line of visitors that goes up. `children` sits on top of it. */
export function GrowthChart({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <span aria-hidden="true" className={`relative block overflow-hidden ${className}`}>
      <svg viewBox="0 0 200 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path d="M0 84C30 80 36 62 60 66S96 46 116 50 150 24 200 12V100H0Z" className="fill-violet/25" />
        <path d="M0 84C30 80 36 62 60 66S96 46 116 50 150 24 200 12" className="fill-none stroke-violet" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      {children}
    </span>
  );
}
