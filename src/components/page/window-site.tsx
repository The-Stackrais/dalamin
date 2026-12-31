import Image from 'next/image';
import type { ReactNode } from 'react';
import chef from '@/assets/photos/chef-plates.jpg';
import wood from '@/assets/photos/wood-hands.jpg';
import { getTexts } from '@/lib/texts';
import { BrowserBar, GrowthChart, ProductArt } from '../scenes/mock';

const fill = 'size-full object-cover transition-transform duration-700 group-hover:scale-108';
const photoSizes = '(min-width: 64rem) 20rem, 70vw';

/** A few free dates, with two nights picked. */
function Dates() {
  return (
    <span className="grid size-full grid-cols-7 content-center gap-1 bg-sky px-3">
      {Array.from({ length: 21 }, (_, day) => (
        <span key={day} className={`h-6 rounded-md ${day === 9 || day === 11 ? 'bg-violet' : day === 10 ? 'bg-violet-light' : 'bg-white'}`} />
      ))}
    </span>
  );
}

function Times() {
  return (
    <span className="grid size-full grid-cols-3 content-center gap-1.5 bg-pink px-3 text-center font-semibold">
      {['9:00', '9:45', '10:30', '13:15', '14:00', '15:30'].map((time) => (
        <span key={time} className={`rounded-lg py-1.5 text-sm leading-tight ${time === '10:30' ? 'bg-violet text-white' : 'bg-white'}`}>
          {time}
        </span>
      ))}
    </span>
  );
}

const arts: Record<string, ReactNode> = {
  'shops-and-brands': (
    <span className="grid size-full grid-cols-[1.4fr_1fr] grid-rows-2 gap-1">
      <ProductArt kind="thobe" className="row-span-2" />
      <ProductArt kind="bag" className="[&_svg]:w-10" />
      <ProductArt kind="shoe" className="[&_svg]:w-10" />
    </span>
  ),
  'hotels-and-travel': <Dates />,
  'restaurants-and-cafes': <Image src={chef} alt="" sizes={photoSizes} className={fill} />,
  'clinics-and-salons': <Times />,
  'trades-and-custom-work': <Image src={wood} alt="" sizes={photoSizes} className={fill} />,
  'startups-and-software': <GrowthChart className="size-full bg-lilac" />,
};

/** A small website for this kind of business, shown in its shop window. */
export async function WindowSite({ slug }: { slug: string }) {
  const { headline, button } = (await getTexts()).ui.scenes.windows[slug]!;
  return (
    <div aria-hidden="true" className="flex h-full flex-col text-ink">
      <BrowserBar className="h-6 shrink-0 px-2.5" />
      <span className="block min-h-0 flex-1 overflow-hidden">{arts[slug]}</span>
      <span className="block px-3 pt-2.5 pb-3">
        <span className="block font-display text-xl leading-none font-bold tracking-tight">{headline}</span>
        <span className="mt-2.5 inline-block rounded-full bg-violet px-3.5 py-1 text-sm font-semibold text-white">{button}</span>
      </span>
    </div>
  );
}
