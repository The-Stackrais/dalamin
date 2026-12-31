/** The longer part of each "Who we help" page. */
export type IndustryDetails = {
  pages: { name: string; text: string }[];
  mistakes: { wrong: string; better: string }[];
  /** Things people type into Google. Examples, not measured data. */
  searches: string[];
  watch: { name: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

export const industryDetails: Record<string, IndustryDetails> = {
  'shops-and-brands': {
    pages: [
      { name: 'Home', text: 'What you sell, your best products and what is new.' },
      { name: 'Category', text: 'Filters for size, price and color, so nobody has to scroll forever.' },
      { name: 'Product', text: 'Photos, sizes, delivery, reviews and the buy button.' },
      { name: 'Delivery and returns', text: 'The rules in plain words, long before the checkout.' },
      { name: 'About', text: 'Who makes or picks the products. People like to know.' },
      { name: 'Visit the shop', text: 'The address, the hours and a map, if people can come by.' },
    ],
    mistakes: [
      { wrong: 'The delivery cost appears at the last step', better: 'Show it on the product page' },
      { wrong: 'Ten apps that slow down every page', better: 'Keep the few that earn their place' },
      { wrong: 'Product texts copied from the supplier', better: 'Answer what a customer would ask' },
    ],
    searches: ['running shoes size 42', 'gift for dad under 50', 'linen shirt men blue', 'shoe shop near me open now'],
    watch: [
      { name: 'New customers', text: 'Orders from people who had never bought from you.' },
      { name: 'Finished carts', text: 'How many full carts turn into orders.' },
      { name: 'Second orders', text: 'How often people come back, and how soon.' },
    ],
    faqs: [
      { question: 'How many products do I need to open?', answer: 'There is no minimum. Ten good products with clear photos are a better start than two hundred with none. You can add the rest while the store is already selling.' },
      { question: 'Can I also sell on Instagram and Google?', answer: 'Yes, if your country and your kind of product allow it. Your products can show up in both places, while orders and stock stay in one.' },
    ],
  },
  'hotels-and-travel': {
    pages: [
      { name: 'Home', text: 'The place, the best photo and a date search.' },
      { name: 'Rooms', text: 'Each room with photos, size, beds and what is included.' },
      { name: 'Prices and dates', text: 'What it costs, when it is free and how to pay.' },
      { name: 'Getting here', text: 'A map, parking, trains and the last bus.' },
      { name: 'The area', text: 'What to do nearby, written by someone who lives there.' },
      { name: 'Good to know', text: 'Check-in, pets, breakfast and what happens if you cancel.' },
    ],
    mistakes: [
      { wrong: 'Photos from ten years ago', better: 'Show the room guests will sleep in' },
      { wrong: 'Only a link to a booking portal', better: 'Offer direct booking next to it' },
      { wrong: 'Check-in times hidden in a PDF', better: 'Put them on one short page' },
    ],
    searches: ['hotel with parking near the harbor', 'cabin with hot tub', 'family room for five', 'dog friendly guesthouse'],
    watch: [
      { name: 'Direct bookings', text: 'Nights booked on your own site, without a portal in between.' },
      { name: 'Quiet months', text: 'How many rooms are taken when it is not high season.' },
      { name: 'Repeat questions', text: 'Emails about things the site should already answer.' },
    ],
    faqs: [
      { question: 'Should we stop using booking portals?', answer: 'Not at once. They bring new guests. The goal is that people who already know your name can book with you directly, without a commission in between.' },
      { question: 'Do we need new photos?', answer: 'Often, yes, and they are worth it. We give you a list of the pictures the site needs, so a local photographer can take them in one visit.' },
    ],
  },
  'restaurants-and-cafes': {
    pages: [
      { name: 'Home', text: 'Open or closed today, the menu and a way to book.' },
      { name: 'Menu', text: 'Dishes, prices and allergens as real text that phones can read.' },
      { name: 'Book a table', text: 'Date, time and people. Three taps, not three screens.' },
      { name: 'Groups and events', text: 'Birthdays, team dinners and what is possible.' },
      { name: 'Find us', text: 'A map, parking and the way in, if it is hard to spot.' },
      { name: 'Our kitchen', text: 'Who cooks, where things come from and a few honest photos.' },
    ],
    mistakes: [
      { wrong: 'A menu that is a photo of a sheet of paper', better: 'Make it text, so phones and Google can read it' },
      { wrong: 'Holiday hours from last year', better: 'Change the hours in one place, and check Google too' },
      { wrong: 'Music that starts by itself', better: 'Let the food photos do the work, quietly' },
    ],
    searches: ['brunch near me open sunday', 'table for eight tonight', 'vegan lunch near the station', 'restaurant with a terrace'],
    watch: [
      { name: 'Tables booked', text: 'Bookings that came from your site and from Google.' },
      { name: 'Calls and directions', text: 'Taps on the phone number and the map.' },
      { name: 'Quiet days', text: 'Whether Tuesday looks different after an ad or a post.' },
    ],
    faqs: [
      { question: 'Our menu changes every day. Is that a problem?', answer: 'No. We can make a short daily menu that you change in a minute, and keep the drinks and the classics on their own page.' },
      { question: 'Should we be on delivery apps too?', answer: 'That is your call, and it depends on the fee and your kitchen. We help people who search for your name find your own site, with your own prices.' },
    ],
  },
  'clinics-and-salons': {
    pages: [
      { name: 'Home', text: 'What you offer, where you are and how to book.' },
      { name: 'The team', text: 'Faces, names and what each person is good at.' },
      { name: 'Treatments', text: 'What it is, how long it takes, what it costs and who does it.' },
      { name: 'Your first visit', text: 'What to bring, where to park and what happens first.' },
      { name: 'Prices', text: 'One clear list, with a note where the price can change.' },
      { name: 'Book online', text: 'Real free times, also at nine in the evening.' },
    ],
    mistakes: [
      { wrong: 'Stock photos of smiling strangers', better: 'Show the real team' },
      { wrong: 'Long medical words', better: 'Say it the way you would in the room' },
      { wrong: 'Booking by phone only, until five', better: 'Let people book in the evening too' },
    ],
    searches: ['dentist that takes new patients', 'physio for back pain near me', 'balayage price', 'massage open saturday'],
    watch: [
      { name: 'Online bookings', text: 'Appointments made without a phone call.' },
      { name: 'Missed visits', text: 'Whether reminders bring the number down.' },
      { name: 'First visits', text: 'New people who found you through search.' },
    ],
    faqs: [
      { question: 'Do we have to replace our booking software?', answer: 'Usually not. If it has an online calendar, we try to connect it. If it does not, we show you the options and what they cost.' },
      { question: 'Can we show patient reviews?', answer: 'You can link to your Google reviews. Rules for health businesses differ from country to country, so check what you may publish. We leave out anything you are not sure about.' },
    ],
  },
  'trades-and-custom-work': {
    pages: [
      { name: 'Home', text: 'What you do, where you work and a number people can tap.' },
      { name: 'Services', text: 'One page for each kind of job, with a rough price if you can.' },
      { name: 'Finished jobs', text: 'Before and after photos, the place and one line about it.' },
      { name: 'Where we work', text: 'The towns you cover, and how far you travel.' },
      { name: 'Ask for a quote', text: 'Size, date, material and a photo. That is enough to start.' },
      { name: 'About', text: 'Who turns up at the door. A photo helps more than you think.' },
    ],
    mistakes: [
      { wrong: 'One page for twelve services', better: 'Give the important jobs their own page' },
      { wrong: 'A form with twenty fields', better: 'Ask for five things and a photo' },
      { wrong: 'Photos named IMG_2041', better: 'Say what the job was, and where' },
    ],
    searches: ['emergency plumber near me', 'cost of a garden wall', 'electrician open weekend', 'custom patches small order'],
    watch: [
      { name: 'Good requests', text: 'Quote forms with enough detail to answer.' },
      { name: 'Local calls', text: 'Calls from the towns you want to work in.' },
      { name: 'Jobs won', text: 'Which page or ad the paying customer came from.' },
    ],
    faqs: [
      { question: 'I am fully booked. Do I still need a website?', answer: 'It can help you choose. When people see your prices, your area and the work you like, you may get fewer wrong jobs and more right ones.' },
      { question: 'I have no time to write texts. What then?', answer: 'We call you, ask simple questions and write it for you. You send photos from your phone and check the result before it goes online.' },
    ],
  },
  'startups-and-software': {
    pages: [
      { name: 'Home', text: 'What it does, who it is for and one real screen.' },
      { name: 'Features', text: 'What people can do with it, not a list of buttons.' },
      { name: 'Pricing', text: 'The plans, what is in them and what happens after the trial.' },
      { name: 'Who it is for', text: 'A page for each kind of customer, with their own example.' },
      { name: 'Help', text: 'Short answers, so support does not have to repeat them.' },
      { name: 'About', text: 'Who is behind it, and how to reach you.' },
    ],
    mistakes: [
      { wrong: 'A headline nobody can explain', better: 'Say what people can do with it' },
      { wrong: 'A sign-up that asks for a card and a life story', better: 'Ask for an email first' },
      { wrong: 'Twenty features in version one', better: 'Build the one people came for' },
    ],
    searches: ['simple stock app for small business', 'booking tool instead of spreadsheet', 'best CRM for two people', 'how to track tools in a workshop'],
    watch: [
      { name: 'People who try it', text: 'Visitors who start a trial or ask for a demo.' },
      { name: 'People who pay', text: 'Trials that turn into customers.' },
      { name: 'Where they stop', text: 'The step where most people leave.' },
    ],
    faqs: [
      { question: 'How small can a first version be?', answer: 'Smaller than you think. One task, done well, with a login and a way to pay. The rest can wait until real users ask for it.' },
      { question: 'Can you help after the launch?', answer: 'Yes. We can keep improving the product, look after the website or bring in visitors with search and ads. Or we hand everything to your own team.' },
    ],
  },
};
