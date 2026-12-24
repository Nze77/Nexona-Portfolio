export interface FaqItem {
    question: string
    answer: string
}

/** Visible "last updated" date, US format. Keep equal to `updated` in landingPages.ts. */
export const LAST_UPDATED = 'December 23, 2026'
export const LAST_UPDATED_ISO = '2026-12-23'

// ── Rules for this page ──────────────────────────────────────────────────────
// AUDIENCE: US founders, CEOs and owners. US spelling, US dates, US dollars, no
//   Indian terms (MSME, lakh, GST). Say plainly that we are in Mumbai. Never
//   imply a US office, US staff or US clients.
// PRICE: "starts from $60 an hour", user-approved 2026-12-23 for this page. Always
//   "starts from", never flat or a range. Keep equal to business.startingPrice in
//   landingPages.ts. Other dollar figures are third-party market figures, linked.
// TERMS (user, 2026-12-23): Nexona the company is the CTO and assigns one named
//   person at signing. One month's notice. Code and data stay with the client.
//   Guaranteed: no client data goes into any AI. Minimum term: not stated, ask.
// US CLIENTS: none yet (user, 2026-12-23). Never imply otherwise.
// PROOF: the reviews in app/data/reviews.ts, word for word. They are BUILD
//   clients, not fractional CTO clients, and the page says so. Do not blur that.
// COMPLIANCE: no SOC 2, HIPAA or ISO claim about Nexona. The user has given none.
// SOURCES (read 2026-12-23): Salary.com CTO benchmark, dated 2026-12-01.
//   fractionaljobs.io 2026 guide (its own data). US Copyright Office Circular 30.
// SIBLING: /fractional-cto-as-a-service serves India and everyone else. The two
//   are paired with hreflang in landingPages.ts. Keep the FAQ questions different.

export const CTA_TEXT = 'Book a free 30-minute call'

export const INTRO =
    'Fractional CTO services give you a senior technical leader for part of the week, without a full-time executive hire. Nexona Labs takes the CTO seat and assigns you one named person when you sign. They review the code, run the roadmap, and tell you no when no is the answer. Rates start from $60 an hour. We work remotely, from Mumbai.'

export const HERO_STATS = [
    { value: 'From $60/hr', label: 'Quoted in writing after one call' },
    { value: '1 person', label: 'Named when you sign' },
    { value: '2 weeks', label: 'Usual time to get started' },
    { value: '1 month', label: 'Notice, if you want out' },
]

export const SIGNS = [
    {
        title: 'You run the company, not the code',
        body: 'Your dev shop says the next release needs six more weeks. Maybe it does. You have no way to check, and the invoice is due Friday.',
    },
    {
        title: 'Your best engineer became the manager',
        body: 'Nobody really decided that. Now they run standups, review everything, and ship almost nothing themselves.',
    },
    {
        title: 'You’re raising, and diligence is coming',
        body: 'Investors will ask what breaks at ten times the users, and who else understands the system. “Our developer knows” is a bad answer.',
    },
    {
        title: 'Everyone wants an AI plan',
        body: 'The board asked. You sat through three demos and they blurred together. Somebody has to say which one is worth paying for, if any.',
    },
]

export const DELIVERABLES = [
    {
        title: 'Technology roadmap',
        body: 'Ninety days, in order, with a name next to each item. Plus the list of things we’re not doing, which tends to cause the better argument.',
    },
    {
        title: 'Architecture and code review',
        body: 'We read the repo. You get the risks in writing, ranked by what they’d cost you, not by how scary they sound.',
    },
    {
        title: 'Engineering leadership',
        body: 'Sprint direction, release cadence, code review standards. We back up the lead you already have. Usually they’re relieved.',
    },
    {
        title: 'Vendor and dev shop oversight',
        body: 'Someone on your side of the table reads the estimate, checks the work, and asks why that ticket took 31 hours.',
    },
    {
        title: 'Hiring',
        body: 'We write the scorecard, sit in on the technical interviews, and tell you who we’d pick. The offer is your call.',
    },
    {
        title: 'AI strategy',
        body: 'Where your data lives, what shape it’s in, and the two or three workflows where a model earns its cost. Often it’s two.',
    },
    {
        title: 'Technical due diligence',
        body: 'Buying a company, or getting looked at by a buyer. Codebase, dependencies, security, and the person everything depends on.',
    },
    {
        title: 'Cloud and software spend',
        body: 'We go through the bill line by line. There’s nearly always a server called test-2 that nobody will admit to.',
    },
]

