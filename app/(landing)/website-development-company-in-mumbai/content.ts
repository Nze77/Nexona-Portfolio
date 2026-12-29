import type { AgencyPageContent, FaqItem } from '../../components/AgencyLandingPage'
import {
    BUILDER_SCORES,
    BUILDER_SCORES_SOURCE,
    FASTEST_CLIENT_LCP,
    FASTEST_CLIENT_SCORE,
    LCP_TEST_DATE,
    WEBSITE_PRICE_LABEL,
    WEBSITE_TIMELINE,
} from '../../data/websiteOffer'

// ── Rules for this page ──────────────────────────────────────────────────────
// OWNS: website / web development company in Mumbai, website design(ing)
// company in Mumbai, website designer in Mumbai. The non-city "website
// development services / company" terms belong to /website-development-services.
// "Web development company Navi Mumbai" stays with the Navi Mumbai page: link
// there, don't target it here.
// PRICE, TIMELINE, CLIENT NAMES: see app/data/websiteOffer.ts.
// PLATFORM: custom coded only (user, 2026-12-29).
// SOURCE: "from ₹4,999" adverts for Mumbai websites seen 29 Dec 2026 on a
// ranking agency page (webzo.in). Deliberately not named in the copy.
// Speed scores: see websiteOffer.ts. The full score table is on the India page.

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Website Development Mumbai',
    updated: '29 December 2026',
    updatedIso: '2026-12-29',
    h1: `Website Development Company in Mumbai. Custom Coded, From ${WEBSITE_PRICE_LABEL}.`,
    intro: `Nexona Labs is a website development company in Mumbai. We design and custom code business websites for the fastest load times, starting from ${WEBSITE_PRICE_LABEL}, and a normal one goes live in ${WEBSITE_TIMELINE}. Our fastest client site scores ${FASTEST_CLIENT_SCORE} out of 100 on Google’s mobile speed test. You get the price in writing, and full control of everything we build.`,
    cta: 'Get a website quote',
    anchor: { href: '/projects', label: 'Read all our client reports' },
    points: [
        { value: `From ${WEBSITE_PRICE_LABEL}`, label: 'Starting price' },
        { value: WEBSITE_TIMELINE, label: 'First call to live' },
        { value: `${FASTEST_CLIENT_SCORE} / 100`, label: 'Mobile speed score, our fastest client site' },
        { value: 'Full control', label: 'Your code, your domain' },
    ],
    sections: [
        {
            kind: 'list',
            id: 'price',
            eyebrow: 'Price',
            h2: 'What does a website cost in Mumbai?',
            lead: `Ours start from ${WEBSITE_PRICE_LABEL}. You’ll also see Mumbai websites advertised at ₹4,999. That can be an honest price for a ready template with your logo on it, so ask what you’re getting. Here’s how to read any quote, ours included.`,
            items: [
                ['Template or custom', 'Ask it exactly like that. A template isn’t a crime. Paying a custom price for one is annoying, though.'],
                ['Year two', 'Domain, hosting, maintenance. A low first bill sometimes has a rude second one behind it.'],
                ['Content', 'Text, photos and product data. If the quote doesn’t say who does it, you do it.'],
                ['Changes', 'How many rounds, and what a change costs after launch. Get the number.'],
                ['Tax', 'With GST or without. Two quotes can look 18% apart and be identical.'],
            ],
            note: 'The longer version, with published prices from other companies, is in [website development cost in India](/blogs/website-development-cost-in-india).',
            cta: true,
        },
        {
            kind: 'features',
            id: 'services',
            eyebrow: 'What we make',
            h2: 'Website design and web development in Mumbai, one team',
            lead: 'Some studios draw and some studios code, and you end up carrying messages between them. We do both, so the design and the code get argued about in one place.',
            items: [
                ['Business websites', 'Home, services, about, contact, and the two or three pages that do the selling. Built so an enquiry takes one thumb.'],
                ['Product catalogues', 'Sizes, specs, photos, a quote button on each item. Good for a Vasai factory with 340 SKUs and a sales team tired of emailing PDFs.'],
                ['Landing pages', 'One page, one offer, one form. For ads, where every extra second of loading is money you already paid Google.'],
                ['Website redesign', 'New design and code, and the old addresses redirected so you keep the Google traffic you have.'],
                ['Brand-led websites', 'For brands where the look is the product. Motion, type, the works, tested so it still opens on an ordinary phone in a local train.'],
                ['Websites with a system behind them', 'Bookings, orders, customer logins. Our [software team in Mumbai](/software-development-agency-mumbai) handles that half.'],
            ],
        },
        {
            kind: 'columns',
            id: 'research',
            eyebrow: 'More than design',
            h2: 'Pages planned to get you more business',
            lead: 'You’re paying for a website so that it pays you back. Our team studies your business first, and the content writers and web developers work from the same notes.',
            items: [
                ['We learn the business', 'Your best customers, your margins, the question your sales team answers 14 times a day. That question gets its own section.'],
                ['Writers do the words', 'Clear pages about what you sell, in the words your customers search with. You check the facts.'],
                ['Developers do the rest', 'Fast pages, short forms, and a call or WhatsApp button wherever someone is ready to talk.'],
            ],
        },
        {
            kind: 'cards',
            id: 'client-websites',
            eyebrow: 'Client work',
            h2: 'Two live websites from our Mumbai web developers',
            lead: 'We keep client names off this page. The work isn’t a secret, though: it’s all in the project reports.',
            items: [
                [
                    'A commercial refrigeration company',
                    `It sells, rents and services equipment for hotels and restaurants across the Vasai-Virar side. We built the catalogue and quote requests as one fast site: main content in ${FASTEST_CLIENT_LCP} on a mobile lab test, ${LCP_TEST_DATE}.`,
                ],
                [
                    'A custom uniform and t-shirt maker',
                    'Based in Malad. Design-heavy, with embroidery-level detail on fabric weights and order minimums, because that’s what a restaurant owner asks before ordering 50 shirts. Brand and website came from us together.',
                ],
            ],
            note: '[Read all our client reports](/projects), or see [what clients say](/reviews).',
        },
        {
            kind: 'columns',
            id: 'custom-or-builder',
            eyebrow: 'Custom or builder',
            h2: 'Why not just use Wix or Shopify?',
            lead: 'For some shops, do. If you want speed and a say in everything, custom code is the better buy.',
            items: [
                [`${FASTEST_CLIENT_SCORE} against ${BUILDER_SCORES.wix}`, `Our fastest client site against the typical Wix site, on Google’s mobile speed test. The typical Shopify site gets ${BUILDER_SCORES.shopify}. Scores are out of 100, platform figures from [HTTP Archive](${BUILDER_SCORES_SOURCE}), November 2026.`],
                ['You decide, not the template', 'Layout, features, checkout steps, what happens after someone taps “send”. If you can describe it, we can code it.'],
                ['Leave with everything', 'The code runs on any host you pick. No monthly platform plan to keep the site alive, only hosting.'],
            ],
            note: 'Six platforms compared in one table: [custom website vs website builders](/website-development-services#speed-scores).',
            cta: true,
        },
        {
            kind: 'table',
            id: 'choose',
            eyebrow: 'Choosing an agency',
            h2: 'How to choose a website development company in Mumbai',
            lead: 'Ask these eight questions before you pay an advance. Ask us too. If an agency gets irritated by question three, you’ve learned what you needed.',
            table: {
                caption: 'Questions to ask a website development company in Mumbai before hiring',
                columns: ['Ask', 'Good answer', 'Be careful if'],
                rows: [
                    ['Can I open three websites you built?', 'Live links, sent the same day', 'Only screenshots'],
                    ['Is this a template or custom code?', 'A straight answer', '“It’s fully customised”'],
                    ['Who owns the code and the domain?', 'You, in writing', 'The domain is in their name'],
                    ['Who researches my business and writes the pages?', 'Named people on their team', '“Just send us the content”'],
                    ['Who exactly will build it?', 'A name', 'It gets passed to someone you never meet'],
                    ['What will I pay in year two?', 'A figure', 'It’s “very nominal”'],
                    ['How fast will it load on a phone?', 'They show you a test', '“It depends on your internet”'],
                    ['What happens if I want to leave?', 'You take the files', 'Silence'],
                ],
            },
            note: 'Question seven takes a minute to check yourself. Paste any website they’ve built into Google’s free [PageSpeed Insights](https://pagespeed.web.dev/) and look at the mobile tab. [2.5 seconds or less](https://web.dev/articles/lcp) for the main content is good.',
        },
        {
            kind: 'cards',
            id: 'design-or-development',
            eyebrow: 'Design or development',
            h2: 'Do you need a website designer or a web developer?',
            lead: 'Usually both, for one project. A website designer decides how it looks and what people notice first. A developer makes it load, work and keep working.',
            items: [
                ['Hire only a designer if', 'you already have a developer you trust, and the current site works but looks tired.'],
                ['Hire only a developer if', 'the design is finished and approved. Approved by everyone. Including the partner who’s travelling.'],
                ['Hire a freelancer if', 'it’s a small site, your deadline is loose and you’re happy to manage it. Mumbai has good ones.'],
                ['Hire a company if', 'the site has to bring in business and someone needs to answer the phone when a form breaks in month seven.'],
            ],
        },
        {
            kind: 'columns',
            id: 'areas',
            eyebrow: 'Where we work',
            h2: 'Web development across Mumbai, from Andheri to Thane',
            lead: 'Calls and a shared private link do most of the work, so your pin code doesn’t change the price.',
            items: [
                ['Western suburbs', 'Andheri, Goregaon, Malad, Borivali, and up the line to Vasai and Virar. Traders, studios, clinics, small factories.'],
                ['Central and south', 'Lower Parel, Worli, BKC, Fort. Consultants, finance firms, brands with strong views on fonts.'],
                ['Thane and beyond', 'Powai, Mulund, Thane West. For Vashi, Belapur or Airoli, start with our [Navi Mumbai page](/software-development-company-in-navi-mumbai).'],
            ],
            note: 'Not in Mumbai at all? The same team, the same price: [website development services across India](/website-development-services).',
        },
        {
            kind: 'steps',
            id: 'process',
            eyebrow: 'Process',
            h2: 'From first call to live website',
            lead: `${WEBSITE_TIMELINE} for a normal business site. Your part is mostly answering questions and finding the good version of the logo.`,
            items: [
                ['Free call', '30 minutes', 'You explain the business like you would to a new salesperson. We ask what a good enquiry looks like.'],
                ['Written quote', 'After the call', 'Price, pages, what’s included, what isn’t.'],
                ['Design', 'First half', 'You see real screens with your real text. Not lorem ipsum.'],
                ['Code', 'Second half', 'On a private link, updated as we go. Look at it on your phone, in bed, whenever.'],
                ['Launch', 'Final days', 'Forms tested, redirects checked, logins handed over.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Questions Mumbai businesses ask us',
    related: {
        heading: 'Read next',
        links: [
            { href: '/blogs/website-development-cost-in-india', label: 'Website development cost in India', body: 'What other companies publish, by website type, plus the yearly bills.' },
            { href: '/mobile-app-development-company-in-mumbai', label: 'Mobile app development in Mumbai', body: 'For customers who come back often enough to keep an icon.' },
            { href: '/website-development-services', label: 'What our website service includes', body: 'Page plan to launch, and why custom code loads faster.' },
        ],
    },
    author: 'A software and website studio in Mumbai. We designed and coded the client websites described on this page.',
    estimate: {
        heading: 'Get your website quote',
        lead: 'Three quick answers. We reply with a rough price and a time to talk.',
        formLocation: 'estimate-form-website-mumbai',
        fields: [
            { name: 'type', label: 'What do you need?', options: ['A new website', 'A redesign', 'A landing page for ads', 'A product catalogue', 'Not sure yet'] },
            { name: 'when', label: 'When do you want it live?', options: ['Within 2 months', 'In 3 to 6 months', 'Just exploring'] },
            { name: 'current', label: 'Your current website, or your business name' },
        ],
    },
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'Which is the best website development company in Mumbai?',
        answer: 'There’s no honest single answer, so test for it. Open three live websites from each agency on your phone, run one through PageSpeed Insights, and ask who owns the code. Nexona Labs builds custom-coded websites in Mumbai from a published starting price, and our project reports are open for you to check.',
    },
    {
        question: 'How much does a website cost in Mumbai?',
        answer: `At Nexona Labs, a website starts from ${WEBSITE_PRICE_LABEL}. The final figure depends on the number of page layouts, who writes the content and what the site connects to. Elsewhere in Mumbai you’ll see adverts from ₹4,999, so check whether you’re comparing a template with custom code.`,
    },
    {
        question: 'How long does it take to build a website?',
        answer: `${WEBSITE_TIMELINE} for a normal business website, counted from the first call to the day it goes live. The usual delay is content: photos, prices, the founder’s bio. Start collecting those while we design and you’ll land nearer the four-week end.`,
    },
    {
        question: 'Do you do website design as well as development?',
        answer: 'Yes. The same team designs and codes your website, so nothing gets lost between two companies. You approve the design on phone and desktop first, then we write the code. If you already have a finished design from your own designer, send it over and we’ll build from that.',
    },
    {
        question: 'Can you redesign my existing website?',
        answer: 'Yes. We look at which pages bring visitors today, keep those, and rebuild the rest with new design and code. Old addresses get redirected to the new ones, so links and Google results keep working. Send us the current link before the call and we’ll arrive with notes.',
    },
    {
        question: 'Will I own my website and domain?',
        answer: 'Yes, both. The code is in your name from day one, and the domain should be registered to your company, not to us or any other agency. If your domain currently sits in an old vendor’s account, fix that first. We can tell you what to ask them for.',
    },
    {
        question: 'How fast will my website load?',
        answer: `We custom code for the fastest load times your content allows. Our fastest client site scores ${FASTEST_CLIENT_SCORE} out of 100 on Google’s mobile speed test and shows its main content in ${FASTEST_CLIENT_LCP}, tested ${LCP_TEST_DATE}. Large videos and heavy animation add time, so we test the design early and tell you what each one costs.`,
    },
    {
        question: 'Do you look after the website once it’s live?',
        answer: 'Yes, on a yearly maintenance plan if you want one. It’s quoted separately, so you can see what you’re paying for. You can also take the code to another developer at any time. Either way you leave the launch with every login, and a list of what lives where.',
    },
]
