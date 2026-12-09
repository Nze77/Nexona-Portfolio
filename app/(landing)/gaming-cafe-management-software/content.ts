export interface FaqItem {
    question: string
    answer: string
}

/** Visible "last updated" date. Keep equal to `updated` in landingPages.ts. */
export const LAST_UPDATED = '9 December 2026'
export const LAST_UPDATED_ISO = '2026-12-09'

// ── Rules for this page ──────────────────────────────────────────────────────
// PRICE: none. User rule (2026-12-09): no Nexona figure on this page. Pitch is
// "built for you": answer cost questions with what drives the number + "we scope
// first, then quote". The ₹/USD figures here are third-party list prices with a
// named source, converted at about ₹95 to $1 (same rate as the gym and SaaS pages).
//
// PROOF: Checkpoint Cafe, Shop no. 8, Kesar Garden, Sector 20, Kharghar, Navi
// Mumbai, Panvel, Maharashtra 410210. User-supplied facts only: web system with
// desktop and phone layouts; runs their PC, PS5 and Xbox stations; charges per
// hour with the rate set by time, people, controllers and game played; replaced
// Google Sheets (couldn't track anything, analytics was hard); low-effort logging
// → better analytics → better offers → more money; floor utilisation 40% → 70%+;
// customers pay mostly by UPI and cash. Everything else about Checkpoint comes
// from the three screenshots in public/checkpoint (modules in the sidebar, the
// 20% 10 am–3 pm happy hour, top games by hours). No build timeline, no revenue
// figures, no owner quote: not supplied, don't add them.
//
// NO NEGATIVES (user rule 2026-12-09): never say what the software doesn't do
// or doesn't run on ("not a mobile app", "no offline mode"). Anything missing can
// be built on request; say that instead, or say nothing.
//
// SOURCES (read 2026-12-09): iCafeCloud India page (USD 2.50/PC/month, USD 2.00
// yearly); handycafe.com/pricing (Genesis Pro, USD 2/PC/month offer, list USD 5,
// 14-day trial 5 PCs + 5 consoles, shown in the visitor's country price);
// SaaSHub GameBiller listing (Pro USD 5/month, "free for 5 stations"); HandyCafe
// console-power docs (PS5/PS4 wake + rest over LAN, LG/Samsung/Android TV).
// G2 (SENET) and Capterra (PsTally) refused the fetch: no prices quoted for them.

/** Front-loaded intro: what, who, pricing model, proof. 40–60 words. */
export const INTRO =
    'Gaming cafe management software runs a gaming floor from one screen: live station timers, session billing, snacks, bookings and the numbers behind all of it. Nexona Labs builds it custom, for PS5, PC, Xbox, VR and sim racing floors, quoted after a 30-minute call. At Checkpoint Cafe in Kharghar, floor utilisation went from 40% to over 70%.'

export const HERO_STATS = [
    { value: '40% → 70%+', label: 'floor utilisation at Checkpoint Cafe' },
    { value: 'PS5 · PC · Xbox', label: 'on one live board' },
    { value: 'Desktop + phone', label: 'one web system, two layouts' },
    { value: '2–3 weeks', label: 'to your first live module' },
]

export const CHECKPOINT = {
    name: 'Checkpoint Cafe',
    address: 'Shop no. 8, Kesar Garden, Sector 20, Kharghar, Navi Mumbai, Panvel, Maharashtra 410210',
}

export const CASE_POINTS: [string, string][] = [
    [
        'Before',
        'Every session went into Google Sheets by hand, when someone remembered. The rate depended on the time, the number of players, the controllers and the game, and all of that got worked out at the counter. Analytics meant an evening with a pivot table. So, mostly, no analytics.',
    ],
    [
        'What changed',
        'One live board for every station. Start a session in a tap, put snacks on that station’s tab, and the bill works out the rate itself. Logging stopped being a chore, which is the whole trick: it actually gets done, every session, every cold coffee.',
    ],
    [
        'After',
        'Clean data, so real analytics. Busiest hours, quiet hours, which games fill the seats. Better offers came out of that, and the offers made them more money. Floor utilisation went from 40% to more than 70%.',
    ],
]

