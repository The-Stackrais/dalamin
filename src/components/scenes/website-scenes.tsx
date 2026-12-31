import Image from 'next/image';
import wireframe from '@/assets/photos/wireframe.jpg';
import { getTexts } from '@/lib/texts';
import { ProductArt } from './mock';
import { Hand, loop, Scene } from './scene';

/* One small moving picture per kind of website. */

/** Blocks on a page that swap places, the way you move them in the editor. */
export async function WordPressScene() {
  const t = (await getTexts()).ui.scenes.blog;
  return (
    <Scene>
      <div className="relative h-[17rem] w-[17rem] rounded-3xl bg-white p-4 shadow-2xl">
        <div className="loop absolute inset-x-4 top-4 h-[4.2rem] rounded-2xl bg-lilac p-4" style={loop('swap-down', { '--dur': '7s' })}>
          <p className="font-display text-2xl leading-none font-bold">{t.title}</p>
          <span className="mt-2 block h-2 w-2/3 rounded-full bg-ink/20" />
        </div>
        <div className="loop absolute inset-x-4 top-[6rem] h-[6.4rem] rounded-2xl ring-4 ring-violet" style={loop('swap-up', { '--dur': '7s' })}>
          <Image src={wireframe} alt="" sizes="16rem" className="size-full rounded-2xl object-cover" />
        </div>
        <div className="absolute inset-x-4 bottom-4 space-y-2 rounded-2xl border-2 border-dashed border-ink/20 p-3">
          <span className="block h-2 rounded-full bg-ink/15" />
          <span className="block h-2 w-4/5 rounded-full bg-ink/15" />
        </div>
        <Hand className="end-[-2.5rem] top-[-2rem] rotate-6">{t.note}</Hand>
      </div>
    </Scene>
  );
}

/** A product that jumps into the cart. */
export async function ShopifyScene() {
  const t = (await getTexts()).ui.scenes.shop;
  return (
    <Scene>
      <div className="relative w-[13.5rem] rounded-3xl bg-white p-3 shadow-2xl">
        <ProductArt kind={t.kind} className="h-[9.5rem] w-full rounded-2xl" />
        <div className="flex items-baseline justify-between px-1 pt-3 font-semibold">
          <span>{t.name}</span> <span>{t.price}</span>
        </div>
        <p className="loop mt-3 rounded-full bg-ink py-2.5 text-center font-semibold text-white" style={loop('press', { '--dur': '5s' })}>
          {t.button}
        </p>
        <div className="loop absolute start-[40%] top-[45%] shadow-xl" style={loop('to-cart', { '--dur': '5s' })}>
          <ProductArt kind={t.kind} className="size-14 rounded-2xl" />
        </div>
        <div className="absolute end-[-3.4rem] top-[-1.2rem] grid size-20 place-items-center rounded-full bg-violet text-white shadow-xl">
          <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8h14l-1.2 11.5H6.2zM9 8V6.5a3 3 0 0 1 6 0V8" />
          </svg>
          <span className="loop absolute end-0 top-0 grid size-7 place-items-center rounded-full bg-coral font-bold text-ink" style={loop('count', { '--dur': '5s' })}>
            1
          </span>
        </div>
      </div>
    </Scene>
  );
}

/** Three layers that open up to show what sits under the screen. */
const layerColors = ['bg-violet text-white', 'bg-violet-light text-ink', 'bg-white text-ink'];

export async function FullStackScene() {
  const { layers } = (await getTexts()).ui.scenes;
  return (
    <Scene>
      <div className="relative size-[11.5rem] [transform:translateY(3.5rem)_rotateX(58deg)_rotateZ(-42deg)] transform-3d">
        {layers.map((name, lift) => (
          <div
            key={name}
            className={`loop absolute inset-0 flex flex-col justify-end rounded-3xl p-4 font-display text-xl leading-none font-bold shadow-2xl ${layerColors[lift]}`}
            style={loop('open-up', { '--dur': '6s', '--lift': `${lift * 6.2}rem` })}
          >
            <span className="mb-auto block h-2.5 w-1/2 rounded-full bg-current opacity-25" />
            {name}
          </div>
        ))}
      </div>
    </Scene>
  );
}

/** A week that fills up while you look at it. */
export async function SaasScene() {
  const t = (await getTexts()).ui.scenes.week;
  const booked = [1, 3, 4, 6, 8, 9, 11, 12, 14, 17, 18];
  return (
    <Scene>
      <div className="relative w-[18rem] rounded-3xl bg-white p-5 text-ink shadow-2xl">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl font-bold">{t.title}</p>
          <p className="loop rounded-full bg-leaf px-3 py-1 text-sm font-semibold" style={loop('pop-loop', { '--dur': '8s', '--delay': '1.6s' })}>
            {t.paid}
          </p>
        </div>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {t.days.map((day, index) => (
            <span key={index} className="text-center text-sm font-semibold text-slate">
              {day}
            </span>
          ))}
          {Array.from({ length: 20 }, (_, slot) => (
            <span key={slot} className="h-8 rounded-lg bg-mist">
              {booked.includes(slot) && (
                <span
                  className={`loop block size-full rounded-lg ${slot % 3 ? 'bg-violet' : 'bg-coral'}`}
                  style={loop('pop-loop', { '--dur': '8s', '--delay': `${booked.indexOf(slot) * 0.16}s` })}
                />
              )}
            </span>
          ))}
        </div>
      </div>
    </Scene>
  );
}

/** One line of text that lands on three screens. */
export async function HeadlessScene() {
  const line = (await getTexts()).ui.scenes.sale;
  const land = (step: number) => loop('appear-loop', { '--dur': '7s', '--delay': `${step * 0.35}s` });
  return (
    <Scene>
      <div className="relative h-[17rem] w-[19rem]">
        <div className="absolute inset-x-6 top-0 rounded-2xl bg-ink px-5 py-3.5 text-lg text-white shadow-xl">
          <span className="loop inline-block" style={loop('type-loop', { '--dur': '7s', '--ease': `steps(${line.length})` })}>
            {line}
          </span>
        </div>
        <div className="absolute start-0 bottom-0 h-[10.5rem] w-[12.5rem] rounded-2xl border-[6px] border-ink bg-white p-3">
          <div className="loop" style={land(0)}>
            <ProductArt kind="bag" className="h-20 w-full rounded-lg" />
            <p className="mt-2 font-display text-lg leading-tight font-bold">{line}</p>
          </div>
        </div>
        <div className="absolute start-[10.8rem] bottom-[-0.8rem] h-[11.5rem] w-[5.8rem] rounded-[1.4rem] border-[6px] border-ink bg-white p-2 shadow-xl">
          <div className="loop" style={land(1)}>
            <ProductArt kind="bag" className="h-20 w-full rounded-lg" />
            <p className="mt-2 font-display text-sm leading-tight font-bold">{line}</p>
          </div>
        </div>
        <div className="absolute end-[-1.4rem] top-[6.6rem] size-[4.6rem] rounded-full border-[6px] border-ink bg-white p-1.5 text-center">
          <p className="loop pt-1 font-display text-[0.7rem] leading-tight font-bold" style={land(2)}>
            {line}
          </p>
        </div>
      </div>
    </Scene>
  );
}
