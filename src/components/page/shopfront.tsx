import type { CSSProperties } from 'react';
import type { Industry } from '@/content/en/industries';
import { getTexts } from '@/lib/texts';
import { WindowSite } from './window-site';

/** Each kind of business has its own building on the street. `floor` adds a row of windows above the sign. */
export const fronts: Record<string, { wall: string; awning: string; floor?: boolean; dark?: boolean }> = {
  'shops-and-brands': { wall: 'bg-leaf', awning: 'text-violet' },
  'hotels-and-travel': { wall: 'bg-sky', awning: 'text-ink', floor: true },
  'restaurants-and-cafes': { wall: 'bg-peach', awning: 'text-coral' },
  'clinics-and-salons': { wall: 'bg-pink', awning: 'text-violet', floor: true },
  'trades-and-custom-work': { wall: 'bg-lilac', awning: 'text-ink' },
  'startups-and-software': { wall: 'bg-violet', awning: 'text-ink', floor: true, dark: true },
};

type Props = { industry: Industry; /** The sign is a heading on the street, and plain text elsewhere. */ sign?: 'h2' | 'p' };

/** A small building in the Najdi style: the stepped roof line, the triangles in the wall, the sign, the awning, the window and the door. */
export async function Shopfront({ industry, sign: Sign = 'p' }: Props) {
  const { scenes } = (await getTexts()).ui;
  const { wall, awning, floor, dark } = fronts[industry.slug]!;
  return (
    <div className={`relative mt-6 px-6 pt-6 ${wall} ${dark ? 'text-white' : ''}`}>
      <span aria-hidden="true" className="najdi-roof absolute inset-x-0 bottom-[calc(100%-1px)] h-6 bg-inherit" />
      <span aria-hidden="true" className={`najdi-vents mx-auto mb-5 block h-4 w-32 ${dark ? 'bg-white/35' : 'bg-ink/25'}`} />
      {floor && (
        <div aria-hidden="true" className="mb-7 flex justify-center gap-5">
          {[0, 1, 2].map((index) => (
            <span key={index} className="light h-16 w-11 rounded-t-full border-4 border-white bg-ink" style={{ '--i': index } as CSSProperties} />
          ))}
        </div>
      )}
      <Sign className="grid min-h-16 place-items-center text-center font-display text-3xl leading-none font-bold tracking-[-0.04em] text-balance">{industry.name}</Sign>
      <div aria-hidden="true" className={`awning relative z-10 -mx-3 mt-4 flex h-14 ${awning}`}>
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} className={`flex-1 rounded-b-full ${index % 2 ? 'bg-white' : 'bg-current'}`} style={{ '--i': index } as CSSProperties} />
        ))}
      </div>
      <div className="-mt-5 flex items-end gap-4">
        <div className="min-w-0 flex-1 pb-9">
          <div className="h-60 overflow-hidden border-6 border-white bg-white">
            <WindowSite slug={industry.slug} />
          </div>
          <span className="-mx-2 block h-3 rounded-sm bg-white" />
        </div>
        <div aria-hidden="true" className="relative h-[15.75rem] w-22 shrink-0 bg-ink p-2.5 pt-9">
          <span className="block h-32 bg-white/20" />
          <span className="absolute end-2.5 bottom-16 size-3 rounded-full bg-violet-light" />
          <span className="open-sign absolute start-1/2 top-14 -ms-7 grid h-9 w-14 rotate-[-4deg] place-items-center rounded-md bg-white font-hand text-xl leading-none font-bold text-coral-dark">{scenes.open}</span>
        </div>
      </div>
    </div>
  );
}