export const CASE_NUMBERS = [
    { value: '40% → 70%+', label: 'floor utilisation' },
    { value: 'Sheets → 1 system', label: 'sessions, snacks, bookings and billing' },
    { value: 'UPI + cash', label: 'the way customers actually pay' },
]

export const CHECKPOINT_FACTS: [string, string][] = [
    ['Client', 'Checkpoint Cafe, a gaming cafe in Kharghar, Navi Mumbai'],
    ['What we built', 'Custom gaming cafe management software: floor, sessions, bookings, café, customers, game library, tournaments, billing and analytics'],
    ['Replaced', 'Google Sheets'],
    ['Runs on', 'The web, with a desktop layout for the counter and a phone layout for the floor'],
    ['Stations', 'PS5, PC and Xbox, on one board'],
]

export const CHECKPOINT_SCREENS = {
    floor: {
        src: '/checkpoint/checkpoint-gaming-cafe-floor-overview.webp',
        width: 1917,
        height: 971,
        alt: 'Floor Overview dashboard of the gaming cafe management software Nexona Labs built for Checkpoint Cafe in Kharghar, Navi Mumbai: five PS5 station cards with live session timers, overtime alerts, snack tabs and start buttons, a station occupancy grid split into walk-in, booked and idle, a 20% happy hour banner, and a sidebar for live sessions, bookings, stations, snack orders, café menu, inventory, customers, game library, tournaments and billing.',
        caption: 'The floor at Checkpoint Cafe on 9 December 2026. Three PS5s in play, two free, each card showing the game, the players, the time and the snack tab. Happy hour is on.',
    },
    mobile: {
        src: '/checkpoint/checkpoint-gaming-cafe-mobile-floor-view.webp',
        width: 502,
        height: 861,
        alt: 'Phone layout of the Checkpoint gaming cafe software at Checkpoint Cafe, Kharghar: Floor Overview with a live PS5 session timer, an overtime alert, the station’s snack tab, station occupancy, and a bottom bar for home, stations, a new session or order, and café.',
        title: 'Same floor, on a phone',
        caption: 'Live stations, new sessions and snack orders from a phone, with the big plus button where a thumb lands.',
    },
    analytics: {
        src: '/checkpoint/checkpoint-gaming-cafe-analytics.webp',
        width: 1917,
        height: 972,
        alt: 'Analytics screen of the gaming cafe management software at Checkpoint Cafe: hours played per day with hours, revenue and sessions views, a breakdown of gaming and café revenue with walk-ins, bookings and no-shows, a busiest-hours chart peaking around 6 pm, and top games by hours played, led by EA Sports FC 26 at 30.8 hours.',
        title: 'The numbers the sheet never gave them',
        caption: 'Hours per day, busiest hours (around 6 pm), gaming against café revenue, and which games fill the hours.',
    },
}

/** Features. Named outputs, each one visible in Checkpoint’s build. */
export const FEATURES = [
    {
        title: 'A live floor board',
        body: 'Every station as a card: the game, how many players, walk-in or booked, time left. A red Overtime flag the second a session runs past its slot, so the extra time gets billed instead of forgotten.',
    },
    {
        title: 'Session billing that prices the way you do',
        body: 'Per hour, with the rate set by time of day, number of players, controllers out and the game being played. Happy hours apply themselves. Nobody at the counter does maths.',
    },
    {
        title: 'Snacks on the station’s tab',
        body: 'A café menu, snack orders and inventory. A cold coffee ordered from PS5-03 lands on PS5-03’s bill, and the stock count drops as it sells, so the fridge and the screen agree.',
    },
    {
        title: 'Bookings, walk-ins and no-shows',
        body: 'Booked slots and walk-ins sit on the same occupancy grid. No-shows get counted, which is how you find out whether it’s time to start taking a deposit.',
    },
    {
        title: 'Customers and a game library',
        body: 'Who plays, how often, and what. Hours are tracked per title. At Checkpoint, EA Sports FC 26 had 30.8 hours on the board and Tekken 8 had 1.1. Handy to know before buying the next game.',
    },
    {
        title: 'Tournaments',
        body: 'Set up a weekend cup from the dashboard. Regulars come back for a bracket. Maybe more than for a discount, though that one’s a hunch.',
    },
    {
        title: 'Analytics nobody has to build',
        body: 'Hours, revenue and sessions per day. Busiest hours. Gaming revenue against café revenue. Walk-ins, bookings and no-shows. All from data the counter was entering anyway.',
    },
    {
        title: 'Counter on a laptop, owner on a phone',
        body: 'One web system with a desktop layout for the front desk and a phone layout for the floor. UPI or cash, recorded against the bill. Receipts print from the counter.',
    },
]

