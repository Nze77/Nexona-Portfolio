// Registry of SEO landing pages living under the app/(landing) route group.
//
// HOW TO ADD A NEW LANDING PAGE (everything SEO-critical is handled for you):
//   1. Add an entry to LANDING_PAGES below (slug MUST match the folder name).
//   2. Create app/(landing)/<slug>/page.tsx with your custom UI.
//   3. Create app/(landing)/<slug>/layout.tsx with just:
//
//        import { buildLandingMetadata } from '../../lib/landingSeo'
//        import LandingJsonLd from '../../components/LandingJsonLd'
//        import { FAQ_ITEMS } from './content'
//
//        const SLUG = '<slug>'
//        export const metadata = buildLandingMetadata(SLUG)
//        export default function Layout({ children }: { children: React.ReactNode }) {
//            return <><LandingJsonLd slug={SLUG} faqItems={FAQ_ITEMS} />{children}</>
//        }
//
// Doing this automatically gives the new page:
//   • a SELF-REFERENCING canonical (so Google indexes it independently)
//   • title / description / keywords / OpenGraph / Twitter metadata
//   • ProfessionalService + FAQPage structured data
//   • an internal link in the Footer (de-orphans the page for crawlers)
//   • a sitemap.xml entry

export interface LandingPageBusiness {
    /** City the service targets, e.g. "Mumbai". Omit only on country pages (`region`). */
    areaServedCity?: string
    /** Extra localities surfaced alongside the city in `areaServed`. Use this
     *  for neighbourhood/node-level local SEO on city-specific landing pages. */
    alsoServed?: string[]
    /** Services offered, surfaced in ProfessionalService structured data. */
    serviceType: string[]
    /** Public "from" price, emitted as a minPrice on every Offer. Only set it
     *  where the user has approved publishing a price — most pages must not. */
    startingPrice?: { amount: number; currency: string; perHour?: boolean }
}

/** Emits a SoftwareApplication node for pages that show a product screen.
 *  Requires `business.startingPrice` for the Offer — no price, no node. */
export interface LandingPageSoftware {
    name: string
    /** schema.org category, e.g. "BusinessApplication". */
    applicationCategory: string
    operatingSystem: string
    featureList: string[]
    /** Site-relative path to a real screenshot shown on the page. */
    screenshot: string
}

export interface LandingPage {
    /** URL slug — must match the folder name under app/(landing)/ */
    slug: string
    title: string
    description: string
    /** Sitemap priority (0–1). Landing pages are high-intent, keep this high. */
    priority?: number
    /** Target keywords for the <meta keywords> tag. */
    keywords?: string[]
    /** Set on pages written for one country (URL under /us/). Switches the
     *  structured data to en-US and narrows `areaServed` to that country. The
     *  business address stays Mumbai: this is who we serve, not where we are. */
    region?: 'US'
    /** hreflang map (language-region → path) for pages with a country version.
     *  Must be IDENTICAL on every page in the set, or Google ignores it. */
    hreflang?: Record<string, string>
    /** Which Footer column the link sits in. Required so a new page can never
     *  silently land in the wrong place — pick the one a visitor would look in. */
    footerGroup: 'services' | 'solutions' | 'local'
    /** Short label used for the internal Footer link. Falls back to title. */
    navLabel?: string
    /** OpenGraph/Twitter overrides. Fall back to title/description when omitted. */
    og?: {
        title?: string
        description?: string
        /** Site-relative path to a 1200x630 share image. Defaults to /logo.png. */
        image?: string
    }
    /** ISO date (YYYY-MM-DD) the page's visible copy or links last changed.
     *  Emitted as `dateModified` on the WebPage node and `lastmod` in the
     *  sitemap. If the page prints its own "Last updated", keep them equal.
     *  Freshness is one of the heavier re-ranking signals in AI search. Bump it
     *  when you change the page, NOT on every deploy: a date that moves without
     *  the content moving is the thing Google discounts. */
    updated: string
    /** Local-SEO structured data (ProfessionalService schema). */
    business?: LandingPageBusiness
    /** SoftwareApplication structured data. */
    software?: LandingPageSoftware
    /** schema.org nodes for real named clients written up on the page. Emitted
     *  as `mentions` on the WebPage so engines can tie the client to Nexona.
     *  Only for entities the visible copy actually names. */
    mentions?: Record<string, unknown>[]
    /** Also emit an Article node, for pages written to be read and cited as a
     *  technical reference as well as a service page. Needs `updated`. */
    article?: boolean
}

/** Shared by both fractional CTO pages so the hreflang tags always match. */
const FRACTIONAL_CTO_HREFLANG = {
    'en-IN': '/fractional-cto-as-a-service',
    'en-US': '/us/fractional-cto-services',
    'x-default': '/fractional-cto-as-a-service',
}

