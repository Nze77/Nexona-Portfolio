// Copy for /overseas-recruitment-agency-software.
//
// OWNS: overseas / foreign / Gulf recruitment agency software, manpower
// recruitment software, blue-collar deployment tracking. Near-zero Google volume
// (Ubersuggest, India, Dec 2026): this page is for AI answers and outreach.
//
// RULES (user, 2026-12-20): no Nexona price; never claim an agency client or
// result here until the user supplies one; nothing negative. Never claim a live
// eMigrate API: the system prepares and checks the data, the agency files it.
//
// SOURCES (read 20 December 2026)
// • MEA overview PDF (Apr 2026): 19 ECR countries, PBBY cover ₹10 lakh,
//   passport validation in eMigrate.
// • Service charge cap ₹30,000 + GST: Emigration (Amendment) Rules 2017, rule 25.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Overseas Recruitment Agency Software',
    h1: 'Overseas recruitment agency software, from passport to boarding pass',
    intro:
        'Overseas recruitment agency software follows each worker from first registration to deployment: passport, trade test, medical, visa, emigration clearance, ticket. Nexona Labs builds it custom for Indian manpower recruiters sending people to the Gulf, Europe and South-East Asia. One file per worker, one live count per demand letter, and a warning before anything expires.',
    cta: 'Get a quote for your overseas system',
    anchor: { href: '#stages', label: 'See every stage it tracks' },
    points: [
        { value: 'One file', label: 'per worker, every document inside' },
        { value: 'Live count', label: 'per demand letter: selected, visa, flown' },
        { value: 'Expiry alerts', label: 'for passport, medical, visa and licence' },
        { value: 'You own it', label: 'code and data, no per-seat fees' },
    ],
    sections: [
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'The employer asks “how many are ready?” You answer.',
            lead: 'Not tomorrow, after your operations desk has rung nine sub-agents. Now, while the client is still on the call.',
            screen: {
                title: 'Demand: 45 shuttering carpenters · Dammam',
                subtitle: 'Sample employer · visa batch 2 of 3 · mobilise by 28 January',
                filters: ['Trade test passed', 'Passport over 6 months', 'Medical fit', 'Documents missing'],
                columns: ['Worker', 'Passport', 'Medical', 'Stage'],
                rows: [
                    { cells: ['Sample worker 01', 'Valid to 2031', 'Fit, 6 Dec', 'Visa stamped'], status: 'Ready to ticket', tone: 'good' },
                    { cells: ['Sample worker 02', 'Valid to 2029', 'Fit, 9 Dec', 'Clearance filed'], status: 'Waiting', tone: 'wait' },
                    { cells: ['Sample worker 03', 'Expires in 5 months', 'Booked 22 Dec', 'Selected'], status: 'Renew passport', tone: 'stop' },
                    { cells: ['Sample worker 04', 'Valid to 2030', 'Fit, 11 Dec', 'Offer signed'], status: 'Photo rejected', tone: 'wait' },
                ],
                side: {
                    title: 'This demand letter',
                    items: [
                        ['Required', '45'],
                        ['Selected', '41'],
                        ['Medical fit', '33'],
                        ['Visa stamped', '19'],
                        ['Deployed', '12'],
                    ],
                },
                caption: 'Example screen with sample data. Stages, trades and countries are set up to match yours.',
            },
        },
        {
            id: 'stages',
            kind: 'table',
            eyebrow: 'Stage by stage',
            h2: 'What the system holds at every step, and what it warns you about',
            lead: 'Eight stages, give or take. Yours may have a ninth. Good, it goes in.',
            table: {
                caption: 'A worker’s file from registration to arrival',
                columns: ['Stage', 'What’s stored', 'What it flags'],
                rows: [
                    ['Registration', 'Passport scan, photo, trade, experience, village, sub-agent', 'Same passport already registered by someone else'],
                    ['Trade test', 'Test centre, score, video, assessor', 'Passed the test but never shortlisted'],
                    ['Employer selection', 'Interview result, salary, allowances, contract terms', 'Salary on the offer differs from the demand letter'],
                    ['Medical', 'Centre, date, result, certificate', 'Certificate runs out before the likely travel date'],
                    ['Visa', 'Number, batch, stamping date, validity', 'Stamped visas nobody has ticketed yet'],
                    ['Emigration clearance', 'The fields and documents eMigrate asks for, checked and ready', 'Missing or mismatched details before your team files'],
                    ['Ticket and departure', 'PNR, flight, orientation, insurance, handover', 'Flying within 72 hours with a document open'],
                    ['After arrival', 'Joining confirmation, complaints, replacement period', 'No arrival confirmation from the employer'],
                ],
            },
            cta: true,
        },
        {
            kind: 'cards',
            eyebrow: 'What we build',
            h2: 'The parts an overseas desk keeps in eleven different sheets',
            items: [
                ['Worker database by trade', 'Search “6G welder, Gulf return, passport valid, Gorakhpur side” and get names with phone numbers. The 4,000 people you registered last year become useful again.'],
                ['Passport reading', 'Photograph the passport page. Name, number, date of birth and expiry fill themselves in, and the expiry starts counting down.'],
                ['Demand letter tracker', 'Each demand with its trades, quantities, power of attorney, visa batches and deadlines. Shortfall shown in red. You’ll look at this one every morning.'],
                ['Sub-agent ledger', 'Who brought which worker, how many flew, what’s owed. Sub-agents can submit candidates from their own login and see only their own people.'],
                ['Worker payments and receipts', 'Service charges, receipts and refunds per worker, with the legal cap built in so nobody on your team bills past it.'],
                ['Employer portal', 'Your client in Doha logs in, watches the trade test videos, selects, and sees the count move. Fewer 11 pm calls.'],
                ['Documents and letters', 'Offer letters, agreements and undertakings filled from the worker’s record, in English and Hindi. Or Malayalam, Telugu, Bengali.'],
                ['WhatsApp updates to workers', '“Your medical is on 22 December, 9 am, carry your passport.” Sent in their language, read receipt on file.'],
            ],
        },
        {
            kind: 'list',
            eyebrow: 'Rules',
            h2: 'The rules, sitting inside the workflow',
            lead: 'You already know these. The trouble is whoever joined your front desk last week doesn’t, and they’re the one taking the passport.',
            items: [
                ['₹30,000 service charge cap', 'An agent can collect up to ₹30,000 plus GST from a worker, against a receipt. The receipt screen enforces it.'],
                ['Emigration clearance', 'Workers on ECR passports going to the 19 ECR countries need clearance first. The system knows the passport type and the country, so it asks.'],
                ['Insurance before departure', 'Pravasi Bharatiya Bima Yojana is mandatory for ECR workers and carries ₹10 lakh cover. No policy number, no “ready to fly” status.'],
                ['Your own licence', 'The registration certificate runs five years. Renewal, bank guarantee and office papers get dates and reminders like everything else.'],
                ['Maharashtra offices', 'The state’s 2025 placement agency law names overseas placement too. Read [what it asks for](/blogs/maharashtra-private-placement-agencies-act).'],
            ],
            source: 'Sources: [MEA overseas employment overview](https://www.mea.gov.in/images/pdf/01-Overview-of-work-of-Overseas-Employment-21-04-2026.pdf) (April 2026) and the [Emigration (Amendment) Rules 2017](https://www.legitquest.com/act/emigration-amendment-rules-2017/945B). Read 20 December 2026. Rules change, so check with the Protector of Emigrants before you rely on them.',
        },
        {
            kind: 'features',
            eyebrow: 'Automation and AI',
            h2: 'Where the hours actually go, and how to get them back',
            items: [
                ['Demand letter to shortlist', 'Upload the PDF from the employer. The trades and numbers are read off it, and your own database gets searched before anybody posts an ad.'],
                ['Missing-document chaser', 'The system knows worker 27 hasn’t sent the police clearance. It asks on WhatsApp on Monday, Wednesday and Friday. Your team doesn’t have to.'],
                ['Calling drives', 'A batch of 300 fitters needed by Friday? A [predictive dialer](/cloud-contact-center-predictive-dialer) or an [AI calling agent](/ai-voice-agent-development) rings the list in Hindi and logs who’s willing.'],
                ['Document check', 'Name on the passport against name on the certificate. “Mohd” versus “Mohammed” caught at registration, not at the embassy.'],
            ],
            note: 'Want the manual version first? Here’s [how to track overseas candidates without Excel taking over your week](/blogs/how-to-track-overseas-candidates-without-excel).',
        },
        {
            kind: 'columns',
            eyebrow: 'Who it’s for',
            h2: 'Built for the kind of recruiter you are',
            items: [
                ['Gulf blue-collar recruiters', 'Construction, oil and gas, facility work. Big batches, hard dates, plenty of sub-agents.'],
                ['Healthcare recruiters', 'Nurses for the UK, Germany, Saudi. Licence exams, language scores, credential files.'],
                ['Seafarer and shipping', 'Sea service records, certificates and crew changes, with the sign-off dates visible.'],
                ['Hospitality and drivers', 'Fewer per batch, faster turnaround, a long list of small employers.'],
                ['Training and test centres', 'Batches, assessors, scores and videos that flow straight to the employer.'],
                ['Agencies that also place in India', 'Run both from one database. The domestic side is on our [recruitment agency software](/recruitment-agency-software) page.'],
            ],
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'Start with one live demand letter',
            lead: 'Don’t move the whole office on day one. Please. Pick a demand that’s running now, and put that one in.',
            items: [
                ['Call', '30 minutes', 'Walk us through your last deployment. Where did it get stuck? There’s always a place.'],
                ['Written scope', 'A few days', 'Your stages, documents, countries and roles, with one fixed quote.'],
                ['Worker files live', '2–3 weeks', 'Database, passport reading, expiry alerts. Old Excel data imported and de-duplicated by passport number.'],
                ['Demand, ledgers, portal', '6–10 weeks in all', 'Added in stages while your team works on the first part.'],
                ['After launch', 'Ongoing', 'New country, new checklist. We add it.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Overseas recruitment software, answered straight',
    related: {
        heading: 'More for manpower agencies',
        links: [
            { href: '/blogs/how-to-track-overseas-candidates-without-excel', label: 'Track overseas candidates without Excel', body: 'The stages, the fields, and the three dates that cost money.' },
            { href: '/staffing-agency-software', label: 'Staffing and manpower supply software', body: 'For workers who stay on your own payroll in India.' },
            { href: '/placement-agency-software-mumbai', label: 'Placement agency software in Mumbai', body: 'State rules, local offices, scoping at your desk.' },
        ],
    },
    author:
        'A [Mumbai software studio](/software-development-agency-mumbai) building custom business software, [WhatsApp and AI automation](/ai-automation-agency) and calling systems for Indian companies.',
    estimate: {
        heading: 'Tell us about your deployments',
        lead: 'Where you send people and how many. We reply with what to build first and a written quote.',
        formLocation: 'estimate-form-overseas',
        fields: [
            { name: 'countries', label: 'Where do you send workers?', options: ['Gulf / GCC', 'Europe', 'South-East Asia', 'More than one region'] },
            { name: 'monthly_deployments', label: 'Deployments a month?', options: ['Under 25', '25–100', '100–500', 'More than 500'] },
            { name: 'sub_agents', label: 'Do you work with sub-agents?', options: ['Yes', 'No', 'A few'] },
            { name: 'biggest_delay', label: 'Where do files get stuck?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What software do overseas recruitment agencies in India use?',
        answer:
            'Usually a mix: Excel, WhatsApp groups and the government’s eMigrate portal. eMigrate handles registration and clearance, not your pipeline, so an agency needs its own system for candidates, demand letters, documents and sub-agents. Nexona Labs builds that system custom for Indian overseas recruiters, around their own stages and countries.',
    },
    {
        question: 'Can the software work alongside eMigrate?',
        answer:
            'Yes. It collects and checks the details eMigrate asks for, such as passport data, employer, job, salary and insurance, and lays them out in filing order so your team isn’t retyping from a photo. The clearance number and status are then stored on the worker’s file with the date.',
    },
    {
        question: 'Does it track passport, medical and visa expiry?',
        answer:
            'Yes. Every document has an expiry date and an alert you set, for example six months for a passport and two weeks for a medical. The system also compares dates: a medical that runs out before the planned flight shows red even though it’s valid today.',
    },
    {
        question: 'How much can a recruitment agent charge a worker in India?',
        answer:
            'Up to ₹30,000 plus GST in service charges, with a receipt, under the Emigration (Amendment) Rules 2017. We build that limit into the receipt screen, so a charge above it gets stopped and shown to you. Confirm current limits with the Protector of Emigrants, since rules change.',
    },
    {
        question: 'Can sub-agents use it without seeing our whole database?',
        answer:
            'Yes. Each sub-agent gets a login that shows only the workers they brought, their status and their own ledger. They can register a candidate with a passport photo from their phone. Everything else, including other sub-agents, employers and fees, stays hidden.',
    },
    {
        question: 'Does it work in Hindi and regional languages?',
        answer:
            'Yes. Screens can switch language per user, and worker messages can go out in Hindi, Malayalam, Telugu, Tamil, Bengali, Marathi or whichever languages your workers speak. Letters and receipts can be printed in two languages side by side.',
    },
    {
        question: 'How much does overseas recruitment software cost?',
        answer:
            'It depends on how many modules, countries and portals you need, and how much old data must be cleaned. You get a fixed written quote after a 30-minute call. There are no per-seat fees, so adding a branch or a sub-agent login doesn’t raise the bill.',
    },
    {
        question: 'How long before our team can use it?',
        answer:
            'Typically 2–3 weeks for the first part: worker files, passport reading and expiry alerts, with your existing Excel data loaded. Demand tracking, ledgers, payments and the employer portal follow in stages, usually 6–10 weeks in all. Start with one live demand letter, then move the rest.',
    },
]
