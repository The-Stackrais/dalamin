import Image from 'next/image';
import pair from '@/assets/photos/pair-laptop.jpg';
import phone from '@/assets/photos/phone-laptop.jpg';
import statistics from '@/assets/photos/statistics.jpg';
import wireframe from '@/assets/photos/wireframe.jpg';
import { getTexts } from '@/lib/texts';
import { Pen } from '../pen';
import { BrowserBar, ProductArt } from './mock';
import { Hand, loop, Scene } from './scene';

/* One small moving picture per service. */

export async function SocialScene() {
  const t = (await getTexts()).ui.scenes.social;
  const posts = [wireframe, phone, statistics].map((photo, index) => ({ photo, text: t.posts[index] }));
  return (
    <Scene>
      <div className="relative">
        <div className="h-[23rem] w-[12.5rem] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-white shadow-2xl lg:h-[29rem] lg:w-[15.5rem]">
          <div className="loop" style={loop('feed', { '--dur': '11s' })}>
            {[...posts, ...posts].map(({ photo, text }, index) => (
              <div key={index} className="h-[18.5rem] px-3 pt-4 lg:h-[23rem]">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="size-7 rounded-full bg-gradient-to-br from-pink to-violet" /> {t.account}
                </div>
                <Image src={photo} alt="" sizes="15rem" className="mt-3 h-[11.5rem] w-full rounded-xl object-cover lg:h-[15.5rem]" />
                <p className="mt-2.5 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </div>
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className="loop absolute end-[-1.2rem] bottom-24 text-4xl text-coral"
            style={loop('float-up', { '--dur': '3.4s', '--delay': `${index * 0.85}s`, '--drift': `${index % 2 ? -1.2 : 1.4}rem` })}
          >
            &#9829;
          </span>
        ))}
        <p
          className="loop absolute start-[-3.2rem] top-[42%] rounded-2xl rounded-ee-sm bg-ink px-4 py-2.5 text-sm font-medium text-white shadow-xl lg:start-[-6rem] lg:text-base"
          style={loop('pop-loop', { '--dur': '5.5s' })}
        >
          {t.comment}
        </p>
        <Hand className="end-[-3.5rem] top-[-2.6rem] rotate-6 whitespace-nowrap rtl:-rotate-3 lg:end-[-5rem] lg:top-[-1.4rem] xl:end-[-7rem] lg:rtl:top-[-2.8rem]">{t.note}</Hand>
      </div>
    </Scene>
  );
}

export async function AdsScene() {
  const { hero, scenes } = (await getTexts()).ui;
  const t = hero.search;
  return (
    <Scene>
      <div className="relative w-[88%] max-w-[29rem] rounded-3xl bg-white p-5 shadow-2xl lg:p-7">
        <p className="rounded-full border-2 border-ink/12 px-5 py-3 text-lg">
          <span className="loop inline-block whitespace-nowrap" style={loop('type-loop', { '--ease': `steps(${t.query.length})` })}>
            {t.query}
          </span>
        </p>
        <div className="loop relative mt-5 flex gap-4 rounded-2xl bg-sky/60 p-4" style={loop('appear-loop')}>
          <ProductArt kind={scenes.shop.kind} className="size-20 rounded-xl" />
          <div>
            <p className="text-xs font-semibold text-slate">{t.label}</p>
            <p className="text-lg leading-tight font-semibold text-[#1a56c4]">{t.title}</p>
            <p className="mt-1 text-sm text-slate">{t.text}</p>
          </div>
          <svg
            viewBox="0 0 24 24"
            className="loop absolute end-5 bottom-[-0.9rem] size-10 fill-ink stroke-white rtl:-scale-x-100"
            style={loop('pointer-loop')}
          >
            <path d="M5 3l14 8-6 1.6L10 19z" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        {[70, 52].map((width) => (
          <div key={width} className="mt-5 space-y-2.5 px-4 opacity-60">
            <span className="block h-3.5 rounded-full bg-ink/15" style={{ width: `${width}%` }} />
            <span className="block h-2.5 rounded-full bg-ink/10" />
          </div>
        ))}
        <Hand className="end-6 top-[-3.4rem] rotate-3 lg:end-0 lg:top-[-4rem]">{scenes.ads.note}</Hand>
        <Pen mark="arrow" className="absolute end-[-0.6rem] top-[-0.6rem] w-24 rotate-[74deg] text-coral-dark rtl:-scale-x-100 rtl:rotate-[-74deg] lg:end-[-3.2rem] lg:top-[0.6rem] lg:w-28" />
      </div>
    </Scene>
  );
}

