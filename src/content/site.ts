/** Vercel tells its builds which address they get, so a demo there needs no settings. */
const vercelAddress = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: 'Dalamin',
  fullName: 'Dalamin Marketing Solutions',
  url: (process.env.NEXT_PUBLIC_SITE_URL || (vercelAddress ? `https://${vercelAddress}` : 'https://dalamin.net')).replace(/\/$/, ''),

  city: 'New York',
  region: 'NY',
  country: 'US',
  /** Builds and runs the website and the systems behind it. */
  partner: { name: 'Stackrais', href: 'https://www.stackrais.com/en' },

  // Waiting for the client. Anything left as null or empty stays off the live site.
  contact: {
    email: null as string | null,
    phone: null as string | null,
    /** Digits only, with country code. Example: 15551234567 */
    whatsapp: null as string | null,
    address: null as string | null,
  },
  social: [] as { label: string; href: string }[],
};

/**
 * Preview mode tells search engines to stay away.
 * On by default in development and on a vercel.app address. Set
 * NEXT_PUBLIC_PREVIEW=true for a staging build. Never turn it on for the live site.
 */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW
  ? process.env.NEXT_PUBLIC_PREVIEW === 'true'
  : process.env.NODE_ENV !== 'production' || site.url.endsWith('.vercel.app');
