export type WebsiteKind = {
  slug: string;
  name: string;
  best: string;
  text: string;
  examples: { name: string; what: string; href: string }[];
};

/**
 * The examples come from the team's reference sheet and are other companies' sites.
 * The page says that we did not build them. Our own projects belong in work.ts.
 */
export const websiteKinds: WebsiteKind[] = [
  {
    slug: 'wordpress',
    name: 'WordPress',
    best: 'Best when you publish often.',
    text: 'Pages, a blog and events that your own team can edit. You don’t have to call anyone to change a photo.',
    examples: [
      { name: 'Rock & Roll Hall of Fame', what: 'Museum tickets', href: 'https://rockhall.com' },
      { name: 'Mohonk Mountain House', what: 'Resort rooms', href: 'https://www.mohonk.com' },
      { name: 'Drawn & Quarterly', what: 'Bookshop', href: 'https://drawnandquarterly.com' },
      { name: 'Landyachtz', what: 'Skateboards', href: 'https://landyachtz.com' },
      { name: 'Humber Street Gallery', what: 'Art and events', href: 'https://humberstreetgallery.co.uk' },
    ],
  },
  {
    slug: 'shopify',
    name: 'Shopify',
    best: 'Best when you sell products.',
    text: 'Stock, checkout, shipping and payments are already there. You can open the shop soon and grow it later.',
    examples: [
      { name: 'Fishwife', what: 'Tinned fish', href: 'https://eatfishwife.com' },
      { name: 'Piglet in Bed', what: 'Linen bedding', href: 'https://www.pigletinbed.com' },
      { name: 'Floyd', what: 'Furniture', href: 'https://floydhome.com' },
      { name: 'Diaspora Co.', what: 'Spices', href: 'https://www.diasporaco.com' },
      { name: 'Bandit Running', what: 'Running clothes', href: 'https://banditrunning.com' },
    ],
  },
  {
    slug: 'full-stack',
    name: 'Full stack',
    best: 'Best when nothing ready-made fits.',
    text: 'Quotes, bookings, product builders and customer logins, made around the way you already work.',
    examples: [
      { name: 'Goboony', what: 'Campervan rental', href: 'https://www.goboony.com' },
      { name: 'Vetster', what: 'Video calls with vets', href: 'https://vetster.com' },
      { name: 'Cozey', what: 'Build your own sofa', href: 'https://cozey.ca' },
      { name: 'Housekeep', what: 'Home cleaning', href: 'https://housekeep.com' },
      { name: 'Canopy & Stars', what: 'Glamping stays', href: 'https://www.canopyandstars.co.uk' },
    ],
  },
  {
    slug: 'saas',
    name: 'SaaS',
    best: 'Best when the software is the business.',
    text: 'Sign-up, plans, payments and a dashboard, so people can use what you made and pay for it every month.',
    examples: [
      { name: 'Jane', what: 'For clinics', href: 'https://jane.app' },
      { name: 'GlossGenius', what: 'For salons', href: 'https://glossgenius.com' },
      { name: 'Buildertrend', what: 'For home builders', href: 'https://buildertrend.com' },
      { name: 'Tekmetric', what: 'For auto repair shops', href: 'https://www.tekmetric.com' },
      { name: 'MoeGo', what: 'For pet groomers', href: 'https://www.moego.pet' },
    ],
  },
  {
    slug: 'headless',
    name: 'Headless',
    best: 'Best when you need speed everywhere.',
    text: 'You write something once. It shows up fast on your website, in your app and anywhere else you need it.',
    examples: [
      { name: 'Plykea', what: 'Plywood kitchens', href: 'https://www.plykea.com' },
      { name: 'Elizabeth Roberts', what: 'Architects', href: 'https://elizabethroberts.com' },
      { name: 'The Crafty Pint', what: 'Taproom', href: 'https://craftypintbar.co.uk' },
      { name: 'Or Collective', what: 'Baby clothes to rent', href: 'https://orcollective.co.uk' },
      { name: 'Great Point Properties', what: 'Nantucket homes', href: 'https://www.greatpointproperties.com' },
    ],
  },
];
