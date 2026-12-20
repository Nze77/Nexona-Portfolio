import type { BlogPost } from './types'

// Decision post: custom vs ready-made recruitment software for agencies, and
// recruitment software price in India. Feeds /recruitment-agency-software.
//
// RULES (user): never recommend renting, ready-made software or a competitor
// (2026-11-01). Publish what ready-made vendors charge, never a Nexona price
// (2026-12-20). Vendor names stay out of the copy; the source link is cited.
//
// SOURCE: per-user prices from factohr.com/?p=48407, read 20 December 2026.
// Everything in the cost table is price × seats × months, computed below.

const PRICES = [
    { label: 'Lower end', perUser: 1500 },
    { label: 'Middle', perUser: 2300 },
    { label: 'Higher end', perUser: 4700 },
]

/** ₹ in Indian notation: ₹45,000 below a lakh, ₹5.64 lakh above. */
function inr(n: number): string {
    if (n >= 100000) return `₹${Number((n / 100000).toFixed(2))} lakh`
    return `₹${n.toLocaleString('en-IN')}`
}

const year = (perUser: number, seats: number) => perUser * seats * 12
const low = PRICES[0].perUser
const high = PRICES[2].perUser

export const POST: BlogPost = {
    slug: 'ready-made-vs-custom-recruitment-software',
    title: 'Ready-Made vs Custom Recruitment Software for Agencies: The 3-Year Cost in India',
    metaTitle: 'Ready-Made vs Custom Recruitment Software (India)',
    description: `Ready-made recruitment software costs about ${inr(low)} to ${inr(high)} per recruiter a month in India. See the 3-year bill for 10 seats, and when custom makes sense.`,
    excerpt: `Per-seat recruitment software runs about ${inr(low)} to ${inr(high)} per recruiter per month in India. What that adds up to over three years, what a custom system changes, and seven questions to ask before you sign.`,
    category: 'Recruitment',
    published: '2026-12-20',
    readingMinutes: 7,
    keywords: [
        'custom recruitment software',
        'ready-made vs custom recruitment software',
        'recruitment software price in India',
        'recruitment software cost India',
        'applicant tracking system for recruitment agencies India',
        'build or buy recruitment software',
        'ATS for agencies without per user fee',
    ],
    relatedServices: [
        { label: 'Recruitment Agency Software', href: '/recruitment-agency-software' },
        { label: 'Staffing Agency Software', href: '/staffing-agency-software' },
        { label: 'Custom Software in Mumbai', href: '/software-development-agency-mumbai' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: `Ready-made recruitment software in India costs roughly **${inr(low)} to ${inr(high)} per recruiter per month**, before GST. For 10 recruiters that’s ${inr(year(low, 10))} to ${inr(year(high, 10))} a year, and the bill grows each time you hire. Custom recruitment software is a one-time build that you own, with no per-seat fee. It fits agencies with their own stages, replacement terms and invoice rules, and a database they don’t want sitting on someone else’s server.`,
        },
        { type: 'h2', text: 'How much does ready-made recruitment software cost in India?' },
        {
            type: 'p',
            text: 'Published per-user prices sit in a wide band. Here’s the band multiplied out, because the pricing page never does that for you.',
        },
        {
            type: 'table',
            caption: 'Per-seat recruitment software, licence only, before 18% GST',
            columns: ['Price per recruiter a month', '5 recruiters, 1 year', '10 recruiters, 1 year', '10 recruiters, 3 years', '20 recruiters, 3 years'],
            rows: PRICES.map((p) => [
                `${inr(p.perUser)} (${p.label.toLowerCase()})`,
                inr(year(p.perUser, 5)),
                inr(year(p.perUser, 10)),
                inr(year(p.perUser, 10) * 3),
                inr(year(p.perUser, 20) * 3),
            ]),
        },
        {
            type: 'p',
            text: 'Prices per user: [factoHR’s comparison](https://factohr.com/?p=48407), read 20 December 2026. The totals are our arithmetic. Vendors change plans often, so check the current page, and ask what setup, data import and CV parsing credits cost on top.',
        },
        {
            type: 'p',
            text: `Look at the last column. An agency that goes from 10 recruiters to 20 didn’t get twice the software. It got the same screens and twice the bill: up to ${inr(year(high, 20) * 3)} over three years, for something that switches off when you stop paying.`,
        },
        { type: 'h2', text: 'Ready-made vs custom recruitment software: how do they compare?' },
        {
            type: 'table',
            caption: 'For a recruitment or placement agency',
            columns: ['', 'Ready-made, per seat', 'Custom, built for you'],
            rows: [
                ['What you pay', 'Every month, per recruiter', 'A build, then upkeep and hosting that don’t count heads'],
                ['Adding a recruiter', 'A new seat', 'A new login'],
                ['Pipeline stages', 'Theirs, with some renaming', 'Yours'],
                ['Replacement guarantee', 'Often a custom field and a reminder', 'Counted per client, with your exclusions'],
                ['Invoices', 'Exported to another tool', 'Raised on joining, in your format, with GST'],
                ['WhatsApp', 'Depends on the plan', 'Part of the candidate’s record'],
                ['Maharashtra register, DPDP consent', 'Wait for the vendor to add it', 'Built in'],
                ['Your candidate database', 'On their platform', 'On your account'],
                ['If you stop paying', 'Export what you can', 'It’s still yours'],
            ],
        },
        { type: 'h2', text: 'When does custom recruitment software make sense?' },
        {
            type: 'p',
            text: 'Three or more of these, in our view, and you should at least price it:',
        },
        {
            type: 'ul',
            items: [
                'You’ll have more than five recruiters within a year.',
                'Your terms differ per client, and someone tracks the differences in their head.',
                'You pay for a tool **and** still run an Excel next to it. That Excel is the spec for your real system.',
                'You place more than one type of person: office staff, drivers, nurses, overseas.',
                'Your old CVs are worth more to you than the next portal subscription.',
                'A client has asked for a status link and you sent a screenshot.',
            ],
        },
        {
            type: 'cta',
            heading: 'Send us your current software bill',
            text: 'Seats, price, add-ons. We’ll work out your three-year total and put a custom quote next to it, in writing.',
            buttonLabel: 'Compare my costs',
        },
        { type: 'h2', text: 'Isn’t custom software slow and risky?' },
        {
            type: 'p',
            text: 'It is if somebody disappears for six months and comes back with a finished product. So don’t do it that way. Build the candidate database first, which typically takes two to three weeks, load your real CVs into it, and let the team use it. Then the pipeline. Then WhatsApp, parsing, invoices. You can stop after any step and still have something that works.',
        },
        {
            type: 'p',
            text: 'The other risk is being stuck with one developer. Ask for the source code, the database and the hosting in your company’s name, from day one. Ours is like that. If you ever want to leave, you take it and go.',
        },
        { type: 'h2', text: 'Seven questions to ask before you sign anything' },
        {
            type: 'ol',
            items: [
                'What will I pay with 20 recruiters, in year three, with GST?',
                'Are CV parsing and WhatsApp messages included or metered?',
                'Can I export every CV file, not just the rows?',
                'Who can see my candidate database at your end?',
                'Can you show me a replacement period being tracked, live, not on a slide?',
                'How do I delete one candidate completely, with attachments?',
                'If I want a new field or report, how long and how much?',
            ],
        },
        {
            type: 'p',
            text: 'Ask us the same seven. The full list of what we build is on the [recruitment agency software](/recruitment-agency-software) page. Not ready for either? Run the [free recruitment tracker](/blogs/recruitment-tracker-excel) for a few months. The columns carry over.',
        },
    ],
    faq: [
        {
            question: 'How much does recruitment software cost in India?',
            answer: `Ready-made products are listed at about ${inr(low)} to ${inr(high)} per recruiter per month before GST, as of December 2026. For 10 recruiters that’s ${inr(year(low, 10))} to ${inr(year(high, 10))} a year. Custom software is quoted once for the build, based on modules and data, and has no per-seat fee.`,
        },
        {
            question: 'Is custom recruitment software better than an ATS?',
            answer:
                'For an agency, often yes. An ATS is usually designed for one company filling its own jobs. An agency has many clients, fees, replacement periods and invoices. Custom recruitment software is built around those, holds your full candidate database, and doesn’t charge more when you add recruiters.',
        },
        {
            question: 'Can I move from my current recruitment software to a custom one?',
            answer:
                'Yes. Export candidates, notes and CV files from your current tool, and we map and import them, merging duplicates by phone and email. Run both side by side for a couple of weeks, then stop the old subscription. Start the export a few months before your renewal date.',
        },
        {
            question: 'How many recruiters do I need before custom software is worth it?',
            answer:
                'It’s less about a number and more about the three-year bill and the workarounds. As a rough guide, price it once you expect more than five recruiters, or when your team keeps a second Excel beside the tool you already pay for. Work out both totals before deciding.',
        },
    ],
    cta: {
        heading: 'Put both numbers side by side',
        text: 'Tell us how many recruiters you have and what you pay today. We’ll send a three-year comparison with a fixed custom quote. Free, and useful even if you don’t build.',
    },
}
