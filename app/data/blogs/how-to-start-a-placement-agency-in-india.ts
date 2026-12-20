import type { BlogPost } from './types'

// Owns: how to start placement agency (210/mo IN), how to start a placement /
// recruitment agency in India (90 / 90), how to start consultancy business (480,
// secondary). Ubersuggest, Dec 2026. Feeds /recruitment-agency-software.
// No Nexona price (user, 2026-12-20).
//
// SOURCES (20 December 2026): GST ₹20 lakh / ₹10 lakh threshold, razorpay.com;
// overseas RC fee ₹25,000 and ₹50 lakh bank guarantee, MEA Citizen Charter and
// mea.gov.in; Delhi Order 2014, legitquest.com; Maharashtra Act XXIV of 2025.
// Fee and replacement ranges are deliberately NOT quoted: no source was found.

export const POST: BlogPost = {
    slug: 'how-to-start-a-placement-agency-in-india',
    title: 'How to Start a Placement Agency in India: Steps, Papers and First Clients',
    metaTitle: 'How to Start a Placement Agency in India (2026 Guide)',
    description:
        'How to start a placement agency in India: pick a niche, register, check your state’s licence rules, set fees and replacement terms, then win the first clients.',
    excerpt:
        'A step-by-step guide to starting a placement or recruitment agency in India: niche, registrations, state licences, fee terms, the first ten clients and the records to keep from day one.',
    category: 'Recruitment',
    published: '2026-12-20',
    readingMinutes: 8,
    keywords: [
        'how to start a placement agency in India',
        'how to start placement agency',
        'how to start a recruitment agency in India',
        'how to start a recruitment agency',
        'how to start manpower agency in India',
        'how to start consultancy business',
        'placement agency registration',
        'placement consultancy documents required',
    ],
    relatedServices: [
        { label: 'Recruitment Agency Software', href: '/recruitment-agency-software' },
        { label: 'Staffing Agency Software', href: '/staffing-agency-software' },
        { label: 'Maid Agency Software', href: '/maid-agency-software' },
        { label: 'Placement Agency Software Mumbai', href: '/placement-agency-software-mumbai' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: 'Pick one niche. Register the business (proprietorship, LLP or company), get PAN, a bank account and your state’s shop registration. Check whether your state licenses placement agencies: Maharashtra, Delhi and Chhattisgarh have their own rules. Register for GST when you cross ₹20 lakh a year. Write your fee and replacement terms on one page. Then call employers, not candidates. Sending workers abroad needs a separate central licence.',
        },
        { type: 'h2', text: 'Step 1: Which kind of agency are you starting?' },
        {
            type: 'p',
            text: 'This decides your papers, your cash flow and how you’ll spend your mornings. Four businesses get called “placement agency” and they’re barely related.',
        },
        {
            type: 'table',
            caption: 'Four agency models',
            columns: ['Model', 'How you earn', 'What’s hard about it'],
            rows: [
                ['Placement or recruitment', 'One fee when someone joins', 'You work for weeks before the first rupee'],
                ['Manpower or staffing', 'Monthly service charge per worker', 'You pay wages before the client pays you'],
                ['Maid, nanny, nurse, driver', 'Fee per placement, or commission', 'Replacements and trust'],
                ['Overseas recruitment', 'Service charge, fees from employers', 'Central licence and a large bank guarantee'],
            ],
        },
        {
            type: 'p',
            text: 'Starting alone with little money? The first one. A manpower agency with 40 workers needs roughly a month of wages in hand before the first client payment arrives — more like two, if the client is slow, and one of them will be.',
        },
        { type: 'h2', text: 'Step 2: Pick a niche small enough to own' },
        {
            type: 'p',
            text: '“All types of jobs” means no employer remembers you. Accountants for Bhiwandi warehouses. Dental nurses in Pune. Tally operators on the Western line. Narrow feels risky, and then in month three you notice you’re filling a role from people you already spoke to in month one.',
        },
        { type: 'h2', text: 'Step 3: What registrations does a placement agency need?' },
        {
            type: 'table',
            caption: 'Papers, in the order you’ll want them',
            columns: ['Registration', 'Who needs it'],
            rows: [
                ['Business entity: proprietorship, partnership, LLP or private limited', 'Everyone. Bigger clients prefer an LLP or company'],
                ['PAN and current account', 'Everyone'],
                ['Shops and Establishments registration', 'Everyone with an office. It’s a state process'],
                ['Udyam (MSME)', 'Optional, free, helps with late payers'],
                ['GST', 'When yearly turnover crosses ₹20 lakh for services, ₹10 lakh in special category states'],
                ['State placement agency licence', 'Depends on the state. See the next step'],
                ['EPF, ESI and labour licence', 'If workers are on your own payroll and you cross the limits'],
                ['Recruiting Agent certificate from the MEA', 'Only if you send workers abroad'],
            ],
        },
        {
            type: 'p',
            text: 'GST limits: [Razorpay’s state-wise guide](https://razorpay.com/learn/gst-registration-limits/). Some clients won’t sign you without a GST number even when you’re below the limit. Ask before you lose one over it.',
        },
        { type: 'h2', text: 'Step 4: Does your state need a placement agency licence?' },
        {
            type: 'p',
            text: 'Placement agencies are regulated state by state. There’s no single national licence for placing people in jobs within India. Some states have their own law, and Maharashtra joined them in 2025.',
        },
        {
            type: 'ul',
            items: [
                '**Maharashtra:** the Private Placement Agencies (Regulation) Act, 2025 requires a five-year certificate once it’s in force. We’ve [explained it section by section](/blogs/maharashtra-private-placement-agencies-act).',
                '**Delhi:** the [2014 Order](https://www.legitquest.com/act/delhi-private-placement-agencies-regulation-order-2014/CC91) licenses agencies that place domestic workers.',
                '**Chhattisgarh:** an Act from 2013, with rules from 2014.',
                '**Anywhere else:** ask the local labour office one question — “is there a separate registration for placement agencies?” — and get the answer in writing.',
            ],
        },
        { type: 'h3', text: 'Sending people abroad?' },
        {
            type: 'p',
            text: 'You need a Recruiting Agent registration under the Emigration Act, 1983. The [Ministry of External Affairs charter](https://www.mea.gov.in/Images/attach/5_Citizen_Charter.pdf) lists a ₹50 lakh bank guarantee and the process starts on eMigrate. Check the portal for today’s fees. Don’t start here unless you know the trade already.',
        },
        {
            type: 'cta',
            heading: 'Starting this year?',
            text: 'Tell us your niche. We’ll sketch the smallest system you need for the first 500 candidates, so you don’t rebuild it at 5,000.',
            buttonLabel: 'Plan my setup',
        },
        { type: 'h2', text: 'Step 5: Write your terms on one page' },
        {
            type: 'p',
            text: 'Before the first call. Because the first client will ask “what are your charges?” and if you say “we can discuss” you’ve already given a discount.',
        },
        {
            type: 'ul',
            items: [
                '**Fee:** a percentage of yearly salary, or a fixed amount per role. State whether it’s on fixed pay or full CTC.',
                '**When it’s due:** on joining, or a set number of days after.',
                '**Replacement:** how long, how many times, and what voids it. Client changed the job? That isn’t a replacement.',
                '**Ownership:** if they hire your candidate within a set period, for any role, the fee applies.',
                '**GST:** extra. Write the word “extra”.',
            ],
        },
        {
            type: 'p',
            text: 'Supplying workers every month instead? Then the document you need is a rate sheet with PF and ESI. Here’s a [free manpower quotation format](/blogs/manpower-supply-quotation-format).',
        },
        { type: 'h2', text: 'Step 6: How do you get the first clients?' },
        {
            type: 'p',
            text: 'Employers first. New agencies collect CVs for two months and then look for someone to send them to. Backwards.',
        },
        {
            type: 'ol',
            items: [
                'List 100 companies within your niche and an hour of your office.',
                'Look at who’s advertising the same role for the third week. They’re tired. Call those first.',
                'Offer one role, one week, three profiles. Not a “partnership”.',
                'Send the three profiles with a line each on why. Not the CVs alone.',
                'After the first joining, ask for the next role the same day, while they like you.',
            ],
        },
        { type: 'h2', text: 'Step 7: Keep records from candidate number one' },
        {
            type: 'p',
            text: 'Your candidate list is the only asset this business builds. Everything else is phone calls. So start clean, even in a sheet: our [free recruitment tracker](/blogs/recruitment-tracker-excel) has job orders, follow-ups and replacement dates set up.',
        },
        {
            type: 'p',
            text: 'Take consent when you take the CV. India’s data protection law brings its main duties in on 13 May 2027, and it’s easier to ask each candidate now than to go back to 3,000 of them later.',
        },
        {
            type: 'p',
            text: 'When the sheet starts slowing you down — it will, somewhere around the second recruiter — that’s when [recruitment agency software](/recruitment-agency-software) earns its place. Placing maids, nannies or drivers, look at [maid agency software](/maid-agency-software). Workers on your payroll, [staffing agency software](/staffing-agency-software).',
        },
        { type: 'h2', text: 'What goes wrong in the first year?' },
        {
            type: 'ul',
            items: [
                'No written replacement terms, and a client who remembers them differently.',
                'One client is 80% of the income. Then they get a new HR head.',
                'Invoices raised “this weekend”.',
                'Every contact on one founder’s phone. Phones fall into things.',
                'Saying yes to a role you can’t fill, in a trade you don’t know.',
            ],
        },
    ],
    faq: [
        {
            question: 'Is a licence required to start a placement agency in India?',
            answer:
                'It depends on the state. There’s no single national licence for domestic placement. Maharashtra passed its own Act in 2025, Delhi licenses agencies placing domestic workers, and Chhattisgarh has an Act from 2013. Recruiting for jobs abroad always needs central registration under the Emigration Act, 1983.',
        },
        {
            question: 'What documents are required for a placement consultancy?',
            answer:
                'Identity and address proof of the owners, PAN, business registration (proprietorship, LLP or company papers), office address proof with rent agreement, Shops and Establishments registration and a current account. Add GST when turnover crosses ₹20 lakh for services, and a state placement licence where your state has one.',
        },
        {
            question: 'Can I start a recruitment agency from home?',
            answer:
                'Often, yes, for white-collar placement, since most of the work is calls and interviews online. Check your state’s shop registration rules and your housing society’s. Where a state licences placement agencies, an office address, signboard or inspection may be part of it, as in Maharashtra’s 2025 Act.',
        },
        {
            question: 'Is GST required for a placement agency?',
            answer:
                'Registration is needed once yearly service turnover crosses ₹20 lakh, or ₹10 lakh in special category states. Agencies register earlier when corporate clients ask for a GST invoice. Once registered, GST is added to your placement fee. Confirm the rate and rules for your case with a chartered accountant.',
        },
        {
            question: 'How do placement agencies earn money?',
            answer:
                'Placement agencies charge the employer a fee when a candidate joins, usually a percentage of yearly salary or a fixed amount. Manpower agencies keep workers on their own payroll and add a monthly service charge. Domestic help agencies take a placement fee or a commission on salary.',
        },
        {
            question: 'What software does a new placement agency need?',
            answer:
                'At the start, a tracker with candidates, job orders, follow-up dates and replacement dates is enough. Once you have a second recruiter or a few hundred CVs, you need a searchable database with CV parsing and WhatsApp reminders. Nexona Labs builds that custom, one module at a time, with no per-seat fees.',
        },
    ],
    cta: {
        heading: 'Build it right the first time',
        text: 'On a free 30-minute call we’ll look at your niche and tell you what to run in Excel, what to automate, and when to switch.',
    },
}
