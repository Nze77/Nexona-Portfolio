import { SECTIONS } from '../data/sections'
import { LANDING_PAGES } from '../data/landingPages'
import { PROJECT_DETAILS } from '../data/projectDetails'
import { BLOG_POSTS, postPath, postToMarkdown } from '../data/blogs'
import { REVIEWS, reviewToMarkdown } from '../data/reviews'
import { SITE_URL, BUSINESS_ADDRESS } from '../lib/constants'

import { FAQ_ITEMS as WEBSITE_DEV_FAQ } from '../(landing)/website-development-services/content'
import { FAQ_ITEMS as WEBSITE_MUMBAI_FAQ } from '../(landing)/website-development-company-in-mumbai/content'
import { FAQ_ITEMS as AI_AUTOMATION_AGENCY_FAQ } from '../(landing)/ai-automation-agency/content'
import { FAQ_ITEMS as AI_AGENT_DEV_FAQ } from '../(landing)/ai-agent-development-company/content'
import { FAQ_ITEMS as BUSINESS_MGMT_SOFTWARE_FAQ } from '../(landing)/business-management-software-development/content'
import { FAQ_ITEMS as COLLEGE_ERP_FAQ } from '../(landing)/college-erp/content'
import { FAQ_ITEMS as CRM_FAQ } from '../(landing)/customer-retention-management-software/content'
import { FAQ_ITEMS as GYM_FAQ } from '../(landing)/custom-gym-management-software/content'
import { FAQ_ITEMS as GAMING_CAFE_FAQ } from '../(landing)/gaming-cafe-management-software/content'
import { FAQ_ITEMS as DMS_FAQ } from '../(landing)/distributor-management-system/content'
import { FAQ_ITEMS as SAAS_FAQ } from '../(landing)/saas-development-services/content'
import { FAQ_ITEMS as VOICE_FAQ } from '../(landing)/ai-voice-agent-development/content'
import { FAQ_ITEMS as DIALER_FAQ } from '../(landing)/cloud-contact-center-predictive-dialer/content'
import { FAQ_ITEMS as EMAIL_FAQ } from '../(landing)/email-infrastructure-development/content'
import { FAQ_ITEMS as US_FRACTIONAL_CTO_FAQ } from '../(landing)/us/fractional-cto-services/content'
import { FAQ_ITEMS as FRACTIONAL_CTO_FAQ } from '../(landing)/fractional-cto-as-a-service/content'
import { FAQ_ITEMS as MFG_ERP_MUMBAI_FAQ } from '../(landing)/erp-systems-for-manufacturers/content'
import { FAQ_ITEMS as MFG_ERP_FAQ } from '../(landing)/manufacturing-erp/content'
import { FAQ_ITEMS as SOFTWARE_MUMBAI_FAQ } from '../(landing)/software-development-agency-mumbai/content'
import { FAQ_ITEMS as SOFTWARE_NAVI_MUMBAI_FAQ } from '../(landing)/software-development-company-in-navi-mumbai/content'
import { FAQ_ITEMS as RECRUITMENT_AGENCY_FAQ } from '../(landing)/recruitment-agency-software/content'
import { FAQ_ITEMS as OVERSEAS_RECRUITMENT_FAQ } from '../(landing)/overseas-recruitment-agency-software/content'
import { FAQ_ITEMS as HOME_HEALTHCARE_FAQ } from '../(landing)/home-healthcare-software/content'
import { FAQ_ITEMS as MAID_AGENCY_FAQ } from '../(landing)/maid-agency-software/content'
import { FAQ_ITEMS as STAFFING_AGENCY_FAQ } from '../(landing)/staffing-agency-software/content'
import { FAQ_ITEMS as PLACEMENT_MUMBAI_FAQ } from '../(landing)/placement-agency-software-mumbai/content'

/**
 * /llms-full.txt — the same map as /llms.txt, but with the content INLINED
 * rather than linked, so a model can ingest the whole site in one fetch.
 *
 * Sourced from the same registries as sitemap.xml and llms.txt. The FAQ blocks
 * are the highest-value text on the landing pages (they already double as
 * FAQPage structured data), so they are reproduced in full here.
 */
export const dynamic = 'force-static'

interface FaqItem {
    question: string
    answer: string
}