export const MARKET_TABLE = {
    caption: 'Nexona Labs’ starting rate next to US fractional and full-time CTO costs',
    columns: ['', 'Rate', 'What that means per month'],
    rows: [
        ['Nexona Labs', 'Starts from $60 an hour', 'From about $2,600 at 10 hours a week'],
        ['US full-time CTO', '$310,004 average salary (Salary.com, December 2026)', 'About $25,800, before you count the search'],
        ['US fractional CTO', '$208 an hour, median posted rate (Fractional Jobs, 2026)', 'About $9,000 at 10 hours a week'],
    ],
}

export const PRICE_DRIVERS: [string, string][] = [
    ['Hours', 'Four hours a week of direction and twenty hours of running a team are different jobs.'],
    ['What we inherit', 'A blank page is quick. A nine-year-old codebase with no tests, less so.'],
    ['Team size', 'Two engineers need decisions. Fourteen need a release process.'],
    ['Hands-on work', 'Whether you want us in pull requests or only in the meetings.'],
    ['Deadlines', 'A funding round in five weeks changes the shape of the whole thing.'],
]

export const COMPARE_TABLE = {
    caption: 'Fractional CTO compared with a full-time CTO, an interim CTO and a dev shop',
    columns: ['', 'Fractional CTO', 'Full-time CTO', 'Interim CTO', 'Dev shop'],
    rows: [
        ['Time you get', 'Part of the week', 'All of it', 'All or most of it, for a few months', 'Whatever the contract says'],
        ['Main job', 'Decide, lead, check the work', 'Same, plus build the department', 'Hold things together until the hire', 'Build what you asked for'],
        ['Will say “don’t build it”', 'Yes. That’s most of the value', 'Yes', 'Sometimes', 'Rarely. It’s their revenue'],
        ['Best for', 'You need the judgment now and can’t fill a full week', 'Software is the product and the team is past about 25', 'Your CTO just left', 'You know exactly what to build'],
    ],
}

export const TIME_ZONES = {
    caption: 'US morning hours converted to Mumbai time',
    columns: ['9:00 am in', 'Mumbai, winter', 'Mumbai, summer (daylight time)'],
    rows: [
        ['New York (ET)', '7:30 pm', '6:30 pm'],
        ['Chicago (CT)', '8:30 pm', '7:30 pm'],
        ['Denver (MT)', '9:30 pm', '8:30 pm'],
        ['Los Angeles (PT)', '10:30 pm', '9:30 pm'],
    ],
}

export const CONTRACT_CHECKS: { title: string; body: string; ours?: string }[] = [
    {
        title: 'Who owns the code?',
        body: 'Paying for it isn’t enough. Under US copyright law, a contractor’s work counts as “made for hire” only in nine listed categories, and only with a signed agreement. So get a written copyright assignment too. This one bites people during diligence.',
        ours: 'You do. The code and the data both stay with you.',
    },
    {
        title: 'How do you get out?',
        body: 'Look for the notice period and the minimum term. If a provider goes vague here, that’s your answer.',
        ours: 'One month’s notice.',
    },
    {
        title: 'Who shows up?',
        body: 'Get a name. Some firms sell you the partner and send somebody else in week three.',
        ours: 'Nexona Labs is your CTO, as a company. We assign one named person when you sign.',
    },
    {
        title: 'Who holds the keys?',
        body: 'The cloud account, the domain and the repo belong in your company’s name. Not the CTO’s, not the agency’s. Check today, actually, whoever you hire.',
    },
    {
        title: 'What else do they sell?',
        body: 'Advice gets bent when the adviser also wants the build contract. Worth asking out loud.',
        ours: 'We build software too. You can take our roadmap to any dev team you like.',
    },
    {
        title: 'What data will they see?',
        body: 'NDA first, access second. If you handle patient records, ask your counsel about a HIPAA business associate agreement before anyone logs in.',
        ours: 'No client data goes into any AI. We guarantee it.',
    },
]

