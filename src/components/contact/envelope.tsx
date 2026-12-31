import Image from 'next/image';
import { site } from '@/content/site';
import { getTexts } from '@/lib/texts';
import { ContactForm } from '../contact-form';

/** The contact form as a letter that has just come out of its envelope. */
export async function Envelope() {
  const { ui, services } = await getTexts();
  return (
    <div className="on-dark relative isolate overflow-hidden rounded-[2.5rem] bg-violet px-4 pt-8 sm:px-10 sm:pt-12 lg:rounded-[3rem] lg:px-7 xl:px-12">
      <div className="letter-out">
        <ContactForm fallbackEmail={site.contact.email} words={ui.form} services={services.map(({ slug, name }) => ({ slug, name }))} />
      </div>
      <div aria-hidden="true" className="relative z-10 -mx-4 -mt-8 h-44 sm:-mx-10 sm:h-48 lg:-mx-7 xl:-mx-12">
        <svg viewBox="0 0 600 180" preserveAspectRatio="none" className="absolute inset-0 size-full drop-shadow-[0_-0.5rem_1rem_rgb(23_13_56/0.25)]">
          <path d="M0 0L300 96L600 0V180H0Z" className="fill-lilac" />
          <path d="M0 180L236 76M600 180L364 76" className="stroke-violet/25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="absolute start-7 bottom-7 rotate-[-3deg] font-hand text-3xl leading-none font-bold text-coral-dark sm:start-12 sm:text-4xl">{ui.form.to}</p>
        <span className="absolute end-7 bottom-6 rotate-6 border-5 border-dotted border-lilac bg-white p-1.5 sm:end-12">
          <Image src="/brand/icon-512.png" alt="" width={48} height={48} className="size-11 sm:size-12" />
        </span>
      </div>
    </div>
  );
}