export async function SearchScene() {
  const t = (await getTexts()).ui.scenes.search;
  return (
    <Scene>
      <div className="relative w-[88%] max-w-[29rem]">
        <p className="ms-auto w-fit max-w-[85%] rounded-3xl rounded-ee-md bg-ink px-5 py-3.5 text-lg text-white">
          {t.ask}
        </p>
        <div className="mt-4 rounded-3xl rounded-es-md bg-white p-6 text-lg leading-relaxed shadow-2xl lg:p-7">
          <p>
            {t.before}{' '}
            <span className="relative inline-block font-bold whitespace-nowrap">
              {t.name}
              <Pen mark="circle" className="absolute start-[-9%] top-[-28%] w-[118%] text-coral rtl:start-[-22%] rtl:top-[2%] rtl:w-[144%]" />
            </span>
            {t.after}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm font-medium text-violet-dark">
            {t.sources.map((source, index) => (
              <span
                key={source}
                className="loop rounded-full bg-lilac px-3.5 py-1.5"
                style={loop('pop-loop', { '--dur': '8s', '--delay': `${index * 0.25}s` })}
              >
                {source}
              </span>
            ))}
          </div>
        </div>
        <Hand className="end-4 bottom-[-3.2rem] -rotate-3">{t.note}</Hand>
      </div>
    </Scene>
  );
}

/** Orders that arrive, get packed and leave. */
const orderColors = ['bg-lilac', 'bg-sky', 'bg-leaf'];

export async function StoreScene() {
  const t = (await getTexts()).ui.scenes.orders;
  return (
    <Scene>
      <div className="relative w-[88%] max-w-[29rem] rounded-3xl bg-white p-5 shadow-2xl lg:p-7">
        <div className="flex items-center justify-between">
          <p className="font-display text-2xl font-bold tracking-tight">{t.title}</p>
          <p className="loop grid h-11 min-w-11 place-items-center rounded-full bg-violet px-3 font-display text-xl font-bold text-white" style={loop('pop-loop', { '--dur': '9s' })}>
            3
          </p>
        </div>
        <div className="mt-5 space-y-3">
          {t.list.map(({ kind, name, status }, index) => (
            <div key={name} className="loop flex items-center gap-4 rounded-2xl bg-mist p-3" style={loop('pop-loop', { '--dur': '9s', '--delay': `${index * 0.7}s` })}>
              <ProductArt kind={kind} className="size-14 rounded-xl lg:size-16" />
              <p className="leading-tight font-semibold lg:text-lg">{name}</p>
              <p className={`loop ms-auto shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${orderColors[index]}`} style={loop('pop-loop', { '--dur': '9s', '--delay': `${0.8 + index * 0.7}s` })}>
                {status}
              </p>
            </div>
          ))}
        </div>
        <Hand className="end-6 bottom-[-3rem] -rotate-3">{t.note}</Hand>
      </div>
    </Scene>
  );
}

/** A price that works itself out while someone moves a slider. */
export async function WebAppScene() {
  const t = (await getTexts()).ui.scenes.plan;
  return (
    <Scene>
      <div className="relative w-[88%] max-w-[27rem] overflow-hidden rounded-3xl bg-white text-ink shadow-2xl">
        <BrowserBar address={t.address} className="px-5 py-3.5 text-sm" />
        <div className="space-y-5 p-6 lg:p-7">
          <p className="font-display text-2xl font-bold tracking-tight">{t.title}</p>
          <div>
            <p className="flex justify-between font-semibold">
              {t.team} <span className="text-slate">{t.people}</span>
            </p>
            <div className="relative mt-3 h-2.5 rounded-full bg-lilac">
              <span className="loop absolute start-[18%] top-1/2 -mt-3.5 size-7 rounded-full border-4 border-white bg-violet shadow-lg" style={loop('slide-knob', { '--dur': '7s', '--far': '11rem' })} />
            </div>
          </div>
          <div className="flex gap-1.5 max-sm:text-sm sm:gap-2">
            {t.parts.map((part, index) => (
              <span key={part} className={`rounded-full px-3.5 py-1.5 font-semibold sm:px-4 ${index < 2 ? 'bg-ink text-white' : 'bg-mist'}`}>
                {part}
              </span>
            ))}
          </div>
          <div className="flex items-end justify-between border-t-2 border-line pt-5">
            <p>
              <span className="block text-slate">{t.per}</span>
              <span className="loop block font-display text-4xl leading-none font-bold tracking-tight sm:text-5xl" style={loop('pop-loop', { '--dur': '7s', '--delay': '1.6s' })}>
                {t.price}
              </span>
            </p>
            <span className="loop rounded-full bg-violet px-4 py-3 font-semibold whitespace-nowrap text-white sm:px-5" style={loop('press', { '--dur': '7s', '--delay': '2.4s' })}>
              {t.button}
            </span>
          </div>
        </div>
      </div>
      <Hand className="end-[8%] top-[-0.6rem] rotate-3 rtl:-rotate-3 sm:top-5 lg:top-[7%] rtl:lg:top-[4%]">{t.note}</Hand>
    </Scene>
  );
}

