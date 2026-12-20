import type { BlogPost } from './types'

// Owns: manpower supply quotation format (260/mo IN), housekeeping quotation
// format (170), labour quotation format (110), labour supply quotation format
// (90), manpower supply agreement / bill format (40 / 30). Ubersuggest, Dec 2026.
// Feeds /staffing-agency-software. No Nexona price (user, 2026-12-20).
//
// The worked example matches the "Rates" sheet of the download. Change one,
// change both: public/templates/manpower-supply-quotation-format.xlsx.

const FILE = '/templates/manpower-supply-quotation-format.xlsx'

export const POST: BlogPost = {
    slug: 'manpower-supply-quotation-format',
    title: 'Manpower Supply Quotation Format (Free Excel, with Housekeeping and Labour)',
    metaTitle: 'Manpower Supply Quotation Format: Free Excel (2026)',
    description:
        'Free manpower supply quotation format in Excel, plus housekeeping and labour quotation sheets. PF, ESI, bonus, service charge and GST are worked out for you.',
    excerpt:
        'A free Excel with manpower, housekeeping and per-day labour quotations, a monthly bill and an agreement checklist. Change the wage and the PF, ESI, bonus, service charge and GST follow.',
    category: 'Staffing & Manpower',
    published: '2026-12-20',
    readingMinutes: 7,
    keywords: [
        'manpower supply quotation format',
        'housekeeping quotation format',
        'labour quotation format',
        'labour supply quotation format',
        'manpower supply agreement format',
        'manpower supply bill format',
        'manpower quotation format in Excel',
        'housekeeping service charges calculation',
    ],
    relatedServices: [
        { label: 'Staffing Agency Software', href: '/staffing-agency-software' },
        { label: 'Placement Agency Software Mumbai', href: '/placement-agency-software-mumbai' },
        { label: 'AI Automation', href: '/ai-automation-agency' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: `A manpower supply quotation should show, per worker: the wage, employer PF, employer ESI, bonus, uniform, your service charge and GST, each on its own line. [Download the free Excel](${FILE}) — it has a manpower quotation, a housekeeping quotation, a per-day labour quotation, a monthly bill and an agreement checklist. Type the wage and the headcount. The rest fills in.`,
        },
        { type: 'h2', text: 'What should a manpower quotation include?' },
        {
            type: 'p',
            text: 'Nine lines and a few terms. Purchase teams reject quotes for one reason more than any other, in our opinion: a single “rate per person” with nothing behind it. They can’t compare it, so they put it at the bottom.',
        },
        {
            type: 'table',
            caption: 'Every line of a manpower supply quotation',
            columns: ['Line', 'What goes in it'],
            rows: [
                ['Role and shift', 'Helper, general shift, 8 hours. One row per role'],
                ['Number of people', 'Include the reliever if you supply one'],
                ['Wage: basic + DA', 'At least the notified minimum wage for that state, zone and skill'],
                ['Other allowances', 'HRA, travel, washing. Skip if there are none'],
                ['Employer PF', '13% of wage: 12% contribution, 0.5% EDLI, 0.5% admin charges'],
                ['Employer ESI', '3.25%, when monthly gross is ₹21,000 or less'],
                ['Bonus', '8.33%, or a note saying it’s billed separately'],
                ['Service charge', 'Your margin. A percentage or a fixed amount per head'],
                ['GST', '18%, on the cost plus service charge'],
            ],
        },
        { type: 'h2', text: 'Worked example: what one helper costs the client' },
        {
            type: 'p',
            text: 'Say the wage is ₹15,000. It’s an example, not a minimum wage — don’t copy it into a real quote.',
        },
        {
            type: 'table',
            caption: 'One worker, one full month',
            columns: ['Line', 'Sum', 'Amount'],
            rows: [
                ['Wage', '', '₹15,000.00'],
                ['Employer PF', '15,000 × 13%', '₹1,950.00'],
                ['Employer ESI', '15,000 × 3.25%', '₹487.50'],
                ['Bonus', '15,000 × 8.33%', '₹1,249.50'],
                ['Cost per worker', '', '₹18,687.00'],
                ['Service charge', '18,687 × 10%', '₹1,868.70'],
                ['Rate before GST', '', '₹20,555.70'],
                ['GST', '20,555.70 × 18%', '₹3,700.03'],
                ['Client pays', '', '₹24,255.73'],
            ],
        },
        {
            type: 'p',
            text: 'So a ₹15,000 worker is a ₹24,256 line on somebody’s budget. That gap is the conversation you’ll have with every new client, and it goes better when the sheet explains it before you do.',
        },
        {
            type: 'cta',
            heading: 'Sending ten of these a week?',
            text: 'We build software that turns headcount, state and shift into a finished quote on your letterhead, then uses the same rates for attendance, wages and billing.',
            buttonLabel: 'Talk about my quotations',
        },
        { type: 'h2', text: 'What changed in 2026: the PF ceiling' },
        {
            type: 'p',
            text: 'The EPF wage ceiling went from ₹15,000 to ₹25,000 on 17 September 2026 ([PIB](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2310973)). Old templates stop calculating PF at ₹15,000. So if you’re quoting an ₹18,000 supervisor on a sheet from last year, the PF line is short by ₹390 a head, every month, and that comes out of your service charge.',
        },
        {
            type: 'p',
            text: 'In our file the ceiling is one yellow cell on the “Rates” sheet. When it changes again, change the cell.',
        },
        { type: 'h2', text: 'Housekeeping quotation format: what’s different?' },
        {
            type: 'p',
            text: 'Materials. A housekeeping quote has two halves — people, and everything they use up. Keep them apart or the client will ask you to “adjust” the rate per person, and you’ll be paying for phenyl out of your own pocket by March.',
        },
        {
            type: 'ul',
            items: [
                '**People:** housekeeping staff per shift, pantry, supervisor, reliever.',
                '**Consumables:** chemicals, garbage bags, dusters, toilet rolls if the client wants you to supply them.',
                '**Machines:** single-disc, vacuum, wringer trolley. Monthly rental, or a note saying the client owns them.',
                '**Frequency:** daily, weekly, monthly tasks. Glass facade cleaning is never “included”. Say so.',
            ],
        },
        { type: 'h2', text: 'Labour quotation format: per day or per month?' },
        {
            type: 'p',
            text: 'Per day, for loaders, packers and site labour. The “Labour quotation” sheet takes a daily wage, adds PF, ESI, bonus and service charge, and gives a rate per person per day. A ₹600 wage comes to ₹822.23 before GST in the example. Write the hours beside it. “One day” means 8 hours to you and, very possibly, 12 to the site manager.',
        },
        { type: 'h2', text: 'Manpower supply bill format' },
        {
            type: 'p',
            text: 'The bill should use the numbers from the quote, multiplied by days actually worked. Monthly rate ÷ 26 × days present, plus overtime. Attach the signed attendance. Some clients also want the wage sheet and the PF and ESI challans before they release payment, so ask on day one what they’ll ask for on day 35.',
        },
        {
            type: 'p',
            text: 'The place it breaks: attendance in one sheet, wages in another, the bill in a third. Same worker, 25 days in one and 26 in another. Nobody lied. Somebody typed. It’s the reason we’d put all three on [one staffing system](/staffing-agency-software), where the attendance entry feeds both the payslip and the invoice.',
        },
        { type: 'h2', text: 'What goes in the manpower supply agreement?' },
        {
            type: 'p',
            text: 'The quote covers price. The agreement covers everything that goes wrong. Get these eleven written down and have a lawyer read it:',
        },
        {
            type: 'ul',
            items: [
                'Scope: roles, headcount, sites, dates',
                'Rates, with every component shown separately',
                'Who pays when minimum wage or PF changes, and from which date',
                'Who signs attendance, and what happens when nobody signs',
                'Hours you have to send a reliever',
                'Overtime and paid holidays',
                'Payment days',
                'Who holds which licence, and which challans you share',
                'Damage and loss, with a limit',
                'A fee if the client hires your worker directly',
                'Notice period and final bill',
            ],
        },
        {
            type: 'p',
            text: 'On licences: under the central 2026 rules a contractor licence applies from 50 contract workers ([summary](https://taxguru.in/?p=1072788)). State rules may differ, so ask your labour consultant.',
        },
        { type: 'h2', text: 'How to use the Excel' },
        {
            type: 'ol',
            items: [
                `[Download the file](${FILE}). No email needed.`,
                'Open “Rates” and set your service charge. Check PF, ESI and GST with your CA.',
                'Go to the manpower, housekeeping or labour sheet. Fill the yellow cells.',
                'Add your name, address and GSTIN at the top.',
                'Save that sheet as a PDF and send it. Keep “Rates” to yourself.',
            ],
        },
        {
            type: 'cta',
            heading: 'Outgrown the spreadsheet?',
            text: 'Quotes, attendance, wages, PF, ESI and GST bills from one system you own. Tell us your headcount and number of sites.',
            buttonLabel: 'Get a quote',
        },
    ],
    faq: [
        {
            question: 'How do I make a quotation for manpower supply?',
            answer:
                'List each role with shift and headcount. Start from the wage, add employer PF (13%), employer ESI (3.25%, up to ₹21,000 gross), bonus (8.33%) and uniform cost. Add your service charge, then 18% GST. Show every line separately and state your terms for relievers, overtime and payment.',
        },
        {
            question: 'What is the service charge for manpower supply in India?',
            answer:
                'There’s no fixed rate. It’s agreed between you and the client as a percentage of cost or an amount per head. Our free template uses 10% only as an example. Your number has to cover relievers, supervision, the weeks you wait for payment, and profit.',
        },
        {
            question: 'Is GST charged on the full amount or only the service charge?',
            answer:
                'In the usual setup, where workers are on the agency’s payroll, 18% GST is charged on the full bill: wages, contributions and service charge. Some client types and arrangements are treated differently, so confirm yours with a chartered accountant before you send the first invoice.',
        },
        {
            question: 'How is PF calculated in a manpower quotation?',
            answer:
                'Employer PF is 13% of basic wage plus DA: 12% contribution, 0.5% EDLI and 0.5% admin charges. The wage ceiling has been ₹25,000 a month since 17 September 2026. On a ₹15,000 wage that’s ₹1,950 per worker per month.',
        },
        {
            question: 'Can I use this format for housekeeping and labour contracts?',
            answer:
                'Yes. The file has separate sheets. The housekeeping quotation adds consumables and machine rental under the staff cost. The labour quotation works on a daily wage and gives a rate per person per day. All three read PF, ESI, bonus, service charge and GST from one “Rates” sheet.',
        },
    ],
    cta: {
        heading: 'Want the quote, the attendance and the bill to agree?',
        text: 'Send us last month’s attendance and one client invoice. On a free 30-minute call we’ll show you how one worker would flow through your own system, start to finish.',
    },
}
