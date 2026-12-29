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
// OWNS: "website development services" and "website development company"
// without a city, plus the India variants. The Mumbai page owns every "in
// Mumbai" query, and the Navi Mumbai software page keeps "web development
// company Navi Mumbai". The cost guide owns "website development cost in India".
// PRICE, TIMELINE, CLIENT NAMES: see app/data/websiteOffer.ts.
// PLATFORM: custom coded only (user, 2026-12-29). Never offer WordPress or
// Shopify builds here. An honest comparison with them is fine.
// SOURCES, read 29 Dec 2026: web.dev/articles/lcp (2.5 seconds or less is "good");
// support.wix.com, a Wix site has to be hosted on Wix's servers; shopify.com/in/pricing,
// Basic is ₹1,994 a month paid monthly. Speed scores: see websiteOffer.ts.

export const PAGE: AgencyPageContent = {
    breadcrumb: 'Website Development',
    updated: '29 December 2026',
    updatedIso: '2026-12-29',
    h1: 'Website Development Services in India, Custom Coded for the Fastest Load Times',
    intro: `Website development services from Nexona Labs start from ${WEBSITE_PRICE_LABEL}. We design your website, write the code ourselves in Next.js, and put it live in ${WEBSITE_TIMELINE}. No theme, no stack of plugins. Our fastest client site scores ${FASTEST_CLIENT_SCORE} out of 100 on Google’s mobile speed test. The typical Wix site scores ${BUILDER_SCORES.wix}. And you get full control, because the code is yours.`,
    cta: 'Get a price for your website',
    anchor: { href: '/projects', label: 'Read all our client reports' },
    points: [
        { value: `From ${WEBSITE_PRICE_LABEL}`, label: 'Starting price, quoted in writing' },
        { value: WEBSITE_TIMELINE, label: 'First call to live, for a normal business site' },
        { value: `${FASTEST_CLIENT_SCORE} / 100`, label: `Mobile speed score, our fastest client site, ${LCP_TEST_DATE}` },
        { value: 'Full control', label: 'Code, domain and content are yours' },
    ],
    sections: [
        {
            kind: 'cards',
            id: 'client-websites',
            eyebrow: 'Client websites',
            h2: 'Websites we’ve built, and what they had to do',
            lead: 'Two of ours, both live, both custom coded in Next.js. Different jobs. One has to sell a walk-in cold room to a hotel kitchen, the other has to make a t-shirt order feel like a decision.',
            items: [
                [
                    'Commercial refrigeration: sales, rentals and service',
                    `Ice machines, cold rooms, bar fridges, and three kinds of visitor: someone buying, someone renting, someone whose freezer just died. The product range sits in one catalogue with a quote request next to it. Main content shows in ${FASTEST_CLIENT_LCP} on a mobile lab test.`,
                ],
                [
                    'Custom apparel: uniforms and t-shirts',
                    'Picture a café owner ordering uniforms for the first time, who has no idea what GSM means. The site explains fabric weight, stitching and the minimum of 50 pieces before anybody has to ask on WhatsApp. Loud design, too.',
                ],
            ],
            note: 'There’s more, including the software and AI work. [Read all our client reports](/projects).',
        },
        {
            kind: 'features',
            id: 'services',
            eyebrow: 'What you get',
            h2: 'What do website development services include?',
            lead: 'Website development services cover everything between an idea and a live website: planning the pages, designing them, writing the code, connecting forms and tools, testing on real phones, and putting it on your domain. Ours come as one job with one price. You don’t hire a designer and then go looking for a developer.',
            items: [
                ['Page plan', 'Which pages, in what order, and what each one should make a visitor do. It’s a boring document. It also saves the most money, because moving a box on paper costs nothing.'],
                ['Website design', 'Drawn for your business, phone screen first. You see it and change it before we write code.'],
                ['Custom code in Next.js', 'Written for your pages and nothing else. That’s where the speed comes from.'],
                ['Forms that reach you', 'Enquiries land in your email, your CRM or both. We send test ones from an actual phone, because a contact form that quietly fails for three weeks is a horrible thing to discover.'],
                ['Search basics', 'Page titles, clean URLs, a sitemap, structured data and redirects from your old pages. Google can read the site on day one. Ranking takes longer, and content.'],
                ['Launch and handover', 'Your domain, your analytics, your logins. We walk you through all of it on a call.'],
            ],
            note: 'Need logins, dashboards or orders behind the website? That’s closer to [custom business software](/business-management-software-development). Want to sell the thing by subscription? [SaaS development](/saas-development-services).',
        },
        {
            kind: 'columns',
            id: 'research',
            eyebrow: 'Built to earn',
            h2: 'We research your business before we build your website',
            lead: 'A website should bring you more business and earn back what you paid for it. So we start with what you sell and who buys it. Then our content writers and web developers make the pages together.',
            items: [
                ['Research first', 'What you sell, which jobs make you money, what buyers type into Google, and what your competitors’ websites say. Some of that last part is very funny.'],
                ['Written by content writers', 'They turn it into pages that answer a buyer’s questions in order. Price, proof, delivery, whatever your customers ask on the phone.'],
                ['Built to get the enquiry', 'Our developers put the call, WhatsApp and quote buttons where a reader is ready to use them, and keep the page fast enough that people stay.'],
            ],
            note: 'Talking to other agencies too? Ask each one who researches your business and who writes the pages. Here, we do both.',
        },
        {
            kind: 'columns',
            id: 'speed',
            eyebrow: 'Load time',
            h2: 'Why custom-coded websites get the fastest load times',
            lead: 'Because the phone only downloads what the page needs. Google’s guidance is that the main content should show [within 2.5 seconds](https://web.dev/articles/lcp). A theme built to suit 4,000 different businesses carries code for the other 3,999.',
            items: [
                ['No plugin pile', 'A slider, a form, a pop-up, a cookie bar. On a plugin site each one can bring its own scripts and styles. We write the small piece you need.'],
                ['Pages ready before the click', 'Most business pages don’t change between visitors, so we build them ahead of time. The server hands over a finished page.'],
                ['Images cut to size', 'A 4 MB photo from the shoot becomes a small modern file, sized for the screen asking for it. It’s the least clever fix here, and often the biggest.'],
            ],
            note: `The number we’ll stand behind: ${FASTEST_CLIENT_LCP} to main content on our fastest client site, mobile lab test, ${LCP_TEST_DATE}. Yours depends on what’s on the page. A full-screen video costs time no matter who codes it, and we’ll tell you before you fall in love with one.`,
            cta: true,
        },
        {
            kind: 'table',
            id: 'speed-scores',
            eyebrow: 'The numbers',
            h2: 'Custom website vs website builders: mobile speed scores',
            lead: 'Google has a free test called Lighthouse. It loads a page on a pretend mid-range phone with slow data and marks it out of 100. Here’s ours next to the usual options.',
            table: {
                caption: 'Mobile Lighthouse performance scores, custom-coded client site compared with website platforms',
                columns: ['Website', 'Mobile speed score', 'What was measured'],
                rows: [
                    ['Custom coded (us)', `${FASTEST_CLIENT_SCORE} / 100`, 'Our fastest client site, middle of 7 runs'],
                    ['Hostinger builder', `${BUILDER_SCORES.hostinger} / 100`, 'Median site'],
                    ['Webflow', `${BUILDER_SCORES.webflow} / 100`, 'Median site'],
                    ['Wix', `${BUILDER_SCORES.wix} / 100`, 'Median site'],
                    ['Shopify', `${BUILDER_SCORES.shopify} / 100`, 'Median site'],
                    ['WordPress', `${BUILDER_SCORES.wordpress} / 100`, 'Median site'],
                    ['Squarespace', `${BUILDER_SCORES.squarespace} / 100`, 'Median site'],
                ],
            },
            note: `Platform scores are from [HTTP Archive](${BUILDER_SCORES_SOURCE}), November 2026. Ours is from ${LCP_TEST_DATE}. Yes, that’s our best against their middle, and a light site on a builder can load well too. So run your own through [PageSpeed Insights](https://pagespeed.web.dev/) and see where you are.`,
        },
        {
            kind: 'cards',
            id: 'full-control',
            eyebrow: 'Full control',
            h2: 'What full control of a custom website means',
            lead: 'On a builder, you can change what the builder lets you change. With custom code the answer to “can we do this?” is mostly yes, and then a conversation about how long.',
            items: [
                ['Any design', 'The button goes where you want it. Nobody says “the theme doesn’t support that”.'],
                ['Any feature', 'A price calculator, a dealer login, a quote form that asks for freezer dimensions. We write it, so you aren’t searching an app store and paying monthly for each one.'],
                ['Any host', 'Move it whenever you like. A Wix site [has to run on Wix’s servers](https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere).'],
                ['No platform rent', 'Shopify’s Basic plan is [₹1,994 a month in India](https://www.shopify.com/in/pricing), paid monthly. With your own code you pay for hosting, and you choose whose.'],
                ['Your Google setup', 'Every title, URL, redirect and line of structured data can be edited. Fussy stuff. It matters when you’re stuck at position eleven.'],
                ['Your choice of developer', 'Next.js is widely used. Fall out with us and somebody else can carry on from the same code.'],
            ],
            cta: true,
        },
        {
            kind: 'table',
            id: 'compare',
            eyebrow: 'Compare',
            h2: 'Custom website development, WordPress or a website builder?',
            lead: 'Custom, if the website brings in business and speed matters. A builder is fine for a two-page site you need by Friday. WordPress suits a team that publishes all day and has somebody to look after it.',
            table: {
                caption: 'Custom-coded website compared with WordPress and website builders',
                columns: ['', 'Custom coded (us)', 'WordPress theme', 'Website builder'],
                rows: [
                    ['Mobile speed score', `${FASTEST_CLIENT_SCORE}, our fastest client site`, `${BUILDER_SCORES.wordpress}, median site`, `${BUILDER_SCORES.squarespace} to ${BUILDER_SCORES.hostinger}, median by builder`],
                    ['Control', 'Everything, down to the code', 'What the theme and plugins allow', 'What the platform allows'],
                    ['Design', 'Drawn for you', 'A theme, adjusted', 'A template, adjusted'],
                    ['Updates', 'No plugins to keep patching', 'Core, theme and plugins, regularly', 'Handled by the platform'],
                    ['Moving away', 'Take the code to any developer', 'Possible, with some work', 'Usually a rebuild'],
                    ['Monthly fee', 'Hosting', 'Hosting, plus any paid plugins', 'A subscription'],
                    ['Best for', 'Businesses that win customers online', 'Blogs and news teams', 'Testing an idea this week'],
                ],
            },
        },
        {
            kind: 'list',
            id: 'cost',
            eyebrow: 'Cost',
            h2: `Website development starts from ${WEBSITE_PRICE_LABEL}`,
            lead: 'That’s the starting point. We talk first, then you get the exact price in writing, before any work begins. Five things move it.',
            items: [
                ['Number of different layouts', 'Not pages. Thirty product pages that share one layout are one layout. Six pages that all look different are six.'],
                ['Who writes the words', 'You, us, or you-but-eventually-us. The third one is the most common.'],
                ['What it connects to', 'A CRM, a payment gateway, a booking calendar, WhatsApp. Each one is a small project hiding in a bullet point.'],
                ['Animation', 'A little helps. A lot takes days and slows the page.'],
                ['Your old website', 'Moving 200 old URLs without losing their Google rankings is careful work, and skipping it is worse.'],
            ],
            note: 'Want to know what everyone else charges? We put the published market prices side by side in [website development cost in India](/blogs/website-development-cost-in-india).',
            cta: true,
        },
        {
            kind: 'cards',
            eyebrow: 'Who it’s for',
            h2: 'Who hires a website development company like us?',
            items: [
                ['Manufacturers and distributors', 'Your buyer is comparing five suppliers in five tabs. A catalogue with real specs and a quote button gets you the call. A PDF brochure from 2019 doesn’t.'],
                ['Service businesses', 'Clinics, consultants, repair, logistics. People want to know what you do, where, and how to reach you. On a phone, while doing something else.'],
                ['New brands', 'You’ve got a name, a logo and an Instagram page. The website is where someone decides if you’re real.'],
                ['Companies with a slow website', 'It worked in 2018. Now it takes ages on a phone and nobody remembers the admin password. We rebuild it and keep the pages Google already likes.'],
            ],
            note: 'Based in the city? The [Mumbai page](/website-development-company-in-mumbai) has the questions we’d ask any agency there, us included. Customers who come back every week might want an app instead, so here’s [mobile app development](/mobile-app-development-company-in-mumbai).',
        },
        {
            kind: 'steps',
            id: 'process',
            eyebrow: 'Process',
            h2: `How a website gets built in ${WEBSITE_TIMELINE}`,
            lead: 'Closer to four if your photos and text are ready. Closer to eight if they aren’t. It’s usually the “About us” page that nobody has written.',
            items: [
                ['Call', 'Before we start', 'Thirty minutes, free. What the site is for, who visits, which websites you hate. Then a written price.'],
                ['Plan and content', 'First', 'We agree the pages and start collecting text, photos and logins on the same day.'],
                ['Design', 'Next', 'Phone and desktop screens. You comment, we change them.'],
                ['Code', 'The longest part', 'Built on a private link you can open any time, so you’re never waiting for a big reveal.'],
                ['Test and launch', 'Last', 'Real phones, slow data, every form. Then your domain points at the new site.'],
            ],
            cta: true,
        },
    ],
    faqHeading: 'Website development questions, answered',
    related: {
        heading: 'Read next',
        links: [
            { href: '/blogs/website-development-cost-in-india', label: 'Website development cost in India', body: 'Published prices by website type, yearly bills, and what a quote should list.' },
            { href: '/website-development-company-in-mumbai', label: 'Website development in Mumbai', body: 'Eight questions to ask an agency before you pay an advance.' },
            { href: '/projects', label: 'Read all our client reports', body: 'Websites, software and AI work, with links to the real thing.' },
        ],
    },
    author: 'A [Mumbai software studio](/software-development-agency-mumbai). We design and code websites, apps and business software for companies across India.',
    estimate: {
        heading: 'Get a price for your website',
        lead: 'Three questions. We come back with a rough price and a time to talk.',
        formLocation: 'estimate-form-website-development',
        fields: [
            { name: 'type', label: 'What do you need?', options: ['A new website', 'Rebuild my old website', 'A landing page', 'Not sure yet'] },
            { name: 'pages', label: 'Roughly how many pages?', options: ['1', '2 to 5', '6 to 15', 'More than 15'] },
            { name: 'business', label: 'What does your business do?' },
        ],
    },
}

