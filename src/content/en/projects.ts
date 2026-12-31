import type { StaticImageData } from 'next/image';
import bestOfTheBone from '@/assets/projects/best-of-the-bone.jpg';
import pandaPatches from '@/assets/projects/panda-patches.jpg';
import panoramaGlassLodge from '@/assets/projects/panorama-glass-lodge.jpg';
import repleno from '@/assets/projects/repleno.jpg';
import sodashi from '@/assets/projects/sodashi.jpg';

export type Project = {
  slug: string;
  name: string;
  url: string;
  /** The service it belongs to. Must match a slug in services.ts. */
  service: string;
  /** The page under "Who we help" that shows it. A slug from industries.ts, or empty. */
  audience: string;
  platform: string;
  industry: string;
  /** Who did the work. Shown on the page. */
  builtBy: string;
  image: StaticImageData | { src: string; width: number; height: number };
  title: string;
  summary: string;
  client: string;
  work: string;
  tools: string[];
  problem: string;
  needs: string[];
  plan: { name: string; text: string }[];
  features: { name: string; text: string }[];
  result: string;
  next: string;
};

/**
 * The first projects. The live list is in the database and is edited in the dashboard, see
 * lib/projects.ts. This copy is only used while the backend cannot be reached.
 *
 * Real, live sites. The facts come from the case studies on stackrais.com, and
 * `builtBy` says so. Stackrais is Dalamin's technology partner.
 */