/** PS5 session billing rules. Columns: rule, how cafes use it, what the software has to do. */
export const BILLING_TABLE = {
    caption: 'Gaming cafe session billing rules: per hour, time of day, players and controllers, per game, packages and snacks',
    columns: ['Pricing rule', 'How cafes use it', 'What the software has to do'],
    rows: [
        ['Per hour', 'A base rate per station, often different for a PS5, a gaming PC and a VR headset.', 'Run a timer per station, bill the right rate when it stops, and flag overtime.'],
        ['Time of day', 'A happy hour on quiet mornings. A higher rate on Saturday night.', 'Switch rates by the clock and the day, without anyone editing the bill.'],
        ['Players and controllers', 'A second controller costs extra. Four-player FIFA costs more again.', 'Price by headcount or controllers out, and follow the count if someone joins halfway.'],
        ['Per game', 'A new release, or a racing title on the sim rig, above the base rate.', 'Tie a rate to the title picked from the game library.'],
        ['Packages and prepaid hours', 'Three hours for the price of two and a half. Hours bought in advance by regulars.', 'Hold a balance against a customer and draw it down session by session.'],
        ['Snacks and drinks', 'Ordered mid-match, paid at the end.', 'Put them on the station’s tab, so one bill covers time and food.'],
    ],
}

/** Venue types. Carries the PC / esports / VR / sim racing / gaming zone long tail. */
export const VENUES = [
    {
        title: 'PS5 and Xbox console lounges',
        body: 'Sofas, big TVs, four controllers a station. Rates by players and controllers, a game library, weekend tournaments. The floor Checkpoint Cafe’s system was built around.',
    },
    {
        title: 'PC gaming and esports cafes',
        body: 'Thirty-odd PCs, member accounts, time balances, and a lock screen when time runs out. Cyber cafe management software has done the basics for twenty years. What changes now is pricing by game, team bookings and a café menu.',
    },
    {
        title: 'VR arenas',
        body: 'Short sessions, often 15 or 20 minutes, with someone fitting the headset. Slot booking per headset, and a waiver signed before the first game.',
    },
    {
        title: 'Sim racing centres',
        body: 'Rigs booked by the race or the half hour, lap times on a leaderboard, group bookings for birthday races and office outings.',
    },
    {
        title: 'Mixed gaming zones',
        body: 'Consoles, PCs, VR and a snooker table under one roof. One customer, one bill, whichever station they wander to next.',
    },
    {
        title: 'Chains and franchises',
        body: 'Each branch sees its own floor. The owner sees every branch side by side, from one phone, on a Sunday, without calling anyone.',
    },
]

/** Hardware control. What can be wired in on request. Source: HandyCafe docs. */
export const HARDWARE = [
    {
        title: 'PS5 and PS4',
        body: 'Woken when a session starts, sent to rest mode after a short grace period when it ends. Needs a one-time pairing, and the console’s network standby settings switched on.',
    },
    {
        title: 'Smart TVs',
        body: 'LG (webOS), Samsung and Android or Google TV sets can be switched on and off over the network, and some can jump straight to the console’s HDMI input.',
    },
    {
        title: 'Gaming PCs',
        body: 'A small client on each PC unlocks it for a session, warns the player a few minutes before time is up, and locks the screen when it runs out.',
    },
    {
        title: 'VR and sim rigs',
        body: 'Usually driven by a PC behind them, so the same client covers them, with the rate set per rig.',
    },
]

