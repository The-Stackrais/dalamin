import { getTexts } from '@/lib/texts';
import { Button } from '../button';
import { Heading } from '../heading';
import { Skyline } from '../saudi/skyline';

/** The last thing on every inner page. */
export async function CallBand(words: { title?: string; voice?: string; text?: string }) {
  const { ui } = await getTexts();
  const { title, voice, text } = { ...ui.band, ...words };
  return (
    <section className="night on-dark text-white">
      <div className="shell flex flex-wrap items-end justify-between gap-10 pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div>
          <Heading voice={voice} underline voiceColor="text-violet-light" className="max-w-3xl">
            {title}
          </Heading>
          <p className="mt-9 max-w-xl text-xl leading-relaxed text-pretty text-haze">{text}</p>
        </div>
        <Button href="/contact" look="white">
          {ui.common.freeTalk}
        </Button>
      </div>
      <Skyline />
    </section>
  );
}
