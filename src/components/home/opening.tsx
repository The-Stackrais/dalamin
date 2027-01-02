import Image, { type StaticImageData } from 'next/image';
import code from '@/assets/photos/laptop-code.jpg';
import phone from '@/assets/photos/phone-laptop.jpg';
import statistics from '@/assets/photos/statistics.jpg';
import { getTexts } from '@/lib/texts';

const photos = [code, statistics, phone];

/** The sentence inside the hero. It fills with color as it is read. */
export async function Opening() {
  const { parts, answer } = (await getTexts()).ui.opening;
  const pieces = parts.flatMap((part, index): (string | StaticImageData)[] => (photos[index] ? [part, photos[index]] : [part]));
  return (
    <div data-opening className="relative z-20 grid place-items-center px-5 py-24 moving:invisible moving:absolute moving:inset-0 moving:py-0">
      <p className="max-w-[15em] text-center font-display text-[clamp(1.9rem,min(4.3vw,7.4svh),4.2rem)] leading-[1.14] font-semibold tracking-[-0.035em] text-balance">
        {pieces.map((piece, index) =>
          typeof piece === 'string' ? (
            <Words key={index} text={piece} />
          ) : (
            <span key={index} data-pill className="me-[0.22em] inline-block h-[0.86em] w-[1.9em] overflow-hidden rounded-full align-[-0.08em]">
              <Image src={piece} alt="" sizes="9rem" className="size-full object-cover" />
            </span>
          ),
        )}
        <span className="voice text-violet-light">
          <Words text={answer} />
        </span>
      </p>
    </div>
  );
}

function Words({ text }: { text: string }) {
  return text.split(' ').map((word, index) => (
    <span key={index} data-word>
      {word}{' '}
    </span>
  ));
}