export const HARDWARE_SOURCE = {
    name: 'HandyCafe console power docs',
    href: 'https://handycafe.com/en/docs/console-power',
}

export const COMPARE_TABLE = {
    caption: 'Custom gaming cafe software compared with ready-made per-PC software and Google Sheets',
    columns: ['', 'Custom (Nexona Labs)', 'Ready-made per-PC software', 'Google Sheets'],
    rows: [
        ['Pricing rules', 'Any mix of time, players, controllers, game and offers', 'The rules the vendor built in, set through their settings', 'Whatever someone works out at the counter'],
        ['Station types', 'Consoles, PCs, VR, sim rigs, even a snooker table, on one bill', 'Depends on the product. Several started PC-first.', 'One tab per station, if someone keeps it up'],
        ['Analytics', 'The reports you ask for, in the shape you want them', 'The vendor’s standard reports', 'Pivot tables, when someone has the evening'],
        ['Cost shape', 'A build, quoted after a call', 'A monthly fee per PC or station', 'Free, plus the staff time'],
        ['Your data', 'In your own database', 'In the vendor’s cloud', 'In a file anyone can edit'],
        ['Time to start', 'First module in 2–3 weeks', 'Same day', 'Right now'],
        ['Best for', 'Mixed floors, unusual pricing, chains, owners who live in the numbers', 'Small PC or console cafes on simple hourly rates', 'The first month'],
    ],
}

/** Published prices of ready-made products, read 9 December 2026. */
export const MARKET_PRICES = {
    caption: 'Published prices of ready-made gaming cafe software, read 9 December 2026',
    columns: ['Product', 'Published price', 'Where we read it'],
    rows: [
        ['iCafeCloud', 'USD 2.50 per PC a month, or USD 2.00 paid yearly. About ₹240 and ₹190.', 'iCafeCloud India page'],
        ['HandyCafe Genesis Pro', 'USD 2 per PC a month at its current offer, listed down from USD 5. A 14-day trial for 5 PCs and 5 consoles.', 'HandyCafe pricing page'],
        ['GameBiller', 'Pro plan at USD 5 a month. Free for 5 stations.', 'SaaSHub listing'],
    ],
}

export const MARKET_SOURCES = [
    { name: 'iCafeCloud', href: 'https://icafecloud.com/' },
    { name: 'HandyCafe pricing', href: 'https://handycafe.com/pricing' },
    { name: 'GameBiller on SaaSHub', href: 'https://www.saashub.com/gamebiller' },
]

export const PRICE_DRIVERS: [string, string][] = [
    ['Stations and station types', 'Five PS5s is one floor plan. PS5s, thirty PCs, two VR headsets and a sim rig is four.'],
    ['Your pricing rules', 'One hourly rate is quick. Rates by time, players, controllers and game, with offers on top, take more building and a lot more testing.'],
    ['Hardware control', 'A timer on a screen is simple. Waking consoles, switching TVs and locking PCs is network work, station by station.'],
    ['Branches', 'One cafe has one set of rules. Three branches need an owner view and staff who see only their own floor.'],
    ['Extras', 'Memberships and prepaid hours, a public booking page, WhatsApp offers to regulars, an installable app. Each one is its own module.'],
]

export const PROCESS: [string, string, string][] = [
    ['Call', '30 minutes', 'You walk us through the floor: stations, the rate card, how a bill gets made today, and what you wish you could see.'],
    ['Written scope', 'A few days', 'Every station type and every pricing rule, written down with worked examples, and a quote in writing.'],
    ['First module live', '2–3 weeks', 'Usually the floor board and session billing, so the counter stops using the sheet first.'],
    ['The rest, in stages', '6–10 weeks in all', 'Café and inventory, bookings, customers, tournaments, analytics. Each goes live as it’s ready.'],
    ['After launch', 'Ongoing', 'New rates, a new station type, a second branch. Changes go in as the floor changes.'],
]

