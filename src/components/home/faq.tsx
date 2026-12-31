import Image from 'next/image';
import team from '@/assets/photos/team-laptop.jpg';
import { getTexts } from '@/lib/texts';
import { FaqList } from '../faq-list';
import { Heading } from '../heading';
import { Watch } from '../motion/watch';
import { Pen } from '../pen';

export async function Faq() {
  const { ui, home } = await getTexts();
  const t = ui.home.faq;
  return (
    <section id="faq" className="rounded-b-[2.5rem] bg-paper lg:rounded-b-[4rem]">
      <div className="shell grid gap-14 pb-28 lg:grid-cols-[1fr_1.25fr] lg:gap-24 lg:pb-44">
        <div>
          <Heading voice={t.voice}>{t.title}</Heading>
          <Watch className="relative mt-12 w-fit max-lg:hidden">
            <Image src={team} alt={t.photo} sizes="24rem" placeholder="blur" className="aspect-[4/3] w-[24rem] rotate-[-2.5deg] rounded-3xl object-cover" />
            <p className="hand absolute start-[58%] top-[106%] w-56 rotate-2 font-hand text-3xl leading-none font-bold text-coral-dark">
              {t.note}
            </p>
            <Pen mark="arrow" className="absolute start-[38%] top-[103%] w-16 -scale-x-100 rotate-[-150deg] text-coral rtl:scale-x-100 rtl:rotate-[150deg]" />
          </Watch>
        </div>
        <FaqList faqs={home.faqs} />
      </div>
    </section>
  );
}
