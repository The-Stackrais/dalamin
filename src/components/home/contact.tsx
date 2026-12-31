import { site } from '@/content/site';
import { contactLinks } from '@/lib/contact-links';
import { getTexts } from '@/lib/texts';
import { ContactForm } from '../contact-form';
import { Heading } from '../heading';
import { Unfold } from '../motion/unfold';
import { Skyline } from '../saudi/skyline';

export async function Contact() {
  const { ui, services } = await getTexts();
  const t = ui.home.contact;
  const ways = contactLinks(ui);
  return (
    <section id="contact" className="night on-dark text-white">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-14 pt-28 pb-20 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20 lg:pt-40 lg:pb-28">
        <div>
          <Heading voice={t.voice} underline size="text-[clamp(3rem,6.6vw,6.5rem)] leading-[0.94]" voiceColor="text-violet-light">
            {t.title}
          </Heading>
          <p className="mt-10 max-w-md text-xl leading-relaxed text-pretty text-haze">
            {t.text}
          </p>
          {ways.length > 0 && (
            <ul className="mt-8 space-y-2 text-xl">
              {ways.map((link) => (
                <li key={link.label}>
                  <span className="text-haze">{link.label}: </span>
                  <a href={link.href} className="font-semibold text-violet-light underline underline-offset-4">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Unfold>
          <ContactForm fallbackEmail={site.contact.email} words={ui.form} services={services.map(({ slug, name }) => ({ slug, name }))} />
        </Unfold>
      </div>
      <Skyline />
    </section>
  );
}