export const starterProjects: Project[] = [
  {
    slug: 'panorama-glass-lodge',
    name: 'Panorama Glass Lodge',
    url: 'https://panoramaglasslodge.com',
    service: 'business-websites',
    audience: 'hotels-and-travel',
    platform: 'WordPress',
    industry: 'Travel',
    builtBy: 'Stackrais',
    image: panoramaGlassLodge,
    title: 'Pick a date, pick a glass cabin, watch the northern lights',
    summary: 'A WordPress site where guests check dates, choose a lodge and pay, in four languages.',
    client: 'Panorama Glass Lodge rents private glass cabins in two places in Iceland. Each one has a hot tub, and most guests come for the northern lights.',
    work: 'The site runs on WordPress with Elementor. MotoPress handles the bookings, WooCommerce takes the payments and WPML looks after the four languages.',
    tools: ['WordPress', 'Elementor', 'WooCommerce', 'MotoPress Hotel Booking', 'WPML', 'PayPal Braintree'],
    problem: 'Guests book months ahead and from many countries. The site had to show which lodges were free, in the guest’s own language, and take payment without a chain of emails.',
    needs: ['Free dates for every lodge', 'Card payments and gift vouchers', 'English, German, Icelandic and Portuguese', 'Pages the team can update alone'],
    plan: [
      { name: 'Dates first', text: 'The date search sits on the homepage, because that is the first question every guest has.' },
      { name: 'Tools that are proven', text: 'Booking, payment and languages run on well-known plugins that work together.' },
      { name: 'Let the view talk', text: 'Large photos of each lodge and the sky, with the booking button always close.' },
    ],
    features: [
      { name: 'Live booking', text: 'Check-in and check-out dates, free lodges and online payment.' },
      { name: 'A page per lodge', text: 'Photos, features and a booking button for all seven.' },
      { name: 'Four languages', text: 'Pages and emails in the language the guest reads.' },
      { name: 'Gift vouchers', text: 'A night in a glass lodge, bought for someone else.' },
    ],
    result: 'Guests can go from the first photo to a paid booking on their own. The team changes prices, offers and posts without a developer.',
    next: 'An assistant that answers questions about the road, the weather and the aurora, day and night.',
  },
  {
    slug: 'best-of-the-bone',
    name: 'Best of the Bone',
    url: 'https://bestofthebone.com',
    service: 'online-stores',
    audience: 'shops-and-brands',
    platform: 'Shopify',
    industry: 'Food and drink',
    builtBy: 'Stackrais',
    image: bestOfTheBone,
    title: 'A broth shop where the first order can become a habit',
    summary: 'A Shopify store with subscriptions, reviews and pay later, for a brand people buy from every month.',
    client: 'Best of the Bone makes bone broth, collagen and tallow. People buy it as part of a daily routine, and some buy it for their pets.',
    work: 'The store uses a customized Flawless theme. Recharge runs the subscriptions, Klaviyo the emails, Judge.me the reviews and Afterpay the pay later option.',
    tools: ['Shopify', 'Liquid', 'Recharge', 'Klaviyo', 'Judge.me', 'Afterpay', 'Triple Whale'],
    problem: 'Broth is something you drink every day, not once. The store had to explain the product fast, make the first order easy and then make coming back even easier.',
    needs: ['Subscribe on the product page', 'Pause or cancel at any time', 'Clear ingredients and uses', 'Reviews close to the buy button'],
    plan: [
      { name: 'Start from a good theme', text: 'A solid Shopify theme, changed in code until it felt like the brand.' },
      { name: 'One strong product page', text: 'What it is, why it helps and how to use it, all before the buy button.' },
      { name: 'Test the apps together', text: 'Subscriptions, email, reviews and payments were checked as one system.' },
    ],
    features: [
      { name: 'Subscribe and save', text: 'Choose how often it comes and save on every order.' },
      { name: 'Answers on the page', text: 'Benefits, ingredients and reviews for every product.' },
      { name: 'Pay later and pickup', text: 'Afterpay at checkout, and pickup for people nearby.' },
      { name: 'Recipes and stockists', text: 'Ideas for new customers, and shops that sell it.' },
    ],
    result: 'Subscriptions, email, reviews and payments now work together in one store, and each product page explains itself.',
    next: 'A helper that answers questions about ingredients and delivery from the brand’s own pages.',
  },
  {
    slug: 'panda-patches',
    name: 'Panda Patches',
    url: 'https://pandapatches.com',
    service: 'web-apps',
    audience: 'trades-and-custom-work',
    platform: 'Next.js',
    industry: 'Custom products',
    builtBy: 'Stackrais',
    image: pandaPatches,
    title: 'See a price first, then ask for the patch',
    summary: 'A Next.js site with a price calculator and one short quote form for custom patches.',
    client: 'Panda Patches makes custom patches, pins and keychains for teams, schools and brands, from small orders to very large runs.',
    work: 'The site is built with Next.js, and Sanity holds the content. The team edits products, offers and guides on their own.',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Sanity', 'Tawk.to', 'Google Analytics', 'Vercel'],
    problem: 'Every patch is different. Type, size, backing and deadline all change the price, and working it out by email took too long for everyone.',
    needs: ['A price before the quote', 'Artwork sent with the form', 'A page for each patch type', 'Content the team can edit'],
    plan: [
      { name: 'Follow the buyer', text: 'Every step between the first visit and the quote had to earn its place.' },
      { name: 'Keep content in one place', text: 'Patch types, offers and guides live in Sanity and feed every page.' },
      { name: 'Put price and form together', text: 'The calculator sits right next to the quote form.' },
    ],
    features: [
      { name: 'Price calculator', text: 'Enter a size and a number, and see a delivered price.' },
      { name: 'One quote form', text: 'Type, size, deadline and artwork in a single step.' },
      { name: 'Pages per patch', text: 'Embroidered, PVC, chenille, woven and more, each with a starting price.' },
      { name: 'Guides', text: 'Color charts, a glossary and ironing instructions.' },
    ],
    result: 'A buyer can choose a patch, see a price and send the artwork in one visit. The team gets requests it can answer right away.',
    next: 'An assistant that looks at the artwork and suggests the right type, size and backing.',
  },
  {
    slug: 'sodashi',
    name: 'Sodashi',
    url: 'https://sodashi.com.au',
    service: 'online-stores',
    audience: 'shops-and-brands',
    platform: 'Shopify',
    industry: 'Beauty',
    builtBy: 'Stackrais',
    image: sodashi,
    title: 'Skincare for the whole world, from one store',
    summary: 'A Shopify store with local currencies, a skin quiz, rewards and gift sets people build themselves.',
    client: 'Sodashi makes natural skincare in Australia and sells it online, in store and through spas around the world.',
    work: 'The store uses a customized Reformation theme, with apps for reviews, rewards, subscriptions, email, support and local currencies.',
    tools: ['Shopify', 'Liquid', 'Yotpo', 'Omnisend', 'Gorgias', 'Seal Subscriptions', 'Hotjar'],
    problem: 'Good skincare is personal and not cheap. Shoppers want to know what suits them before they pay, and they want to see the price in their own money.',
    needs: ['Prices in local currency', 'Help with choosing', 'Rewards for regulars', 'Quick answers by chat'],
    plan: [
      { name: 'Start with the skin', text: 'A quiz, skin concerns and best sellers became the three ways in.' },
      { name: 'Keep it calm', text: 'The theme was reshaped until it felt as quiet as the products.' },
      { name: 'Watch and adjust', text: 'Hotjar shows where shoppers stop, so the next change has a reason.' },
    ],
    features: [
      { name: 'Skin quiz', text: 'A few questions that lead to the right routine.' },
      { name: 'Local prices', text: 'Shoppers land in the right store, with the right currency.' },
      { name: 'Build your own set', text: 'Pick five travel sizes and make a gift of them.' },
      { name: 'Rewards', text: 'Points and reviews for people who come back.' },
    ],
    result: 'One store now serves shoppers in many countries, with help choosing, rewards for regulars and support a chat away.',
    next: 'A skin advisor that builds on the quiz and answers questions about ingredients.',
  },
  {
    slug: 'repleno',
    name: 'Repleno',
    url: 'https://repleno.com',
    service: 'web-apps',
    audience: 'startups-and-software',
    platform: 'Next.js',
    industry: 'Software',
    builtBy: 'Stackrais',
    image: repleno,
    title: 'Stock lists for people who are done with paper',
    summary: 'The website and app screens for a simple stock tool, in German and English.',
    client: 'Repleno is stock software for small workshops, trades and shops. You scan a code, type a number and the stock is right again.',
    work: 'The product site, the pricing page, sign-up and the web app screens were built with Next.js and shadcn/ui.',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query', 'Zod', 'Vercel'],
    problem: 'A paper list is wrong as soon as one person forgets to write something down. The new tool had to look simple enough for a busy storeroom.',
    needs: ['Explain it in seconds', 'Quick stock search', 'German and English', 'Clear prices for a whole team'],
    plan: [
      { name: 'Tell one small story', text: 'The site follows a missing box from yesterday to today.' },
      { name: 'Design in the storeroom', text: 'Stock, item and booking screens were drawn for a phone first.' },
      { name: 'Two languages from day one', text: 'Neither one reads like a translation.' },
    ],
    features: [
      { name: 'Stock screens', text: 'Search, low stock warnings and shelf locations.' },
      { name: 'Four-step story', text: 'Sign in, scan, type the number, done.' },
      { name: 'Team pricing', text: 'One price per team, with a free plan to start.' },
      { name: 'Light and dark', text: 'Both themes, in both languages.' },
    ],
    result: 'Small teams can see how the tool works on the first page, then start for free or book a demo.',
    next: 'Reading delivery notes automatically, so new stock books itself in.',
  },
];
