export type Service = {
  slug: string;
  name: string;
  /** A few words for the menu. */
  short: string;
  /** One line with some personality. */
  line: string;
  summary: string;
  includes: string[];
  /** What AI does in this service, and what a person does. */
  ai: string;
  /** The rest is for the service's own page. */
  intro: string;
  goodFor: string[];
  parts: { name: string; text: string }[];
  tools: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: 'business-websites',
    name: 'Business websites',
    short: 'Pages people trust',
    line: 'Fast pages that make it easy to say yes.',
    summary: 'We design and build sites that load quickly, feel right on a phone and help people call, book or ask for a price.',
    includes: ['WordPress or headless', 'Easy for your team to edit', 'Care after launch'],
    ai: 'It makes the first page drafts fast. A designer finishes them with you.',
    intro:
      'A clear website for your business, on WordPress or a headless setup. Your team can change the words and photos without calling us.',
    goodFor: ['Clinics, studios and local services', 'Hotels, lodges and restaurants', 'Consultants and small companies'],
    parts: [
      { name: 'A design made for you', text: 'You see how the main pages will look first. We start building once you like them.' },
      { name: 'Easy editing', text: 'Elementor, Gutenberg or a headless CMS, set up so nobody breaks the layout by accident.' },
      { name: 'Phone first', text: 'A lot of your visitors come on a phone, so that is the first screen we design.' },
      { name: 'Speed', text: 'Light images, clean code and caching. We check Google’s Core Web Vitals before launch.' },
      { name: 'Forms that arrive', text: 'Every message lands in your inbox or CRM. We test it before launch and again after.' },
      { name: 'Care after launch', text: 'Updates, backups and small changes, for as long as you want us around.' },
    ],
    tools: ['WordPress', 'Elementor', 'Gutenberg', 'ACF Pro', 'Sanity', 'Next.js', 'Cloudflare'],
    faqs: [
      {
        question: 'How long does a business website take?',
        answer: 'A small, focused site can take a few weeks. More pages, more languages or a booking system take longer. You get the dates in writing before we start.',
      },
      {
        question: 'Can we change the site ourselves?',
        answer: 'Yes. We set it up so your team can edit text, photos and pages, and we show you how before we hand it over.',
      },
      {
        question: 'Can you fix a website someone else built?',
        answer: 'Yes. We look at it first and tell you honestly whether it needs a repair or a fresh start.',
      },
    ],
  },
  {
    slug: 'online-stores',
    name: 'Online stores',
    short: 'Shopify and WooCommerce',
    line: 'Your shop is closed. Orders are still coming in.',
    summary: 'We set up your products, payments and delivery, then keep the way to checkout short and clear.',
    includes: ['Shopify or WooCommerce', 'Payments and delivery', 'Moving from your old shop'],
    ai: 'It writes a first draft for every product. One of us checks it before it goes live.',
    intro:
      'A store on Shopify or WooCommerce that your team can run every day. We take care of the design, the payments, the delivery rules and the first products.',
    goodFor: ['Shops that want to sell online', 'Brands moving off an old store', 'Products people buy again and again'],
    parts: [
      { name: 'Store design', text: 'A theme shaped around your brand, so it does not look like the shop next door.' },
      { name: 'Helpful product pages', text: 'Photos, sizes, delivery and reviews in one place, so people can decide without leaving.' },
      { name: 'Payments', text: 'Cards, wallets, PayPal or pay later. We pick what buyers in your market already use.' },
      { name: 'Delivery and stock', text: 'Shipping zones, pickup and stock levels, tested with real orders before you open.' },
      { name: 'Subscriptions and bundles', text: 'For things people buy every month, or like to buy together.' },
      { name: 'Moving your old shop', text: 'We bring products and customers over, and send old links to the right new page.' },
    ],
    tools: ['Shopify', 'Liquid', 'WooCommerce', 'Stripe', 'PayPal', 'Klaviyo', 'Judge.me'],
    faqs: [
      {
        question: 'Should I choose Shopify or WooCommerce?',
        answer: 'Shopify is easier to run when selling is the main job of the site. WooCommerce fits when you also publish a lot or already use WordPress. We help you choose on the first call.',
      },
      {
        question: 'Can you start from a theme I already bought?',
        answer: 'Usually, yes. We check the theme first, keep what is good and change the parts that hold you back.',
      },
      {
        question: 'Can my team run the store without a developer?',
        answer: 'Yes. Adding products, changing prices and packing orders are all done from a simple admin screen. We walk your team through it.',
      },
    ],
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile app design',
    short: 'For iPhone and Android',
    line: 'Your business, in their pocket all day.',
    summary: 'We design and build apps for iPhone and Android, help you get them into the stores and keep them working after that.',
    includes: ['iPhone and Android', 'Design you can try first', 'App store setup'],
    ai: 'It helps us sketch screens and write code faster. A developer reviews the work.',
    intro:
      'An app for the people who come back to you: to order, to book or to see what is new. You try the screens on your own phone before we build them.',
    goodFor: ['Shops and restaurants with regular customers', 'Services people book again and again', 'Founders with an app idea'],
    parts: [
      { name: 'Screens you can try', text: 'We design the main screens and send them to your phone. You tap through them before any code is written.' },
      { name: 'One app, two stores', text: 'The same app runs on iPhone and Android, so you do not pay for it twice.' },
      { name: 'Notifications', text: 'A short message when an order is ready or a booking is near. Only the useful ones.' },
      { name: 'Payments and accounts', text: 'People sign in, pay and see their orders without calling you.' },
      { name: 'Getting into the stores', text: 'We prepare the pictures, the texts and the forms that Apple and Google ask for.' },
      { name: 'Updates', text: 'Phones change every year. We keep the app working and add what your customers ask for.' },
    ],
    tools: ['Figma', 'React Native', 'Expo', 'TypeScript', 'App Store Connect', 'Google Play Console'],
    faqs: [
      {
        question: 'Do I need an app, or is a website enough?',
        answer: 'If people visit you once in a while, a good website is enough. An app makes sense when the same people come back often. We will tell you honestly which one you need.',
      },
      {
        question: 'Does one app work on iPhone and Android?',
        answer: 'Yes. We build one app that runs on both, and test it on both before it goes out.',
      },
      {
        question: 'Who owns the app?',
        answer: 'You do. The code is yours, and the App Store and Google Play accounts are in your name.',
      },
    ],
  },
  {
    slug: 'web-apps',
    name: 'Web apps and booking',
    short: 'Quotes, bookings, accounts',
    line: 'For the day a normal website is not enough.',
    summary: 'Bookings, quotes, customer accounts and dashboards, made around the way you already work.',
    includes: ['Booking and quote tools', 'Customer accounts', 'First version of a SaaS'],
    ai: 'It checks the code with us and looks for mistakes, before your customers find them.',
    intro:
      'When you still run bookings, quotes or stock from a spreadsheet, a small web app can take that over. We build it with Next.js, one useful piece at a time.',
    goodFor: ['Teams tired of spreadsheets', 'Businesses that quote every job', 'Founders with a first product idea'],
    parts: [
      { name: 'Booking', text: 'People see what is free, pick a time and pay if they need to. Your calendar stays right.' },
      { name: 'Quotes and prices', text: 'A short form that gives a price, or sends your team everything they need to give one.' },
      { name: 'Customer accounts', text: 'A safe place for people to see their orders, files, bookings and invoices.' },
      { name: 'A dashboard for your team', text: 'Today’s jobs, new requests and what is running late, on one screen.' },
      { name: 'Connections', text: 'Payments, email, WhatsApp and your CRM, joined up so nobody types things twice.' },
      { name: 'A first version', text: 'If you want to sell software, we build the smallest useful version and grow it from there.' },
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Vercel'],
    faqs: [
      {
        question: 'Do I need a web app or a normal website?',
        answer: 'If people only read and get in touch, a normal website is enough and costs less. If they log in, book, order or track something, you probably need an app. We will say so if you do not.',
      },
      {
        question: 'Can we start small?',
        answer: 'Yes, and we prefer it. We build the part that saves you the most time first. The rest can wait until you have used it for a while.',
      },
      {
        question: 'Who owns the code?',
        answer: 'You do. The code, the design and the accounts are yours, and we hand everything over with clear notes.',
      },
    ],
  },
  {
    slug: 'seo-and-ai-search',
    name: 'SEO and AI search',
    short: 'Get found and quoted',
    line: 'Get found on Google, and in the answers AI gives.',
    summary: 'We fix your site, write clear pages and organize your details, so Google, ChatGPT and Gemini understand what you do.',
    includes: ['Website fixes and speed', 'Keyword research and content', 'Clear answers AI can quote'],
    ai: 'It sorts the questions people ask. We write answers that sound like you.',
    intro:
      'People search on Google, and more and more of them ask an AI tool. We make your website easy to read for both, so your name comes up when it should.',
    goodFor: ['Local businesses people look for nearby', 'Stores with many products', 'Companies that explain before they sell'],
    parts: [
      { name: 'A website check', text: 'We find slow pages, broken links and pages Google cannot read, then fix them in order.' },
      { name: 'The words people use', text: 'We look up what your customers really type, not what the trade calls it.' },
      { name: 'Pages that answer', text: 'Clear pages about your services, prices and area, written for people first.' },
      { name: 'Facts AI can trust', text: 'Structured data and plain answers, so AI tools can repeat your details correctly.' },
      { name: 'Local search', text: 'Your Google Business Profile, map listing and opening hours, all saying the same thing.' },
      { name: 'A monthly note', text: 'What moved, what we changed and what comes next, in plain words.' },
    ],
    tools: ['Search Console', 'Google Analytics', 'PageSpeed Insights', 'Schema.org', 'Business Profile'],
    faqs: [
      {
        question: 'How long does SEO take?',
        answer: 'Most websites need around three to six months before the change is easy to see. A new site or a crowded market can take longer. Nobody can promise first place.',
      },
      {
        question: 'What is AI search visibility?',
        answer: 'It is how often your business comes up when people ask tools like ChatGPT, Gemini or Google AI. They look for clear facts, direct answers and sources they can trust.',
      },
      {
        question: 'Can you do SEO on a site you did not build?',
        answer: 'Yes. We need access to the site and to Search Console, then we start with a check.',
      },
    ],
  },
  {
    slug: 'google-maps',
    name: 'Google Maps listing',
    short: 'Found by people nearby',
    line: 'Be the pin they drive to.',
    summary: 'We add your business to Google Maps, or fix the listing you have, with the right place, hours, photos and phone number.',
    includes: ['New listing or a repair', 'Photos, hours and services', 'Help with reviews'],
    ai: 'It drafts a reply to every review. You approve it and send it.',
    intro:
      'When someone nearby searches for what you do, Google shows a map first. We put your business on it, with details people can trust and a button to call you.',
    goodFor: ['Shops, restaurants and cafes', 'Clinics, salons and workshops', 'Services that drive to the customer'],
    parts: [
      { name: 'Your place on the map', text: 'We create your Google Business Profile, or help you claim the one that is already there.' },
      { name: 'Proof that it is you', text: 'Google asks for proof before it shows your changes. We walk you through it.' },
      { name: 'Details that are right', text: 'Name, hours, phone number, website and services, the same everywhere people look.' },
      { name: 'Photos that help', text: 'The entrance, the parking, the inside and the work. So people know they are in the right place.' },
      { name: 'Reviews', text: 'A short link to ask happy customers, and calm replies to the unhappy ones.' },
      { name: 'Holidays and changes', text: 'Ramadan hours, holidays or a new branch. We update the map before people arrive at a closed door.' },
    ],
    tools: ['Google Business Profile', 'Google Maps', 'Search Console', 'Google Analytics'],
    faqs: [
      {
        question: 'Does it cost money to be on Google Maps?',
        answer: 'Google does not charge for a Business Profile. You pay us for setting it up and looking after it, and nothing to Google.',
      },
      {
        question: 'How long does it take to show up?',
        answer: 'Filling in the details is quick. Then Google checks that the business is yours, and that can take from a few days to a few weeks.',
      },
      {
        question: 'I have no shop. Can I still be on the map?',
        answer: 'Yes, if you visit your customers. We hide your home address and show the areas you serve instead.',
      },
    ],
  },
  {
    slug: 'ads-and-social-media',
    name: 'Ads and social media',
    short: 'Google, Meta and posts',
    line: 'Posts and ads that sound like you on a good day.',
    summary: 'We make the ads and the posts, and move the budget to the ones that bring real customers to your site.',
    includes: ['Google and Meta ads', 'Posts and short videos', 'Tracking and reports'],
    ai: 'It suggests several versions of an ad. We pick the good ones and test them.',
    intro:
      'A good website still needs visitors. We run your Google and Meta ads, make the posts and videos, and show you what came back for the money.',
    goodFor: ['New websites that need visitors', 'Stores with a clear best seller', 'Businesses with no time to post'],
    parts: [
      { name: 'Google ads', text: 'Meet people at the moment they search for what you sell.' },
      { name: 'Facebook and Instagram ads', text: 'Show your work to people nearby, or to people who look like your best customers.' },
      { name: 'Posts and short videos', text: 'We plan, design and write them. You approve them before they go out.' },
      { name: 'Landing pages', text: 'One page that keeps the promise the ad made. We build those too.' },
      { name: 'Tracking', text: 'Calls, forms and orders are counted properly, so nobody has to guess.' },
      { name: 'Plain reports', text: 'What you spent, what came back and what we change next.' },
    ],
    tools: ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Google Analytics', 'Tag Manager', 'Figma'],
    faqs: [
      {
        question: 'How much should I spend on ads?',
        answer: 'It depends on your market and what a new customer is worth to you. We suggest a starting budget on the first call, and you decide.',
      },
      {
        question: 'How soon do ads work?',
        answer: 'They can bring clicks within days, but they usually need a few weeks of testing to settle.',
      },
      {
        question: 'Is the ad budget part of your fee?',
        answer: 'No. Our fee pays for the work. The ad budget goes straight to Google or Meta, from your own account.',
      },
    ],
  },
  {
    slug: 'ai-chat-and-automation',
    name: 'AI chat and automation',
    short: 'Answers day and night',
    line: 'Someone has to be awake at 2 am. Let it be the chatbot.',
    summary: 'It answers common questions, collects the details that matter and leaves your team a tidy list for the morning.',
    includes: ['Website and WhatsApp chat', 'Lead questions and follow-up', 'Email and CRM connections'],
    ai: 'This one is all AI. When it is not sure, it hands over to a person.',
    intro:
      'A chat assistant on your website or WhatsApp that knows your services, asks the right questions and hands over to a person. Small automations do the copying and pasting.',
    goodFor: ['Businesses that miss messages after hours', 'Teams that answer the same things daily', 'Anyone copying leads into a sheet'],
    parts: [
      { name: 'A chat that knows you', text: 'It answers from your own pages, prices and policies, not from guesses.' },
      { name: 'Questions for new leads', text: 'What they need, when and for how much, so your team calls back prepared.' },
      { name: 'A person takes over', text: 'It says it is an assistant, and passes people on when they ask or when it is not sure.' },
      { name: 'WhatsApp and website', text: 'The same answers in both places, because people use both.' },
      { name: 'Less copying', text: 'New leads go to your CRM or sheet, and the right person gets a message.' },
      { name: 'Tests before launch', text: 'We ask it real customer questions, check the answers and fix the weak ones.' },
    ],
    tools: ['Claude', 'WhatsApp', 'n8n', 'Zapier', 'HubSpot', 'Google Sheets'],
    faqs: [
      {
        question: 'Will a chatbot annoy my customers?',
        answer: 'Not if it is honest and quick. It says it is an assistant, answers simple things and lets people reach a person at any time.',
      },
      {
        question: 'What if it gives a wrong answer?',
        answer: 'We limit it to your own information and test it before launch. When it is not sure, it takes a message instead of guessing.',
      },
      {
        question: 'Does it work with the tools we have?',
        answer: 'In most cases, yes. We connect it to email, WhatsApp, Google Sheets and common CRMs.',
      },
    ],
  },
];
