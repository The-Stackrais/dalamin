import type { CSSProperties } from 'react';
import { getTexts } from '@/lib/texts';
import { Watch } from '../motion/watch';

type Props = { steps: { name: string; text: string; get: string }[]; /** The gap around each number, in the color of the section. */ ring?: string };

/** Steps along a line, and what you hold in your hands after each one. */
export async function StepLine({ steps, ring = 'ring-paper' }: Props) {
  const t = (await getTexts()).ui.stepLine;
  return (
    <Watch amount={0.15}>
      <ol className="grid lg:grid-cols-4">
        {steps.map(({ name, text, get }, index) => (
          <li key={name} className="relative pb-12 ps-14 last:pb-0 lg:pe-8 lg:pb-0 lg:ps-0 lg:pt-16" style={{ '--i': index * 2 } as CSSProperties}>
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="line-out absolute start-[1.1rem] top-2 h-full w-1 origin-top rounded-full bg-violet lg:start-4 lg:top-[1.1rem] lg:h-1 lg:w-full lg:origin-left rtl:lg:origin-right" />
            )}
            <span aria-hidden="true" className={`absolute start-0 top-0 grid size-10 place-items-center rounded-full bg-violet font-display text-lg font-bold text-white ring-8 ${ring}`}>
              {index + 1}
            </span>
            <div className="rise">
              <h3 className="pt-1 text-3xl leading-tight lg:pt-0">{name}</h3>
              <p className="mt-3 text-lg leading-relaxed text-pretty text-slate">{text}</p>
              <p className="mt-5 w-fit rounded-2xl rounded-ss-sm bg-lilac px-5 py-3.5 leading-snug">
                <span className="block text-violet-dark">{t.get}</span>
                <b className="font-semibold">{get}</b>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Watch>
  );
}
