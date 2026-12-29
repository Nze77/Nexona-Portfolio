import type { BlogPost } from './types'
import { BUILDER_SCORES, BUILDER_SCORES_SOURCE, WEBSITE_PRICE_LABEL, WEBSITE_TIMELINE } from '../websiteOffer'

// COST GUIDE. Feeds /website-development-services and
// /website-development-company-in-mumbai.
//
// OWNS: "website development cost in India" (1,600/mo IN, SD 16), "website
// development rates in India" (1,300, SD 16), "website cost India" (480), "how
// much does a website cost in India" (90, SD 13). Ubersuggest, Dec 2026.
//
// PRICES: every market figure is somebody else's published figure, linked where
// it appears. Ours is only "starts from ₹21,800" (user, 2026-12-29), from
// app/data/websiteOffer.ts. No Nexona range, hourly rate or inclusions.
//
// SOURCES, all read 29 December 2026:
//   zethic.com 2027 price list; secuodsoft.com 2026 guide; godaddy.com India
//   guide (its own figures disagree in places, the ones used are from its FAQ);
//   razorpay.com/pricing, 2% + GST; letsencrypt.org/about, free certificates;
//   busy.in SAC 998314, 18% GST; shopify.com/in/pricing, Basic ₹1,499 a month
//   on the yearly plan. Speed scores: see websiteOffer.ts.

const ZETHIC = 'https://zethic.com/website-development-cost-in-india-full-price-breakdown/'
const SECUOD = 'https://secuodsoft.com/blog/web-development/website-development-cost-in-india.php/'
const GODADDY = 'https://www.godaddy.com/resources/in/skills/cost-to-build-a-website-in-india'

const rs = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

const GST = 0.18
// Worked example: one site over three years.
const EX_BUILD = 50000
const EX_YEARLY = 25000
const EX_YEARS = 3
const exTotal = EX_BUILD * (1 + GST) + EX_YEARLY * EX_YEARS
// Payment gateway example: 2% + GST on online sales.
const EX_SALES = 1000000
const exGateway = EX_SALES * 0.02 * (1 + GST)
// Shopify Basic in India, monthly price when paid yearly.
const SHOPIFY_BASIC = 1499

