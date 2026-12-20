import type { BlogPost } from './types'

// AI-answer post: "how do I track overseas recruitment candidates without
// Excel". Near-zero Google volume (Ubersuggest, Dec 2026). Feeds
// /overseas-recruitment-agency-software. No Nexona price (user, 2026-12-20).
//
// SOURCES (read 20 December 2026): MEA overview PDF, April 2026 (ECR countries,
// PBBY, POE offices); Emigration (Amendment) Rules 2017, rule 25 (₹30,000 cap).

const MEA = 'https://www.mea.gov.in/images/pdf/01-Overview-of-work-of-Overseas-Employment-21-04-2026.pdf'

export const POST: BlogPost = {
    slug: 'how-to-track-overseas-candidates-without-excel',
    title: 'How to Track Overseas Recruitment Candidates Without Excel',
    metaTitle: 'Track Overseas Recruitment Candidates Without Excel',
    description:
        'How Indian overseas recruiters can track candidates from registration to deployment without Excel: the stages, fields, expiry dates and alerts to set.',
    excerpt:
        'The eight stages, the fields for each worker and the three expiry dates that cost overseas recruiters money, plus how to move off Excel one demand letter at a time.',
    category: 'Overseas Recruitment',
    published: '2026-12-20',
    readingMinutes: 6,
    keywords: [
        'track overseas recruitment candidates',
        'overseas candidate tracking',
        'overseas recruitment process steps',
        'Gulf recruitment tracking software',
        'passport expiry tracking for recruitment agency',
        'demand letter tracking',
        'manpower deployment tracker',
    ],
    relatedServices: [
        { label: 'Overseas Recruitment Agency Software', href: '/overseas-recruitment-agency-software' },
        { label: 'Recruitment Agency Software', href: '/recruitment-agency-software' },
        { label: 'Calling Software', href: '/cloud-contact-center-predictive-dialer' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: 'Give every worker one record, keyed on the passport number, and move that record through eight stages: registered, trade tested, selected, medical, visa, emigration clearance, ticketed, deployed. Store the expiry of the passport, the medical and the visa as dates, and compare each one with the planned flight. Link every worker to a demand letter, so the shortfall counts itself. A shared database does this. Excel can hold the list, but it can’t warn anyone.',
        },
        { type: 'h2', text: 'Why does Excel break for overseas recruitment?' },
        {
            type: 'p',
            text: 'Because one worker isn’t one row. It’s a passport, a trade test video, two medical dates, a visa batch, a sub-agent, a receipt, and a cousin’s phone number since his own is switched off at the site. Spread that over four people’s sheets and the same worker exists three times with three spellings.',
        },
        {
            type: 'ul',
            items: [
                'Sheets don’t know today’s date matters. Nobody gets told a medical is running out.',
                'Passport scans live in WhatsApp. The row says “received”. Received where?',
                'The demand letter says 45. Your sheet says 41 selected. Four of those took another agent’s offer on Friday.',
                'Your operations person is on leave and the colour coding was theirs.',
            ],
        },
        { type: 'h2', text: 'What are the stages of overseas recruitment?' },
        {
            type: 'table',
            caption: 'Eight stages, and the one thing to check before moving on',
            columns: ['Stage', 'Don’t move forward until'],
            rows: [
                ['1. Registered', 'Passport scan is readable and the number isn’t already in your list'],
                ['2. Trade tested', 'Score and video are attached'],
                ['3. Selected', 'Salary on the offer matches the demand letter'],
                ['4. Medical', 'Result is in, with its expiry date'],
                ['5. Visa', 'Name and passport number on the visa match, letter by letter'],
                ['6. Emigration clearance', 'Every field eMigrate asks for is filled and checked'],
                ['7. Ticketed', 'Passport, medical and visa are all valid on the flight date'],
                ['8. Deployed', 'The employer confirms arrival, in writing'],
            ],
        },
        {
            type: 'p',
            text: 'Yours may have an attestation step, or a language test for Germany. Add it. What matters is that a worker sits in exactly one stage and everybody uses the same names for them.',
        },
        { type: 'h2', text: 'Which three dates cost the most money?' },
        {
            type: 'ol',
            items: [
                '**Passport expiry.** Check it at registration and again at visa. Employers and embassies usually want a long stretch left, so set your own alert well ahead.',
                '**Medical validity.** The one that gets you. The visa slips two weeks, the medical runs out, and the worker does it again at somebody’s cost.',
                '**Visa validity.** A stamped visa with no ticket is a countdown. Sort by this column every Monday.',
            ],
        },
        {
            type: 'p',
            text: 'Comparing a date with today isn’t enough. Compare it with the planned flight. A medical valid till 20 January looks fine on 5 January, and useless for a flight on the 24th.',
        },
        {
            type: 'cta',
            heading: 'Have a demand letter running right now?',
            text: 'We’ll show you what it would look like as a live tracker, with your stages and your documents.',
            buttonLabel: 'Show me',
        },
        { type: 'h2', text: 'What should each worker’s record hold?' },
        {
            type: 'table',
            caption: 'Fields worth keeping',
            columns: ['Group', 'Fields'],
            rows: [
                ['Identity', 'Passport number, name as printed, date of birth, issue and expiry dates, ECR or not'],
                ['Contact', 'Own number, family number, village, language'],
                ['Work', 'Trade, years, Gulf return or fresh, test score, video'],
                ['Source', 'Sub-agent, date, agreed commission'],
                ['Job', 'Demand letter, employer, salary, allowances, contract length'],
                ['Documents', 'Medical, police clearance, certificates, insurance, each with a date'],
                ['Money', 'Service charge, receipts, refunds'],
            ],
        },
        {
            type: 'p',
            text: 'Two of these have rules behind them. An agent can take up to ₹30,000 plus GST from a worker, with a receipt ([2017 rules](https://www.legitquest.com/act/emigration-amendment-rules-2017/945B)). And ECR workers need emigration clearance and Pravasi Bharatiya Bima Yojana insurance before they fly ([MEA overview](' + MEA + ')). So “ECR or not” isn’t a nice-to-have column. It decides the path.',
        },
        { type: 'h2', text: 'How do you move off Excel without stopping work?' },
        {
            type: 'ol',
            items: [
                'Take **one** live demand letter. Not the archive.',
                'Clean that list by passport number. Expect duplicates. You’ll be a bit annoyed.',
                'Upload the scans next to each worker, so the WhatsApp hunt ends for this batch.',
                'Set the three expiry alerts.',
                'Run it to deployment. Fix the stage names that didn’t fit.',
                'Move the next demand. Then the old database, trade by trade.',
            ],
        },
        { type: 'h2', text: 'What can be automated once it’s in a database?' },
        {
            type: 'ul',
            items: [
                'Reading the passport from a photo, so nobody types M8842317 as M8842371',
                'Asking workers for missing documents on WhatsApp, in Hindi or Malayalam',
                'A status link for the employer, so they stop calling at 11 pm',
                'Ringing 300 fitters for a new demand with [calling software](/cloud-contact-center-predictive-dialer)',
                'Sub-agent ledgers that add themselves up',
            ],
        },
        {
            type: 'p',
            text: 'We build all of that as [overseas recruitment agency software](/overseas-recruitment-agency-software), around your own stages. Based in Maharashtra? The state’s [2025 placement agency Act](/blogs/maharashtra-private-placement-agencies-act) covers overseas placement and asks for its own register.',
        },
    ],
    faq: [
        {
            question: 'How can a recruitment agency track overseas candidates?',
            answer:
                'Use one database record per worker, keyed on passport number, with a stage, a linked demand letter and expiry dates for passport, medical and visa. Set alerts against the planned flight date. Attach every document to the record. A shared system lets operations, sub-agents and the employer see the same status.',
        },
        {
            question: 'What is the process of overseas recruitment from India?',
            answer:
                'Demand letter from the employer, candidate registration, trade test or interview, selection, medical, visa, emigration clearance through eMigrate where it applies, insurance, ticketing and departure. The recruiting agent must be registered with the Ministry of External Affairs under the Emigration Act, 1983.',
        },
        {
            question: 'Does eMigrate track my candidates for me?',
            answer:
                'eMigrate is the government system for agent registration, job approvals and emigration clearance. It doesn’t run your sourcing, trade tests, sub-agents, medicals or collections. Agencies keep those in their own system and file the checked details on eMigrate when the worker reaches that stage.',
        },
        {
            question: 'What is the best alternative to Excel for manpower deployment?',
            answer:
                'A database with stages, documents, expiry alerts and a live count per demand letter. Nexona Labs builds this custom for Indian overseas recruiters, with passport reading, WhatsApp updates and sub-agent logins. Your Excel data is imported and cleaned by passport number, and you own the system.',
        },
    ],
    cta: {
        heading: 'Put one demand letter on a live board',
        text: 'Bring one running demand to a free 30-minute call. We’ll map the stages with you and send a written scope.',
    },
}
