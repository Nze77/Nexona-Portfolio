import type { BlogPost } from './types'

// Owns: Maharashtra Private Placement Agencies (Regulation) Act 2025 (20/mo IN,
// 70 in Oct 2026) and the "do I have to register" questions AI answers get.
// Feeds /placement-agency-software-mumbai. No Nexona price (user, 2026-12-20).
//
// SOURCE: Act XXIV of 2025, full text read 20 December 2026 (prsindia.org PDF).
// Section numbers below are from that text. NO commencement notification was
// found. TODO: when the Gazette date is known, add it here and on the Mumbai
// page, and bump `updated`.

const ACT = 'https://prsindia.org/files/bills_acts/acts_states/maharashtra/2025/Act24of2025MH.pdf'

export const POST: BlogPost = {
    slug: 'maharashtra-private-placement-agencies-act',
    title: 'Maharashtra Private Placement Agencies Act, 2025: What Your Agency Has to Do',
    metaTitle: 'Maharashtra Private Placement Agencies Act 2025 Guide',
    description:
        'Who must register under the Maharashtra Private Placement Agencies Act 2025, the records to keep, the 60-day report, deadlines and penalties, in plain words.',
    excerpt:
        'Registration, the placement register, the 60-day report and the penalties in Maharashtra’s 2025 placement agency law, section by section, in plain words.',
    category: 'Compliance',
    published: '2026-12-20',
    readingMinutes: 7,
    keywords: [
        'Maharashtra Private Placement Agencies Regulation Act 2025',
        'Maharashtra private placement agencies act',
        'placement agency registration Maharashtra',
        'placement agency licence Mumbai',
        'placement agency rules Maharashtra',
        'register of placement format',
    ],
    relatedServices: [
        { label: 'Placement Agency Software Mumbai', href: '/placement-agency-software-mumbai' },
        { label: 'Recruitment Agency Software', href: '/recruitment-agency-software' },
        { label: 'Overseas Recruitment Software', href: '/overseas-recruitment-agency-software' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: `The Maharashtra Private Placement Agencies (Regulation) Act, 2025 says no private placement agency may work in the state without a registration certificate. The certificate lasts five years. You must report each placement within 60 days and keep a register of everyone you place. Working without registration can mean up to three years in prison and a fine up to ₹1 lakh. The Act was published on 28 April 2025 and starts on a date the state notifies, so check the current status. [Read the Act](${ACT}).`,
        },
        { type: 'h2', text: 'Is the Act in force yet?' },
        {
            type: 'p',
            text: 'We couldn’t find a commencement notification when we checked on 20 December 2026. The Act itself says it begins on a date the government notifies in the Official Gazette. [Draft rules were published on 28 October 2025](https://www.simpliance.in/India/LEI/govt_notification/Mizoram/draft-notification-of-the-maharashtra-private-placement-agencies-regulation-rules-2025-7713). Ask the state’s skill and employment department, or your lawyer, before you plan around a date.',
        },
        {
            type: 'p',
            text: 'The useful way to see it: once it starts, existing agencies have 180 days to get their certificate. A clean register of past placements takes longer than that if yours is in three notebooks.',
        },
        { type: 'h2', text: 'Who has to register?' },
        {
            type: 'ul',
            items: [
                '**Agencies in Maharashtra**, whether they place people inside or outside the state.',
                '**Agencies outside Maharashtra** that place people in the state.',
                '**Overseas placement.** The definition names it directly.',
                '**Any size.** The Act has no minimum turnover or headcount.',
            ],
        },
        {
            type: 'p',
            text: 'Colleges placing their own students straight with employers don’t need to register. They do have to send the placement details within 60 days.',
        },
        { type: 'h3', text: 'Do maid and nurse agencies have to register?' },
        {
            type: 'p',
            text: 'Not clear, and we’d rather say that than guess. The Act defines placement as appointment in an “establishment”, meaning an office or place where a trade, business or occupation is carried on. A hospital or clinic fits. A family’s flat, maybe not. An agency that does both should assume the hospital side counts and ask a lawyer about the rest.',
        },
        { type: 'h2', text: 'What does the Act ask you to do?' },
        {
            type: 'table',
            caption: 'Duties under section 9, and what to set up',
            columns: ['Duty', 'What to set up'],
            rows: [
                ['Report each placement to the Registering Authority within 60 days', 'A due date next to every joining'],
                ['Keep a register: name, sex, permanent and correspondence address, photo, nature of work, employer', 'Collect the photo and both addresses at registration, not at joining'],
                ['Show the register when asked', 'An export you can print by date range'],
                ['Signboard with name, address, contact and registration number', 'Order it when the number arrives'],
                ['Display the certificate in the office and on your website', 'One page on the site'],
                ['Registration number on every official communication', 'Letterhead, invoice, email footer, offer template'],
                ['Declare and publish your service charges', 'A fee list, with a date on it'],
                ['Give the job that was promised; get consent for any alternative', 'Save the first offer and the yes'],
                ['Don’t share job-seeker data except with the employer or the Government', 'Stop forwarding CVs on open WhatsApp groups'],
                ['Respect the legal minimum age', 'Check date of birth against an ID'],
            ],
        },
        {
            type: 'cta',
            heading: 'Want the register to fill itself?',
            text: 'We build placement software for Mumbai agencies where the register, the 60-day dates and the fee list come out of your normal work.',
            buttonLabel: 'Talk about my register',
        },
        { type: 'h2', text: 'How long does registration take, and how long does it last?' },
        {
            type: 'table',
            caption: 'The numbers in the Act',
            columns: ['Event', 'Time'],
            rows: [
                ['Existing agencies to get a certificate', 'Within 180 days of the start date'],
                ['Decision on your application', 'Within 45 days'],
                ['Certificate valid for', '5 years, not transferable'],
                ['Apply for renewal', 'At least 45 days before expiry'],
                ['Reply to a suspension order', '15 days'],
                ['Appeal against a refusal, suspension or cancellation', '60 days'],
                ['Report a placement', '60 days'],
            ],
        },
        {
            type: 'p',
            text: 'Forms, fees and the exact register layout come from the rules, not the Act. Don’t pay anyone who quotes you a final government fee without showing you the final rules.',
        },
        { type: 'h2', text: 'What are the penalties?' },
        {
            type: 'ul',
            items: [
                '**No registration (section 11(1)):** up to three years’ imprisonment, and a fine up to ₹1 lakh.',
                '**Any other breach (section 11(2)):** a fine of at least ₹50,000, up to ₹3 lakh.',
                '**Companies and firms (section 12):** the people in charge can be held liable along with the business.',
            ],
        },
        {
            type: 'p',
            text: 'Certificates can be cancelled too. False documents, misusing candidate data, taking a fee and not providing the service, or looking like a government body on your letterhead. That last one is oddly specific. Someone must have done it.',
        },
        { type: 'h2', text: 'What should you do this month?' },
        {
            type: 'ol',
            items: [
                'List every placement you can still prove. Name, employer, date.',
                'Start taking a photo and both addresses from every new candidate.',
                'Put a 60-day date beside each joining. A spreadsheet is fine: our [free recruitment tracker](/blogs/recruitment-tracker-excel) has the joining date column already.',
                'Write down your service charges as they really are.',
                'Check the Gazette, or ask someone who does, once a month.',
            ],
        },
        {
            type: 'p',
            text: 'After that it’s a software question. We put the register, reminders and document storage inside [placement agency software for Mumbai](/placement-agency-software-mumbai), and the same records run through [overseas recruitment](/overseas-recruitment-agency-software) if you send people abroad. Opening a new agency? Start with [how to start a placement agency in India](/blogs/how-to-start-a-placement-agency-in-india).',
        },
        {
            type: 'p',
            text: 'This is a plain-words summary by a software company, not legal advice.',
        },
    ],
    faq: [
        {
            question: 'Is registration compulsory for placement agencies in Maharashtra?',
            answer:
                'Yes, under the Maharashtra Private Placement Agencies (Regulation) Act, 2025, once it is in force. No agency may carry out placement activities in the state without a valid certificate. Existing agencies get 180 days from the commencement date. The certificate is valid for five years and can’t be transferred.',
        },
        {
            question: 'What is the penalty for running a placement agency without registration in Maharashtra?',
            answer:
                'Section 11(1) sets imprisonment up to three years and a fine up to ₹1 lakh. Other breaches of the Act, such as not keeping the register or not reporting placements, carry a fine between ₹50,000 and ₹3 lakh. People in charge of a company can be held liable too.',
        },
        {
            question: 'What records must a placement agency keep in Maharashtra?',
            answer:
                'A register of people placed, with name, sex, permanent address, correspondence address, photo, nature of work and employer details. The agency must also report each placement within 60 days and produce its records when the Registering Authority asks. The exact form is set by the rules.',
        },
        {
            question: 'Does the Act apply to overseas recruitment agencies?',
            answer:
                'Yes. The definition of a private placement agency includes overseas placement. The Act also says it applies in addition to other laws, so an overseas recruiter still needs central registration under the Emigration Act, 1983 as well.',
        },
        {
            question: 'Does the Act limit how much an agency can charge?',
            answer:
                'The text of the Act doesn’t set a maximum. It requires the agency to declare and publish its service charges, in the manner the rules prescribe. Overseas agents have a separate central limit of ₹30,000 plus GST from a worker.',
        },
    ],
    cta: {
        heading: 'Get your records ready before the clock starts',
        text: 'Show us your register on a free 30-minute call, or at your office in Mumbai. We’ll tell you what’s missing and what can be automated.',
    },
}
