import Image from 'next/image';
import type { ReactNode } from 'react';
import pair from '@/assets/photos/pair-laptop.jpg';
import woman from '@/assets/photos/woman-laptop.jpg';
import type { Texts } from '@/content';
import { BrowserBar, Code, ProductArt } from '../scenes/mock';

/* Small samples of the things we make. They are decoration, so screen readers skip them. */

function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`w-[17rem] rtl:[direction:rtl] overflow-hidden rounded-[1.4rem] text-ink shadow-[0_1.5rem_3rem_-1rem_rgb(23_13_56/0.5)] ${className}`}>{children}</div>;
}

/** A small website, with its address on top. */
function Site({ address, className = '', children }: { address: string; className?: string; children: ReactNode }) {
  return (
    <Card className={`bg-white ${className}`}>
      <BrowserBar address={address} />
      {children}
    </Card>
  );
}

/**
 * Where a card is held in the hand at the start, and where it lands after it is thrown.
 * x is in vw from the middle, y in percent of the screen from the top.
 */
type Place = { x: number; y: number; turn: number };
export type HeroCard = { id: string; hand: Place; thrown: Place; phone: { hand: Place; thrown: Place }; card: ReactNode };

export const heroCards = ({ hero: t, scenes: { site, shop } }: Texts['ui']): HeroCard[] => [
  {
    id: 'search',
    hand: { x: -39, y: 104, turn: -24 },
    thrown: { x: -29, y: 10, turn: -7 },
    phone: { hand: { x: -50, y: 103, turn: -26 }, thrown: { x: -29, y: 19, turn: -8 } },
    card: (
      <Card className="bg-white p-5">
        <p className="rounded-full border border-ink/15 px-4 py-2">{t.search.query}</p>
        <p className="mt-4 text-sm font-semibold text-slate">{t.search.label}</p>
        <p className="text-xl leading-tight font-semibold text-violet-dark">{t.search.title}</p>
        <p className="mt-1.5 text-sm leading-snug text-slate">{t.search.text}</p>
      </Card>
    ),
  },
  {
    id: 'site',
    hand: { x: -27, y: 96, turn: -16 },
    thrown: { x: -45.5, y: 55, turn: -9 },
    phone: { hand: { x: -34, y: 96, turn: -17 }, thrown: { x: -36, y: 86, turn: -12 } },
    card: (
      <Site address={site.address}>
        <Image src={pair} alt="" sizes="18rem" loading="eager" className="aspect-[5/4] w-full object-cover object-[62%_50%]" />
        <div className="p-4">
          <p className="font-display text-2xl leading-none font-bold tracking-tight">{site.headline}</p>
          <p className="mt-3 inline-block rounded-full bg-violet px-4 py-1.5 text-sm font-semibold text-white">{site.button}</p>
        </div>
      </Site>
    ),
  },
  {
    id: 'code',
    hand: { x: -14, y: 90, turn: -8 },
    thrown: { x: -25, y: 98, turn: 6 },
    phone: { hand: { x: -17, y: 91, turn: -8 }, thrown: { x: -75, y: 56, turn: -6 } },
    card: (
      <Card className="bg-ink pb-7">
        <BrowserBar address={t.code} />
        <Code words={[site.headline, site.button]} className="px-4 text-[0.82rem]" />
      </Card>
    ),
  },
  {
    id: 'person',
    hand: { x: 0, y: 86, turn: 0 },
    thrown: { x: 44, y: 34, turn: 7 },
    phone: { hand: { x: 0, y: 87, turn: 0 }, thrown: { x: 27, y: 17, turn: 7 } },
    card: (
      <Card className="relative">
        {/* The biggest picture on the first screen, so it goes first. */}
        <Image src={woman} alt="" sizes="24rem" loading="eager" fetchPriority="high" className="aspect-[4/5] w-full object-cover object-[52%_50%]" />
        <p className="absolute inset-x-3 bottom-3 rounded-2xl bg-white px-4 py-2.5 leading-snug">
          <b className="block">{t.live.title}</b> {t.live.text}
        </p>
      </Card>
    ),
  },
  {
    id: 'shop',
    hand: { x: 14, y: 90, turn: 8 },
    thrown: { x: 9, y: 101, turn: -5 },
    phone: { hand: { x: 17, y: 91, turn: 8 }, thrown: { x: 12, y: 92, turn: 5 } },
    card: (
      <Site address={shop.address}>
        <ProductArt kind={shop.kind} className="aspect-[5/4] w-full" />
        <div className="p-4">
          <p className="flex items-baseline justify-between font-display text-2xl leading-none font-bold tracking-tight">
            {shop.name} <span className="text-lg">{shop.price}</span>
          </p>
          <p className="mt-3 rounded-full bg-ink py-2 text-center text-sm font-semibold text-white">{shop.button}</p>
        </div>
      </Site>
    ),
  },
  {
    id: 'report',
    hand: { x: 27, y: 96, turn: 16 },
    thrown: { x: 8, y: 4, turn: 5 },
    phone: { hand: { x: 34, y: 96, turn: 17 }, thrown: { x: 78, y: 48, turn: 10 } },
    card: (
      <Card className="bg-violet p-5 text-white">
        <p className="font-display text-xl font-bold">{t.visitors}</p>
        <div className="mt-4 flex h-36 items-end gap-2">
          {[28, 36, 33, 48, 57, 72, 96].map((height, index) => (
            <span
              key={height}
              style={{ height: `${height}%`, animationDelay: `${0.6 + index * 0.08}s` }}
              className={`flex-1 origin-bottom rounded-md motion-safe:[animation:bar-grow_1.1s_cubic-bezier(0.16,1,0.3,1)_both] ${index === 6 ? 'bg-white' : 'bg-white/35'}`}
            />
          ))}
        </div>
      </Card>
    ),
  },
  {
    id: 'ai',
    hand: { x: 39, y: 104, turn: 24 },
    thrown: { x: 33, y: 95, turn: -8 },
    phone: { hand: { x: 50, y: 103, turn: 26 }, thrown: { x: 48, y: 82, turn: -9 } },
    card: (
      <Card className="bg-lilac p-5">
        <p className="text-sm font-semibold">{t.ai.label}</p>
        <p className="mt-1.5 font-display text-2xl leading-[1.05] font-bold">{t.ai.ask}</p>
        <p className="mt-4 rounded-2xl bg-white p-4 leading-snug">
          {t.ai.before} <b className="rounded bg-peach px-1.5">{t.ai.name}</b>
          {t.ai.after}
        </p>
      </Card>
    ),
  },
];