export const LANDING_PAGES: LandingPage[] = [
    {
        // Owns "website development services" (5,400/mo IN, SD 21) and the
        // no-city "website development company" (9,900/mo, SD 31 to 47), plus the
        // India and custom-website variants. Ubersuggest, Dec 2026. Disjoint from
        // website-development-company-in-mumbai, which owns every "in Mumbai"
        // website query. /blogs/website-development-cost-in-india owns "cost".
        // Price: "from ₹21,800" (user, 2026-12-29). No client names on the page.
        slug: 'website-development-services',
        footerGroup: 'services',
        title: 'Website Development Services in India | Custom Coded – Nexona',
        updated: '2026-12-29',
        description:
            'Website development services in India, custom coded for the fastest load times. From ₹21,800, live in 4 to 8 weeks, and you own the code.',
        priority: 0.95,
        navLabel: 'Website Development',
        keywords: [
            'website development services',
            'website development company',
            'web development company',
            'company website development',
            'website development services in India',
            'website development company in India',
            'web development company in India',
            'website development agency',
            'custom website development',
            'custom website development services',
            'custom website development company',
            'best website development company in India',
            'Next.js website development',
            'website development for small business',
        ],
        og: {
            title: 'Website Development Services in India | From ₹21,800',
            description:
                'Custom-coded websites built for the fastest load times. Written price, 4 to 8 weeks, and the code is yours.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Website Development',
                'Custom Website Development',
                'Website Design',
                'Website Redesign',
            ],
            startingPrice: { amount: 21800, currency: 'INR' },
        },
    },
    {
        // LOCAL page of the website cluster. Owns "website development company in
        // mumbai" (2,900/mo, SD 25), "web development company in mumbai" (1,900),
        // "website design / designing company in mumbai" (1,900 each) and "website
        // designer in mumbai" (1,600). Ubersuggest, Dec 2026. The Navi Mumbai page
        // keeps "web development company Navi Mumbai"; the software agency page
        // keeps "web application development Mumbai".
        // Price: "from ₹21,800" (user, 2026-12-29). No client names on the page.
        slug: 'website-development-company-in-mumbai',
        footerGroup: 'local',
        title: 'Website Development Company in Mumbai | From ₹21,800 – Nexona',
        updated: '2026-12-29',
        description:
            'Website development company in Mumbai. Custom-coded websites from ₹21,800, built for the fastest load times and live in 4 to 8 weeks. Free 30-minute call.',
        priority: 0.95,
        navLabel: 'Website Development Mumbai',
        keywords: [
            'website development company in Mumbai',
            'web development company in Mumbai',
            'website design company in Mumbai',
            'website designing company in Mumbai',
            'web design company in Mumbai',
            'website designer in Mumbai',
            'website developer in Mumbai',
            'website development in Mumbai',
            'website development Mumbai',
            'best website development company in Mumbai',
            'top website design company in Mumbai',
            'website redesign Mumbai',
            'website design company in Thane',
        ],
        og: {
            title: 'Website Development Company in Mumbai | From ₹21,800',
            description:
                'Design and custom code from one Mumbai team. Eight questions to ask any agency before you pay an advance.',
        },
        business: {
            areaServedCity: 'Mumbai',
            // All named in the "Where we work" section of the page.
            alsoServed: [
                'Andheri',
                'Goregaon',
                'Malad',
                'Borivali',
                'Vasai',
                'Virar',
                'Lower Parel',
                'Worli',
                'Bandra Kurla Complex',
                'Fort',
                'Powai',
                'Mulund',
                'Thane',
            ],
            serviceType: [
                'Website Development',
                'Website Design',
                'Website Redesign',
                'Landing Page Development',
                'Product Catalogue Websites',
            ],
            startingPrice: { amount: 21800, currency: 'INR' },
        },
    },
    {
        slug: 'software-development-agency-mumbai',
        footerGroup: 'local',
        title: 'Software Development Company in Mumbai | Software Agency – Nexona',
        updated: '2026-12-29',
        description:
            'Software development company in Mumbai building custom ERP, CRM, web apps and AI automation for Indian SMEs. You own the code. Book a free scoping call.',
        priority: 0.9,
        navLabel: 'Software Agency Mumbai',
        keywords: [
            'software development company in Mumbai',
            'software company in Mumbai',
            'software development companies in Mumbai',
            'software development services Mumbai',
            'software agency Mumbai',
            'software agency in Mumbai',
            'software development agency in Mumbai',
            'software development Mumbai',
            'custom software development Mumbai',
            'web application development Mumbai',
            'ERP CRM development Mumbai',
            'AI automation Mumbai',
        ],
        og: {
            title: 'Software Development Company in Mumbai | Nexona',
            description:
                'Custom ERP, CRM, web apps and AI automation for Mumbai SMEs. Code in your name from day one. Book a free scoping call.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Custom Software Development',
                'Web Application Development',
                'ERP & CRM Development',
                'AI Agents & Automation',
            ],
        },
    },
    {
        // Sister page to software-development-agency-mumbai. Kept deliberately
        // disjoint from it: that page owns "software agency / software
        // development company (in) Mumbai", this one owns the Navi Mumbai /
        // node-level queries. No shared keywords,
        // no shared H1/H2 phrasing — the two support each other rather than
        // competing for the same SERP.
        slug: 'software-development-company-in-navi-mumbai',
        footerGroup: 'local',
        title: 'Software Development Company in Navi Mumbai | Custom Software – Nexona',
        updated: '2026-12-20',
        description:
            'Nexona is a software company in Navi Mumbai building custom software, business management systems and process automation for startups and growing companies — Airoli and Vashi to Belapur, Kharghar and Panvel.',
        priority: 0.9,
        navLabel: 'Software Development Navi Mumbai',
        keywords: [
            'software development company in Navi Mumbai',
            'software development in Navi Mumbai',
            'software company in Navi Mumbai',
            'custom software development Navi Mumbai',
            'business management software Navi Mumbai',
            'process automation Navi Mumbai',
            'software development for startups Navi Mumbai',
            'MVP development Navi Mumbai',
            'software developers Navi Mumbai',
            'web development company Navi Mumbai',
            'software company Vashi',
            'software company CBD Belapur',
            'software development Kharghar',
            'software development Airoli',
        ],
        og: {
            title: 'Software Company in Navi Mumbai | Nexona',
            description:
                'Custom software development, business management systems and process automation for Navi Mumbai startups and growing companies. Built around how you actually work.',
        },
        business: {
            areaServedCity: 'Navi Mumbai',
            alsoServed: [
                'Airoli',
                'Rabale',
                'Ghansoli',
                'Mahape',
                'Turbhe',
                'Vashi',
                'Sanpada',
                'Nerul',
                'Seawoods',
                'CBD Belapur',
                'Kharghar',
                'Kamothe',
                'Ulwe',
                'Panvel',
                'Taloja',
            ],
            serviceType: [
                'Custom Software Development',
                'Business Management Systems',
                'Business Process Automation',
                'Startup MVP Development',
                'Web & Mobile Application Development',
                'AI Agents & Systems Integration',
            ],
        },
    },
    {
        // Service-intent page, deliberately NON-GEOGRAPHIC. The Mumbai and Navi
        // Mumbai pages own the location queries ("... in Mumbai"); this one owns
        // "AI automation agency" and the un-located service queries around it.
        //
        // Slug moved from /ai-and-process-automation-agency so it carries the
        // exact primary keyword; next.config.ts 308-redirects the old path.
        //
        // CANNIBALISATION BOUNDARY: this page owns the AGENCY/OUTCOME cluster
        // (automating existing repeat work). ai-agent-development-company owns
        // the BUILD cluster (someone who already wants an agent engineered).
        // No shared H1/H2 phrasing, no shared keywords, no shared serviceType.
        slug: 'ai-automation-agency',
        updated: '2026-12-20',
        footerGroup: 'services',
        title: 'AI Automation Agency | Workflow & Process Automation – Nexona',
        description:
            'Nexona is an AI automation agency that maps how your business actually works, then automates the repeat work — data entry, approvals, reports and follow-ups.',
        priority: 0.95,
        navLabel: 'AI Automation',
        keywords: [
            'AI automation agency',
            'AI automation services',
            'AI automation',
            'AI process automation',
            'process automation agency',
            'business process automation services',
            'AI workflow automation services',
            'workflow automation company',
            'intelligent process automation services',
            'automate business processes',
            'document processing automation',
            'automation consulting services',
        ],
        og: {
            title: 'AI Automation Agency | Nexona',
            description:
                'We map how work actually moves through your business, then automate the repeat parts. Workflow automation, document processing and integrations — built to fit, not templated.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
            serviceType: [
                'AI Automation Agency',
                'Business Process Automation',
                'Workflow Automation',
                'Document Processing Automation',
                'Systems Integration',
            ],
        },
    },
    {
        // LOCAL SPOKE of the automation cluster. ai-automation-agency is the
        // pillar and stays non-geographic; this page carries the geo modifier in
        // slug, title, H1 and schema so the two support each other instead of
        // competing. Rule: never add "Thane" to the pillar, never drop it here.
        //
        // Owns "AI automation company in Thane" (primary) and "AI automation
        // agency in Thane" (secondary) plus the node-level Thane localities.
        // Keyword sets are disjoint from the pillar and from
        // ai-agent-development-company.
        //
        // areaServedCity is Thane, but BUSINESS_ADDRESS in constants.ts stays
        // Mumbai — that is deliberate and must not be "fixed". Nexona is a
        // service-area business; claiming a Thane address to match the keyword
        // is a NAP mismatch against the Google Business Profile and costs more
        // than the term is worth. The page copy says the same thing out loud.
        slug: 'ai-automation-company-in-thane',
        footerGroup: 'local',
        title: 'AI Automation Company in Thane | Nexona – 50+ Systems',
        updated: '2026-12-20',
        description:
            'Nexona builds AI automation for Thane businesses — invoice matching, dispatch, WhatsApp enquiries — wired into Tally. 50+ systems shipped, 100% code owned.',
        priority: 0.95,
        navLabel: 'AI Automation Thane',
        keywords: [
            'AI automation company in Thane',
            'AI automation agency in Thane',
            'AI automation services in Thane',
            'AI automation Thane',
            'business process automation Thane',
            'workflow automation company Thane',
            'AI automation solutions Thane',
            'document automation Thane',
            'WhatsApp automation Thane',
            'AI chatbot development Thane',
            'automation company Wagle Estate',
            'automation company Thane MIDC',
            'ERP automation Thane',
            'custom software Thane',
        ],
        og: {
            title: 'AI Automation Company in Thane | Nexona',
            description:
                'We build the automation in code, not in a subscription tool. Invoice matching, dispatch entry, WhatsApp enquiries and approvals — wired into the systems Thane businesses already run on.',
        },
        business: {
            areaServedCity: 'Thane',
            // Node-level localities named in the page copy, so the schema is
            // corroborated by the body rather than claiming reach the page
            // never mentions.
            alsoServed: [
                'Wagle Estate',
                'Thane MIDC',
                'Ghodbunder Road',
                'Majiwada',
                'Manpada',
                'Hiranandani Estate',
                'Kolshet',
                'Kalwa',
                'Mumbra',
                'Dombivli',
                'Kalyan',
                'Bhiwandi',
                'Mira Road',
                'Bhayandar',
            ],
            serviceType: [
                'AI Automation Services',
                'Business Process Automation',
                'Document Processing Automation',
                'WhatsApp & CRM Automation',
                'Workflow Automation',
                'Systems Integration',
            ],
        },
    },
    {
        // LOCAL page of the mobile cluster. Owns "mobile app development company
        // in mumbai" (primary) + "app development company in mumbai", "custom
        // mobile app development" and the Thane / Navi Mumbai variants. The
        // future non-geographic services page owns the "India" and "services"
        // head terms — keep those out of this title. No pricing figures.
        slug: 'mobile-app-development-company-in-mumbai',
        footerGroup: 'local',
        title: 'Mobile App Development Company in Mumbai | Nexona',
        updated: '2026-12-29',
        description:
            'Mobile app development company in Mumbai building Android and iOS apps in Flutter, React Native and native code. You own the code. Our D2C app lifted AOV 57%.',
        priority: 0.95,
        navLabel: 'Mobile App Development Mumbai',
        keywords: [
            'mobile app development company in Mumbai',
            'app development company in Mumbai',
            'mobile app developers in Mumbai',
            'custom mobile app development',
            'custom mobile app development Mumbai',
            'android app development company Mumbai',
            'ios app development company Mumbai',
            'flutter app development company Mumbai',
            'react native app development Mumbai',
            'ecommerce app development Mumbai',
            'enterprise mobile app development',
            'mobile app development company in Navi Mumbai',
            'mobile app development company in Thane',
            'app development company in Thane',
        ],
        og: {
            title: 'Mobile App Development Company in Mumbai | Nexona',
            description:
                'Android and iOS apps, plus the backend and admin panel behind them. Code and store accounts in your name from day one.',
        },
        business: {
            areaServedCity: 'Mumbai',
            // Named in the page copy (MUMBAI_AREAS in page.tsx), so the schema
            // is corroborated by the body rather than claiming unseen reach.
            alsoServed: [
                'Andheri',
                'Goregaon',
                'Malad',
                'Borivali',
                'Powai',
                'Bandra Kurla Complex',
                'Lower Parel',
                'Worli',
                'Thane',
                'Navi Mumbai',
                'Vashi',
                'Airoli',
                'Belapur',
            ],
            serviceType: [
                'Mobile App Development',
                'Custom Mobile App Development',
                'Android App Development',
                'iOS App Development',
                'Flutter App Development',
                'React Native App Development',
                'Enterprise Mobile App Development',
                'Ecommerce App Development',
            ],
        },
    },
    {
        // BUILD-intent page. Someone landing here has already decided they want
        // an AI agent engineered; they are comparing vendors, not deciding
        // whether to automate. That is why it is separate from
        // ai-automation-agency, which owns the "we have repeat work" outcome
        // queries. Boundary held deliberately:
        //   ai-automation-agency        → process/workflow/agency language
        //   ai-agent-development-company → agent/RAG/LLM engineering language
        // Non-geographic, so it supports the city pages rather than competing.
        slug: 'ai-agent-development-company',
        updated: '2026-11-05',
        footerGroup: 'services',
        title: 'AI Agent Development Company | Custom AI Agents – Nexona',
        description:
            'Nexona is an AI agent development company that builds custom AI agents in code — your data, your infrastructure, your codebase at the end of it. Not rented drag-and-drop workflows.',
        priority: 0.95,
        navLabel: 'AI Agent Development',
        keywords: [
            'AI agent development company',
            'AI agent development services',
            'custom AI agent development',
            'hire AI agent developer',
            'AI agent development cost',
            'AI agent developers',
            'LangGraph developer',
            'LangChain development services',
            'RAG development services',
            'custom LLM application development',
            'multi agent system development',
            'enterprise AI agent development',
        ],
        og: {
            title: 'AI Agent Development Company | Nexona',
            description:
                'Custom AI agents built in code — LangGraph, Python, your data, your infrastructure. Evaluated before launch, monitored after, and yours to keep.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
            serviceType: [
                'AI Agent Development',
                'Custom AI Agent Development',
                'RAG Pipeline Development',
                'LLM Application Development',
                'Multi-Agent System Development',
                'AI Systems Integration',
            ],
        },
    },
    {
        // Horizontal service page. Deliberately NOT an ERP page and NOT an
        // automation page: manufacturing-erp / college-erp own the vertical ERP
        // queries, ai-automation-agency owns the automation-agency
        // queries. This one owns the "business management software" cluster —
        // custom internal tools, replacing Excel, unified sales/inventory/
        // operations systems for startups and SMEs. Non-geographic, so it
        // supports the city pages rather than competing with them.
        slug: 'business-management-software-development',
        updated: '2026-12-20',
        footerGroup: 'services',
        title: 'Business Management Software Development Company | Nexona',
        description:
            'Nexona builds custom business management software for startups and SMEs outgrowing Excel — unifying sales, inventory, and operations into one system.',
        priority: 0.95,
        navLabel: 'Business Management Software',
        keywords: [
            'business management software',
            'custom business management software',
            'business management software development company',
            'business management software for startups',
            'replace excel with software',
            'outgrow excel spreadsheets',
            'internal tools development company',
            'custom internal tools for startups',
            'workflow automation software development',
            'business process automation software',
            'operations management software',
            'custom operations software for startups',
            'unified business management system',
            'custom software to manage business operations',
            'scale business operations software',
            'custom dashboard development for business',
            'sales and inventory management software',
            'business automation software development company',
            'SME management software development',
            'startup operations software',
            'custom software for growing SMEs',
        ],
        og: {
            title: 'Business Management Software Development Company | Nexona',
            description:
                'Custom business management software for startups and SMEs that have outgrown Excel. Sales, inventory and operations in one system — built around how you actually work.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'United Arab Emirates', 'United Kingdom', 'United States'],
            serviceType: [
                'Business Management Software Development',
                'Custom Internal Tools Development',
                'Operations Management Software',
                'Sales & Inventory Management Software',
                'Workflow Automation Software Development',
                'Custom Dashboard Development',
            ],
        },
    },
    {
        slug: 'college-erp',
        updated: '2026-09-26',
        footerGroup: 'solutions',
        title: 'Custom College & School ERP Software Development | Nexona',
        description:
            'Custom ERP software for colleges and schools — admissions, fees, attendance, exams, hostel and NAAC-ready reports. Affordable, mobile and app ready. Get a free quote.',
        priority: 0.9,
        navLabel: 'College ERP',
        keywords: [
            'college ERP software',
            'school management software',
            'custom college ERP software development',
            'affordable school ERP software',
            'campus management system India',
            'student information system',
            'fee management software for colleges',
            'college ERP with mobile app',
            'NAAC report software for colleges',
            'admission and examination management system',
        ],
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'College ERP Software',
                'School Management Software',
                'Campus Management System',
                'Student & Fee Management',
            ],
        },
    },
    {
        // Owns the national "custom manufacturing ERP development company"
        // cluster (custom vs ERPNext/Odoo, MES, cost, integrations). The Mumbai
        // page erp-systems-for-manufacturers keeps the local/GBP queries.
        // Publishes a price — user-requested (so does event-management-software).
        slug: 'manufacturing-erp',
        footerGroup: 'solutions',
        title: 'Custom Manufacturing ERP Development Company India | Nexona',
        description:
            'Mumbai team building custom ERP, MES, inventory and production software for Indian manufacturers. Built from scratch. All modules from ₹58,000.',
        priority: 0.9,
        navLabel: 'Manufacturing ERP',
        updated: '2026-12-20',
        keywords: [
            'custom manufacturing ERP software development company India',
            'manufacturing ERP development company Mumbai',
            'manufacturing ERP development company Thane',
            'manufacturing ERP software Maharashtra',
            'custom ERP software development for manufacturers',
            'MES software development India',
            'production planning and inventory management software',
            'custom ERP vs ERPNext',
            'custom ERP vs Odoo for manufacturing',
            'build manufacturing ERP from scratch',
            'industrial automation ERP software',
            'manufacturing ERP with Tally integration',
            'custom ERP development cost India',
            'ERP software for small manufacturing business',
            'manufacturing ERP with mobile app',
        ],
        og: {
            title: 'Custom Manufacturing ERP Development Company in India | Nexona',
            description:
                'Custom ERP and MES for Indian factories, built from scratch around your plant. Tally, GST and machine integration. Every module from ₹58,000.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['Thane', 'Bhiwandi', 'Navi Mumbai', 'Vasai', 'Palghar'],
            serviceType: [
                'Custom Manufacturing ERP Software Development',
                'MES Software Development',
                'Production Planning & Inventory Management Software',
                'ERP Integration (Tally, GST, Machines)',
            ],
            startingPrice: { amount: 58000, currency: 'INR' },
        },
    },
    {
        // Owns the "event management software / system / app" cluster plus the
        // wedding CRM, marriage planner and catering management terms until
        // those get pages of their own. The blog post
        // how-to-manage-and-scale-an-event-management-business stays
        // informational and links here for the commercial intent.
        // Publishes a price — user-approved 2026-10-24.
        slug: 'event-management-software',
        footerGroup: 'solutions',
        title: 'Event Management Software for Indian Planners | Nexona Labs',
        description:
            'Event management system for planners, wedding and catering businesses. Track leads, vendors, budgets and GST invoices in one app. Get a free workflow audit.',
        priority: 0.9,
        navLabel: 'Event Management Software',
        updated: '2026-10-24',
        keywords: [
            'event management software',
            'event management software India',
            'event management system',
            'event management app',
            'event planner software',
            'marriage planner software',
            'wedding planner software India',
            'wedding CRM',
            'catering management software',
            'event vendor payment tracking',
            'GST invoicing for event companies',
            'WhatsApp CRM for wedding planners',
            'event budget vs actual software',
            'custom event management software',
            'event management software cost India',
        ],
        og: {
            title: 'Event Management Software for Indian Planners | Nexona Labs',
            description:
                'Leads, quotes, vendor payments, budgets, guest RSVPs and GST invoices in one system. Custom-built, from ₹19,000. You own the code.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Event Management Software Development',
                'Wedding Planner CRM',
                'Catering Management Software',
                'Vendor Payment & Budget Tracking',
                'GST Invoicing for Event Companies',
            ],
            startingPrice: { amount: 19000, currency: 'INR' },
        },
        software: {
            name: 'Nexona Event Management System',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web, Android, iOS',
            featureList: [
                'Lead tracking',
                'Quotations',
                'Vendor payments',
                'Budget vs actual',
                'Guest RSVPs',
                'QR check-in',
                'GST invoicing',
                'WhatsApp Business API, Razorpay, Tally and Zoho Books integration',
            ],
            screenshot: '/eventsoftware.png',
        },
    },
    {
        // Owns "AI voice agent development": custom AI calling platforms, dialers,
        // Vapi/Retell comparisons. Build intent for voice. ai-agent-development-company
        // keeps general agents. Not in the header by user request: internal links
        // only. No Nexona price yet: the user has not supplied the cost table.
        slug: 'ai-voice-agent-development',
        footerGroup: 'services',
        title: 'AI Voice Agent Development Company | Custom AI Calling Platforms | Nexonalabs',
        description:
            'AI voice agent development: we build custom AI calling platforms, dialers and voice agents. We built Valyrian Voice, running AI dial sessions at 100 lines.',
        priority: 0.9,
        navLabel: 'AI Voice Agent Development',
        updated: '2026-11-05',
        keywords: [
            'AI voice agent development',
            'AI voice agent development company',
            'custom AI calling platform',
            'AI dialer development',
            'build an AI voice agent',
            'cost to build an AI voice agent',
            'custom AI dialer vs Vapi',
            'Vapi alternative',
            'Retell alternative',
            'AI call center software development',
            'AI outbound calling platform',
            'voice AI development company India',
            'TCPA AI voice compliance',
            'SIP AI voice agent integration',
        ],
        og: {
            title: 'AI Voice Agent Development Company | Nexonalabs',
            description:
                'Custom AI voice agent and dialer platforms. We built Valyrian Voice: AI dial sessions at 100 lines, with AI calls from 1¢ a minute.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'AI Voice Agent Development',
                'AI Dialer Development',
                'SIP & Telephony Integration',
                'AI Call Center Platform Development',
            ],
        },
        mentions: [
            {
                '@type': 'SoftwareApplication',
                name: 'Valyrian Voice',
                url: 'https://valyrianvoice.com/',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: 'Dialer and AI voice agents for call centers.',
                creator: { '@id': 'https://www.nexonalabs.com/#organization' },
            },
        ],
    },
    {
        // Owns the cloud dialer / predictive dialer / BPO dialer India cluster:
        // a dialer we run for BPOs, priced flat. ai-voice-agent-development keeps
        // "build a calling platform" intent. No price figures by user rule
        // (2026-11-17): flat pricing set by features and scale, contact us, no
        // per-agent fee. Proof is FC BPO, as supplied by the user only.
        slug: 'cloud-contact-center-predictive-dialer',
        footerGroup: 'solutions',
        title: 'Predictive Dialer Software India | Cloud Call Center Dialer for BPOs | Nexona Labs',
        description:
            'Cloud call center dialer for Indian BPOs: predictive, progressive and power modes, CRM and recording. Flat pricing, no per-agent fee. FC BPO cut costs 70%.',
        priority: 0.9,
        navLabel: 'Cloud Contact Center Dialer',
        updated: '2026-11-17',
        keywords: [
            'best cloud contact center dialer India',
            'best dialer software for BPO India',
            'predictive dialer software India',
            'cloud call center software India',
            'India outbound call center dialer software',
            'predictive progressive power dialer',
            'dialer pricing India',
            'TRAI compliant dialer India',
            'call center dialer',
            'predictive dialer software',
            'cloud based dialer',
            'best cloud contact center dialer BPO India',
            'best cloud call center software India BPO',
            'TRAI regulations predictive dialer compliance',
            'TRAI cloud telephony outbound calling BPO DLT telemarketing',
            'outbound predictive dialer with CRM and call recording',
        ],
        og: {
            title: 'Cloud Contact Center Predictive Dialer for Indian BPOs | Nexona Labs',
            description:
                'Predictive, progressive, power and preview dialing with CRM and call recording. One flat price, no per-agent fee. FC BPO moved 60 agents and cut costs 70%.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Cloud Contact Center Dialer',
                'Predictive Dialer Software',
                'Outbound Call Center Dialer for BPOs',
                'Dialer CRM & Call Recording',
                'TRAI-Compliant Outbound Calling Setup',
            ],
        },
        mentions: [
            {
                '@type': 'Organization',
                name: 'FC BPO',
            },
        ],
    },
    {
        // Owns "email infrastructure development": cold email platforms, sending
        // systems, warmup, Gmail/Graph integration. Legitimate B2B sending only.
        // Not in the header by user request: internal links only. No Nexona price
        // yet: the user has not supplied the cost table.
        slug: 'email-infrastructure-development',
        footerGroup: 'services',
        title: 'Email Infrastructure Development | Cold Email Platform & Sending System Builders | Nexonalabs',
        description:
            'Email infrastructure development: we build cold email platforms and sending systems for agencies and SaaS teams. We built Mailnitrix. No inbox guarantees.',
        priority: 0.9,
        navLabel: 'Email Infrastructure Development',
        updated: '2026-11-05',
        article: true,
        keywords: [
            'email infrastructure development',
            'cold email platform development',
            'build a cold email platform',
            'Instantly alternative development',
            'email sending platform development',
            'email warmup system development',
            'Gmail API vs SMTP vs Microsoft Graph',
            'white-label cold email tool',
            'multi-mailbox rotation',
            'email deliverability engineering',
            'cost to build a cold email platform',
            'bulk sender requirements 2026',
        ],
        og: {
            title: 'Email Infrastructure Development | Nexonalabs',
            description:
                'Cold email platforms and sending systems, built for legitimate B2B outreach. We built Mailnitrix: 20,000 emails for $19 a month.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Email Infrastructure Development',
                'Cold Email Platform Development',
                'Email Warmup System Development',
                'Gmail & Microsoft Graph Integration',
            ],
        },
        mentions: [
            {
                '@type': 'SoftwareApplication',
                name: 'Mailnitrix',
                url: 'https://mailnitrix.com/',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: 'Cold email SaaS for Gmail and Outlook.',
                creator: { '@id': 'https://www.nexonalabs.com/#organization' },
            },
        ],
    },
    {
        // Owns the "SaaS development services" cluster: custom SaaS development
        // company, SaaS MVP, multi-tenant and white-label, AI SaaS, PaaS. Global,
        // not geographic. Proof is Valyrian Voice and Mailnitrix. Publishes a
        // "starts from" price: user-approved 2026-11-05.
        slug: 'saas-development-services',
        footerGroup: 'services',
        title: 'SaaS Development Services in India | Nexona Labs',
        description:
            'SaaS development services for startups, from ₹73,000: MVPs, multi-tenant platforms and AI SaaS, code handed over. We built Valyrian Voice and Mailnitrix.',
        priority: 0.9,
        navLabel: 'SaaS Development Services',
        updated: '2026-11-05',
        keywords: [
            'SaaS development services',
            'custom SaaS development company',
            'SaaS development agency',
            'PaaS development services',
            'build a SaaS product for my startup',
            'SaaS MVP development',
            'white-label SaaS development',
            'multi-tenant SaaS development',
            'AI SaaS development company',
            'custom software development company India',
            'offshore SaaS development company India',
            'SaaS development cost 2026',
            'SaaS MVP cost India vs US',
            'voice AI SaaS development',
            'email SaaS development',
        ],
        og: {
            title: 'SaaS Development Services in India | Nexona Labs',
            description:
                'MVPs, multi-tenant platforms and AI SaaS, custom-built from ₹73,000. See two live products we built: Valyrian Voice and Mailnitrix.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'SaaS Development Services',
                'SaaS MVP Development',
                'Multi-Tenant & White-Label SaaS Development',
                'AI SaaS Development',
                'PaaS Development Services',
            ],
            startingPrice: { amount: 73000, currency: 'INR' },
        },
        mentions: [
            {
                '@type': 'SoftwareApplication',
                name: 'Valyrian Voice',
                url: 'https://valyrianvoice.com/',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: 'Dialer and AI voice agents for call centers.',
                creator: { '@id': 'https://www.nexonalabs.com/#organization' },
            },
            {
                '@type': 'SoftwareApplication',
                name: 'Mailnitrix',
                url: 'https://mailnitrix.com/',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: 'Cold email SaaS for Gmail and Outlook.',
                creator: { '@id': 'https://www.nexonalabs.com/#organization' },
            },
        ],
    },
    {
        // Owns the "custom gym management software" cluster plus gym management
        // system / app / software India and fitness management system. Proof is
        // Aim Fitness, a real client, also written up on the Thane AI page.
        // Publishes a "starts from" price: user-approved 2026-11-05, gym only.
        // Also takes Pilates, yoga and other fitness-business
        // long tail (user-requested 2026-11-05) until those get their own pages.
        slug: 'custom-gym-management-software',
        footerGroup: 'solutions',
        title: 'Custom Gym Management Software in India | Nexona Labs',
        description:
            'Custom gym management software from ₹22,000, plus Pilates and yoga studio systems. Members, renewals, attendance, billing you own. Aim Fitness renewals up 88%.',
        priority: 0.9,
        navLabel: 'Custom Gym Management Software',
        updated: '2026-11-05',
        keywords: [
            'custom gym management software',
            'gym management system',
            'gym management app',
            'gym management software India',
            'fitness management system',
            'gym CRM',
            'gym membership management software',
            'gym software with biometric attendance',
            'gym software with WhatsApp renewal reminders',
            'gym billing software with GST',
            'multi branch gym management software',
            'Pilates studio management software',
            'yoga studio management software India',
            'fitness studio management software',
            'custom software for fitness business',
            'dance academy management software',
            'martial arts academy software',
            'swimming pool management software',
            'sports club and turf booking software',
            'gym management software cost India',
            'custom vs ready-made gym software',
            'gym software without monthly fee',
        ],
        og: {
            image: '/gymsoftware/aim-fitness-og.jpg',
            title: 'Custom Gym Management Software in India | Nexona Labs',
            description:
                'Members, renewals, attendance and payments in one system you own, from ₹22,000. Built for Aim Fitness in Thane West, where renewals are up 88%.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['Thane', 'Navi Mumbai'],
            serviceType: [
                'Custom Gym Management Software Development',
                'Gym Management App Development',
                'Fitness Management System Development',
                'Pilates & Yoga Studio Management Software',
                'Sports Academy & Court Booking Software',
                'Gym CRM & Renewal Automation',
                'Biometric Attendance Integration',
            ],
            startingPrice: { amount: 22000, currency: 'INR' },
        },
        software: {
            name: 'Nexona Gym Management System',
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            featureList: [
                'Member management',
                'Membership plans',
                'Payments',
                'Check-in and attendance',
                'Renewal tracking',
                'Automated follow-ups',
                'Enquiries and CRM',
                'Data export',
            ],
            screenshot: '/gymsoftware/aim-fitness-gym-management-dashboard.webp',
        },
        mentions: [
            {
                '@type': 'ExerciseGym',
                name: 'Aim Fitness',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'In front of TMC School, Pada No. 2, Lokmanya Nagar',
                    addressLocality: 'Thane West',
                    addressRegion: 'Maharashtra',
                    postalCode: '400606',
                    addressCountry: 'IN',
                },
            },
        ],
    },
    {
        // Owns the "gaming cafe management software" cluster (primary, 70/mo IN,
        // +467% YoY) plus "gaming cafe software" (90/mo), gaming cafe billing /
        // POS, PS5 and console lounge, PC/esports/cyber cafe, VR arena, sim racing
        // and gaming zone software. custom-gym-management-software keeps turf and
        // court booking. Volumes: Google Keyword Planner, India, Nov 2025–Oct 2026.
        // Price: none, user rule 2026-12-09 ("built for you" pitch). No negatives
        // about what the build lacks. Proof: Checkpoint Cafe, Kharghar (user-
        // supplied facts + public/checkpoint screenshots only). No `software`
        // node: that needs an approved startingPrice.
        slug: 'gaming-cafe-management-software',
        footerGroup: 'solutions',
        title: 'Gaming Cafe Management Software for PS5, PC & VR | Nexona Labs',
        description:
            'Gaming cafe management software, custom-built for PS5, PC, VR and sim lounges in India. Billing, snacks, bookings. Checkpoint Cafe: floor use 40% → 70%+.',
        priority: 0.9,
        navLabel: 'Gaming Cafe Software',
        updated: '2026-12-09',
        keywords: [
            'gaming cafe management software',
            'gaming cafe software',
            'gaming cafe software India',
            'custom gaming cafe software',
            'gaming cafe billing software',
            'gaming cafe POS software',
            'PS5 gaming cafe software',
            'PlayStation cafe software',
            'console gaming lounge management software',
            'gaming lounge management software',
            'gaming zone management software',
            'gaming center management software',
            'esports cafe management software',
            'cyber cafe management software',
            'VR arena management software',
            'sim racing centre software',
            'gaming cafe booking software',
            'gaming cafe management software price India',
            'free gaming cafe software',
        ],
        og: {
            image: '/checkpoint/checkpoint-og.jpg',
            title: 'Gaming Cafe Management Software for PS5, PC & VR | Nexona Labs',
            description:
                'Session billing, snacks, bookings and analytics, custom-built for your floor. Checkpoint Cafe in Kharghar went from 40% to 70%+ floor utilisation.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['Navi Mumbai', 'Thane', 'India'],
            serviceType: [
                'Gaming Cafe Management Software Development',
                'Gaming Cafe POS & Billing Software',
                'PS5 & Console Lounge Software',
                'Esports & PC Gaming Cafe Software',
                'VR Arena & Sim Racing Centre Software',
            ],
        },
        mentions: [
            {
                '@type': 'EntertainmentBusiness',
                name: 'Checkpoint Cafe',
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Shop no. 8, Kesar Garden, Sector 20',
                    addressLocality: 'Kharghar, Navi Mumbai',
                    addressRegion: 'Maharashtra',
                    postalCode: '410210',
                    addressCountry: 'IN',
                },
            },
            {
                '@type': 'SoftwareApplication',
                name: 'Checkpoint gaming cafe management system',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: 'Custom gaming cafe management software built for Checkpoint Cafe, Kharghar: live stations, session billing, bookings, café orders, inventory, tournaments and analytics.',
                creator: { '@id': 'https://www.nexonalabs.com/#organization' },
            },
        ],
    },
    {
        // Owns the "distributor management system" cluster (DMS, distribution
        // management, DMS + SFA). Non-geographic. The manufacturing ERP pages
        // link here for brands that sell through distributors; they keep the
        // factory-side queries.
        slug: 'distributor-management-system',
        footerGroup: 'solutions',
        title: 'Distributor Management System (DMS) Software, Custom-Built | Nexona',
        description:
            'Custom distributor management system for brands selling through distributors. Secondary sales, stock, schemes, claims and a field app, with Tally and GST built in. You own it.',
        priority: 0.9,
        navLabel: 'Distributor Management System',
        updated: '2026-11-01',
        keywords: [
            'distributor management system',
            'distribution management system',
            'distributor management software',
            'DMS software',
            'custom distributor management system',
            'distributor management system for FMCG',
            'DMS for pharma distribution',
            'DMS and SFA software',
            'sales force automation software',
            'secondary sales tracking software',
            'scheme and claim management software',
            'DMS with Tally integration',
            'custom DMS vs off the shelf',
            'distributor management system India',
        ],
        og: {
            title: 'Custom Distributor Management System (DMS) | Nexona',
            description:
                'Secondary sales, distributor stock, schemes, claims and a field sales app — built around how you distribute. ₹0 per distributor: you own the source code.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Distributor Management System Development',
                'Sales Force Automation Software',
                'Scheme & Claim Management Software',
                'Secondary Sales Tracking',
            ],
        },
    },
    {
        slug: 'customer-retention-management-software',
        updated: '2026-12-20',
        footerGroup: 'solutions',
        title: 'Customer Retention Management Software - Reduce Churn, Keep Customers',
        description:
            'Customer retention management software that spots churn risk before the cancellation email. Health scores, automated alerts, re-engagement workflows and renewal tracking.',
        priority: 0.9,
        navLabel: 'Customer Retention Software',
        keywords: [
            'customer retention management software',
            'customer retention management',
            'churn reduction software',
            'customer health score software',
            'customer success software',
            'reduce customer churn',
            'retention CRM',
        ],
        og: {
            title: 'Customer Retention Management Software | Nexona',
            description:
                'Catch churn risk 6 weeks before the cancellation email. Custom retention software with health scoring, churn alerts and re-engagement workflows.',
        },
        business: {
            areaServedCity: 'Mumbai',
            serviceType: [
                'Customer Retention Management Software',
                'Customer Success Software',
                'CRM Development',
                'Churn Analytics & Automation',
            ],
        },
    },
    {
        // Primary target is the national "ERP software for manufacturing"
        // cluster (~6.4k/mo across four near-identical phrasings); the Mumbai
        // "ERP software company" terms are the local angle, not the head term.
        // Industries are ones we build for, not a client list — keep copy to
        // capability. No price figures anywhere on the page.
        slug: 'erp-systems-for-manufacturers',
        footerGroup: 'local',
        title: 'ERP Software for Manufacturing Companies in Mumbai | Nexona',
        updated: '2026-09-27',
        description:
            'Manufacturing ERP software for pharma, chemical, textile, engineering and auto component makers. Planning, inventory, BOM and GST in one system.',
        priority: 0.9,
        navLabel: 'Manufacturing ERP Mumbai',
        keywords: [
            'erp software for manufacturing',
            'manufacturing erp software',
            'erp for manufacturers',
            'erp for manufacturing industry',
            'erp software company in mumbai',
            'erp software in mumbai',
            'erp companies in mumbai',
            'manufacturing erp india',
            'erp for pharma industry',
            'pharma erp software',
            'erp for chemical industry',
            'erp for textile industry',
            'erp modules for manufacturing',
            'manufacturing inventory management software',
            'production planning software',
            'bom management software',
            'erp implementation services',
            'cloud erp for manufacturing',
            'erp data migration',
            'gst erp software',
        ],
        og: {
            title: 'Manufacturing ERP Software, Built in Mumbai | Nexona',
            description:
                'ERP for pharma, chemical, textile, engineering and auto component manufacturers. Production, inventory, BOM, quality and GST in one system — built around your plant.',
        },
        business: {
            areaServedCity: 'Mumbai',
            // Industrial belts named in the page's belts table.
            alsoServed: ['Thane', 'Navi Mumbai', 'Taloja', 'Tarapur', 'Bhiwandi', 'Ambernath', 'Dombivli', 'Vasai-Virar'],
            serviceType: [
                'Manufacturing ERP Software',
                'ERP Implementation Services',
                'Pharma ERP Software',
                'ERP Data Migration',
                'Production Planning & Inventory Software',
            ],
        },
    },
    {
        // US version of the fractional CTO page. Owns "fractional CTO services"
        // in the United States (320/mo US, difficulty 13, Ubersuggest Dec 2026).
        // fractional-cto-as-a-service keeps India and everywhere else, and
        // /blogs/how-to-hire-a-fractional-cto owns "hire" and "hourly rate".
        // Price: "starts from $60 an hour", user-approved 2026-12-23, this page only. Proof: build
        // reviews, labelled as builds. Never imply a US office or US clients.
        slug: 'us/fractional-cto-services',
        region: 'US',
        hreflang: FRACTIONAL_CTO_HREFLANG,
        footerGroup: 'services',
        title: 'Fractional CTO Services for US Founders | Nexona Labs',
        updated: '2026-12-23',
        description:
            'Fractional CTO services for US startups, from $60 an hour. One named tech leader, a 90-day roadmap, one month’s notice. Book a free 30-minute call.',
        priority: 0.9,
        navLabel: 'Fractional CTO (US)',
        keywords: [
            'fractional CTO services',
            'fractional CTO services for startups',
            'fractional CTO cost',
            'fractional CTO vs full-time CTO',
            'fractional CTO vs interim CTO',
            'remote fractional CTO',
            'outsourced CTO services',
        ],
        og: {
            title: 'Fractional CTO Services for US Founders',
            description:
                'A senior tech leader for part of the week, from $60 an hour. What you get, and six questions to ask before you sign with anyone.',
        },
        business: {
            serviceType: [
                'Fractional CTO Services',
                'Technology Roadmap',
                'Engineering Leadership',
                'Technical Due Diligence',
                'AI Strategy',
            ],
            startingPrice: { amount: 60, currency: 'USD', perHour: true },
        },
    },
    {
        // Owns the "fractional CTO" head term plus the leadership-intent queries
        // around it (vs full-time CTO, what does a fractional CTO do, cost).
        // Deliberately disjoint from ai-automation-agency: that page sells the
        // BUILD, this one sells the DECISION-MAKING that happens before a build.
        // No pricing figures anywhere — engagements are scoped per client.
        slug: 'fractional-cto-as-a-service',
        hreflang: FRACTIONAL_CTO_HREFLANG,
        footerGroup: 'services',
        title: 'Fractional CTO as a Service | Nexona Labs',
        updated: '2026-09-26',
        description:
            'Senior tech leadership without the full-time hire. Architecture, AI strategy, engineering leadership and technical due diligence, on a monthly retainer.',
        priority: 0.9,
        navLabel: 'Fractional CTO',
        keywords: [
            'fractional CTO as a service',
            'fractional CTO',
            'CTO as a service',
            'CTOaaS',
            'fractional CTO India',
            'fractional CTO services',
            'part time CTO',
            'virtual CTO',
            'fractional CTO for startups',
            'technical due diligence',
            'AI strategy consulting',
            'fractional CTO for manufacturing',
            'fractional CTO for MSME',
            'technology roadmap consulting',
            'architecture audit',
        ],
        og: {
            title: 'Fractional CTO as a Service | Nexona Labs',
            description:
                'Architecture decisions, engineering leadership, AI strategy and technical due diligence — without the full-time executive cost.',
        },
        business: {
            areaServedCity: 'Mumbai',
            // Named in the page copy, so the schema is corroborated by the body
            // rather than claiming reach the page never mentions.
            alsoServed: ['Navi Mumbai', 'Pune', 'Bengaluru', 'Ahmedabad'],
            serviceType: [
                'Fractional CTO as a Service',
                'Technology Strategy & Roadmap',
                'Technical Due Diligence',
                'AI Strategy & Implementation',
                'Engineering Team Leadership',
            ],
        },
    },
    {
        // Owns the recruitment agency cluster (Ubersuggest, India, Dec 2026):
        // "recruitment agency software" 170/mo, "recruitment management system" 390,
        // "placement agency software" 170, "resume parsing software" 170. One fee per
        // hire. Price: none (user rule 2026-12-20).
        slug: 'recruitment-agency-software',
        footerGroup: 'solutions',
        title: 'Recruitment Agency Software & Management System | Nexona',
        description:
            'Custom recruitment agency software for India: CV search, resume parsing, job orders, WhatsApp, replacement tracking and GST invoices. No per-seat fees.',
        priority: 0.9,
        navLabel: 'Recruitment Agency Software',
        updated: '2026-12-20',
        keywords: [
            'recruitment agency software',
            'recruitment management system',
            'recruitment management software',
            'placement agency software',
            'recruitment software for agencies',
            'recruitment software India',
            'best recruitment software in India',
            'resume parsing software',
            'recruitment automation',
            'AI recruitment software',
            'recruitment CRM software',
            'manpower consultancy software',
            'custom recruitment software development',
        ],
        og: {
            title: 'Recruitment Agency Software & Management System | Nexona',
            description:
                'CV search, resume parsing, job orders, WhatsApp, replacement tracking and GST invoices, built around your desk. You own it.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'Navi Mumbai', 'Thane', 'Pune'],
            serviceType: [
                'Recruitment Agency Software Development',
                'Recruitment Management System',
                'Placement Agency Software',
                'Resume Parsing Software',
                'Recruitment Automation',
            ],
        },
    },
    {
        // Owns overseas / Gulf recruitment software and "manpower recruitment
        // software". Near-zero search volume: built for AI answers and outreach.
        // Price: none (user rule 2026-12-20).
        slug: 'overseas-recruitment-agency-software',
        footerGroup: 'solutions',
        title: 'Overseas Recruitment Agency Software for India | Nexona',
        description:
            'Custom overseas recruitment agency software: passports, trade tests, medicals, visas, demand letters and sub-agents, from registration to deployment.',
        priority: 0.9,
        navLabel: 'Overseas Recruitment Software',
        updated: '2026-12-20',
        keywords: [
            'overseas recruitment agency software',
            'overseas recruitment software',
            'manpower recruitment software',
            'foreign recruitment agency software',
            'Gulf recruitment software',
            'manpower export software',
            'visa and passport tracking software',
            'demand letter management software',
            'recruitment software for Gulf jobs consultancy',
        ],
        og: {
            title: 'Overseas Recruitment Agency Software for India | Nexona',
            description:
                'One file per worker from passport to boarding pass, a live count per demand letter, and a warning before anything expires.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'Navi Mumbai', 'Thane', 'Delhi', 'Kochi'],
            serviceType: [
                'Overseas Recruitment Agency Software Development',
                'Manpower Recruitment Software',
                'Passport & Visa Tracking Software',
                'Demand Letter Management Software',
            ],
        },
    },
    {
        // Owns "home healthcare software" 90/mo, "home care software" 90/mo and the
        // home care agency / nurse staffing variants (Ubersuggest, India, Dec 2026).
        // Maids, nannies and drivers stay on maid-agency-software. Price: none.
        slug: 'home-healthcare-software',
        footerGroup: 'solutions',
        title: 'Home Healthcare Software for Care & Nursing Agencies | Nexona',
        description:
            'Custom home healthcare software for Indian agencies and nursing bureaus: rosters, replacements, GPS visit check-in, care notes, payroll and invoices.',
        priority: 0.9,
        navLabel: 'Home Healthcare Software',
        updated: '2026-12-20',
        keywords: [
            'home healthcare software',
            'home care software',
            'home care agency software',
            'home care management software',
            'nurse staffing software',
            'nursing bureau software',
            'home healthcare software solutions',
            'home care software India',
            'home care software development',
            'caregiver scheduling software',
            'patient care attendant management software',
        ],
        og: {
            title: 'Home Healthcare Software for Care & Nursing Agencies | Nexona',
            description:
                'Rosters, replacements, visit check-ins, care notes, payroll and family billing for home care agencies and nursing bureaus.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'Navi Mumbai', 'Thane', 'Pune'],
            serviceType: [
                'Home Healthcare Software Development',
                'Home Care Agency Software',
                'Nurse Staffing Software',
                'Nursing Bureau Software',
                'Caregiver Scheduling Software',
            ],
        },
    },
    {
        // Owns maid / nanny / driver agency software plus the app cluster: "home
        // service app development" 90/mo, "home service app development company" 110,
        // "driver management software" 50 (Ubersuggest, India, Dec 2026). Price: none.
        slug: 'maid-agency-software',
        footerGroup: 'solutions',
        title: 'Maid Agency Software for Nanny, Maid & Driver Agencies | Nexona',
        description:
            'Custom maid agency software for India: worker profiles, matching, trials, replacements, fees, WhatsApp cards and home service app development.',
        priority: 0.9,
        navLabel: 'Maid & Nanny Agency Software',
        updated: '2026-12-20',
        keywords: [
            'maid agency software',
            'nanny agency software',
            'maid service software',
            'driver management software',
            'home service app development',
            'home service app development company',
            'on demand home services app development',
            'Urban Company clone',
            'cleaning business software',
            'domestic help agency software',
            'cook agency software',
            'driver agency software',
        ],
        og: {
            title: 'Maid Agency Software for Nanny, Maid & Driver Agencies | Nexona',
            description:
                'Profiles, matching, trials, replacements and fees for maid, nanny, cook and driver agencies. Plus customer booking apps.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'Navi Mumbai', 'Thane', 'Pune'],
            serviceType: [
                'Maid Agency Software Development',
                'Nanny Agency Software',
                'Driver Management Software',
                'Home Service App Development',
                'Cleaning Business Software',
            ],
        },
    },
    {
        // Owns "staffing agency software" 210/mo, "contract labour management
        // system" 260, "staffing software" 90, "labour attendance app" 320 and the
        // housekeeping / manpower variants (Ubersuggest, India, Dec 2026). Workers on
        // the agency's own payroll. Price: none (user rule 2026-12-20).
        slug: 'staffing-agency-software',
        footerGroup: 'solutions',
        title: 'Staffing Agency Software & Contract Labour Management | Nexona',
        description:
            'Custom staffing agency software for manpower, housekeeping and labour contractors: site attendance, wages, PF, ESI and GST billing from one entry.',
        priority: 0.9,
        navLabel: 'Staffing Agency Software',
        updated: '2026-12-20',
        keywords: [
            'staffing agency software',
            'staffing software',
            'contract labour management system',
            'contract labour management system software',
            'CLMS software',
            'labour management software',
            'manpower management system',
            'manpower management software',
            'labour attendance app',
            'housekeeping management software',
            'event staffing software',
            'manpower supply software',
        ],
        og: {
            title: 'Staffing Agency Software & Contract Labour Management | Nexona',
            description:
                'Site attendance, wages, PF, ESI and GST invoices from one entry, for manpower suppliers, housekeeping companies and contractors.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['India', 'Navi Mumbai', 'Thane', 'Bhiwandi', 'Pune'],
            serviceType: [
                'Staffing Agency Software Development',
                'Contract Labour Management System',
                'Manpower Management System',
                'Housekeeping Management Software',
                'Labour Attendance App',
            ],
        },
    },
    {
        // Mumbai page for the whole people-supply cluster. Owns the "… in Mumbai"
        // variants only and links down to the five national pages. Hook: Maharashtra
        // Private Placement Agencies (Regulation) Act, 2025. Price: none.
        slug: 'placement-agency-software-mumbai',
        footerGroup: 'local',
        title: 'Placement Agency Software in Mumbai, Custom Built | Nexona',
        description:
            'Placement agency software in Mumbai for recruitment, maid, nursing, driver and housekeeping agencies. Ready for Maharashtra’s 2025 placement agency Act.',
        priority: 0.9,
        navLabel: 'Placement Agency Software, Mumbai',
        updated: '2026-12-20',
        keywords: [
            'placement agency software in Mumbai',
            'placement agency software Mumbai',
            'recruitment agency software Mumbai',
            'recruitment software company in Mumbai',
            'maid agency software Mumbai',
            'nursing bureau software Mumbai',
            'housekeeping agency software Mumbai',
            'overseas recruitment software Mumbai',
            'staffing software Mumbai',
            'placement register software Maharashtra',
        ],
        og: {
            title: 'Placement Agency Software in Mumbai, Custom Built | Nexona',
            description:
                'Custom software for Mumbai’s recruitment, maid, nursing, driver and housekeeping agencies. Scoped at your office if you like.',
        },
        business: {
            areaServedCity: 'Mumbai',
            alsoServed: ['Thane', 'Navi Mumbai', 'Andheri', 'Dadar'],
            serviceType: [
                'Placement Agency Software Development',
                'Recruitment Agency Software',
                'Maid & Nursing Bureau Software',
                'Housekeeping & Manpower Software',
            ],
        },
    },
]