export const PROCESS: [string, string, string][] = [
    ['Free call', '30 minutes', 'You tell us what’s stuck. If you don’t need a fractional CTO, we’ll say that and you’ve lost half an hour.'],
    ['Written quote', 'After the call', 'Scope, weekly rhythm and price on paper. Send it to your lawyer.'],
    ['Assessment', 'First weeks', 'Code, team, vendors, cloud bill. And the thing everybody knows is broken but nobody has written down. The document is yours, even if you stop there.'],
    ['Roadmap', 'Next 90 days', 'What ships, in what order, who owns it.'],
    ['Weekly leadership', 'Ongoing', 'A fixed weekly slot, plus the calls that can’t wait for it. One written report a month.'],
    ['Handoff', 'When you’re ready', 'You hire a full-time CTO, we help you pick them, and then we get out of the way.'],
]

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'How much do fractional CTO services cost in the US?',
        answer:
            'Nexona Labs starts from $60 an hour. The median posted US rate is $208 an hour, or about $9,000 a month at 10 hours a week, according to Fractional Jobs’ 2026 data. Your number depends on hours, team size and the state of the code, and it comes in writing after a free 30-minute call.',
    },
    {
        question: 'How many hours a week does a fractional CTO work?',
        answer:
            'Anywhere from a few hours to about three days a week. A small team that needs direction sits at the low end. A stalled rebuild or a funding round sits higher. We agree on a fixed weekly slot before starting, and you can still call when something is on fire on a Tuesday. If it stops being useful, the notice period is one month.',
    },
    {
        question: 'What is the difference between a fractional CTO and an interim CTO?',
        answer:
            'An interim CTO fills an empty chair, usually close to full-time, until you hire. A fractional CTO works part of the week and can stay for as long as that’s enough. If your CTO quit last Friday, look at interim. If you never had one, fractional is probably the better start.',
    },
    {
        question: 'Can a fractional CTO work remotely from another time zone?',
        answer:
            'Yes, if the shared hours are fixed up front. Nexona Labs is in Mumbai, and 9 am in New York is 7:30 pm there in winter, so East Coast and Central mornings work well. Pacific time is tighter. We talk about that on the first call, not after you’ve signed.',
    },
    {
        question: 'Do I own the code and documents you produce?',
        answer:
            'Yes. With Nexona Labs, the code and the data both stay with you. Get it in the contract, whoever you hire, because in the US paying a contractor doesn’t automatically make you the copyright owner. Ask for a signed copyright assignment and have your own lawyer read it.',
    },
    {
        question: 'Does my company’s data go into AI tools?',
        answer:
            'No. Nexona Labs guarantees that no client data goes into any AI. Not for a report, not for a quick summary. If you want to run AI inside your own business, that’s your system and your decision, and we’ll help you question the vendor about where the data ends up.',
    },
    {
        question: 'Can you manage the developers or agency I already have?',
        answer:
            'Yes, and it’s a good reason to hire one. We review the work, question the estimates and set the order things ship in. Your current team stays. If the agency turns out to be doing a good job, we’ll tell you that, even though it’s less exciting to hear.',
    },
    {
        question: 'I’m a non-technical founder. Will I understand what you tell me?',
        answer:
            'You will, or we haven’t done the job. Every decision comes as plain English: what it costs, what it risks, and what we’d do with our own money. The monthly report is written so you can forward it to an investor without adding a glossary.',
    },
    {
        question: 'How do I choose a fractional CTO?',
        answer:
            'Ask who exactly will do the work, how you cancel, and what they told their last client not to build. Then have them review something small and real, like one estimate from your dev shop. You learn more from that than from a resume.',
    },
    {
        question: 'Should I hire a fractional CTO or a full-time CTO?',
        answer:
            'Go full-time when software is the product and the engineering team is past about 25 people. Before that, most companies can’t fill a CTO’s week, and Salary.com puts the average US CTO salary at $310,004. Start fractional, then let that person help you hire the permanent one.',
    },
]
