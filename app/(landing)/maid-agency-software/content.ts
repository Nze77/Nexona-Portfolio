// Copy for /maid-agency-software.
//
// OWNS: maid agency software, nanny agency software, maid service software,
// driver management software, plus the app cluster: home service app development,
// on-demand home services app, Urban Company-style app, cleaning business software.
// Nurses and patient attendants belong to /home-healthcare-software.
//
// RULES (user, 2026-12-20): no Nexona price; never claim an agency client or
// result here until the user supplies one; nothing negative.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Maid Agency Software',
    h1: 'Maid agency software for maids, nannies, cooks and drivers',
    intro:
        'Maid agency software keeps every worker’s profile, documents and availability in one place, so when a family calls you can send three good matches before they hang up. Nexona Labs builds it custom for Indian maid, nanny, cook and driver agencies: matching, trials, replacements, placement fees and salaries. Your rules, and you own all of it.',
    cta: 'Get a quote for your agency software',
    anchor: { href: '#app', label: 'Want a customer booking app instead?' },
    points: [
        { value: '3 profiles', label: 'sent on WhatsApp during the call' },
        { value: 'Replacements', label: 'counted from day one, not argued later' },
        { value: 'Verified', label: 'ID, police check and references on file' },
        { value: 'You own it', label: 'code, database and worker records' },
    ],
    sections: [
        {
            kind: 'list',
            eyebrow: 'A normal Tuesday',
            h2: 'One phone call, six things to remember',
            lead: 'A mother in Powai wants a nanny. Live-in, vegetarian household, infant experience, Hindi and a bit of English, start Monday. You know the right person. You think you know the right person. Her number’s changed.',
            items: [
                ['The register', 'Four hundred names, no way to ask it “who’s free?”.'],
                ['The photos', 'On three phones. Two belong to people who still work for you.'],
                ['The trial', 'It started Wednesday. Is it three days or a week? Depends who you ask.'],
                ['The replacement', '“You promised two free changes in six months.” Did you? Was that the second or the third?'],
                ['The fee', 'Half paid, half after the trial. The trial ended nine days ago.'],
                ['The salary complaint', 'She says ₹18,000 was agreed. The family says ₹16,000. Nobody wrote it down.'],
            ],
        },
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'Type what the family said. See who fits.',
            screen: {
                title: 'Enquiry: live-in nanny · Powai',
                subtitle: 'Sample family · infant, 7 months · start Monday',
                filters: ['Live-in', 'Infant experience', 'Cooks vegetarian', 'Hindi + English', 'Police verified'],
                columns: ['Worker', 'Experience', 'Expected', 'Free from'],
                rows: [
                    { cells: ['Sample nanny A', '6 yrs, 3 infants', '₹22,000', 'Now'], status: 'Sent to family', tone: 'good' },
                    { cells: ['Sample nanny B', '4 yrs, twins', '₹20,000', 'Saturday'], status: 'Sent to family', tone: 'good' },
                    { cells: ['Sample nanny C', '9 yrs, infants', '₹25,000', 'Now'], status: 'Police check pending', tone: 'wait' },
                    { cells: ['Sample nanny D', '5 yrs, toddlers', '₹21,000', '3 January'], status: 'On another trial', tone: 'stop' },
                ],
                side: {
                    title: 'This family',
                    items: [
                        ['Trial', '3 days'],
                        ['Free replacements', '2 in 6 months'],
                        ['Used', '0'],
                        ['Placement fee', 'Half on trial'],
                        ['Source', 'Instagram'],
                    ],
                },
                caption: 'Example screen with sample data. Salaries shown are made up, not market rates.',
            },
        },
        {
            id: 'modules',
            kind: 'cards',
            eyebrow: 'What we build',
            h2: 'Everything from the first call to the third replacement',
            items: [
                ['Worker profiles', 'Photo, video intro, skills, languages, dishes they cook, home area, expected salary, live-in or live-out. Shareable as one clean WhatsApp card.'],
                ['Matching', 'Enter what the family wants, get a ranked list. People who are placed, on trial or on leave stay out of it.'],
                ['Verification file', 'Aadhaar, police verification, references, previous employer calls. Each with a date, and a nudge when it’s due again.'],
                ['Trials and start dates', 'Trial length, feedback call on day two, decision on day three. Nothing drifts into week two unpaid.'],
                ['Replacement counter', 'What you promised, what’s been used, how long is left. Both sides see the same number. This ends more arguments than you’d think.'],
                ['Fees and salary', 'Placement fee, part payments, monthly commission, or salary passed through you. Payment links, receipts, reminders.'],
                ['Contracts', 'Hours, weekly off, duties, notice, salary. Filled from the record, signed on a phone, stored with both parties.'],
                ['Client history', 'This family has changed four maids since April. Handy to know before you promise a fifth.'],
            ],
            cta: true,
        },
        {
            kind: 'table',
            eyebrow: 'By type of agency',
            h2: 'Maids, nannies, drivers and cleaners don’t run the same way',
            table: {
                caption: 'What changes in the software',
                columns: ['Agency', 'How it earns', 'What the software has to be good at'],
                rows: [
                    ['Maid agency', 'One-time fee or monthly commission', 'Fast matching, replacements, salary disputes'],
                    ['Nanny and japa agency', 'Placement fee, fixed-day bookings', 'References, infant experience, back-to-back booking dates'],
                    ['Cook agency', 'Placement fee, or per party', 'Cuisine tags, trial meals, one-off events'],
                    ['Driver agency', 'Per trip, per day, per month', 'Licence expiry, night charges, duty slips, car types'],
                    ['Cleaning company', 'Per visit, per contract', 'Team scheduling, before and after photos, repeat visits'],
                    ['Elder-care helpers', 'Per shift', 'Rosters. See [home healthcare software](/home-healthcare-software)'],
                ],
            },
            note: 'Driver management software is a small build on its own: a duty calendar, licence dates, trip slips and a bill at month end. Some agencies start there.',
        },
        {
            kind: 'features',
            eyebrow: 'Automation',
            h2: 'Your phone rings less. On purpose.',
            items: [
                ['WhatsApp enquiry bot', 'It asks area, live-in or part-time, budget, start date. By the time you pick up, the family’s requirement is already a form.'],
                ['Availability check', 'Every Sunday at 11 am workers get one question: free this week? One tap. Your list is fresh on Monday.'],
                ['Worker registration by phone', 'A helper sends a voice note in Hindi or Marathi. It becomes a profile. Nobody types a word.'],
                ['Replacement alert', 'The family messages “she’s leaving”. Three free matches are on your screen with the replacement count beside them.'],
                ['Feedback calls', 'Day 2, day 15, day 60. Made by an [AI voice agent](/ai-voice-agent-development), summarised in two lines. Small problems surface before they become a replacement.'],
                ['Payment reminders', 'The awkward message, sent politely, by something that doesn’t feel awkward.'],
            ],
        },
        {
            id: 'app',
            kind: 'cards',
            eyebrow: 'Home service app development',
            h2: 'Want customers to book from an app? That’s a different build.',
            lead: 'Some agencies want the back office sorted. Others want an on-demand home services app, the Urban Company kind, with their own name on it. We’re a home service app development company too, so it can be both. Start with the back office, though. An app that takes 200 bookings into a paper register is a bad week.',
            items: [
                ['Customer app', 'Pick a service, see a slot, pay by UPI, track who’s coming. Android and iPhone, or a fast web app that opens from a WhatsApp link.'],
                ['Worker app', 'Jobs near me, accept, navigate, start with an OTP, upload a photo, see today’s earnings. Works in their language.'],
                ['Dispatch screen', 'Bookings on a map, automatic assignment by distance and skill, and a manual override. There’s always a customer who wants the same person as last time.'],
                ['Packages and subscriptions', '“Deep clean every quarter”, “cook for 26 days”. Recurring bookings, pauses and credits without a calculator.'],
            ],
            note: 'App store listings, notifications and payments are covered on our [mobile app development](/mobile-app-development-company-in-mumbai) page.',
            cta: true,
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'First the register, then everything else',
            items: [
                ['Call', '30 minutes', 'Read us three pages of your register. Seriously. The columns you invented are the software.'],
                ['Written scope', 'A few days', 'Screens, fee rules, replacement policy and a fixed quote.'],
                ['Profiles and matching', '2–3 weeks', 'Your workers imported, with photos. You start sending cards on WhatsApp.'],
                ['Trials, fees, automation', '6–10 weeks in all', 'Added in stages. A customer app is scoped separately.'],
                ['After launch', 'Ongoing', 'We tune the matching once we’ve seen which suggestions you actually send.'],
            ],
        },
    ],
    faqHeading: 'Maid and nanny agency software, asked and answered',
    related: {
        heading: 'Also useful',
        links: [
            { href: '/blogs/maid-and-nurse-agency-replacements', label: 'Handling replacements faster', body: 'A bench, a message and a rule everybody can see.' },
            { href: '/home-healthcare-software', label: 'Home healthcare software', body: 'Nurses, attendants and 24-hour shifts.' },
            { href: '/customer-retention-management-software', label: 'CRM and follow-up software', body: 'For families who enquired and went quiet.' },
        ],
    },
    author:
        'A [Mumbai software studio](/software-development-agency-mumbai) building custom business software, booking systems and [WhatsApp automation](/ai-automation-agency) for Indian companies, including the booking and billing system at Checkpoint Cafe in Kharghar.',
    estimate: {
        heading: 'Tell us who you place',
        lead: 'Four quick answers. We reply with what we’d build first and a written quote.',
        formLocation: 'estimate-form-maid',
        fields: [
            { name: 'workers_type', label: 'Who do you supply?', options: ['Maids', 'Nannies / japa', 'Cooks', 'Drivers', 'Cleaning teams', 'A mix'] },
            { name: 'worker_count', label: 'Workers on your list?', options: ['Under 100', '100–500', '500–2,000', 'More than 2,000'] },
            { name: 'need', label: 'What do you want built?', options: ['Back-office software', 'Customer booking app', 'Both', 'Not sure yet'] },
            { name: 'first_problem', label: 'What takes up most of your day?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is maid agency software?',
        answer:
            'It’s a system that holds your workers’ profiles and documents, matches them to what a family asks for, and tracks trials, replacements, fees and salaries. It replaces the register, the photo gallery and the WhatsApp search. Nexona Labs builds it custom for maid, nanny, cook and driver agencies in India.',
    },
    {
        question: 'Is there software for nanny agencies in India?',
        answer:
            'Yes, and it can be built around Indian practice: live-in and live-out, japa bookings with fixed dates, language and food preferences, police verification, trial days and a set number of free replacements. Nexona builds nanny agency software with those rules inside, plus WhatsApp profile cards you can send during the call.',
    },
    {
        question: 'How does the software handle free replacements?',
        answer:
            'You set the promise once, for example two replacements in six months. The system counts from the start date, records each change with the reason, and shows what’s left to your team and the family. When a request comes in, it suggests workers who are free and match the original requirement.',
    },
    {
        question: 'Can I send worker profiles on WhatsApp?',
        answer:
            'Yes. Each profile becomes a clean card with photo, experience, languages and skills, sent from your business number. Phone numbers and ID documents stay hidden. You can see which profiles a family opened, and the link can be switched off after the worker is placed.',
    },
    {
        question: 'Can you build an app like Urban Company for my business?',
        answer:
            'Yes. A home service app needs three parts: a customer app to book and pay, a worker app to accept jobs, and a dispatch screen for your team. We usually build the dispatch and worker side first, launch in one or two areas, and add services after that.',
    },
    {
        question: 'Do you build driver management software too?',
        answer:
            'Yes. It covers driver profiles, licence and badge expiry, duty calendars, per-trip and monthly billing, night and outstation charges, duty slips and month-end invoices. It can stand alone or sit in the same system as your maids and cooks, so one family has one record.',
    },
    {
        question: 'What does maid agency software cost?',
        answer:
            'It depends on the modules, whether you want a customer or worker app, and how much data comes across from registers and Excel. You get a fixed quote in writing after a 30-minute call. There’s no fee per worker or per login, so a longer list doesn’t mean a bigger bill.',
    },
    {
        question: 'My data is in a paper register. Can you still start?',
        answer:
            'Yes. Photograph the pages. We read them into a sheet, you check the names and numbers, and that becomes your first database. Then workers get a WhatsApp message to confirm their details and say whether they’re free, which cleans up old entries quickly.',
    },
]
