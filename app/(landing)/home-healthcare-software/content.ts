// Copy for /home-healthcare-software.
//
// OWNS: home healthcare software, home care software, home care agency /
// management software, nurse staffing software, nursing bureau software.
// Nurses, attendants, physios and caretakers sent to a patient's home.
// Maids, nannies, cooks and drivers belong to /maid-agency-software.
//
// RULES (user, 2026-12-20): no Nexona price; never claim an agency client or
// result here until the user supplies one; nothing negative. No medical claims:
// this is scheduling, records and billing software, not a medical device.
//
// SOURCE (read 20 December 2026): DPDP dates, legal500.com.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Home Healthcare Software',
    h1: 'Home healthcare software for agencies that send nurses home',
    intro:
        'Home healthcare software matches the right nurse or attendant to a patient, fills every shift, proves the visit happened and bills the family correctly. Nexona Labs builds it custom for Indian home care agencies and nursing bureaus. Rosters, replacements, visit check-ins, care notes, payroll and invoices, all running on one database you own.',
    cta: 'Get a quote for your home care software',
    anchor: { href: '#shift', label: 'See how a missed shift gets covered' },
    points: [
        { value: 'Every shift', label: 'day, night and 24-hour, on one board' },
        { value: 'Ranked backups', label: 'when a nurse calls in sick' },
        { value: 'GPS check-in', label: 'at the patient’s door' },
        { value: 'No per-seat fees', label: 'add nurses, the bill stays put' },
    ],
    sections: [
        {
            id: 'shift',
            kind: 'steps',
            eyebrow: 'The 6 am problem',
            h2: 'A night nurse can’t make it. Here’s the next ten minutes.',
            lead: 'This is the whole business, honestly. Anyone can send a nurse on a good day. Families remember the morning nobody came.',
            items: [
                ['Nurse marks unavailable', '6:02 am', 'One tap in the app, or a WhatsApp message. The shift turns red on your board.'],
                ['System finds backups', 'Seconds later', 'Free today, right skill, close by, has met the patient before. Ranked, with reasons.'],
                ['Offer goes out', 'Same minute', 'The top three get a WhatsApp with area, shift and pay. First yes gets it.'],
                ['Family is told', 'On acceptance', 'Name, photo, ID and arrival time of the replacement nurse. Before they call you.'],
                ['Records fix themselves', 'At check-in', 'Roster, attendance, payroll and the family’s invoice all pick up the swap.'],
            ],
            note: 'Example flow, with sample times. You choose who gets asked first and whether a coordinator has to approve. More on this in [how nursing and maid agencies handle replacements faster](/blogs/maid-and-nurse-agency-replacements).',
        },
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'Today’s roster, on one screen',
            screen: {
                title: 'Roster · Sunday 20 December',
                subtitle: 'Western suburbs · 4 of 63 shifts shown',
                filters: ['Night shift', 'ICU trained', 'Tracheostomy care', 'Speaks Gujarati', 'Uncovered'],
                columns: ['Shift', 'Patient need', 'Assigned', 'Area'],
                rows: [
                    { cells: ['8 am – 8 pm', 'Post-surgery care', 'Sample nurse A', 'Borivali West'], status: 'Checked in 7:54', tone: 'good' },
                    { cells: ['8 pm – 8 am', 'Ventilator support', 'Sample nurse B', 'Goregaon East'], status: 'Confirmed', tone: 'good' },
                    { cells: ['24 hours', 'Elder attendant', 'Sample attendant C', 'Malad West'], status: 'Day 26 of 30', tone: 'wait' },
                    { cells: ['8 am – 2 pm', 'Wound dressing', 'Open', 'Kandivali East'], status: '3 backups asked', tone: 'stop' },
                ],
                side: {
                    title: 'Right now',
                    items: [
                        ['Shifts today', '63'],
                        ['Checked in', '41'],
                        ['Uncovered', '1'],
                        ['Renewals this week', '9'],
                        ['Licences expiring', '2'],
                    ],
                },
                caption: 'Example screen with sample data. No real patient or nurse is shown.',
            },
        },
        {
            kind: 'cards',
            eyebrow: 'What we build',
            h2: 'Home care management software, module by module',
            lead: 'Take one. Add the next when the first is earning its keep.',
            items: [
                ['Nurse and attendant database', 'Skills, registration number, experience, languages, home area, shift preference, police verification. Search it the way you think: “ICU nurse, nights, near Vashi.”'],
                ['Patient and family files', 'Care needs, doctor’s instructions, allergies, house rules, lift or no lift, who pays and who to call at 3 am.'],
                ['Shift roster', '12-hour, 24-hour, hourly visits and live-in. Clashes, double bookings and back-to-back nights are flagged before you save.'],
                ['Visit verification', 'GPS check-in at the address, a time stamp, and a photo or family OTP if you want it. Disputes over “she came late” get short.'],
                ['Daily care notes', 'Vitals, medicines given, meals, observations, filled from a phone in two minutes. Families get a summary on WhatsApp.'],
                ['Invoices, advances and deposits', 'Per shift, per day, per month. Extensions, half days and refunds worked out for you, with a payment link attached.'],
                ['Payroll for your nurses', 'Attendance turns into pay. Night rates, advances, travel and deductions included, so the 1st of the month is a normal day.'],
                ['Documents and licence dates', 'Registration certificates, ID, vaccination, BLS training. An alert goes out 45 days before something lapses.'],
            ],
            cta: true,
        },
        {
            kind: 'features',
            eyebrow: 'Automation and AI',
            h2: 'Let the software do the phone calls nobody enjoys',
            items: [
                ['Enquiry to nurse profile', 'A family writes on WhatsApp at 10 pm. The bot asks six questions: patient’s age, condition, area, shift, start date, language. Two matching profiles are waiting for your coordinator.'],
                ['Renewal calls', 'Booking ends in four days? The family gets a message, then a call from an [AI voice agent](/ai-voice-agent-development) if they don’t reply. Nobody forgets a 30-day patient.'],
                ['Shift confirmations', 'Every nurse on tonight’s list confirms by 4 pm. The ones who don’t are the ones your team calls.'],
                ['Notes that get read', 'The system reads daily notes and raises a flag for a coordinator when something changes, like three days of poor appetite. A person decides what to do about it.'],
            ],
        },
        {
            kind: 'table',
            eyebrow: 'Your kind of agency',
            h2: 'What we’d build first for you',
            lead: 'Opinion, not science. But if you asked us on a call, this is what we’d say.',
            table: {
                caption: 'First module by type of agency',
                columns: ['You run', 'What usually hurts', 'We’d start with'],
                rows: [
                    ['A nursing bureau', 'Finding a free nurse quickly', 'Nurse database plus availability'],
                    ['A home care agency with 24-hour attendants', 'Replacements and month-end billing', 'Roster, then invoices'],
                    ['Physiotherapy or visiting doctors', 'Route planning and no-shows', 'Visit calendar with check-in'],
                    ['Elder care', 'Keeping the family informed', 'Care notes and family updates'],
                    ['Baby and mother care', 'Short bookings, fast turnover', 'Enquiry intake and matching'],
                    ['Hospital staffing', 'Ward rosters and agency payroll', 'Roster plus [staffing payroll](/staffing-agency-software)'],
                ],
            },
            note: 'Sending maids, cooks or nannies as well? That side has its own page: [maid agency software](/maid-agency-software). Both can run on one database.',
        },
        {
            kind: 'columns',
            eyebrow: 'Patient data',
            h2: 'Health details deserve more care than a WhatsApp group',
            items: [
                ['Access by role', 'The nurse sees today’s patient. Accounts sees the invoice. Neither sees the other’s screen.'],
                ['Consent and log', 'When the family agreed to share records, and who opened the file after that.'],
                ['Ready for DPDP', 'The main duties of India’s data protection law apply from 13 May 2027. Export, correct and delete are built in from the first version.'],
            ],
            source: 'DPDP date: [Legal 500](https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss), read 20 December 2026.',
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'From register and WhatsApp group to live roster',
            items: [
                ['Call', '30 minutes', 'Tell us about your worst replacement last month. We’ll learn more from that than from a feature list.'],
                ['Written scope', 'A few days', 'Screens, shift types, billing rules, one fixed quote.'],
                ['First module live', '2–3 weeks', 'Nurse and patient data imported from Excel or your register. Coordinators start using it.'],
                ['The rest in stages', '6–10 weeks in all', 'Check-ins, care notes, invoices, payroll, automation.'],
                ['After launch', 'Ongoing', 'A new shift pattern turns up every few months. We add it.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Home healthcare software, common questions',
    related: {
        heading: 'Keep reading',
        links: [
            { href: '/blogs/maid-and-nurse-agency-replacements', label: 'How agencies handle replacements faster', body: 'The backup list, the message, and who gets asked first.' },
            { href: '/maid-agency-software', label: 'Maid, nanny and driver agency software', body: 'Profiles, trials, replacements and placement fees.' },
            { href: '/mobile-app-development-company-in-mumbai', label: 'Mobile app development', body: 'For nurse apps and family apps on Android and iPhone.' },
        ],
    },
    author:
        'A [Mumbai software studio](/software-development-agency-mumbai) building [business management software](/business-management-software-development) and [AI automation](/ai-automation-agency) for Indian companies.',
    estimate: {
        heading: 'Tell us about your agency',
        lead: 'Four quick answers, then a reply with what we’d build first and a written quote.',
        formLocation: 'estimate-form-homecare',
        fields: [
            { name: 'services', label: 'Who do you send?', options: ['Nurses', 'Attendants / caretakers', 'Physios or doctors', 'A mix'] },
            { name: 'active_shifts', label: 'Active shifts a day?', options: ['Under 20', '20–75', '75–200', 'More than 200'] },
            { name: 'current_setup', label: 'How do you roster today?', options: ['Register / paper', 'Excel', 'WhatsApp groups', 'Another software'] },
            { name: 'first_problem', label: 'What goes wrong most often?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is home healthcare software?',
        answer:
            'It’s the system a home care agency uses to hold nurse and patient records, build the shift roster, confirm that visits happened, keep care notes, bill families and pay staff. Good home care software also finds a replacement when someone cancels. Nexona builds it custom for agencies and nursing bureaus in India.',
    },
    {
        question: 'Which home care software works for agencies in India?',
        answer:
            'Look for 12-hour and 24-hour shifts, live-in attendants, WhatsApp updates, GST invoices, UPI payment links and Indian languages. A custom build gives you all of these in the way your agency already works, with your own rates, shift names and replacement rules, and no monthly fee per nurse.',
    },
    {
        question: 'How does the software find a replacement nurse?',
        answer:
            'It checks who is free, who has the skill, who lives nearby and who has already cared for that patient. It ranks them and sends the shift on WhatsApp to the top few. The first to accept gets it, the family is told, and the roster, attendance and invoice update together.',
    },
    {
        question: 'Can nurses use it if they aren’t comfortable with apps?',
        answer:
            'Yes. The nurse’s screen has four big buttons: accept, check in, add note, check out. It can run in Hindi, Marathi, Malayalam or another language, and shift offers work on plain WhatsApp. We test it with two or three of your own nurses before everyone gets it.',
    },
    {
        question: 'Can families see updates?',
        answer:
            'Yes. A family can get a WhatsApp summary after each shift, or log in to see who is coming, check-in times, care notes, invoices and payments. You decide what is shared, and the patient’s file is only open to the people you choose.',
    },
    {
        question: 'Does it handle billing for partial days and extensions?',
        answer:
            'Yes. You set the rules: per shift, per day or per month, how a half day counts, what happens to an advance when care ends early. The invoice is built from actual check-ins, so an extension or a missed day is already in the number the family sees.',
    },
    {
        question: 'Is patient data safe?',
        answer:
            'Records are encrypted, hosted on an account in your name, and opened only by role: a nurse sees the current patient, accounts sees billing. Every view is logged. Consent, correction and deletion are built in, which is what India’s DPDP law expects from 13 May 2027.',
    },
    {
        question: 'What does home healthcare software cost?',
        answer:
            'That depends on the modules, whether you want nurse and family apps, and how much old data needs importing. After a 30-minute call you get a fixed quote in writing. You don’t pay per nurse or per login, so growing from 40 nurses to 140 doesn’t change the software bill.',
    },
]