/** FAQ content per landing-page slug. Add a line when adding a landing page. */
const FAQ_BY_SLUG: Record<string, FaqItem[]> = {
    'website-development-services': WEBSITE_DEV_FAQ,
    'website-development-company-in-mumbai': WEBSITE_MUMBAI_FAQ,
    'ai-automation-agency': AI_AUTOMATION_AGENCY_FAQ,
    'ai-agent-development-company': AI_AGENT_DEV_FAQ,
    'business-management-software-development': BUSINESS_MGMT_SOFTWARE_FAQ,
    'college-erp': COLLEGE_ERP_FAQ,
    'customer-retention-management-software': CRM_FAQ,
    'custom-gym-management-software': GYM_FAQ,
    'gaming-cafe-management-software': GAMING_CAFE_FAQ,
    'distributor-management-system': DMS_FAQ,
    'saas-development-services': SAAS_FAQ,
    'ai-voice-agent-development': VOICE_FAQ,
    'cloud-contact-center-predictive-dialer': DIALER_FAQ,
    'email-infrastructure-development': EMAIL_FAQ,
    'us/fractional-cto-services': US_FRACTIONAL_CTO_FAQ,
    'fractional-cto-as-a-service': FRACTIONAL_CTO_FAQ,
    'erp-systems-for-manufacturers': MFG_ERP_MUMBAI_FAQ,
    'manufacturing-erp': MFG_ERP_FAQ,
    'software-development-agency-mumbai': SOFTWARE_MUMBAI_FAQ,
    'software-development-company-in-navi-mumbai': SOFTWARE_NAVI_MUMBAI_FAQ,
    'recruitment-agency-software': RECRUITMENT_AGENCY_FAQ,
    'overseas-recruitment-agency-software': OVERSEAS_RECRUITMENT_FAQ,
    'home-healthcare-software': HOME_HEALTHCARE_FAQ,
    'maid-agency-software': MAID_AGENCY_FAQ,
    'staffing-agency-software': STAFFING_AGENCY_FAQ,
    'placement-agency-software-mumbai': PLACEMENT_MUMBAI_FAQ,
}

export function GET() {
    const landingSections = LANDING_PAGES.map((page) => {
        const faqs = FAQ_BY_SLUG[page.slug] ?? []
        const faqBlock = faqs.length
            ? `\n#### Frequently asked questions\n\n${faqs
                  .map((item) => `**${item.question}**\n\n${item.answer}`)
                  .join('\n\n')}\n`
            : ''
        const served = page.business
            ? `\nServices: ${page.business.serviceType.join(', ')}\nArea served: ${page.region === 'US' ? 'United States (remote, from Mumbai, India)' : `${page.business.areaServedCity}, ${BUSINESS_ADDRESS.addressRegion}, ${BUSINESS_ADDRESS.addressCountry}`}\n`
            : ''

        return `### ${page.title}

URL: ${SITE_URL}/${page.slug}

${page.description}
${served}${faqBlock}`
    }).join('\n---\n\n')

    // Posts are inlined in full — they are written to be quoted, and a model
    // that ingests this file should not need a second fetch to cite one.
    const blogSections = BLOG_POSTS.map((post) => {
        const faq = post.faq?.length
            ? `\n\n#### Frequently asked questions\n\n${post.faq
                  .map((item) => `**${item.question}**\n\n${item.answer}`)
                  .join('\n\n')}`
            : ''
        const updated = post.updated ? `\nUpdated: ${post.updated}` : ''
        return `### ${post.title}

URL: ${SITE_URL}${postPath(post)}
Published: ${post.published}${updated}
Author: Nexona

${postToMarkdown(post)}${faq}`
    }).join('\n\n---\n\n')

    const projectSections = PROJECT_DETAILS.map((project) => {
        const live = project.landingPage ? `\nLive site: ${project.landingPage}` : ''
        return `### ${project.name}

URL: ${SITE_URL}/projects/${project.id}
Client: ${project.client}
Year: ${project.year}
Role: ${project.role}
Deliverables: ${project.deliverables.join(', ')}${live}

${project.description.trim()}`
    }).join('\n\n---\n\n')

    // Reviews are quoted verbatim, the same text /reviews renders.
    const reviewSections = REVIEWS.map((r) => reviewToMarkdown(r, SITE_URL)).join('\n\n---\n\n')

    const categoryOverview = SECTIONS.map(
        (section) =>
            `- **${section.category}** — ${section.products.map((p) => p.name).join(', ')}`,
    ).join('\n')

    const body = `# Nexona — Full Content Export

> Nexona is a Mumbai-based software studio building bespoke AI agents, business automations, ERPs, CRMs, and full-stack web applications for growing businesses. We design systems around how a company actually operates rather than forcing it into off-the-shelf software.

Source: ${SITE_URL}
Generated: ${new Date().toISOString().slice(0, 10)}

## What we do

${categoryOverview}

We build custom software rather than reselling licences. Clients own what we
build for them. Typical engagements: a CRM shaped around how a team actually
sells, an ERP that reflects a specific factory or campus floor, AI agents that
answer real customer questions against real company data, and automations that
remove the manual reconciliation between systems that were never meant to talk.

## Services

${landingSections}

---

## Articles

${blogSections}

---

## Projects

${projectSections}

---

## Client reviews

Unedited reviews from Nexona clients. Source: ${SITE_URL}/reviews

${reviewSections}

---

## Contact

- Website: ${SITE_URL}
- Email: info@nexonalabs.com
- Phone: +91 90822 07416
- Location: Mumbai, India
`

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
    })
}