export const FAQ_ITEMS: FaqItem[] = [
    {
        question: 'What are website development services?',
        answer: 'Website development services cover planning, designing, coding, testing and launching a website, plus connecting it to things like forms, a CRM or payments. At Nexona Labs it’s one job with one written price. You get a custom-coded site on your own domain, and the code belongs to you.',
    },
    {
        question: 'How much do website development services cost in India?',
        answer: `Ours start from ${WEBSITE_PRICE_LABEL}. The final price depends on how many different page layouts you need, who writes the content, what the site connects to and whether an old site has to be moved. We have a free 30-minute call first, then send the exact figure in writing.`,
    },
    {
        question: 'How long does it take to develop a website?',
        answer: `A normal business website takes us ${WEBSITE_TIMELINE}, from the first call to going live. Content decides which end you land on. If your text and photos are ready on day one, it’s nearer four weeks. If they arrive in pieces, it’s nearer eight.`,
    },
    {
        question: 'Why do custom-coded websites load faster?',
        answer: `They only send what the page needs. There’s no theme carrying unused features and no pile of plugins adding scripts. Pages are prepared in advance and images are resized for each screen. Our fastest client site showed its main content in ${FASTEST_CLIENT_LCP} on a mobile lab test on ${LCP_TEST_DATE}.`,
    },
    {
        question: 'Is a custom website faster than Wix, Shopify or WordPress?',
        answer: `It can be, by a lot. Our fastest client site scores ${FASTEST_CLIENT_SCORE} out of 100 on Google’s mobile Lighthouse test. The median Wix site scores ${BUILDER_SCORES.wix}, Shopify ${BUILDER_SCORES.shopify} and WordPress ${BUILDER_SCORES.wordpress}, according to HTTP Archive’s November 2026 data. How it’s built matters too, so test any website before you pay for one.`,
    },
    {
        question: 'Which is the best website development company in India?',
        answer: 'The one whose live websites you like using on your own phone. Ask for three links, open them on mobile data, then ask who owns the code and what the price includes. We’d say us, obviously. Open our work, do that same test, and decide for yourself.',
    },
    {
        question: 'What technology do you use to build websites?',
        answer: 'Next.js and React, written by us for your site. It’s a common choice, so another developer can pick the code up later without starting over. That matters more than the name of the tool. You should never be stuck with one agency because nobody else understands the website.',
    },
    {
        question: 'Can I update the website myself?',
        answer: 'Yes. Tell us what changes often, such as products, prices, photos or blog posts, and we build a simple editing screen for those parts. The rest stays in code, where nobody deletes the homepage by accident at 11 pm. We show your team how to use it before launch.',
    },
    {
        question: 'Will my new website rank on Google?',
        answer: 'It will be ready to. We set up titles, clean URLs, a sitemap, structured data and redirects, and we keep it fast. Ranking also depends on your content, your competitors and time. Anyone promising the first page by a fixed date is guessing, or hoping you won’t check.',
    },
    {
        question: 'Do you work with businesses outside Mumbai?',
        answer: 'Yes, anywhere in India. The studio is in Mumbai and the work happens over calls, shared designs and a private link where you watch the website being built. Pune, Surat, Guwahati, it runs the same way. You approve the plan, the design and the final site before launch.',
    },
]
