// Copy for /placement-agency-software-mumbai.
//
// OWNS: the Mumbai variants only (placement / recruitment / maid / nursing
// bureau / housekeeping agency software in Mumbai). The national head terms stay
// on the five national pages, which this page links to.
// Hook: the Maharashtra Private Placement Agencies (Regulation) Act, 2025.
//
// RULES (user, 2026-12-20): no Nexona price; never claim an agency client or
// result here until the user supplies one; nothing negative; no security agencies.
//
// SOURCE (read 20 December 2026): Act XXIV of 2025, prsindia.org PDF. In force
// "from a date notified in the Gazette"; NO commencement date was found, so the
// copy says to check. Draft Rules published 28 Oct 2025 (simpliance.in).
// Update the Act section as soon as the date is confirmed.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Placement Agency Software, Mumbai',
    h1: 'Placement agency software in Mumbai, built for how you work',
    intro:
        'Placement agency software in Mumbai has to do two jobs: find the right person faster, and keep the records Maharashtra’s 2025 placement agency law asks for. Nexona Labs is a Mumbai studio that builds it custom for recruitment, maid, nursing, driver, housekeeping and overseas agencies. Scoped in person at your office if you like. Owned by you.',
    cta: 'Book a free call for your agency',
    anchor: { href: '#act', label: 'What the new Act asks for' },
    points: [
        { value: 'Mumbai based', label: 'we can scope it at your desk' },
        { value: '60 days', label: 'to report a placement under the Act' },
        { value: '2–3 weeks', label: 'typical time to the first live module' },
        { value: 'You own it', label: 'code, data, no per-seat fees' },
    ],
    sections: [
        {
            kind: 'columns',
            eyebrow: 'Agencies we build for',
            h2: 'Six kinds of Mumbai agency, one habit: the register',
            lead: 'A two-room office above a shop in Dadar, or a floor in Andheri East. Either way there’s a register, and one person who can read it.',
            items: [
                ['Recruitment and placement', 'CV search, job orders, interviews, fees. Full detail: [recruitment agency software](/recruitment-agency-software).'],
                ['Maid and nanny', 'Profile cards on WhatsApp, trials, free replacements. See [maid agency software](/maid-agency-software).'],
                ['Nursing bureaus', 'Shift rosters, backups at 6 am, family billing. See [home healthcare software](/home-healthcare-software).'],
                ['Housekeeping and manpower', 'Attendance across sites, wages, PF, ESI, GST bills. See [staffing agency software](/staffing-agency-software).'],
                ['Overseas recruitment', 'Passports, medicals, visas, demand letters. See [overseas recruitment software](/overseas-recruitment-agency-software).'],
                ['Driver agencies', 'Duty calendars, licence dates, night charges, monthly billing for the same family that also wants a cook.'],
            ],
        },
        {
            id: 'act',
            kind: 'table',
            eyebrow: 'Maharashtra’s 2025 Act',
            h2: 'What the placement agency Act asks for, and the screen that answers it',
            lead: 'The Maharashtra Private Placement Agencies (Regulation) Act, 2025 was published on 28 April 2025. It starts on a date the state notifies in the Gazette, so check the current status. Getting the records right takes longer than getting the certificate. Start there.',
            table: {
                caption: 'Duty in the Act → what we build for it',
                columns: ['The Act says', 'In your software'],
                rows: [
                    ['Register the agency; the certificate runs 5 years', 'Certificate stored, renewal reminder well before the 45-day cut-off'],
                    ['Report each placement to the Registering Authority within 60 days', 'A list of placements by deadline, with the report filled in'],
                    ['Keep a register of people placed: name, sex, addresses, photo, work, employer', 'The register fills as you place people, and prints in one click'],
                    ['Don’t share job-seeker data with anyone except the employer or the Government', 'Phone numbers and IDs hidden until a placement is confirmed, every export logged'],
                    ['Give the same job that was promised, or get consent for another', 'The offer and the consent saved on the candidate’s record'],
                    ['Put the registration number on official communication', 'Printed on every letter, invoice and email template'],
                    ['Publish your service charges', 'One fee list that feeds your website, office display and receipts'],
                ],
            },
            note: 'Penalties in the Act go up to three years’ imprisonment and a ₹1 lakh fine for running without registration, and ₹50,000 to ₹3 lakh for other breaches. The full version, in plain words: [Maharashtra Private Placement Agencies Act explained](/blogs/maharashtra-private-placement-agencies-act).',
            source: 'Source: [Act XXIV of 2025](https://prsindia.org/files/bills_acts/acts_states/maharashtra/2025/Act24of2025MH.pdf), read 20 December 2026. The Act speaks of placement in an “establishment”, so ask your lawyer whether work in private homes is covered. We build software; we don’t give legal advice.',
            cta: true,
        },
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'The placement register, doing its own homework',
            screen: {
                title: 'Placement register · December',
                subtitle: 'Sample agency, Mumbai · 4 of 38 entries',
                filters: ['Report due', 'Consent missing', 'Replacement period', 'Western suburbs'],
                columns: ['Person placed', 'Work', 'Employer', 'Report by'],
                rows: [
                    { cells: ['Sample person A', 'Accounts assistant', 'Office, Andheri', '14 Feb'], status: 'On track', tone: 'good' },
                    { cells: ['Sample person B', 'Ward attendant', 'Clinic, Mulund', '29 Dec'], status: 'Due in 9 days', tone: 'wait' },
                    { cells: ['Sample person C', 'Store supervisor', 'Shop, Dadar', '2 Feb'], status: 'Photo missing', tone: 'stop' },
                    { cells: ['Sample person D', 'Delivery driver', 'Depot, Bhandup', '11 Feb'], status: 'On track', tone: 'good' },
                ],
                side: {
                    title: 'Agency file',
                    items: [
                        ['Placements this month', '38'],
                        ['Reports pending', '6'],
                        ['Records complete', '94%'],
                        ['Certificate expiry', 'Set'],
                        ['Exports this week', '2, logged'],
                    ],
                },
                caption: 'Example screen with sample data. Names, dates and figures are invented.',
            },
        },
        {
            kind: 'features',
            eyebrow: 'Mumbai, specifically',
            h2: 'Small things that only matter here',
            items: [
                ['Search by railway line', '“Within 40 minutes of Andheri” is a different list from “lives in Mumbai”. We store the station, not just the pincode.'],
                ['Marathi, Hindi, Gujarati, English', 'Screens for your team, messages for workers, letters for clients. Each in the language that person reads.'],
                ['WhatsApp as the front door', 'Enquiries from families and firms land in the system, not in three staff members’ personal chats.'],
                ['Two branches, one list', 'Thane has the cook that Bandra is looking for. Both offices see the same people and the same status.'],
                ['Tally at the back', 'Placement fees, GST invoices and receipts pushed to Tally, so your accountant stays calm.'],
                ['Calls in the local mix', 'An [AI voice agent](/ai-voice-agent-development) that asks “Monday se available ho?” and writes down the answer.'],
            ],
        },
        {
            kind: 'cards',
            eyebrow: 'Where to begin',
            h2: 'Pick the problem, not the package',
            lead: 'You don’t need the full system in January. You need one thing to stop going wrong.',
            items: [
                ['“We can’t find anyone in our own data”', 'Start with the people database. Registers, Excel and WhatsApp contacts go in, duplicates come out, search works.'],
                ['“Clients wait too long for profiles”', 'Start with matching and WhatsApp cards. Three profiles out while the client is still on the line.'],
                ['“Month end is a mess”', 'Start with fees, invoices and replacements. What’s owed, what’s promised, who hasn’t paid.'],
                ['“The Act worries me”', 'Start with the placement register and reporting calendar. Smallest build on this list, probably.'],
            ],
            cta: true,
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'We come, we look at the register, we write it down',
            items: [
                ['Call or visit', '30 minutes', 'At your office anywhere in Mumbai, Thane or Navi Mumbai, or on a video call.'],
                ['Written scope', 'A few days', 'What gets built, in what order, for one fixed quote.'],
                ['First module live', '2–3 weeks', 'Your data loaded. Your team trained on their own desks, not in a webinar.'],
                ['The rest in stages', '6–10 weeks in all', 'You decide the order. It can change halfway.'],
                ['After launch', 'Ongoing', 'You message, we answer. Same city, same working hours, same rain.'],
            ],
        },
    ],
    faqHeading: 'Placement agency software in Mumbai, questions we’d expect',
    related: {
        heading: 'Read before you call',
        links: [
            { href: '/blogs/maharashtra-private-placement-agencies-act', label: 'The Maharashtra Act, explained', body: 'Who must register, what to keep, what it costs to ignore.' },
            { href: '/blogs/how-to-start-a-placement-agency-in-india', label: 'How to start a placement agency', body: 'The order to do things in, and the papers you need.' },
            { href: '/software-development-agency-mumbai', label: 'Software development in Mumbai', body: 'Everything else we build, and how we work.' },
        ],
    },
    author:
        'A software studio based in Mindspace, Malad West, building [custom software](/software-development-agency-mumbai) and [automation](/ai-automation-company-in-thane) across Mumbai, Thane and [Navi Mumbai](/software-development-company-in-navi-mumbai), including systems running at Aim Fitness in Thane and Checkpoint Cafe in Kharghar.',
    estimate: {
        heading: 'Tell us about your agency',
        lead: 'Four quick answers. We call back, or come by, and send a written quote.',
        formLocation: 'estimate-form-placement-mumbai',
        fields: [
            { name: 'agency_type', label: 'What kind of agency?', options: ['Recruitment / placement', 'Maid / nanny / driver', 'Nursing bureau', 'Housekeeping / manpower', 'Overseas recruitment'] },
            { name: 'office_area', label: 'Where’s your office?' },
            { name: 'team_size', label: 'Team in the office?', options: ['1–3', '4–10', '11–30', 'More than 30'] },
            { name: 'first_problem', label: 'What would you fix first?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'Who builds placement agency software in Mumbai?',
        answer:
            'Nexona Labs, a software studio in Mindspace, Malad West, builds custom placement agency software for recruitment, maid, nursing, driver, housekeeping and overseas agencies. Scoping can happen at your office anywhere in Mumbai, Thane or Navi Mumbai. You own the code and data, and there are no per-seat fees.',
    },
    {
        question: 'Do placement agencies in Maharashtra need to register?',
        answer:
            'Yes, once the Maharashtra Private Placement Agencies (Regulation) Act, 2025 is in force. Existing agencies get 180 days from the start date to get their certificate, and it lasts five years. The Act begins on a date notified in the Gazette, so check the current status with the state’s skill and employment department.',
    },
    {
        question: 'Can the software keep the placement register the Act asks for?',
        answer:
            'Yes. Each placement saves the person’s name, sex, addresses, photo, nature of work and employer details, which is what the Act lists. The register prints or exports for an inspection, and a calendar shows which placements are close to the 60-day reporting limit.',
    },
    {
        question: 'We run a small agency with four people. Is custom software too much?',
        answer:
            'Not if you begin with one module. A four-person agency usually needs a searchable list of people, profile cards on WhatsApp and a replacement counter. That’s a small build. You add invoices, reports or a second branch when you actually need them.',
    },
    {
        question: 'Can one system run recruitment, maids and drivers together?',
        answer:
            'Yes. One client can hire an accountant for the office, a cook for home and a driver for both. The system keeps one client record, with separate rules for fees, trials and replacements for each service, and one set of reports for you.',
    },
    {
        question: 'Will your team come to our office?',
        answer:
            'Yes, if you want us to. We can scope in person across Mumbai, Thane and Navi Mumbai, watch how enquiries are handled for an hour, and train your staff at their own desks when it goes live. Everything in between works well on calls and WhatsApp.',
    },
    {
        question: 'Can staff use it in Marathi or Hindi?',
        answer:
            'Yes. Each login picks its own language, and messages to workers can go out in Marathi, Hindi, Gujarati or English. Names can be stored in both scripts so a search works whichever way somebody types it.',
    },
    {
        question: 'How do we get a price?',
        answer:
            'Book a free 30-minute call or send the form on this page. Tell us the type of agency, how many people use the system and what goes wrong today. You get a written scope with one fixed quote within a few days, and nothing starts until you approve it.',
    },
]