export const POST: BlogPost = {
    slug: 'website-development-cost-in-india',
    title: 'Website Development Cost in India: What Companies Publish, and What the Quote Leaves Out',
    metaTitle: 'Website Development Cost in India (2027 Price Guide)',
    description:
        'Website development cost in India by website type, from three published price lists, plus yearly running costs, GST and what a proper quote should list.',
    excerpt:
        'Three published price lists side by side, the yearly bills nobody mentions on the call, and a nine-line checklist to hold any website quote against.',
    category: 'Website Development',
    published: '2026-12-29',
    readingMinutes: 7,
    keywords: [
        'website development cost in India',
        'website development cost India',
        'website development rates in India',
        'website cost in India',
        'how much does a website cost in India',
        'ecommerce website cost in India',
        'static website cost in India',
        'website maintenance cost in India',
        'website development cost in Mumbai',
    ],
    relatedServices: [
        { label: 'Website Development Services', href: '/website-development-services' },
        { label: 'Website Development in Mumbai', href: '/website-development-company-in-mumbai' },
    ],
    body: [
        {
            type: 'callout',
            label: 'Short answer',
            text: `Website development cost in India usually runs from **₹30,000 to ₹80,000 for a basic business website**, and from ₹80,000 up to ₹8 lakh or more for an online store, according to [one agency’s 2027 price list](${ZETHIC}). That’s before 18% GST. Then add a yearly bill for the domain, hosting and maintenance, which the same list puts at ₹20,000 to ₹1 lakh.`,
        },
        {
            type: 'p',
            text: `We sell websites, so you should know that before reading further. Ours are custom coded and [start from ${WEBSITE_PRICE_LABEL}](/website-development-services). Everything else on this page is somebody else’s published number, with a link so you can go and check it.`,
        },
        { type: 'h2', text: 'How much does a website cost in India by type?' },
        {
            type: 'p',
            text: 'It depends who you ask, and by a lot. Here are three published guides next to each other. Look at the second row.',
        },
        {
            type: 'table',
            caption: 'Published website prices in India, before GST where stated, read 29 December 2026',
            columns: ['Website type', 'Zethic (2027)', 'Secuodsoft (2026)', 'GoDaddy India'],
            rows: [
                ['One page', '₹15,000–₹60,000', 'Not listed', 'Up to ₹8,000'],
                ['Basic business website', '₹30,000–₹80,000', '₹10,000–₹50,000', '₹50,000–₹1,50,000'],
                ['Online store', '₹80,000–₹8,00,000+', '₹1,00,000–₹10,00,000+', '₹1,00,000–₹5,00,000'],
                ['Custom web application', '₹5,00,000–₹20,00,000+', '₹3,00,000–₹50,00,000+', 'Not listed'],
            ],
        },
        {
            type: 'p',
            text: `Sources: [Zethic](${ZETHIC}), [Secuodsoft](${SECUOD}), [GoDaddy](${GODADDY}). Two of the three are agencies quoting their own market, and GoDaddy sells website builders. So nobody here is neutral. Us neither.`,
        },
        {
            type: 'p',
            text: 'The useful bit isn’t any single figure. It’s that “a basic business website” can mean ₹10,000 or ₹1,50,000 and both people are being honest. They’re just describing different things.',
        },
        { type: 'h2', text: 'Why do two quotes for the same website differ so much?' },
        {
            type: 'p',
            text: 'Because they aren’t for the same website. You said “five pages” to both. One heard a template with your logo. The other heard new design, custom code and someone writing the text.',
        },
        {
            type: 'ul',
            items: [
                '**Template or custom.** The biggest gap, usually. Editing a ready theme takes days. Designing and coding takes weeks.',
                '**Layouts, not pages.** Forty product pages can be one layout. Count the pages that look different from each other.',
                '**Who writes.** The Zethic list puts copywriting for a 10-page site at ₹20,000 to ₹60,000. If the quote says nothing about text, that’s your weekend.',
                '**Connections.** Payments, a CRM, a booking calendar, Tally. Each one has to be built and tested.',
                '**Who’s doing it.** A freelancer has lower costs than a company. You’re also depending on one person’s health, mood and phone battery.',
            ],
        },
        { type: 'h2', text: 'What are website developer rates in India per hour?' },
        {
            type: 'p',
            text: `Roughly ₹500 to ₹6,000 an hour, depending on experience. [Zethic’s list](${ZETHIC}) has juniors at ₹500 to ₹1,200, mid-level developers at ₹1,200 to ₹3,000 and seniors at ₹3,000 and up. [Secuodsoft](${SECUOD}) puts freelancers at ₹500 to ₹2,500 and agencies at ₹1,000 to ₹4,000.`,
        },
        {
            type: 'p',
            text: 'Hourly works for small fixes. For a whole website, ask for a fixed price. You can’t judge whether a menu should take four hours or eleven, and you shouldn’t have to.',
        },
        {
            type: 'cta',
            heading: 'Want an actual number for yours?',
            text: 'Tell us what the site has to do. We talk for 30 minutes, free, then send the exact price in writing.',
            buttonLabel: 'Get a price for my website',
        },
        { type: 'h2', text: 'What does a website cost every year after launch?' },
        {
            type: 'p',
            text: 'Budget for it now. It’s the part people forget, and it arrives as an email in month eleven.',
        },
        {
            type: 'table',
            caption: 'Yearly running costs for a business website in India (Zethic, 2027 list)',
            columns: ['Item', 'Per year', 'Worth knowing'],
            rows: [
                ['Domain', '₹500–₹2,000', 'The first year is often discounted. Look at the renewal price'],
                ['Hosting', '₹2,000–₹25,000', 'Cheap shared hosting is where slow websites come from, often'],
                ['SSL certificate', '₹0–₹10,000', '[Let’s Encrypt](https://letsencrypt.org/about/) gives them away. Ask why you’re paying'],
                ['Maintenance (AMC)', '₹15,000–₹60,000', 'Ask what’s covered: fixes only, or changes too'],
            ],
        },
        {
            type: 'p',
            text: `Worked example, with round numbers we picked: a ${rs(EX_BUILD)} website plus 18% GST is ${rs(EX_BUILD * (1 + GST))}. Add ${rs(EX_YEARLY)} a year to run it. Over three years you’ve spent ${rs(exTotal)}. That’s the number to compare between two agencies, not the first one.`,
        },
        {
            type: 'p',
            text: `Selling online? The payment gateway takes a cut as well. Razorpay’s [standard fee is 2% plus GST](https://razorpay.com/pricing/) per successful domestic payment, so ${rs(EX_SALES)} of sales costs about ${rs(exGateway)}.`,
        },
        { type: 'h2', text: 'Is GST added to website development?' },
        {
            type: 'p',
            text: 'Yes, 18% in most cases, for a GST-registered agency. Website and software development [generally falls in the 18% slab](https://busy.in/sac-code-998314/), and a registered business can normally claim it back as input credit. Ask your CA. And ask the agency whether their figure includes it, because that one line can make two equal quotes look 18% apart.',
        },
        { type: 'h2', text: 'What should a website quote include?' },
        {
            type: 'p',
            text: 'Nine lines. If one’s missing, it isn’t a reason to walk away. It’s a question to send back.',
        },
        {
            type: 'ol',
            items: [
                '**Page and layout list.** By name, not “up to 10 pages”.',
                '**Template or custom.** In those words.',
                '**Text and photos.** Who supplies them.',
                '**Rounds of changes.** Two? Unlimited? Unlimited isn’t real, by the way.',
                '**Connections.** Every tool the site talks to.',
                '**Ownership.** Code, design files and domain, in your company’s name.',
                '**Speed.** Something you can test. [2.5 seconds or less](https://web.dev/articles/lcp) for the main content on a phone is Google’s mark for good.',
                '**Year-two costs.** Domain, hosting, maintenance, added up.',
                '**GST.** In or out.',
            ],
        },
        { type: 'h2', text: 'Is a website builder cheaper than a custom website?' },
        {
            type: 'p',
            text: `In month one, yes. Then the rent adds up. Shopify’s Basic plan is [${rs(SHOPIFY_BASIC)} a month in India](https://www.shopify.com/in/pricing) if you pay yearly, so three years is ${rs(SHOPIFY_BASIC * 36)} before any paid apps or themes. A custom site has a bigger first bill, then hosting and whatever maintenance you choose.`,
        },
        {
            type: 'p',
            text: `Speed is the other cost. On Google’s mobile test, the typical Wix site scores ${BUILDER_SCORES.wix} out of 100, Shopify ${BUILDER_SCORES.shopify} and WordPress ${BUILDER_SCORES.wordpress}, going by [HTTP Archive’s November 2026 data](${BUILDER_SCORES_SOURCE}). Our own scores are in [this comparison](/website-development-services#speed-scores). And with custom code you control all of it: design, features, hosting, who works on it next.`,
        },
        { type: 'h2', text: 'Is a cheap website worth it?' },
        {
            type: 'p',
            text: 'Sometimes, yes. If you opened last month and just need an address, a phone number and proof you exist, a template or a website builder will do. Spend the rest on photos.',
        },
        {
            type: 'p',
            text: 'It stops being cheap when the website is supposed to bring in work. You’re running ads to a page that takes seven seconds to open, or you want one new feature and the theme won’t allow it, and then you’re paying for the second website. We rebuild those. Nobody enjoys it.',
        },
        { type: 'h2', text: 'How do you spend less without a worse website?' },
        {
            type: 'ul',
            items: [
                '**Start with fewer pages.** Five good ones. Add the sixth when somebody asks for it.',
                '**Have the content ready.** Text in one document, photos in one folder. Not 63 WhatsApp images.',
                '**Pick one person to approve things.** Committees are expensive.',
                '**Skip the fancy animation at first.** It’s easy to add and it’s rarely why people call you.',
                '**Keep the code yours.** Then any developer can work on it later, and you can shop around.',
            ],
        },
        {
            type: 'p',
            text: `On time: a normal business website takes us ${WEBSITE_TIMELINE}. If you’re hiring locally, we wrote down [eight questions to ask a website development company in Mumbai](/website-development-company-in-mumbai). They work in Indore too. And if it’s an app you’re pricing, that’s [a different guide](/blogs/business-app-development-cost-in-india).`,
        },
    ],
    faq: [
        {
            question: 'How much does it cost to make a website in India?',
            answer: `A basic business website is commonly listed at ₹30,000 to ₹80,000 before GST, and an online store at ₹80,000 to ₹8 lakh or more, based on a published 2027 agency price list. Simple template sites start near ₹10,000. Nexona Labs builds custom-coded websites starting from ${WEBSITE_PRICE_LABEL}.`,
        },
        {
            question: 'How much does website maintenance cost in India?',
            answer: 'One published 2027 price list puts yearly maintenance at ₹15,000 to ₹60,000 for a business website. With the domain, hosting and SSL included, it suggests ₹20,000 to ₹1 lakh a year in total. Check whether your plan covers new changes or only fixes, since that’s where bills grow.',
        },
        {
            question: 'How much does an ecommerce website cost in India?',
            answer: 'Published ranges start around ₹80,000 to ₹1 lakh and go up to ₹5 lakh, ₹8 lakh or ₹10 lakh, depending on the guide. Product count, payments, shipping and stock tracking move the price. Remember the payment gateway fee too, which is 2% plus GST per sale at Razorpay’s standard rate.',
        },
        {
            question: 'Is a freelancer cheaper than a website development company?',
            answer: 'Usually, yes. One 2026 guide lists freelancers at ₹500 to ₹2,500 an hour and agencies at ₹1,000 to ₹4,000. A freelancer suits a small site with a loose deadline. A company suits a website that brings in business, where someone has to respond when a form breaks.',
        },
        {
            question: 'Website banane ka kharcha kitna hai?',
            answer: `Ek basic business website ka kharcha aam taur par ₹30,000 se ₹80,000 hota hai, GST alag. Online store ₹80,000 se shuru hota hai. Har saal domain, hosting aur maintenance ka kharcha bhi aata hai. Nexona Labs ki custom-coded website ${WEBSITE_PRICE_LABEL} se shuru hoti hai.`,
        },
    ],
    cta: {
        heading: 'Got a quote you’re not sure about?',
        text: 'Hold it against the nine lines above. If you’d like a second price to compare it with, tell us what the website has to do and we’ll send ours in writing.',
    },
}
