export type Industry = {
  slug: string;
  name: string;
  /** Ends the heading "Websites for ...". */
  forWhom: string;
  /** A few words for the menu. */
  short: string;
  summary: string;
  /** The rest is for its own page. */
  intro: string;
  /** Ends the heading "What people ask ...". */
  before: string;
  questions: { ask: string; answer: string }[];
  /** What we would do first, next and later. `service` must match a slug in services.ts. */
  plan: { name: string; text: string; service: string }[];
  faqs: { question: string; answer: string }[];
};

/** Kinds of business we can help. These pages say what we would do, not who we worked for. */
export const industries: Industry[] = [
  {
    slug: 'shops-and-brands',
    name: 'Shops and brands',
    forWhom: 'shops and brands',
    short: 'Sell online and in store',
    summary: 'A store that shows the product well, takes the payment and says when it will arrive.',
    intro: 'People want to see the product, know the price and feel safe when they pay. We build the store, then bring buyers to it with ads and search.',
    before: 'before they buy',
    questions: [
      { ask: 'How much is delivery?', answer: 'The cost and the day are on the product page, not hidden until checkout.' },
      { ask: 'Will it fit me?', answer: 'Sizes, real photos and reviews sit right next to the buy button.' },
      { ask: 'Is it in stock?', answer: 'Stock is live, so nobody buys the one you sold this morning.' },
      { ask: 'Can I send it back?', answer: 'Your return rules in three short lines, where people look for them.' },
    ],
    plan: [
      { name: 'Open the store', text: 'Shopify or WooCommerce, with your best products, payments and delivery set up.', service: 'online-stores' },
      { name: 'Bring buyers in', text: 'Ads for the products that already sell well, so the budget has a head start.', service: 'ads-and-social-media' },
      { name: 'Get found in search', text: 'Product and category pages that answer what people type into Google.', service: 'seo-and-ai-search' },
    ],
    faqs: [
      {
        question: 'I have a shop on the street. Do I need an online store?',
        answer: 'Not always. If people only want your hours, your address and a look at what you sell, a small website is enough. A store makes sense once you can pack and send orders every week.',
      },
      {
        question: 'Can the online store and my till share stock?',
        answer: 'Often, yes. Shopify has its own till system, and many others can be connected. Tell us what you use and we will check it before you pay for anything.',
      },
    ],
  },
  {
    slug: 'hotels-and-travel',
    name: 'Hotels and travel',
    forWhom: 'hotels and travel',
    short: 'Rooms, tours and stays',
    summary: 'Photos, free dates and a booking, without a long chain of emails.',
    intro: 'Guests look at the photos, check the dates and decide, often from another country. We build a site that lets them do all of it in one visit.',
    before: 'before they book',
    questions: [
      { ask: 'Is it free on our dates?', answer: 'A date search on the homepage, connected to your calendar.' },
      { ask: 'What does the room really look like?', answer: 'Large, honest photos of every room, light enough for a weak signal.' },
      { ask: 'How do we get there?', answer: 'A map, the parking and the last bus, all on one page.' },
      { ask: 'What if we have to cancel?', answer: 'The rule is next to the price, in plain words.' },
    ],
    plan: [
      { name: 'Take bookings yourself', text: 'A website with your rooms, your prices and a booking step guests can finish alone.', service: 'business-websites' },
      { name: 'Show up while they plan', text: 'Pages about your place and the area, so Google and AI tools can suggest you.', service: 'seo-and-ai-search' },
      { name: 'Answer at any hour', text: 'A chat that knows check-in times and breakfast, for guests in other time zones.', service: 'ai-chat-and-automation' },
    ],
    faqs: [
      {
        question: 'Can you connect the booking system we already use?',
        answer: 'Usually. Many booking systems have a calendar or a booking box that fits inside a website. Send us the name of yours and we will look at what it allows.',
      },
      {
        question: 'Can the site be in several languages?',
        answer: 'Yes. We plan the languages from the start, so the menu, the booking steps and the emails all follow. It helps if someone on your team can check the words.',
      },
    ],
  },
  {
    slug: 'restaurants-and-cafes',
    name: 'Restaurants and cafes',
    forWhom: 'restaurants and cafes',
    short: 'Menus, tables and orders',
    summary: 'The menu, the hours and a table, in the time it takes to cross the street.',
    intro: 'People often look you up when they are already hungry, with a phone in one hand. The menu, the hours and the way to book have to be right there.',
    before: 'before they come',
    questions: [
      { ask: 'Are you open now?', answer: 'Today’s hours at the top of the page, and the same hours on Google.' },
      { ask: 'What is on the menu?', answer: 'A real page with dishes and prices, not a PDF to pinch and zoom.' },
      { ask: 'Do you have a table for six?', answer: 'A short form or your booking tool, two taps away.' },
      { ask: 'Anything without gluten?', answer: 'Clear labels on each dish, easy to change when the menu does.' },
    ],
    plan: [
      { name: 'Put the menu online', text: 'A small, quick site with the menu, the hours, the map and a way to book.', service: 'business-websites' },
      { name: 'Be found nearby', text: 'Your Google Business Profile, map listing and menu, all saying the same thing.', service: 'seo-and-ai-search' },
      { name: 'Fill the quiet days', text: 'Posts and small local ads for Tuesday, not for Saturday night.', service: 'ads-and-social-media' },
    ],
    faqs: [
      {
        question: 'Can we change the menu ourselves?',
        answer: 'Yes. You open the menu page, change the dish or the price and save. We show your team how, and it works from a phone.',
      },
      {
        question: 'Do we need online ordering?',
        answer: 'Only if the kitchen can handle it. If you already use a delivery app, we can start with a link to it and add your own ordering later.',
      },
    ],
  },
  {
    slug: 'clinics-and-salons',
    name: 'Clinics and salons',
    forWhom: 'clinics and salons',
    short: 'Appointments and trust',
    summary: 'People choose a person, not a building. Show them who that is, and let them book.',
    intro: 'Before someone lets you near their teeth, their back or their hair, they want to know who you are. We build a calm site that shows your team and makes booking easy.',
    before: 'before they book',
    questions: [
      { ask: 'Who will I see?', answer: 'A photo and a few lines about each person, in their own words.' },
      { ask: 'What does it cost?', answer: 'A price, or an honest starting price, for each treatment.' },
      { ask: 'When is the next free time?', answer: 'Online booking that shows real times from your calendar.' },
      { ask: 'What should I know before I come?', answer: 'How to prepare, where to park and how long it takes.' },
    ],
    plan: [
      { name: 'Introduce your team', text: 'A calm website with your people, your treatments and your prices.', service: 'business-websites' },
      { name: 'Let people book', text: 'Online booking with reminders, so fewer people forget to come.', service: 'web-apps' },
      { name: 'Answer the easy questions', text: 'Hours, prices and directions by chat. Questions about health go to your team.', service: 'ai-chat-and-automation' },
    ],
    faqs: [
      {
        question: 'Can the chat give medical advice?',
        answer: 'No. We set it up for practical questions, such as hours, prices and how to book. Anything about someone’s health goes to a person on your team.',
      },
      {
        question: 'What about private patient details?',
        answer: 'We keep them off the website wherever we can. Records stay in the system you use for them, and forms ask only for what you need to call back. Tell us which rules apply to you and we plan the site around them.',
      },
    ],
  },
  {
    slug: 'trades-and-custom-work',
    name: 'Trades and custom work',
    forWhom: 'trades and custom work',
    short: 'Quotes, jobs and photos',
    summary: 'Show the work, answer the price question and get the right details the first time.',
    intro: 'Every job is different, so people want to see what you made before and what it might cost. We build a site that shows both, and sends you requests you can answer.',
    before: 'before they call',
    questions: [
      { ask: 'Have you done this before?', answer: 'Photos of finished jobs, with one line about what was hard.' },
      { ask: 'Roughly how much?', answer: 'A starting price or a small calculator, so the first call is a good one.' },
      { ask: 'Do you come to my area?', answer: 'A list of towns, and a page for the ones you visit most.' },
      { ask: 'How soon can you start?', answer: 'A form that asks for the date, the size and a photo of the job.' },
    ],
    plan: [
      { name: 'Show the work', text: 'A website with your best jobs, your area and a number people can tap.', service: 'business-websites' },
      { name: 'Make quotes quicker', text: 'A form or a calculator that collects size, material and photos in one go.', service: 'web-apps' },
      { name: 'Get the right calls', text: 'Google ads for the jobs you want more of, in the towns you serve.', service: 'ads-and-social-media' },
    ],
    faqs: [
      {
        question: 'I get my work from word of mouth. Why have a website?',
        answer: 'Because people still look you up after a friend gives them your name. A few good photos, the area you cover and a phone number can be enough to turn that name into a call.',
      },
      {
        question: 'Can a website give a price for custom work?',
        answer: 'For simple jobs, yes. A calculator can use the size, the material and the quantity. For the rest, a good form collects the photos and measurements, so you can send a quote without three more emails.',
      },
    ],
  },
  {
    slug: 'startups-and-software',
    name: 'Startups and software',
    forWhom: 'startups and software',
    short: 'Sites and first versions',
    summary: 'A site that explains the idea on one screen, and a first version people can try.',
    intro: 'A new product has to explain itself fast. We build the website that tells the story, and the smallest version of the app that proves it.',
    before: 'before they sign up',
    questions: [
      { ask: 'What does it do?', answer: 'One sentence and one real screen, before anything else.' },
      { ask: 'Is it for people like me?', answer: 'A short page for each kind of customer, with their own example.' },
      { ask: 'What does it cost?', answer: 'A clear price page, with the free trial if you have one.' },
      { ask: 'Is my data safe with you?', answer: 'Where it lives, who can see it and how to leave, in plain words.' },
    ],
    plan: [
      { name: 'Tell the story', text: 'A website that says what it is, who it is for and how to start.', service: 'business-websites' },
      { name: 'Build the first version', text: 'The smallest useful product, with sign-up and payments, made with Next.js.', service: 'web-apps' },
      { name: 'Be the answer', text: 'Guides for people who search for the problem and do not know your name yet.', service: 'seo-and-ai-search' },
    ],
    faqs: [
      {
        question: 'We only have an idea. Is that too early?',
        answer: 'No. The first talk can help you decide what to build and what to leave out. Sometimes the best first step is one page with a sign-up form, to see if people want it.',
      },
      {
        question: 'Can you work with our own developers?',
        answer: 'Yes. We can build the website while your team builds the product, or take one part of the app. We agree on who does what before we start.',
      },
    ],
  },
];
