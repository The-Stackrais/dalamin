/** The longer part of each service page. Kept apart from services.ts, which the menu and the form also load. */
export type ServiceDetails = {
  /** Things a visitor may recognize. */
  signs: string[];
  kinds: { name: string; text: string }[];
  steps: { name: string; text: string; get: string }[];
  compare: { title: string; voice: string; text: string; columns: string[]; rows: { label: string; cells: string[] }[] };
  price: { less: string[]; more: string[] };
  checks: { title: string; voice: string; items: string[] };
  faqs: { question: string; answer: string }[];
};

export const serviceDetails: Record<string, ServiceDetails> = {
  'business-websites': {
    signs: [
      'People call to ask things that should be on the website.',
      'It looks fine on your computer and broken on a phone.',
      'Changing one sentence means waiting for a developer.',
      'You cannot remember the last message that came from it.',
    ],
    kinds: [
      { name: 'Company website', text: 'Who you are, what you do, what it costs and how to reach you. Usually five to ten pages.' },
      { name: 'Landing page', text: 'One page for one offer. Made for an ad, an event or a launch.' },
      { name: 'Site in several languages', text: 'Every page, menu and form in the language your customer reads.' },
      { name: 'Redesign', text: 'A new look and better pages, while the old addresses still lead people to the right place.' },
    ],
    steps: [
      { name: 'Plan the pages', text: 'We list the pages, what each one has to do and who writes it.', get: 'A page plan and a written quote' },
      { name: 'Design the look', text: 'The homepage first, on a phone and on a computer. Then the other pages.', get: 'A design you have approved' },
      { name: 'Build and fill', text: 'We build it, add the texts and photos and connect the forms.', get: 'A private link to try it' },
      { name: 'Launch and care', text: 'We move it to your address, check everything again and show your team around.', get: 'A live site and a short guide' },
    ],
    compare: {
      title: 'WordPress',
      voice: 'or headless?',
      text: 'Both can be a good home for a business website. This is how we choose.',
      columns: ['WordPress', 'Headless'],
      rows: [
        { label: 'Best for', cells: ['Company sites, blogs and news', 'Content that also feeds an app or more sites'] },
        { label: 'Who edits it', cells: ['Your team, in an editor many people know', 'Your team, in a simple form'] },
        { label: 'Speed', cells: ['Quick when it is built and cached well', 'Very quick, because pages are made in advance'] },
        { label: 'Cost to start', cells: ['Lower', 'Higher, there is more to build'] },
        { label: 'Looking after it', cells: ['Regular updates for WordPress and its plugins', 'Fewer updates, but new layouts need a developer'] },
      ],
    },
    price: {
      less: ['Texts and photos that are ready', 'A clear list of pages', 'Starting with the pages people need most'],
      more: ['Many pages or several languages', 'Booking, payments or member areas', 'Texts and photos we have to make'],
    },
    checks: {
      title: 'Before it goes live,',
      voice: 'we check',
      items: ['Every form sends, and arrives', 'Every page on real phones', 'Speed and Core Web Vitals', 'Page titles, descriptions and sitemap', 'Old addresses lead to new pages', 'A backup, and a way back'],
    },
    faqs: [
      { question: 'Do you write the texts too?', answer: 'We can. You tell us about your business on a call, we write the first version and you correct it. If you already have texts, we tidy them up so they are easy to read on a screen.' },
      { question: 'What do I need to give you?', answer: 'Your logo, photos if you have them, access to your domain and one person who can say yes. If something is missing, we plan around it.' },
      { question: 'What happens after launch?', answer: 'You can look after the site yourself, or let us do the updates, backups and small changes. Either way, the accounts are in your name.' },
    ],
  },
  'online-stores': {
    signs: [
      'You take orders by message and copy them into a sheet.',
      'People fill the cart and then disappear.',
      'The store is slow, and every new app makes it slower.',
      'Changing a price takes longer than packing the order.',
    ],
    kinds: [
      { name: 'New store', text: 'From an empty page to the first order, with your best products, payments and delivery.' },
      { name: 'Redesign', text: 'A quicker, better looking store on the platform you already use.' },
      { name: 'Moving a store', text: 'From WooCommerce to Shopify, or the other way. Products, customers and old links come along.' },
      { name: 'Subscriptions and bundles', text: 'For things people run out of, or like to buy together.' },
    ],
    steps: [
      { name: 'Sort the products', text: 'We agree on categories, photos, prices and delivery rules.', get: 'A product list that is ready to load' },
      { name: 'Design the store', text: 'Homepage, category, product page and cart. The phone comes first.', get: 'A design you have approved' },
      { name: 'Set up and test', text: 'Payments, taxes, delivery and emails, checked with test orders.', get: 'A store you can try yourself' },
      { name: 'Open the doors', text: 'We switch it on, watch the first orders and fix what gets in the way.', get: 'A live store and a team that can run it' },
    ],
    compare: {
      title: 'Shopify',
      voice: 'or WooCommerce?',
      text: 'We build on both, so we have no reason to push one.',
      columns: ['Shopify', 'WooCommerce'],
      rows: [
        { label: 'Best for', cells: ['Stores where selling is the main job', 'Sites that publish a lot and also sell'] },
        { label: 'Monthly cost', cells: ['A plan, plus any paid apps', 'No plan, but hosting and some paid plugins'] },
        { label: 'Updates and safety', cells: ['Shopify looks after them', 'You or we look after them'] },
        { label: 'Freedom', cells: ['Plenty, inside Shopify’s rules', 'Almost anything, if someone maintains it'] },
        { label: 'Learning it', cells: ['Easy for a small team', 'Easy if you already know WordPress'] },
      ],
    },
    price: {
      less: ['Good product photos that are ready', 'A theme as the starting point', 'Opening with your best sellers'],
      more: ['Many products with many options', 'Several currencies or languages', 'Moving customers and orders from an old store'],
    },
    checks: {
      title: 'Before the doors open,',
      voice: 'we check',
      items: ['A full order, from cart to email', 'Every payment method', 'Delivery prices for every zone', 'Refunds and cancelled orders', 'Product pages on a slow phone', 'Old links lead to new pages'],
    },
    faqs: [
      { question: 'Do you add the products for us?', answer: 'We load the first ones with you, so the layout is tested with real items. For a long list we import a sheet. After that, your team can add new ones in a few minutes.' },
      { question: 'Which payment methods can we offer?', answer: 'It depends on your country and your bank. Cards, wallets such as Apple Pay, PayPal and pay later are common. We check what is available to you before we design the checkout.' },
      { question: 'Are there monthly costs?', answer: 'Yes. Shopify has a monthly plan, WooCommerce needs hosting, and some apps have their own fee. We list them all in the quote, so there are no surprises later.' },
    ],
  },
  'mobile-apps': {
    signs: [
      'The same customers order from you every week, by phone.',
      'People ask if you have an app.',
      'Your messages get lost between all the others on WhatsApp.',
      'You have an app idea, and no clue what the first step is.',
    ],
    kinds: [
      { name: 'Ordering app', text: 'The menu or the shop, the cart, the payment and where the order is now.' },
      { name: 'Booking app', text: 'Free times, reminders and changes, without a phone call.' },
      { name: 'Customer app', text: 'Points, offers and news for the people who already like you.' },
      { name: 'A new product', text: 'The smallest useful version of your idea, ready to show to real users.' },
    ],
    steps: [
      { name: 'Talk', text: 'We ask who will open the app, and what they want to do in the first ten seconds.', get: 'A short list of screens' },
      { name: 'Design', text: 'We draw the screens and link them, so you can tap through them on your phone.', get: 'A design you can try' },
      { name: 'Build', text: 'We build it in parts and send you a test version as we go.', get: 'A test app on your phone' },
      { name: 'Publish', text: 'We prepare the store pages, answer the questions of Apple and Google, and fix what they ask for.', get: 'Your app in the stores' },
    ],
    compare: {
      title: 'An app',
      voice: 'or a website?',
      text: 'Most businesses need the website first. The app comes when people keep coming back.',
      columns: ['Website', 'Mobile app'],
      rows: [
        { label: 'How people find it', cells: ['Google, ads or a link', 'The app store, or your website'] },
        { label: 'Best for', cells: ['New visitors', 'People who come back often'] },
        { label: 'Notifications', cells: ['Limited', 'Right on the phone, if they allow it'] },
        { label: 'Changes', cells: ['Live right away', 'Bigger ones wait for a store check'] },
      ],
    },
    price: {
      less: ['A short first version', 'A website or a system the app can use', 'One language to start with'],
      more: ['Payments, maps or chat inside the app', 'Different apps for customers, staff and drivers', 'Connections to old systems'],
    },
    checks: {
      title: 'Before the stores see it,',
      voice: 'we check',
      items: ['Small and large phones', 'A slow connection, and none at all', 'Arabic and English, in both directions', 'Sign-up, payment and sign-out', 'What happens when someone says no to notifications', 'Large text and screen readers'],
    },
    faqs: [
      { question: 'What do Apple and Google charge?', answer: 'Apple asks for a yearly fee for a developer account, and Google for a one-time fee. Both are paid by you, because the accounts are in your name.' },
      { question: 'Can Apple or Google refuse the app?', answer: 'They check every app, and sometimes they ask for changes. We know the usual reasons and plan for them, and we fix what they send back.' },
      { question: 'Can you turn my website into an app?', answer: 'Sometimes. If the website is good on a phone, we can reuse a lot of it. The stores still want something that feels like an app, so we add what makes it worth installing.' },
    ],
  },
  'web-apps': {
    signs: [
      'The whole business depends on one spreadsheet.',
      'The same details get typed into three places.',
      'Customers write to ask where their order is.',
      'You pay for big software and use a tenth of it.',
    ],
    kinds: [
      { name: 'Booking tool', text: 'Free times, payment and reminders, connected to your calendar.' },
      { name: 'Quote calculator', text: 'People choose what they need and see a price, or send you a complete request.' },
      { name: 'Customer portal', text: 'Orders, files and invoices behind a login, so nobody has to ask.' },
      { name: 'First version of a SaaS', text: 'Sign-up, plans, payments and the one feature people would pay for.' },
    ],
    steps: [
      { name: 'See how you work', text: 'We go through your sheets, messages and steps, and find the part that costs the most time.', get: 'A short list of what to build first' },
      { name: 'Draw the screens', text: 'Simple screens you can click through before there is any code.', get: 'A draft you can click' },
      { name: 'Build in small pieces', text: 'You see each piece as soon as it works, and you can still change your mind.', get: 'A private version to use' },
      { name: 'Switch over', text: 'We move your data, show your team around and stay close at the start.', get: 'A working tool and clear notes' },
    ],
    compare: {
      title: 'Ready-made',
      voice: 'or custom?',
      text: 'Sometimes a tool you can rent today is the right answer. We will tell you when it is.',
      columns: ['Ready-made tool', 'Custom web app'],
      rows: [
        { label: 'Best for', cells: ['Common jobs, such as invoices or email', 'Steps that are special to your business'] },
        { label: 'Ready to use', cells: ['Today', 'After some weeks or months'] },
        { label: 'Cost', cells: ['A monthly fee, often per user', 'More at the start, then hosting and care'] },
        { label: 'Changes', cells: ['When the maker decides', 'When you decide'] },
        { label: 'Your data', cells: ['In the maker’s system', 'In a database you own'] },
      ],
    },
    price: {
      less: ['Starting with one task', 'A ready-made login and payment service', 'One person who decides'],
      more: ['Several kinds of users with different rights', 'Connections to older systems', 'Working offline, or a separate phone app'],
    },
    checks: {
      title: 'Before your team moves in,',
      voice: 'we check',
      items: ['Who can see and change what', 'Payments, refunds and failed cards', 'Two people editing at the same time', 'Backups, and bringing one back', 'Errors that reach us before they reach you', 'Phones, tablets and old laptops'],
    },
    faqs: [
      { question: 'What if we want to work with someone else later?', answer: 'You have the code, the accounts and clear notes. We use well-known tools such as Next.js and PostgreSQL, so another developer can take over.' },
      { question: 'Can it work with the tools we already use?', answer: 'Often, yes. Many modern tools can be connected. We check yours before we start, and tell you if something still has to be done by hand.' },
      { question: 'Is our data safe?', answer: 'We use secure logins, limited access and backups, and keep only the data you need. No system is perfect, so we also plan what to do if something goes wrong.' },
    ],
  },
  'seo-and-ai-search': {
    signs: [
      'You search for your own service and see everyone but you.',
      'The website is new, and the visits have stayed flat.',
      'People find the blog, but not the page that sells.',
      'ChatGPT describes your business with old details.',
    ],
    kinds: [
      { name: 'Local SEO', text: 'Your Google Business Profile, the map and pages for the places you serve.' },
      { name: 'SEO for stores', text: 'Category and product pages that Google can read and people can use.' },
      { name: 'Content that answers', text: 'Guides and question pages, written with someone who knows the work.' },
      { name: 'AI search', text: 'Clear facts, sources and structured data, so AI tools can repeat them correctly.' },
    ],
    steps: [
      { name: 'Check', text: 'We look at speed, broken links, page titles and what Google has already found.', get: 'A list of fixes, most useful first' },
      { name: 'Fix', text: 'We repair the technical problems and the pages that matter most.', get: 'A site search engines can read' },
      { name: 'Write', text: 'New pages and better answers, based on what people search for.', get: 'Pages you have approved' },
      { name: 'Measure', text: 'We follow searches, clicks and calls, and choose the next step.', get: 'A short monthly note' },
    ],
    compare: {
      title: 'Google search',
      voice: 'and AI search',
      text: 'They look different, but both start with the same thing: a clear, honest website.',
      columns: ['Google search', 'AI search'],
      rows: [
        { label: 'What people do', cells: ['Type a few words and pick a link', 'Ask a full question and read one answer'] },
        { label: 'What helps', cells: ['Useful pages, real links and a quick site', 'Clear facts, direct answers and mentions elsewhere'] },
        { label: 'What you can see', cells: ['Positions, clicks and visits', 'Mentions, and some visits from AI tools'] },
        { label: 'How long it takes', cells: ['Usually months', 'It varies, and it changes often'] },
      ],
    },
    price: {
      less: ['Access to Search Console from day one', 'Someone who can answer our questions', 'Knowing which service matters most'],
      more: ['A crowded market', 'Many pages, places or languages', 'A site with old technical problems'],
    },
    checks: {
      title: 'On the first day,',
      voice: 'we check',
      items: ['Google can open every important page', 'Speed on a phone', 'One clear topic for each page', 'Titles and descriptions', 'The same name, address and hours everywhere', 'Questions people ask, and who answers them'],
    },
    faqs: [
      { question: 'Do you promise first place on Google?', answer: 'No, and we would be careful with anyone who does. We can promise the work, clear reports and honest advice about what is possible.' },
      { question: 'Do we need a blog?', answer: 'Not always. A few strong service pages often matter more than weekly posts. We suggest articles only when people are really searching for the answer.' },
      { question: 'Do you buy links?', answer: 'No. Bought links can get a site into trouble with Google. We look for real ones, such as suppliers, local groups and news.' },
    ],
  },
  'google-maps': {
    signs: [
      'You search for your shop on the map and it is not there.',
      'The map sends people to your old address.',
      'People drive over and find you closed.',
      'There are questions and reviews that nobody has answered.',
    ],
    kinds: [
      { name: 'A new listing', text: 'For a business that is not on the map yet, from the first form to the first photo.' },
      { name: 'A repair', text: 'Wrong pin, old phone number or two listings for the same shop. We clean it up.' },
      { name: 'Several branches', text: 'One listing for each branch, with its own hours, phone number and manager.' },
      { name: 'Monthly care', text: 'Photos, hours, questions and replies to reviews, every month.' },
    ],
    steps: [
      { name: 'Look', text: 'We search for you the way a customer does, and write down what is missing or wrong.', get: 'A list of what to fix' },
      { name: 'Set up', text: 'We fill in the profile, place the pin and add the photos.', get: 'A complete profile' },
      { name: 'Prove', text: 'Google checks that the business is yours. We tell you what to film or send.', get: 'A verified listing' },
      { name: 'Look after', text: 'We keep the hours right and help you answer reviews.', get: 'A listing that stays right' },
    ],
    compare: {
      title: 'The map',
      voice: 'and the website',
      text: 'They help each other. The map brings people who are close, and the website answers the rest.',
      columns: ['Google Maps', 'Your website'],
      rows: [
        { label: 'Who sees it', cells: ['People nearby, ready to go', 'Everyone, from anywhere'] },
        { label: 'What they look for', cells: ['Hours, directions and a phone number', 'Services, prices and trust'] },
        { label: 'Who sets the rules', cells: ['Google', 'You'] },
        { label: 'What it costs', cells: ['Nothing to Google', 'The build, and the hosting'] },
      ],
    },
    price: {
      less: ['One place', 'Photos that are ready to use', 'A profile you can already open'],
      more: ['Several branches', 'A listing that someone else controls', 'Monthly photos, posts and replies'],
    },
    checks: {
      title: 'Before we call it done,',
      voice: 'we check',
      items: ['The pin is on the right door', 'The phone number rings', 'The hours match the sign on the door', 'The link opens the right page', 'There is only one listing', 'The directions work from both sides of the road'],
    },
    faqs: [
      { question: 'Can you remove a bad review?', answer: 'Not because it is bad. If it breaks Google’s rules, we report it. For the others, a polite and honest reply does more good.' },
      { question: 'Can you promise we come up first on the map?', answer: 'No. Google looks at how close you are, how well you match the search and how known you are. We make sure the parts you control are right.' },
      { question: 'Do you sell reviews?', answer: 'No. Bought reviews break Google’s rules and can get the listing removed. We make it easy for real customers to write one.' },
    ],
  },
  'ads-and-social-media': {
    signs: [
      'You boost a post now and then, and hope.',
      'The clicks come in, but the phone stays quiet.',
      'Nobody can say what a new customer costs.',
      'Your last post is from last summer.',
    ],
    kinds: [
      { name: 'Search ads', text: 'Text ads for people who are looking for your service right now.' },
      { name: 'Shopping ads', text: 'Your products in Google, with the photo and the price.' },
      { name: 'Facebook and Instagram ads', text: 'Pictures and short videos for people who do not know you yet.' },
      { name: 'Posts and short videos', text: 'A monthly plan, so your page looks as alive as your business.' },
    ],
    steps: [
      { name: 'Set the goal', text: 'A call, a booking or an order. We choose one and set up the tracking.', get: 'Tracking that counts real results' },
      { name: 'Make the ads', text: 'Texts, pictures and short videos, and the page people land on.', get: 'Ads you approve first' },
      { name: 'Start small', text: 'We begin with a modest budget and compare a few versions.', get: 'Early numbers, explained' },
      { name: 'Move the budget', text: 'We stop what does not work and give more to what does.', get: 'A report in plain words' },
    ],
    compare: {
      title: 'Google ads',
      voice: 'or Meta ads?',
      text: 'Many businesses use both in the end. It is better to start with one.',
      columns: ['Google ads', 'Meta ads'],
      rows: [
        { label: 'Best for', cells: ['People who are already looking', 'People who do not know you yet'] },
        { label: 'What people see', cells: ['Text, products or a map result', 'Photos and videos in their feed'] },
        { label: 'Good first use', cells: ['Services, repairs and things people need now', 'New products, events and things that look good'] },
        { label: 'What it needs', cells: ['A clear page for each service', 'Fresh pictures and videos'] },
        { label: 'How you pay', cells: ['Mostly for clicks', 'Mostly for views'] },
      ],
    },
    price: {
      less: ['Photos and clips from your own phone', 'One clear offer', 'A good landing page that already exists'],
      more: ['Several countries or languages', 'New videos every month', 'Many products or campaigns'],
    },
    checks: {
      title: 'Before we spend your money,',
      voice: 'we check',
      items: ['Forms, calls and orders are counted', 'The page loads quickly on a phone', 'The ad and the page say the same thing', 'Cookie consent, where it is needed', 'A daily limit is set', 'The ad account is in your name'],
    },
    faqs: [
      { question: 'Who owns the ad account?', answer: 'You do. We work inside your account, so the history and the data stay with you if we stop working together.' },
      { question: 'Do we have to be in the videos?', answer: 'No, but it helps. People like to see who they are buying from. We can also work with your products, your place or simple words on the screen.' },
      { question: 'Can we pause the ads?', answer: 'Yes. Ads can be paused on any day. How we pause or end our own work is agreed in writing before we start.' },
    ],
  },
  'ai-chat-and-automation': {
    signs: [
      'Messages arrive at night and get an answer at lunch.',
      'Your team answers the same five questions every day.',
      'New leads sit in an inbox that nobody owns.',
      'Someone copies form entries into a sheet by hand.',
    ],
    kinds: [
      { name: 'Website chat', text: 'Answers from your own pages, and a person when it matters.' },
      { name: 'WhatsApp assistant', text: 'The same help, in the app your customers already use.' },
      { name: 'Lead sorting', text: 'Every request gets a name, a topic and a next step.' },
      { name: 'Small automations', text: 'Reminders, follow-up emails and reports that send themselves.' },
    ],
    steps: [
      { name: 'Collect the questions', text: 'We read real messages and list what people ask most.', get: 'Questions, with answers you approve' },
      { name: 'Set the limits', text: 'What it may answer, what it must not, and when a person takes over.', get: 'Clear rules in writing' },
      { name: 'Test it hard', text: 'We ask it easy, odd and rude questions, and fix the weak answers.', get: 'A test version for your team' },
      { name: 'Go live and listen', text: 'We read the first conversations with you and improve the answers.', get: 'An assistant you can check on' },
    ],
    compare: {
      title: 'AI chat, a form',
      voice: 'or a person?',
      text: 'You probably need all three. Each one is good at something else.',
      columns: ['AI chat', 'Contact form', 'A person'],
      rows: [
        { label: 'Good at', cells: ['Quick answers at any hour', 'Simple requests with clear fields', 'Judgment, prices and worried customers'] },
        { label: 'Weak at', cells: ['Anything it has not been told', 'Answering back', 'Being awake at 2 am'] },
        { label: 'What it needs', cells: ['Good information and regular checks', 'Someone who reads it', 'Time'] },
      ],
    },
    price: {
      less: ['A website with clear, current information', 'One channel to begin with', 'Answers your team has already written'],
      more: ['Several languages', 'Connections to a CRM or booking system', 'Answers that change often, such as stock'],
    },
    checks: {
      title: 'Before it talks to customers,',
      voice: 'we check',
      items: ['It says that it is an assistant', 'It hands over when someone asks', 'It does not invent prices', 'Private details stay private', 'You can read every conversation', 'There is a switch to turn it off'],
    },
    faqs: [
      { question: 'Which AI do you use?', answer: 'We choose the model for the job. We often use Claude for conversations, and plain rules where a rule is enough. You will know what runs and where the data goes.' },
      { question: 'What does it cost to run?', answer: 'There is usually a small cost for each conversation, paid to the AI provider, plus hosting. We estimate it from your number of messages before you decide.' },
      { question: 'Can it speak several languages?', answer: 'Yes. Modern assistants handle many languages. We still test the ones your customers use, with someone who speaks them.' },
    ],
  },
};
