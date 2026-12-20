import type { BlogPost } from './types'

// AI-answer post: "how do maid / nanny / nursing agencies handle replacements
// faster". Feeds /maid-agency-software and /home-healthcare-software.
// No Nexona price (user, 2026-12-20). No statistics: none could be sourced, so
// the bench sum below is labelled as a made-up example.

export const POST: BlogPost = {
    slug: 'maid-and-nurse-agency-replacements',
    title: 'How Maid and Nurse Agencies Can Handle Replacements Faster',
    metaTitle: 'How Maid & Nurse Agencies Handle Replacements Faster',
    description:
        'How maid, nanny and nursing agencies can send a replacement faster: keep a bench, rank backups, ask three at once, tell the family first and count every change.',
    excerpt:
        'A replacement plan for maid, nanny and nursing agencies: the bench, the ranking, the message, the rule families can see, and what to automate first.',
    category: 'Home Services & Care',
    published: '2026-12-20',
    readingMinutes: 6,
    keywords: [
        'maid agency replacement policy',
        'nurse replacement for home care agency',
        'nanny agency replacement guarantee',
        'home care agency shift replacement',
        'how to manage a maid agency',
        'how to run a nursing bureau',
        'caretaker agency software',
    ],
    relatedServices: [
        { label: 'Maid Agency Software', href: '/maid-agency-software' },
        { label: 'Home Healthcare Software', href: '/home-healthcare-software' },
        { label: 'AI Voice Agents', href: '/ai-voice-agent-development' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: 'Decide the replacement before you need it. Keep a bench of free workers and confirm it every week. For each active placement, store two or three ranked backups. When someone cancels, message the top three at once and take the first yes. Tell the family before they call you. Count every replacement against the number you promised. Software can do the ranking, the messages and the counting. A coordinator makes the final call.',
        },
        { type: 'h2', text: 'Why do replacements take so long?' },
        {
            type: 'p',
            text: 'It’s rarely a shortage of people. You have 300 in the register. What you don’t have is the answer to “who’s free today, near Mulund, and can handle a tracheostomy?” So a coordinator starts dialling. The first phone is switched off. The second one’s in her village till the 4th. Forty minutes gone, and the family’s already rung twice.',
        },
        { type: 'h2', text: 'Step 1: Keep a bench, and check it weekly' },
        {
            type: 'p',
            text: 'A bench is a short list of people who’ve said yes to being called. Not everyone in your register. Ask them one question every Sunday: free this week, or not? Workers who say no still count as a win. That’s a call you don’t make on Tuesday.',
        },
        {
            type: 'p',
            text: 'How big? Work it out from your own numbers. A made-up example: 80 active nurses, four last-minute cancellations in a normal week, one in two bench workers says yes when asked. You’d want eight or so on the bench, spread over your areas. Count your own cancellations for four weeks first. The number’s usually a surprise.',
        },
        { type: 'h2', text: 'Step 2: Rank backups before anyone cancels' },
        {
            type: 'table',
            caption: 'What to rank on, in this order',
            columns: ['Check', 'Nurse or attendant', 'Maid, nanny or cook'],
            rows: [
                ['1. Can do the work', 'Skill: ventilator, injections, wound care', 'Infant care, cooking style, live-in'],
                ['2. Is free', 'Off this shift, rested since the last one', 'Not placed, not on trial'],
                ['3. Knows them', 'Has cared for this patient before', 'Worked with the family, or the building'],
                ['4. Can get there', 'Travel time at that hour', 'Same line, or willing to move in'],
                ['5. Fits the home', 'Language, gender if the patient asks', 'Language, diet, pets'],
            ],
        },
        {
            type: 'p',
            text: 'Skill first, always. A nearby nurse who’s never handled a feeding tube isn’t a backup. She’s a second problem.',
        },
        { type: 'h2', text: 'Step 3: Ask three people at once' },
        {
            type: 'p',
            text: 'One at a time is polite and slow. Send the offer to the top three with everything they need to decide, then give it to whoever replies first. Tell the other two straight away that it’s filled, or they’ll stop answering you by February.',
        },
        {
            type: 'p',
            text: 'A message that works: **“Night shift today, 8 pm–8 am. Elderly patient, Mulund West, 6 minutes from the station. ₹___ for the shift. Reply YES to take it.”** Area, hours, pay. If you leave out the pay, they call you to ask, and you’re back on the phone.',
        },
        {
            type: 'cta',
            heading: 'Want this to run by itself?',
            text: 'We build the bench, the ranking and the WhatsApp offers into one system for your agency. Your coordinator just approves.',
            buttonLabel: 'Show me how',
        },
        { type: 'h2', text: 'Step 4: Tell the family before they ask' },
        {
            type: 'p',
            text: 'Two messages. The first goes out the minute you know: “Sunita can’t come tonight. We’re arranging someone and will confirm by 6.” The second carries the new person’s name, photo, ID and arrival time. Families forgive a change. Silence, not so much.',
        },
        { type: 'h2', text: 'Step 5: Count replacements where both sides can see' },
        {
            type: 'p',
            text: 'If you promise free replacements, write down four things at the start:',
        },
        {
            type: 'ul',
            items: [
                'How many, and over how long',
                'When the clock starts: day one, or the end of the trial',
                'What doesn’t count — family moved, duties changed, salary cut',
                'How many hours or days you get to send someone',
            ],
        },
        {
            type: 'p',
            text: 'Then record each change with its reason. After sixty of them, read the reasons. If half say “salary”, your problem isn’t replacements. You’re under-quoting wages to win the booking.',
        },
        { type: 'h2', text: 'What should you automate first?' },
        {
            type: 'table',
            caption: 'Our order, if it were our agency',
            columns: ['Order', 'Automate', 'Why here'],
            rows: [
                ['First', 'The weekly availability question', 'Everything after it depends on knowing who’s free'],
                ['Second', 'Backup ranking', 'Turns 40 minutes of calls into a list'],
                ['Third', 'Shift offers on WhatsApp', 'Three people asked in one go'],
                ['Fourth', 'Family updates', 'Cuts the incoming calls'],
                ['Fifth', 'Replacement counter', 'Ends the “you promised” conversation'],
            ],
        },
        {
            type: 'p',
            text: 'For nurses and attendants, that’s the roster side of [home healthcare software](/home-healthcare-software). For maids, nannies, cooks and drivers it’s [maid agency software](/maid-agency-software), with trials and fees added. Agencies that do both can run them on one list. In Mumbai we’ll come and [look at the register with you](/placement-agency-software-mumbai).',
        },
    ],
    faq: [
        {
            question: 'How can a home care agency find a replacement nurse quickly?',
            answer:
                'Keep a weekly-confirmed list of free nurses and rank two or three backups per patient by skill, availability, past visits and distance. When a shift opens, message the top three together and assign the first who accepts. Software can rank and message automatically while a coordinator approves the final choice.',
        },
        {
            question: 'What should a maid agency’s replacement policy include?',
            answer:
                'The number of free replacements, the period they cover, when the period starts, what doesn’t count as a replacement, and how long you have to send someone. Put it on the same page as the fee, get the family to confirm it on WhatsApp, and log every change with a reason.',
        },
        {
            question: 'How many backup workers should an agency keep?',
            answer:
                'Work from your own numbers. Count last-minute cancellations over four weeks, then divide by the share of bench workers who say yes when asked. If four shifts a week open up and half of people asked accept, you need about eight confirmed as free, spread across the areas you serve.',
        },
        {
            question: 'What software do maid and nursing agencies use to manage staff?',
            answer:
                'They need worker profiles, weekly availability, matching, shift or trial tracking, a replacement counter, and billing. Nexona Labs builds this custom for Indian agencies, with WhatsApp offers to workers, updates to families and no per-worker fee. Nursing bureaus also get rosters, visit check-ins and care notes.',
        },
    ],
    cta: {
        heading: 'Tell us about your last bad replacement',
        text: 'Thirty minutes, free. We’ll trace what happened step by step and show you which steps a system could have done while you were still dialling.',
    },
}
