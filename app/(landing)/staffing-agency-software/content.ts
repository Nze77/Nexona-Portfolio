// Copy for /staffing-agency-software.
//
// OWNS: staffing agency software, staffing software, contract labour management
// system / CLMS, labour & manpower management software, housekeeping management
// software, labour attendance app, event staffing software.
// Workers on the AGENCY'S OWN payroll, supplied to client sites every month.
// One-time placement fees belong to /recruitment-agency-software.
//
// RULES (user, 2026-12-20): no Nexona price; never claim an agency client or
// result here until the user supplies one; nothing negative; no security agencies.
// The billing table is a WORKED EXAMPLE, not a minimum wage or a market rate.
//
// SOURCES (read 20 December 2026)
// • EPF wage ceiling ₹25,000 from 17 Sept 2026: PIB PRID 2310973.
// • EPF employer 12% + EDLI 0.5% + admin 0.5%: hrmssoftwareinindia.com.
// • ESI employer 3.25%, employee 0.75%, ceiling ₹21,000.
// • GST 18% on manpower supply: razorpay.com/learn/gst-on-labour-charges.
// • OSH (Central) Rules 2026, 50-worker threshold: taxguru.in/?p=1072788.
// Re-check all of these before bumping `updated`.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Staffing Agency Software',
    h1: 'Staffing agency software, from site attendance to client invoice',
    intro:
        'Staffing agency software tracks the workers on your payroll across every client site, then turns their attendance into wages, PF, ESI and a GST invoice. Nexona Labs builds it custom for Indian manpower suppliers, housekeeping companies and labour contractors. One attendance entry, and the salary sheet and the client’s bill both come out of it.',
    cta: 'Get a quote for your staffing software',
    anchor: { href: '#billing', label: 'See the billing maths' },
    points: [
        { value: 'One entry', label: 'attendance feeds payroll and billing' },
        { value: 'Every site', label: 'shortfalls visible by 9 am' },
        { value: 'PF, ESI, GST', label: 'worked out inside the bill' },
        { value: 'No per-worker fee', label: '50 or 5,000 on the rolls' },
    ],
    sections: [
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'Which site is short today? Look.',
            lead: 'Your site supervisor marks attendance on a phone before the first tea. You see the gaps before the client does. That’s the bit that keeps contracts.',
            screen: {
                title: 'Sites today · 9:05 am',
                subtitle: 'Sample agency · 14 sites · 4 shown',
                filters: ['Housekeeping', 'Loaders', 'Pantry', 'Short today', 'Contract ending'],
                columns: ['Site', 'Required', 'Present', 'Supervisor'],
                rows: [
                    { cells: ['IT park, Airoli', '42', '42', 'Marked 8:41'], status: 'Full', tone: 'good' },
                    { cells: ['Warehouse, Bhiwandi', '60', '53', 'Marked 8:20'], status: '7 short', tone: 'stop' },
                    { cells: ['Hospital, Andheri', '28', '27', 'Marked 8:55'], status: 'Reliever sent', tone: 'wait' },
                    { cells: ['Mall, Thane', '35', '35', 'Marked 8:32'], status: 'Full', tone: 'good' },
                ],
                side: {
                    title: 'This month so far',
                    items: [
                        ['Workers on rolls', '486'],
                        ['Man-days billed', '8,914'],
                        ['Overtime hours', '1,120'],
                        ['Invoices pending', '3'],
                        ['ESI numbers missing', '6'],
                    ],
                },
                caption: 'Example screen with sample data. Site names and numbers are invented.',
            },
        },
        {
            id: 'billing',
            kind: 'table',
            eyebrow: 'The maths',
            h2: 'One attendance sheet, two numbers that must agree',
            lead: 'What you pay the worker and what you bill the client come from the same days. When they’re typed twice, they drift. Here’s the sum the software does for every worker, every month.',
            table: {
                caption: 'Worked example: one worker, full month, ₹15,000 wage',
                columns: ['Line', 'How it’s worked out', 'Amount'],
                rows: [
                    ['Monthly wage', 'From attendance', '₹15,000.00'],
                    ['Employer PF', '13% (12% + EDLI 0.5% + admin 0.5%)', '₹1,950.00'],
                    ['Employer ESI', '3.25%', '₹487.50'],
                    ['Bonus provision', '8.33%', '₹1,249.50'],
                    ['Cost to agency', 'Sum of the above', '₹18,687.00'],
                    ['Service charge', '10% in this example', '₹1,868.70'],
                    ['Taxable value', 'Cost plus service charge', '₹20,555.70'],
                    ['GST', '18%', '₹3,700.03'],
                    ['Client pays', 'Per worker, per month', '₹24,255.73'],
                ],
            },
            note: 'Not a wage recommendation: use your state’s minimum wage and your own service charge. Want to play with the numbers? The same sum is inside our [free manpower quotation format](/blogs/manpower-supply-quotation-format).',
            source: 'EPF wage ceiling went from ₹15,000 to ₹25,000 on 17 September 2026 ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310973)). EPF split: [HRMS Software in India](https://hrmssoftwareinindia.com/epf-wage-ceiling-25000/). GST: [Razorpay](https://razorpay.com/learn/gst-on-labour-charges/). Read 20 December 2026. Confirm with your CA before billing.',
            cta: true,
        },
        {
            kind: 'cards',
            eyebrow: 'What we build',
            h2: 'A manpower management system, part by part',
            items: [
                ['Worker database', 'Aadhaar, PAN, UAN, ESI number, bank details, photo, skills, shoe size. Yes, shoe size. You’re issuing uniforms.'],
                ['Labour attendance app', 'Supervisors mark a whole team in a minute. Face match, GPS or QR if the client insists. Syncs later when the basement has no signal.'],
                ['Site and shift planning', 'Required strength per site, weekly offs, relievers. When someone’s absent the system suggests who’s free within a few kilometres.'],
                ['Wages and advances', 'Different rates per site, overtime, canteen deductions, advances taken on the 11th. Payslips go out on WhatsApp, in the worker’s language.'],
                ['Client billing', 'Each contract keeps its own rate card, service charge and invoice layout. The bill matches the signed attendance, because it is the signed attendance.'],
                ['Contract register', 'Start, end, rates, penalty clauses, revision dates. A reminder lands before the renewal, not after it.'],
                ['Onboarding on a phone', 'Photograph the documents at the gate. The form fills itself, and a missing bank passbook gets chased without you.'],
                ['Uniforms, machines, consumables', 'What was issued, to whom, on which site. Floor scrubbers included — those walk off more often than you’d hope.'],
            ],
        },
        {
            kind: 'list',
            eyebrow: 'Contract labour management system',
            h2: 'Registers and records, kept while the work happens',
            lead: 'Principal employers ask for papers before they release your payment. So the papers should already exist.',
            items: [
                ['Monthly PF and ESI files', 'Contribution data laid out for upload, with missing UANs and mismatched names listed first.'],
                ['Registers', 'Employment, wages, attendance and overtime registers produced from the same data, per site and per month.'],
                ['Client compliance pack', 'Wage sheet, challans, attendance and invoice in one PDF per client. The thing their admin team emails you for on the 7th.'],
                ['Licence threshold', 'Under the central 2026 rules a contractor licence is needed from 50 contract workers. The system watches your headcount and tells you before you cross it.'],
                ['Expiry dates', 'Licences, labour welfare fund, insurance and police checks. One list, sorted by what lapses first.'],
            ],
            source: 'Threshold: Occupational Safety, Health and Working Conditions (Central) Rules 2026, [summary on TaxGuru](https://taxguru.in/?p=1072788), read 20 December 2026. State rules may differ, so check yours.',
        },
        {
            kind: 'features',
            eyebrow: 'Automation and AI',
            h2: 'Seven short at Bhiwandi. Now what?',
            items: [
                ['Reliever calling', 'The system rings or messages free workers near the site, in Hindi or Marathi, and stops when it has seven yeses. Built on our [AI voice agents](/ai-voice-agent-development).'],
                ['Attendance from a photo', 'Some sites still use a paper muster. Photograph it. The marks are read into the sheet and the doubtful ones are highlighted for a human.'],
                ['Quotation in minutes', 'Number of people, state, shift. Out comes a quote with PF, ESI, bonus, service charge and GST split out, on your letterhead.'],
                ['Payment follow-up', 'Invoice sent, signed copy received, due date, reminder one, reminder two. You step in at three.'],
                ['Margin per site', 'Wages, relievers, overtime and consumables against what you billed. One of your sites is costing you money. Most owners can guess which. Not all guess right.'],
                ['Worker helpline on WhatsApp', '“When’s my salary?” “What’s my UAN?” Answered without calling your office.'],
            ],
        },
        {
            kind: 'columns',
            eyebrow: 'Who it’s for',
            h2: 'If you supply people every month, this is yours',
            items: [
                ['Housekeeping companies', 'Deployment, checklists with photos, consumables and client sign-off. Housekeeping management software with the billing attached.'],
                ['Manpower suppliers', 'Loaders, packers, helpers and office staff across client sites, with different rates at each one.'],
                ['Labour contractors', 'Gangs, piece rates, muster rolls and advances. Contract labour management without six notebooks.'],
                ['Event staffing', '80 hostesses, ushers and runners for two days. Booking, call sheet, check-in, per-day pay. Pairs well with [event management software](/event-management-software).'],
                ['Facility management', 'Technicians, pantry and cleaning under one contract, with complaints and response times.'],
                ['Temp and contract staffing', 'Office staff on your rolls, at the client’s desk. Leave, timesheets, rate revisions.'],
            ],
            note: 'Paid once per hire rather than every month? Look at [recruitment agency software](/recruitment-agency-software). Factories managing their own contract workers may prefer a module inside a [manufacturing ERP](/manufacturing-erp).',
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'Run it beside your current sheet for one month',
            lead: 'Payroll isn’t something you switch over on trust. Run both. Compare. Then stop opening the old one.',
            items: [
                ['Call', '30 minutes', 'Send last month’s attendance, wage sheet and one client invoice. We’ll trace one worker through all three.'],
                ['Written scope', 'A few days', 'Sites, rates, deductions, invoice formats, one fixed quote.'],
                ['Attendance live', '2–3 weeks', 'Workers and sites imported. Supervisors start marking on their phones.'],
                ['Wages, billing, registers', '6–10 weeks in all', 'One parallel month, checked to the rupee, then the switch.'],
                ['After launch', 'Ongoing', 'Rates and rules change. When they do, the system changes.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Staffing and manpower software, your questions',
    related: {
        heading: 'More on running a manpower business',
        links: [
            { href: '/blogs/manpower-supply-quotation-format', label: 'Manpower and housekeeping quotation format', body: 'Free Excel with PF, ESI, bonus and GST already worked out.' },
            { href: '/overseas-recruitment-agency-software', label: 'Overseas recruitment software', body: 'If your workers go to the Gulf instead of Goregaon.' },
            { href: '/business-management-software-development', label: 'Business management software', body: 'Accounts, stock and approvals in the same system.' },
        ],
    },
    author:
        'A [Mumbai software studio](/software-development-agency-mumbai) building custom business software and [AI automation](/ai-automation-agency) for Indian companies, from billing systems to calling platforms.',
    estimate: {
        heading: 'Tell us about your sites',
        lead: 'Headcount, sites and what you use today. We reply with what to build first and a written quote.',
        formLocation: 'estimate-form-staffing',
        fields: [
            { name: 'supply_type', label: 'What do you supply?', options: ['Housekeeping', 'Labour / loaders', 'Office and temp staff', 'Event staff', 'A mix'] },
            { name: 'workers_on_rolls', label: 'Workers on your rolls?', options: ['Under 50', '50–250', '250–1,000', 'More than 1,000'] },
            { name: 'client_sites', label: 'Client sites?', options: ['1–5', '6–20', '21–50', 'More than 50'] },
            { name: 'first_problem', label: 'What takes longest at month end?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is staffing agency software?',
        answer:
            'It’s the system an agency uses to manage workers on its own payroll who are deployed at client sites: attendance, shifts, wages, PF, ESI, client billing and contracts. The same attendance entry produces the salary and the invoice. Nexona Labs builds it custom for manpower, housekeeping and labour contracting companies in India.',
    },
    {
        question: 'What is a contract labour management system?',
        answer:
            'A contract labour management system, or CLMS, tracks contract workers: who they are, which contractor and site they belong to, attendance, wages, PF and ESI, and the registers the law asks for. Contractors use it to bill and stay compliant. Principal employers use it to check their contractors.',
    },
    {
        question: 'Which software is best for a manpower supply company in India?',
        answer:
            'One that keeps a separate rate card per client, calculates PF, ESI and bonus, prints your own invoice format and takes attendance from a phone with poor signal. Ask to see one worker traced from attendance to payslip to invoice. A custom system is built around exactly that path.',
    },
    {
        question: 'Does it work for housekeeping companies?',
        answer:
            'Yes. On top of attendance and billing, housekeeping management software covers cleaning checklists with photos, machines and consumables per site, client complaints and monthly sign-off. Supervisors run it from a phone, and the client can get a short report with the invoice.',
    },
    {
        question: 'How does the labour attendance app work?',
        answer:
            'The supervisor opens the site, sees the list and marks present, absent, half day or overtime. You can add GPS, face match or QR codes. If there’s no network the entry is stored on the phone and sent later. Your office sees shortfalls by site as entries arrive.',
    },
    {
        question: 'Is a labour licence needed for fewer than 50 contract workers?',
        answer:
            'Under the central Occupational Safety, Health and Working Conditions Rules notified in May 2026, the contractor licence applies from 50 contract workers. Up to 49, it isn’t required under those rules. State rules can differ while they’re being replaced, so confirm with your labour consultant.',
    },
    {
        question: 'Can it prepare PF and ESI files?',
        answer:
            'Yes. The system calculates employee and employer contributions from actual wages, lays the data out for upload, and lists problems first, such as a missing UAN or a name that doesn’t match Aadhaar. Rates and ceilings are settings, so a change like the 2026 EPF ceiling takes minutes to apply.',
    },
    {
        question: 'Does it connect to Tally?',
        answer:
            'Yes. Client invoices, receipts and wage totals can be sent to Tally Prime so your accountant doesn’t type them again. During scoping we agree which ledgers are used and whether data flows one way or both.',
    },
    {
        question: 'What does staffing software cost?',
        answer:
            'It depends on modules, how different your client contracts are from each other, and what it connects to. You get a fixed written quote after a 30-minute call. There’s no monthly fee per worker, so winning a 200-person contract doesn’t raise your software bill.',
    },
]
