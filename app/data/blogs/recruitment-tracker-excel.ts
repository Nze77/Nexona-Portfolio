import type { BlogPost } from './types'

// Owns: recruitment tracker (210/mo IN), recruitment tracker in Excel (110),
// recruitment tracker template Excel free download (90), dashboard / template /
// Google Sheet variants. Ubersuggest, Dec 2026. Feeds /recruitment-agency-software.
// No Nexona price (user, 2026-12-20).

const FILE = '/templates/recruitment-tracker-excel.xlsx'

export const POST: BlogPost = {
    slug: 'recruitment-tracker-excel',
    title: 'Recruitment Tracker in Excel: Free Download for Agencies',
    metaTitle: 'Recruitment Tracker in Excel: Free Template Download',
    description:
        'Free recruitment tracker in Excel with a dashboard, job orders, follow-up alerts, duplicate check and replacement dates. Made for Indian agencies.',
    excerpt:
        'A free recruitment tracker in Excel built for agencies: job orders, candidates, follow-up alerts, duplicate phone check, replacement-period countdown and a dashboard that counts itself.',
    category: 'Recruitment',
    published: '2026-12-20',
    readingMinutes: 6,
    keywords: [
        'recruitment tracker',
        'recruitment tracker in Excel',
        'recruitment tracker template Excel free download',
        'recruitment tracker template',
        'recruitment dashboard Excel',
        'recruitment tracker Google Sheet',
        'candidate tracker Excel',
        'hiring tracker Excel India',
    ],
    relatedServices: [
        { label: 'Recruitment Agency Software', href: '/recruitment-agency-software' },
        { label: 'Overseas Recruitment Software', href: '/overseas-recruitment-agency-software' },
        { label: 'AI Automation', href: '/ai-automation-agency' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Free download',
            text: `[Download the recruitment tracker in Excel](${FILE}). It has a dashboard, a job order sheet and a candidate sheet with dropdowns. It flags duplicate phone numbers, tells you who to follow up today, and counts down the replacement period after somebody joins. No email, no sign-up. Delete the sample rows and start.`,
        },
        { type: 'h2', text: 'What’s inside the recruitment tracker?' },
        {
            type: 'table',
            caption: 'The four sheets',
            columns: ['Sheet', 'What you do there', 'What it does for you'],
            rows: [
                ['Dashboard', 'Nothing. Just look', 'Open roles, positions left, follow-ups due, candidates by stage and by source'],
                ['Candidates', 'One row per candidate per job', 'Alert column: duplicate phone, follow up today, replacement ends soon'],
                ['Job orders', 'One row per role, with client, openings and replacement days', 'Counts people in the pipeline, joined, still open, days open'],
                ['Lists', 'Add your own sources', 'Feeds the dropdowns'],
            ],
        },
        {
            type: 'p',
            text: 'Most free trackers online are made for an HR team hiring for itself. One company, one careers page. You’ve got eleven clients and a guarantee clause with each. That’s why this one has a replacement column, and it’s honestly the column that’ll save you the most money.',
        },
        { type: 'h2', text: 'How to use it' },
        {
            type: 'ol',
            items: [
                'Open **Job orders**. Give each role an ID like J001, add the client, openings and replacement days.',
                'Open **Candidates**. Pick the job ID, source and stage from the dropdowns.',
                'Set a **next follow-up** date for everyone still in play. Every single one. An empty date shows “No follow-up set”, in yellow, until you do.',
                'When someone joins, change the stage and type the joining date. The replacement end date appears.',
                'Filter the Alert column each morning. That’s your call list.',
            ],
        },
        { type: 'h2', text: 'Which columns does a recruitment tracker need?' },
        {
            type: 'p',
            text: 'Sixteen, for an agency. “Current salary” isn’t one of them — expected salary is the number your client acts on. Add it if yours ask.',
        },
        {
            type: 'ul',
            items: [
                '**Who:** name, phone, location, experience, expected salary, notice period',
                '**What for:** job ID, source, recruiter',
                '**Where it stands:** stage, next follow-up, joining date, replacement end',
                '**The rest:** date added, alert, notes',
            ],
        },
        {
            type: 'p',
            text: 'Phone number is the important one. Names repeat and emails change. The tracker uses the phone to catch duplicates, so type it one way: ten digits, no +91, no spaces.',
        },
        {
            type: 'cta',
            heading: 'Already have 5,000 candidates in sheets?',
            text: 'We import them into a searchable database, merge the duplicates and add CV parsing on top. You own the result.',
            buttonLabel: 'Ask about my data',
        },
        { type: 'h2', text: 'Can I use it as a recruitment tracker Google Sheet?' },
        {
            type: 'p',
            text: 'It uses plain formulas — COUNTIFS, SUMIFS, VLOOKUP — which Google Sheets supports. Upload the file to Drive, then open it with Sheets. For two or more recruiters that’s the better choice, because everyone edits the same copy. “Tracker_final_v3 (Riya).xlsx” is how candidates get called twice.',
        },
        { type: 'h2', text: 'When does an Excel tracker stop being enough?' },
        {
            type: 'p',
            text: 'Sooner than it feels. Our sheet holds 999 candidate rows, and that isn’t the real limit. The real limit is that Excel can’t read a CV.',
        },
        {
            type: 'table',
            caption: 'Signs you need a system, not a sheet',
            columns: ['What you notice', 'What’s behind it'],
            rows: [
                ['You search Gmail, not the tracker, for a CV', 'The file and the row live in different places'],
                ['Two recruiters called the same person this week', 'Nobody sees the other’s edits in time'],
                ['Follow-ups depend on who opened the sheet', 'Excel doesn’t message anyone'],
                ['A recruiter left and took the contacts', 'The calls happened on a personal phone'],
                ['You buy portal credits for roles you’ve filled before', 'Old candidates can’t be searched by skill'],
            ],
        },
        {
            type: 'p',
            text: 'Two or three of those and it’s time. [Recruitment agency software](/recruitment-agency-software) keeps these same columns and adds what a sheet can’t: CV parsing, WhatsApp reminders, client status and an invoice on the joining date. Wondering whether to buy or build? We ran the numbers in [ready-made vs custom recruitment software](/blogs/ready-made-vs-custom-recruitment-software).',
        },
        {
            type: 'p',
            text: 'Placing people abroad needs other columns — passport, medical, visa, clearance. Those are in [how to track overseas candidates without Excel](/blogs/how-to-track-overseas-candidates-without-excel).',
        },
    ],
    faq: [
        {
            question: 'Is the recruitment tracker Excel template free?',
            answer:
                'Yes. It downloads straight from this page with no email or sign-up, and you can edit it, rename it and share it with your team. It has a dashboard, a candidate sheet, a job order sheet and dropdown lists, with sample rows that you delete before starting.',
        },
        {
            question: 'How do I create a recruitment tracker in Excel?',
            answer:
                'Make two sheets. Job orders: job ID, client, role, openings, status. Candidates: name, phone, job ID, source, stage, next follow-up, joining date. Use data validation for stage and job ID, COUNTIFS for the dashboard, and COUNTIF on the phone column to catch duplicates. Or download ours, where that’s done.',
        },
        {
            question: 'What is a recruitment tracker?',
            answer:
                'A recruitment tracker is a sheet or system that shows every candidate, the job they’re being considered for and the stage they’ve reached. For an agency it should also show the client, the next follow-up date and when the free replacement period ends.',
        },
        {
            question: 'How many candidates can an Excel recruitment tracker handle?',
            answer:
                'This template is set up for 999 candidate rows and 199 job orders. Excel itself holds far more, but searching skills, storing CVs and letting several recruiters edit together gets hard long before that. That’s when agencies usually move to a database.',
        },
        {
            question: 'Can you turn my Excel tracker into software?',
            answer:
                'Yes. Nexona Labs takes your existing sheet, keeps the columns and stages your team knows, and builds a searchable system around them with CV parsing, WhatsApp reminders and invoices. Your old rows are imported and de-duplicated. You own the code and pay no per-seat fees.',
        },
    ],
    cta: {
        heading: 'Show us your tracker',
        text: 'Share your screen for 30 minutes, with the messy real sheet. We’ll tell you which parts to automate first, and which are fine in Excel.',
    },
}
