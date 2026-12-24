import type { BlogPost } from './types'

// US decision post. Feeds /us/fractional-cto-services.
//
// OWNS: "hire (a) fractional CTO", "find a fractional CTO", "fractional CTO
// hourly rate". The landing page keeps "fractional CTO services" and "cost".
// Chosen for buyers (Ubersuggest US, 2026-12-24): "hire fractional cto" 40/mo,
// difficulty 13, $53.70 CPC. NOT targeted on purpose: jobs, salary and roles
// (job seekers).
//
// RULES (user): US English and US dates. Say we are in Mumbai and sell this.
// No US clients yet, so never imply any. Nexona's rate lives on the landing
// page only: link to it, never repeat the figure here. Never recommend a
// competitor. No WhatsApp on US content.
//
// SOURCES, read 24 December 2026 unless noted:
//   fractionaljobs.io guide: $208/hr median, $150 to $195 typical.
//   fractionaljobs.io report: 10 hours a week typical, 6 to 12 months.
//   mentorcruise.com: month-to-month with 30 days' notice; under $100 warning.
//   redwerk.com: five or more clients and refusing a paid trial as red flags.
//   IRS: source of personal service income; About Form W-8BEN-E.
//   US Copyright Office Circular 30 (read 23 December 2026).

const MEDIAN = 208
const TYPICAL_LOW = 150
const TEST_HOURS = 4

/** Monthly cost to the nearest $100: weekly hours × 52 / 12 × hourly rate. */
const month = (hours: number, rate: number) =>
    `$${(Math.round((hours * 52 * rate) / 12 / 100) * 100).toLocaleString('en-US')}`

const GUIDE = 'https://www.fractionaljobs.io/blog/the-5-best-fractional-cto-platforms-and-services-2026'
const REPORT = 'https://www.fractionaljobs.io/the-fractional-work-report'

