import type { Texts } from '@/content';
import { site } from '@/content/site';

const { whatsapp, phone, email } = site.contact;

export type ContactLink = { label: string; text: string; href: string };

/** Only what the client has given us. Empty until then. */
export const contactLinks = ({ common }: Texts['ui']): ContactLink[] => [
  ...(whatsapp ? [{ label: common.whatsapp, text: `+${whatsapp}`, href: `https://wa.me/${whatsapp}` }] : []),
  ...(phone ? [{ label: common.phone, text: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` }] : []),
  ...(email ? [{ label: common.email, text: email, href: `mailto:${email}` }] : []),
];