export async function WebsiteScene() {
  const t = (await getTexts()).ui.scenes.site;
  const build = (step: number, x = '0', turn = '4deg') =>
    loop('build-loop', { '--dur': '10s', '--delay': `${step * 0.22}s`, '--bx': x, '--br': turn, '--ease': 'cubic-bezier(0.16,1,0.3,1)' });
  return (
    <Scene>
      <div className="relative w-[88%] max-w-[30rem] text-ink">
        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <BrowserBar address={t.address} className="px-5 py-3 text-sm" />
          <div className="space-y-4 p-5">
            <div className="loop flex items-center justify-between" style={build(0)}>
              <span className="font-display text-lg font-bold">{t.name}</span>
              <span className="rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white">{t.menu}</span>
            </div>
            <div className="grid grid-cols-[1.1fr_1fr] gap-4">
              <div className="space-y-3">
                <p className="loop font-display text-3xl leading-none font-bold tracking-tight max-sm:rtl:text-2xl lg:text-4xl" style={build(1, '-3rem')}>
                  {t.headline}
                </p>
                <span className="loop block h-2.5 rounded-full bg-ink/15" style={build(2)} />
                <span className="loop block h-2.5 w-2/3 rounded-full bg-ink/15" style={build(2.4)} />
                <span className="loop block w-fit rounded-full bg-lilac px-4 py-2 text-sm font-semibold" style={build(3)}>
                  {t.button}
                </span>
              </div>
              <Image src={pair} alt="" sizes="22rem" className="loop h-48 w-full rounded-2xl object-cover object-[62%_50%] lg:h-56" style={build(1.6, '3rem', '-5deg')} />
            </div>
            <div className="grid grid-cols-3 gap-3 lg:[@media(max-height:47rem)]:hidden">
              {['bg-sky', 'bg-peach', 'bg-leaf'].map((color, index) => (
                <span key={color} className={`loop h-14 rounded-xl ${color}`} style={build(3.4 + index * 0.5)} />
              ))}
            </div>
          </div>
        </div>
        <div
          className="loop absolute end-[-1rem] bottom-[-1.6rem] w-28 rounded-3xl border-[6px] border-ink bg-white p-2 shadow-2xl lg:end-[-2.5rem] lg:w-32"
          style={build(5.5, '4rem', '10deg')}
        >
          <Image src={pair} alt="" sizes="9rem" className="h-24 w-full rounded-xl object-cover object-[62%_50%]" />
          <p className="mt-2 font-display text-sm leading-tight font-bold">{t.headline}</p>
          <span className="mt-2 block rounded-full bg-lilac py-1 text-center text-xs font-semibold">{t.button}</span>
        </div>
        <Hand className="end-28 bottom-[-2.3rem] rotate-[-3deg] whitespace-nowrap max-sm:rtl:bottom-[-1.9rem] max-sm:rtl:text-[1.3rem] lg:bottom-[-3.6rem]" color="text-white">{t.note}</Hand>
      </div>
    </Scene>
  );
}

export async function NightScene() {
  const t = (await getTexts()).ui.scenes.night;
  return (
    <Scene>
      <div className="relative w-[82%] max-w-[23rem]">
        <p className="hand absolute end-[-1rem] top-[-2.4rem] z-10 rotate-6 font-hand text-3xl leading-none font-bold text-coral rtl:-rotate-3 lg:end-[-2.4rem] lg:text-4xl xl:end-[-4rem]">
          {t.note}
        </p>
        <div className="relative overflow-hidden rounded-[2.6rem] border-[7px] border-white/15 bg-[#0c0622] px-4 pt-12 pb-10 text-white shadow-2xl">
        {[[12, 14], [82, 9], [68, 24], [24, 33], [90, 38]].map(([x, y], index) => (
          <span
            key={x}
            className="loop absolute size-1.5 rounded-full bg-white"
            style={loop('twinkle', { '--dur': '3s', '--delay': `${index * 0.5}s`, left: `${x}%`, top: `${y}%` })}
          />
        ))}
        <p className="text-center font-display text-7xl font-semibold tracking-tight">2:14</p>
        <p className="mt-1 text-center text-haze">{t.day}</p>
        <div className="mt-10 space-y-2.5">
          {t.notices.map(({ title, text }, index) => (
            <div
              key={title}
              className="loop rounded-2xl bg-white/12 px-4 py-3"
              style={loop('pop-loop', { '--dur': '9s', '--delay': `${index * 1.3}s` })}
            >
              <p className={`text-sm font-semibold ${index === 0 ? 'text-white' : 'text-violet-light'}`}>{title}</p>
              <p className="text-[0.95rem] leading-snug text-white/85">{text}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </Scene>
  );
}
