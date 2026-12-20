// Copy for /recruitment-agency-software.
//
// OWNS: recruitment agency software, recruitment management system/software,
// placement agency software, resume parsing software, recruitment software India.
// Agencies paid ONCE per hire. Workers on the agency's own payroll belong to
// /staffing-agency-software; deployment abroad to /overseas-recruitment-agency-software.
//
// RULES (user, 2026-12-20)
// • PRICE: no Nexona price, range or "starts from" anywhere.
// • PROOF: describe what we build. Never claim an agency client or result here
//   until the user supplies one.
// • The screen is an illustration with invented sample data and is captioned so.
//
// SOURCES (read 20 December 2026)
// • DPDP dates and penalty: legal500.com, DPDP Act and Rules 2025 milestones.
// • Maharashtra Act XXIV of 2025: prsindia.org PDF.

import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'

export const LAST_UPDATED = '20 December 2026'
export const LAST_UPDATED_ISO = '2026-12-20'

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Recruitment Agency Software',
    h1: 'Recruitment agency software, built around your desk',
    intro:
        'Recruitment agency software keeps every CV, job order and client in one searchable place, so your recruiter shortlists in minutes instead of digging through WhatsApp and three Excel files. Nexona Labs builds it custom for Indian recruitment and placement agencies. Your stages, your replacement clause, your invoice format. And you own the code.',
    cta: 'Get a quote for your recruitment software',
    anchor: { href: '#modules', label: 'See what we build' },
    points: [
        { value: 'One search', label: 'across every CV you have ever received' },
        { value: 'No per-seat fees', label: 'add a recruiter, the bill stays put' },
        { value: '2–3 weeks', label: 'typical time to the first live module' },
        { value: 'You own it', label: 'code, database and candidate data' },
    ],
    sections: [
        {
            kind: 'list',
            eyebrow: 'The real problem',
            h2: 'You already have the candidate. You just can’t find them.',
            lead: 'Open your recruiter’s laptop. There’s a folder called “CVs new”, another called “CVs new 2”, and a job portal login that gets paid for again because searching the folder takes longer.',
            items: [
                ['The same CV, bought twice', 'A candidate from March is sitting in someone’s Gmail. In October your team pays a portal to find them again.'],
                ['Clients chase you for status', '“Any update on the accounts role?” Nobody knows without asking one recruiter, and that recruiter is on a call.'],
                ['Two recruiters, one candidate', 'Both call. Both submit. The client notices before you do.'],
                ['The replacement clause nobody is watching', 'Candidate joined on the 4th, left on day 71 of a 90-day guarantee. You hear about it from the client, not from your own records.'],
                ['Invoices that go out late', 'The joining happened. The invoice is waiting for someone to confirm the offered CTC, which is in a WhatsApp voice note. Somewhere.'],
            ],
        },
        {
            kind: 'screen',
            eyebrow: 'What it can look like',
            h2: 'One job order, every candidate, no spreadsheet',
            lead: 'Your recruiter opens the role and sees who is where, who to call next and what the client was promised. That’s the whole screen. Well — that’s the start of it.',
            screen: {
                title: 'Accounts Executive · Andheri East',
                subtitle: 'Sample trading company · 2 openings · opened 9 days ago',
                filters: ['3–5 years', 'Tally Prime', 'GST returns', 'Western line', 'Notice under 30 days'],
                columns: ['Candidate', 'Experience', 'Expected', 'Notice'],
                rows: [
                    { cells: ['Sample candidate A', '4 yrs, Tally + GST', '₹4.2 lakh', '15 days'], status: 'Interview Thu 4 pm', tone: 'good' },
                    { cells: ['Sample candidate B', '3 yrs, Tally', '₹3.8 lakh', 'Immediate'], status: 'Sent to client', tone: 'good' },
                    { cells: ['Sample candidate C', '5 yrs, SAP + GST', '₹5.1 lakh', '30 days'], status: 'Salary above band', tone: 'wait' },
                    { cells: ['Sample candidate D', '4 yrs, Tally', '₹4.0 lakh', '60 days'], status: 'Already submitted', tone: 'stop' },
                ],
                side: {
                    title: 'This job order',
                    items: [
                        ['Matches in your database', '31'],
                        ['Called this week', '12'],
                        ['With the client', '4'],
                        ['Replacement period', '90 days'],
                        ['Invoice trigger', 'Joining date'],
                    ],
                },
                caption: 'Example screen with sample data. Yours uses your own stages, fields and wording.',
            },
        },
        {
            id: 'modules',
            kind: 'cards',
            eyebrow: 'What we build',
            h2: 'A recruitment management system with the parts an agency uses',
            lead: 'Pick one module first. Usually it’s the candidate database, because everything else hangs off it.',
            items: [
                ['Candidate database', 'Every CV in one place, searchable by skill, location, notice period, salary, even the languages someone speaks. Duplicates are caught by phone number and email before they’re saved.'],
                ['Job orders and pipeline', 'Each role carries its own stages. Sourced, called, sent, interview, offer, joined — or whatever your team calls them. Move a candidate, and the client’s status updates too.'],
                ['Client records', 'Contacts, terms, fee percentage, replacement clause, past roles. When a client rings, the history is on screen before they finish the first sentence.'],
                ['Resume parsing', 'Drop in a PDF, a Word file or a phone photo of a CV. The system reads name, number, experience and skills into fields. Your recruiter checks, not types.'],
                ['Interview scheduling', 'Slots go to the candidate on WhatsApp, the reminder goes out the evening before, and the no-show gets flagged instead of forgotten.'],
                ['Offers, joining and replacement', 'Joining dates, guarantee periods and 30/60/90-day check-in calls, all counted for you. A warning lands before the window closes.'],
                ['GST invoices and collections', 'The joining triggers the invoice in your format, with your fee slab. Overdue ones get a polite nudge, then a less polite one.'],
                ['Recruiter and source reports', 'Calls, submissions, joinings per person. Which portal gave you joinings, and which one gave you 900 CVs and nothing.'],
            ],
            cta: true,
        },
        {
            kind: 'features',
            eyebrow: 'Automation and AI',
            h2: 'The typing your recruiters should stop doing',
            lead: 'Nobody joined recruitment to copy a phone number out of a PDF. This is the recruitment automation we build on top of your database.',
            items: [
                ['JD in, shortlist out', 'Paste the client’s job description. The system reads the must-haves and ranks people you **already have**, with the reason next to each name.'],
                ['Search in plain words', '“Telecallers near Thane, two years’ experience, can join Monday.” Type it like that. It understands.'],
                ['WhatsApp CV intake', 'A candidate sends a CV to your business number. It’s parsed, filed, and they get asked the four questions your team always asks.'],
                ['First-round calls by AI', 'For volume roles, an [AI voice agent](/ai-voice-agent-development) rings the list, checks interest, salary and notice, and leaves your team with the ones who said yes.'],
                ['Client-ready CVs', 'Your logo on top, contact details removed, your format. One click, not 12 minutes in Word.'],
                ['Old-candidate wake-up', 'A message to people you haven’t spoken to in six months: still looking? Their record updates when they reply.'],
            ],
            note: 'A person still decides who gets sent. The AI sorts the pile — it doesn’t pick your candidate for you, and we’d argue with you if you wanted it to.',
        },
        {
            kind: 'table',
            eyebrow: 'Before and after',
            h2: 'What changes when the desk moves out of Excel',
            table: {
                caption: 'Same task, two ways of doing it',
                columns: ['Task', 'Excel, Gmail and WhatsApp', 'Your own recruitment software'],
                rows: [
                    ['Find a past candidate', 'Search each folder, then ask around', 'One search across skills, area, salary and notice'],
                    ['Add a new CV', 'Read it, type it, save the file', 'Parsed into fields, duplicate checked'],
                    ['Tell a client where things stand', 'Call the recruiter, build an email', 'Open the job order, or let the client see a status link'],
                    ['Know a guarantee is ending', 'Someone remembers, or doesn’t', 'An alert, with the candidate’s number beside it'],
                    ['Raise the invoice', 'Wait for CTC to be confirmed', 'Drafted on the joining date'],
                    ['A recruiter leaves', 'So do the contacts on their phone', 'Every call note and CV stays with the agency'],
                ],
            },
            note: 'Staying in Excel a while longer? Fair. Our [free recruitment tracker](/blogs/recruitment-tracker-excel) is built for that, and the columns match what a database will need later.',
        },
        {
            kind: 'columns',
            eyebrow: 'Who it’s for',
            h2: 'Different agency, different software',
            items: [
                ['Placement agencies', 'High volume, fee per joining, freshers and back-office roles. Speed of shortlisting is the whole game.'],
                ['Executive search', 'Forty people on a longlist and every conversation matters. Notes, relationship history and quiet follow-ups come first.'],
                ['IT and contract recruiters', 'Skill-tag search, rate cards, bench lists, vendor submissions that mustn’t collide.'],
                ['Campus hiring', 'One drive, 600 students, one day. Bulk registration, test scores and offer letters.'],
                ['Agencies with their own payroll', 'Workers sit on your rolls each month? You want the [staffing agency software](/staffing-agency-software) page instead.'],
                ['Overseas recruitment', 'Passports, medicals, visas, deployment. That’s its own animal: [overseas recruitment agency software](/overseas-recruitment-agency-software).'],
            ],
        },
        {
            kind: 'list',
            eyebrow: 'Rules',
            h2: 'Candidate data is about to get stricter',
            lead: 'A CV is personal data. The main duties under the Digital Personal Data Protection Act apply from 13 May 2027, with penalties that go up to ₹250 crore. So we build the boring parts in from the start.',
            items: [
                ['Consent on record', 'When the candidate agreed, to what, and through which channel.'],
                ['Who saw what', 'Every view and export logged by user. Switch off the recruiter who resigned on Friday, and Saturday’s download doesn’t happen.'],
                ['Delete on request', 'One action removes the CV, the parsed fields and the attachments.'],
                ['Placement register', 'Maharashtra’s 2025 placement agency law asks for a register of placements and a report within 60 days. Here’s [the Act in plain words](/blogs/maharashtra-private-placement-agencies-act), and what we do about it for [placement agencies in Mumbai](/placement-agency-software-mumbai).'],
            ],
            source: 'DPDP dates and penalty: [Legal 500](https://www.legal500.com/intelligence/india/privacy/dpdp-act-and-rules-2025-the-2026-compliance-milestones-businesses-cant-afford-to-miss). Maharashtra: [Act XXIV of 2025](https://prsindia.org/files/bills_acts/acts_states/maharashtra/2025/Act24of2025MH.pdf). Both read 20 December 2026. This is software advice, not legal advice.',
        },
        {
            kind: 'steps',
            eyebrow: 'How it goes',
            h2: 'From “it’s all in Excel” to live',
            items: [
                ['Call', '30 minutes', 'You show us how a job order moves today. The messy version. Share the actual sheet if you can.'],
                ['Written scope', 'A few days', 'Screens, stages, what gets imported and one fixed quote. Read it, cross things out.'],
                ['Database first', '2–3 weeks', 'Your old CVs and Excel sheets go in, cleaned and de-duplicated. The team starts searching.'],
                ['The rest, in stages', '6–10 weeks in all', 'Pipeline, WhatsApp, parsing, invoices. Each one goes live when it’s ready, not at the end.'],
                ['After launch', 'Ongoing', 'Someone will want a new column by week two. That’s normal.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Recruitment agency software, the usual questions',
    related: {
        heading: 'More for agencies',
        links: [
            { href: '/blogs/ready-made-vs-custom-recruitment-software', label: 'Ready-made vs custom recruitment software', body: 'The per-seat maths for a 10-recruiter agency, over three years.' },
            { href: '/blogs/recruitment-tracker-excel', label: 'Free recruitment tracker in Excel', body: 'Download it, use it today, outgrow it later.' },
            { href: '/blogs/how-to-start-a-placement-agency-in-india', label: 'How to start a placement agency in India', body: 'Registrations, fees, terms and the first clients.' },
        ],
    },
    author:
        'A [Mumbai software studio](/software-development-agency-mumbai) building custom business software and [AI automation](/ai-automation-agency) for Indian companies, including a gym system for Aim Fitness in Thane and a 60-agent calling setup for FC BPO.',
    estimate: {
        heading: 'Tell us how your desk runs',
        lead: 'Four quick answers. We come back with what we’d build first and a written quote.',
        formLocation: 'estimate-form-recruitment',
        fields: [
            { name: 'agency_type', label: 'What do you recruit for?', options: ['General placement', 'IT / contract', 'Executive search', 'Campus / bulk hiring', 'A mix'] },
            { name: 'recruiters', label: 'How many recruiters?', options: ['1–3', '4–10', '11–30', 'More than 30'] },
            { name: 'current_setup', label: 'Where are your CVs today?', options: ['Excel and folders', 'Gmail and WhatsApp', 'Another software', 'All of the above'] },
            { name: 'first_problem', label: 'What would you fix first?' },
        ],
    },
    updated: LAST_UPDATED,
    updatedIso: LAST_UPDATED_ISO,
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What is recruitment agency software?',
        answer:
            'It’s one system that holds your candidates, clients, job orders, interviews, joinings and invoices. A company’s HR tool tracks people applying to one employer. An agency’s tool has to match one candidate against many clients, watch replacement periods and bill a fee when somebody joins. Nexona builds that second kind, custom.',
    },
    {
        question: 'Which is the best recruitment software for agencies in India?',
        answer:
            'The one that matches how you earn. Check four things: can it search your old CVs quickly, does it count your replacement period, does it raise a GST invoice in your format, and who owns the data if you leave. A custom build lets you say yes to all four, because you decide them.',
    },
    {
        question: 'How much does recruitment agency software cost?',
        answer:
            'It depends on three things: how many modules you want, how much old data needs cleaning, and what it connects to, such as WhatsApp, job portals or Tally. After a 30-minute call you get a fixed quote in writing. There are no per-seat fees, so hiring your eleventh recruiter doesn’t raise your software bill.',
    },
    {
        question: 'Can you import our old Excel sheets and CV folders?',
        answer:
            'Yes. Excel, Google Sheets, PDF and Word CVs, scanned copies, and exports from your current software. We map the columns, parse the files and merge duplicates by phone and email. You see a test import first and approve it before anything goes live.',
    },
    {
        question: 'How does resume parsing work?',
        answer:
            'You upload a CV or a candidate sends it on WhatsApp. AI reads the file and fills in name, phone, location, skills, experience, employers and notice period. Scanned CVs and phone photos go through text recognition first. Your recruiter sees the filled form beside the original and corrects anything before saving.',
    },
    {
        question: 'Can the software send WhatsApp messages to candidates?',
        answer:
            'Yes, through the official WhatsApp Business API. Interview slots, reminders, document requests and “are you still looking?” messages go out from your business number, and replies land on the candidate’s record. Every recruiter sees the same conversation, so nobody asks the same question twice.',
    },
    {
        question: 'Will it connect to Naukri and other job portals?',
        answer:
            'Where a portal gives API or export access on your plan, we connect it. Otherwise the CVs you download are dropped in and parsed in bulk, and job-alert emails can be read automatically. We check your exact portal accounts during scoping and write down what will connect and how.',
    },
    {
        question: 'How long does it take to build?',
        answer:
            'The first module, normally the candidate database with your old data loaded, typically goes live in 2–3 weeks. A full recruitment management system with pipeline, WhatsApp, parsing and invoicing typically takes 6–10 weeks in all. You use each part as it lands.',
    },
    {
        question: 'Who owns the software and the candidate data?',
        answer:
            'You do. The code, the database and the hosting account are in your agency’s name. Staff get their own logins with limited access, exports are logged, and access ends the moment you switch a user off. You can take the whole thing to another developer whenever you like.',
    },
]