// FAQ doubles as FAQPage structured data and the llms-full.txt export. Every
// answer opens with the answer. Questions 1–4 mirror the ChatGPT fan-out queries
// the user supplied (pricing India 2026, PS5 session billing, POS + inventory).
export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is the best gaming cafe management software in India?',
        answer: 'It depends on your floor. For a small PC or console cafe on simple hourly rates, a ready-made tool such as GameBiller, HandyCafe or iCafeCloud is a sensible start. If you price by time, players, controllers and game, run mixed stations or several branches, custom gaming cafe management software fits better. That is what Nexona Labs builds.',
    },
    {
        question: 'How much does gaming cafe management software cost in India in 2026?',
        answer: 'Ready-made gaming cafe software mostly charges per PC or station every month. iCafeCloud lists USD 2.50 per PC, HandyCafe Genesis Pro USD 2 at its current offer, and GameBiller’s Pro plan USD 5 on its SaaSHub listing. Custom software from Nexona Labs is quoted after a 30-minute call, set by your stations, pricing rules and hardware.',
    },
    {
        question: 'What software do PS5 gaming lounges use for session billing?',
        answer: 'A gaming cafe management system with a timer on every console and rates that change with the time of day, the players, the controllers and the game. Checkpoint Cafe in Kharghar runs its floor on one Nexona Labs built: live station cards, overtime flags, snacks on the station’s tab, and happy hours that apply themselves.',
    },
    {
        question: 'Can gaming cafe POS software handle snacks, inventory and billing together?',
        answer: 'Yes, and it should. Snacks ordered during play go on that station’s tab, so gaming time and food land on one bill, and stock comes off inventory as it sells. Checkpoint Cafe’s system has a café menu, snack orders and inventory next to its sessions, with gaming and café revenue reported separately.',
    },
    {
        question: 'Has Nexona Labs built gaming cafe software before?',
        answer: 'Yes. Nexona Labs built the management system for Checkpoint Cafe, a gaming cafe at Kesar Garden, Sector 20, Kharghar, Navi Mumbai. It replaced Google Sheets with one web system for stations, sessions, bookings, café orders, tournaments and billing. Floor utilisation went from 40% to more than 70%.',
    },
    {
        question: 'Can gaming cafe software charge by players, controllers or game?',
        answer: 'Custom software can. A rate can depend on the time of day, how many people are playing, how many controllers are out and which game is running, with offers like a 20% happy hour on top. That is how Checkpoint Cafe charges, and its software works out the bill without anyone at the counter doing the maths.',
    },
    {
        question: 'Can one system run PS5s, PCs, VR and sim racing rigs?',
        answer: 'Yes. Each station type gets its own rates and rules, and a customer who moves from a PS5 to a sim rig still ends up with one bill. Nexona Labs builds for console lounges, PC and esports cafes, VR arenas, sim racing centres and mixed gaming zones, all from the same core.',
    },
    {
        question: 'Can gaming cafe software switch PS5s on and off automatically?',
        answer: 'Yes, over the local network. Once paired, with network standby switched on, a PS5 or PS4 can be woken when a session starts and sent to rest mode after it ends. Many smart TVs can be switched the same way, and gaming PCs use a small client that locks the screen when time runs out.',
    },
    {
        question: 'Is there free gaming cafe software?',
        answer: 'There are free tiers and trials. GameBiller’s listing says it is free for 5 stations, and HandyCafe offers a 14-day trial for 5 PCs and 5 consoles. Free is fine for a small floor. Once your pricing rules, station count or reporting outgrow it, a paid or custom system is worth pricing up.',
    },
    {
        question: 'How long does it take to build custom gaming cafe software?',
        answer: 'The first module, usually the floor board and session billing, is typically live in two to three weeks. A fuller system with café, bookings, customers, tournaments and analytics takes six to ten weeks and goes live in stages, so the counter stops using the spreadsheet within the first month.',
    },
    {
        question: 'Does gaming cafe management software work on a phone?',
        answer: 'Ours does. Checkpoint Cafe’s system runs on the web, with a desktop layout for the counter and a phone layout for the owner and floor staff: live stations, new sessions, snack orders and the café, from any browser. An installable app can be added whenever a cafe wants one.',
    },
]
