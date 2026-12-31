import { getTexts } from '@/lib/texts';
import { Sadu } from '../saudi/sadu';
import { Ticker } from '../ticker';

const tools = ['WordPress', 'Shopify', 'WooCommerce', 'Next.js', 'React', 'PostgreSQL', 'Stripe', 'Google Ads', 'Meta Ads', 'WhatsApp'];

/** Names of the tools we work with. We never call them partners. */
export async function Platforms() {
  const { ui } = await getTexts();
  return (
    <section aria-label={ui.home.tools} className="on-dark relative z-10 bg-violet text-white">
      <Ticker items={tools} className="py-6 font-display text-2xl font-semibold sm:text-3xl" />
      <Sadu />
    </section>
  );
}