export const POST: BlogPost = {
    slug: 'how-to-hire-a-fractional-cto',
    region: 'US',
    title: 'How to Hire a Fractional CTO When You Can’t Read Code',
    metaTitle: 'How to Hire a Fractional CTO (Non-Technical Founders)',
    description:
        'How to hire a fractional CTO without a technical background: what US rates look like, eight interview questions, a paid test, and what goes in the contract.',
    excerpt:
        'You can’t judge their code. You can judge almost everything else. Eight questions, one small paid test, US hourly rates, and the contract lines that matter later.',
    category: 'Fractional CTO',
    published: '2026-12-24',
    readingMinutes: 8,
    keywords: [
        'hire a fractional CTO',
        'how to hire a fractional CTO',
        'find a fractional CTO',
        'fractional CTO hourly rate',
        'fractional CTO rates',
        'fractional CTO for non-technical founders',
        'fractional CTO interview questions',
        'fractional CTO contract',
    ],
    relatedServices: [
        { label: 'Fractional CTO Services (US)', href: '/us/fractional-cto-services' },
        { label: 'AI Agent Development', href: '/ai-agent-development-company' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: `To hire a fractional CTO, write down the one decision you’re stuck on, talk to three people, and pay your favorite for about ${TEST_HOURS} hours of real work before you sign anything longer. Expect a median rate near **$${MEDIAN} an hour in the US**, usually for around 10 hours a week. Then get four things in writing: who shows up, who owns the code, what they get to decide, and how you leave.`,
        },
        {
            type: 'p',
            text: 'One thing first. We sell this. Nexona Labs is a software studio in Mumbai and we offer [fractional CTO services to US companies](/us/fractional-cto-services). So read this like you’d read a mechanic’s guide to choosing a mechanic. It should still work if you never call us.',
        },
        { type: 'h2', text: 'Do you need a fractional CTO at all?' },
        {
            type: 'p',
            text: 'You do if a technical decision is about to cost you real money and nobody on your side can judge it. That’s the whole test, more or less. A few versions of it:',
        },
        {
            type: 'ul',
            items: [
                'Your dev shop wants another $40,000 and you can’t tell if that’s fair.',
                'You have two to ten engineers and no one is really in charge.',
                'You’re raising, and somebody will want to look under the hood.',
                'The product is slow, or breaks on Mondays, and every explanation you get is different.',
            ],
        },
        {
            type: 'p',
            text: 'And when you don’t? If you need code written, hire an engineer. If software **is** the company and you already have 25 people building it, hire someone full-time. A fractional CTO can’t fix a product nobody wants either, although you’d be surprised how long people try.',
        },
        { type: 'h2', text: 'What is a normal fractional CTO hourly rate in the US?' },
        {
            type: 'p',
            text: `About $${MEDIAN} an hour is the median for posted US roles, with $${TYPICAL_LOW} to $195 described as typical, according to [one hiring marketplace’s 2026 guide](${GUIDE}). Their [separate report](${REPORT}) says a typical posting asks for around 10 hours a week, and most engagements run six to twelve months. Here’s what that does to your bank account.`,
        },
        {
            type: 'table',
            caption: 'Monthly cost by weekly hours, rounded to the nearest $100',
            columns: ['Hours a week', `At $${TYPICAL_LOW} an hour`, `At $${MEDIAN} an hour`, 'What that usually buys'],
            rows: [
                ['5', month(5, TYPICAL_LOW), month(5, MEDIAN), 'Decisions, a weekly call, someone to check the dev shop'],
                ['10', month(10, TYPICAL_LOW), month(10, MEDIAN), 'The above, plus leading a small team'],
                ['20', month(20, TYPICAL_LOW), month(20, MEDIAN), 'A rescue, a rebuild or a funding round'],
            ],
        },
        {
            type: 'p',
            text: 'The rates are theirs. The monthly math and the last column are ours. It’s a marketplace’s data, so call it a decent guide and not gospel.',
        },
        {
            type: 'p',
            text: 'What about a much lower quote? [Some guides](https://mentorcruise.com/fractional-cto/) say to avoid anything far below $100 an hour. For someone living in Austin, sure, ask why. For someone in India or Poland it may just be rent. We’re the second kind, so take that with some salt. Either way the answer is the same: make them do the paid test.',
        },
        { type: 'h2', text: 'Where do you find a fractional CTO?' },
        {
            type: 'p',
            text: 'Start with founders one stage ahead of you. Ask who they used and, more useful, who they stopped using. Your investors will have two names. After that it’s LinkedIn, Clutch, hiring marketplaces and firms.',
        },
        {
            type: 'p',
            text: 'With a marketplace, ask what happens if you want to hire the person directly later. Some charge for it, or ban it for a while. With a firm, ask for the name of the human. Three conversations is enough. Nine is procrastination.',
        },
        { type: 'h2', text: 'Eight questions to ask before you hire a fractional CTO' },
        {
            type: 'p',
            text: 'None of these need a technical background. You’re listening for specifics and for whether you understood the answer. If you didn’t, that counts against them, not you.',
        },
        {
            type: 'table',
            caption: 'Fractional CTO interview scorecard for non-technical founders',
            columns: ['Ask', 'Good sign', 'Bad sign'],
            rows: [
                ['Which technical decision did you get wrong, and what did it cost?', 'A real one, with a number', 'Can’t think of one'],
                ['What did you last tell a client not to build?', 'Answers fast, enjoys it', '“We find a way to say yes”'],
                ['What would you do in the first 30 days?', 'Read the code, meet the team, look at the bills', 'A rewrite, before seeing anything'],
                ['How many clients do you have right now?', 'A number, and which days are yours', 'Five or more, or a joke'],
                ['Is it you doing the work, or someone on your team?', 'A name, in the contract', '“It depends on availability”'],
                ['Explain our biggest risk like I’m on your board.', 'You could repeat it at dinner', 'You nodded and learned nothing'],
                ['Do you also sell development?', 'Says so right away, and lets you take the plan elsewhere', 'You find out in month two'],
                ['How do we end this?', 'A notice period and a handoff list', 'A pause'],
            ],
        },
        {
            type: 'p',
            text: 'Score each one 0, 1 or 2. Under 10 out of 16, keep looking. That cutoff is ours and there’s no science in it.',
        },
        { type: 'h2', text: 'Run a small paid test before you sign' },
        {
            type: 'p',
            text: `This is the part most people skip, and it’s the part that works. Buy ${TEST_HOURS} hours. At the median rate that’s about $${(Math.round((TEST_HOURS * MEDIAN) / 10) * 10).toLocaleString('en-US')}. Hand over one real thing, like the last estimate from your dev shop, and ask for one page back.`,
        },
        {
            type: 'p',
            text: 'Now read the page. You’re checking three things:',
        },
        {
            type: 'ol',
            items: [
                '**Did they ask you something first?** A good one wants to know what the feature is for before they comment on the price.',
                '**Can you follow it without help?** One page, plain English, with a recommendation at the end. Not a list of concerns.',
                '**Did it change what you’ll do on Monday?** Even “this estimate is fair, pay it” counts. That’s worth having.',
            ],
        },
        {
            type: 'p',
            text: 'Someone who [refuses a short paid trial](https://redwerk.com/blog/fractional-cto-and-technology-consulting/) is telling you something. Asking for a free one tells them something about you, too.',
        },
        {
            type: 'cta',
            heading: 'Got an estimate you can’t judge?',
            text: 'Bring it to a free 30-minute call. We’ll tell you what we’d ask the dev shop, whether or not you hire us.',
            buttonLabel: 'Book a free 30-minute call',
        },
        { type: 'h2', text: 'What should be in a fractional CTO contract?' },
        {
            type: 'ul',
            items: [
                '**The person.** A name. What happens if that person leaves.',
                '**Code ownership.** Paying a contractor doesn’t automatically make you the copyright owner in the US. The [Copyright Office’s explanation](https://www.copyright.gov/circs/circ30.pdf) is short and worth ten minutes. You want a signed assignment covering code, designs and documents.',
                '**What they decide alone.** Architecture, tools, hiring? Up to what dollar amount? Write the number down.',
                '**Accounts.** Cloud, domain and code repository in your company’s name. The CTO gets access. You keep ownership.',
                '**Your data.** Where it can go, who can see it, and whether any of it gets pasted into AI tools.',
                '**The exit.** Month-to-month with 30 days’ notice is [common](https://mentorcruise.com/fractional-cto/). Add a handoff: passwords, documents, open decisions and the reasons behind them.',
            ],
        },
        {
            type: 'p',
            text: 'Have your own lawyer read it. Not theirs, and not a template off the internet with somebody else’s state in it.',
        },
        { type: 'h2', text: 'Can you hire a fractional CTO outside the US?' },
        {
            type: 'p',
            text: 'Yes, and the paperwork is lighter than people fear. For tax, the IRS [generally looks at where the work is performed](https://www.irs.gov/individuals/international-taxpayers/source-of-income-personal-service-income), not where you pay from. A foreign company documents its status with a [Form W-8BEN-E](https://www.irs.gov/forms-pubs/about-form-w-8-ben-e), and an individual uses a W-8BEN. Ask your accountant how it applies to you, because this is a blog.',
        },
        {
            type: 'p',
            text: 'The harder part is the clock. Get the shared hours in writing. For us, 9 am in New York is 7:30 pm in Mumbai in winter, which works. A 4 pm emergency in San Francisco is a different conversation, and you should have it before signing.',
        },
        { type: 'h2', text: 'What should happen in the first 30 days?' },
        {
            type: 'ol',
            items: [
                '**Week 1:** access to everything, and a talk with each engineer or the dev shop. Alone, without you.',
                '**Week 2:** a written list of risks, ranked by what they’d cost you.',
                '**Week 3:** one visible decision. Something stopped, cut or fixed.',
                '**Week 4:** a 90-day plan on one or two pages, with names on it.',
            ],
        },
        {
            type: 'p',
            text: 'If week four arrives and all you have is a calendar full of meetings, use the notice period. That’s what it’s for.',
        },
    ],
    faq: [
        {
            question: 'How do I hire a fractional CTO if I’m not technical?',
            answer:
                'Judge what you can see. Ask for a decision they got wrong, what they’d do in the first 30 days, and an explanation of your biggest risk in plain English. Then pay for about four hours of real work, such as reviewing a dev shop estimate, before signing anything longer.',
        },
        {
            question: 'What is the average fractional CTO hourly rate in the US?',
            answer: `The median posted rate is about $${MEDIAN} an hour, with $${TYPICAL_LOW} to $195 described as typical, according to a 2026 hiring marketplace guide. At 10 hours a week, that works out to roughly ${month(10, TYPICAL_LOW)} to ${month(10, MEDIAN)} a month. Rates outside the US are often lower.`,
        },
        {
            question: 'How long do companies keep a fractional CTO?',
            answer:
                'Most fractional engagements run six to twelve months, according to a 2026 report from a hiring marketplace, and that covers all fractional roles, not only CTOs. Some end when the company hires a full-time CTO. Set a review date at 90 days so nobody drifts.',
        },
        {
            question: 'Should a fractional CTO get equity?',
            answer:
                'Cash first, in our view. Equity can sit on top for a long engagement, but be careful with anyone who wants equity only, because it’s hard to end and hard to measure. If you do offer some, use a vesting schedule and have your lawyer draft it.',
        },
        {
            question: 'What are the red flags when hiring a fractional CTO?',
            answer:
                'They suggest a rewrite before seeing the code. They have five or more clients. They won’t do a short paid test, won’t name who does the work, or go quiet when you ask how to cancel. One of these might be a bad day. Two is a pattern.',
        },
    ],
    cta: {
        heading: 'Want us on your list of three?',
        text: 'Ask us the same eight questions. It’s a free 30-minute call, and if you need an engineer and not a CTO, we’ll say so.',
    },
}
