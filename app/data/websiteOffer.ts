// Facts shared by the two website pages and the website cost guide, so the
// three can never disagree.
//
// PRICE: "starts from ₹21,800" (user, 2026-12-29), both website pages. Always
// framed as a starting price, never a flat price or a range. Don't write what it
// includes or whether GST is extra: the user doesn't want that on the pages.
// SELL ON: speed against website builders, and full control because it's custom
// code (user, 2026-12-29). Not on client enquiry numbers.
// RESEARCH AND WRITING: we research the client's business, and our content writers
// and developers make the pages together (user, 2026-12-29). Say what we do; don't
// write that other agencies don't, or promise a return. Neither can be proven.
// TIMELINE: 4 to 8 weeks for a normal business website (user, 2026-12-29).
// "Fastest load times" is the user's wording for the custom-coded promise.
//
// CLIENTS: never name a website client on these pages (user, 2026-12-29).
// Describe the business and link to /projects as "Read all our client reports".
// Only the refrigeration and apparel clients are described.

export const WEBSITE_STARTING_PRICE = 21800
export const WEBSITE_PRICE_LABEL = `₹${WEBSITE_STARTING_PRICE.toLocaleString('en-IN')}`
export const WEBSITE_TIMELINE = '4 to 8 weeks'

/** Main content visible (Largest Contentful Paint) on our fastest measured
 *  client site, the commercial refrigeration one. PageSpeed mobile lab test via
 *  Ubersuggest, run twice on 29 December 2026, 1.2 s both times. The apparel
 *  client measured 3.0 s, so never write this as an average or a promise. */
export const FASTEST_CLIENT_LCP = '1.2 seconds'
export const LCP_TEST_DATE = '29 December 2026'

/** Same client site, Lighthouse 13.9.1 mobile performance score, seven runs on
 *  29 December 2026: 85, 93, 99, 99, 100, 100, 100. This is the median. Our
 *  BEST client site (the apparel one scored 75), so always say "our fastest
 *  client site" next to it. */
export const FASTEST_CLIENT_SCORE = '99'

/** Median mobile Lighthouse performance score per platform, HTTP Archive
 *  Technology Report, 1 November 2026 crawl, all countries. The best builder in
 *  the set was Hostinger at 66.
 *
 *  Only ever claim the LAB SCORE. Don't write "faster than every website
 *  builder": in the same report's real-visitor data (good Core Web Vitals,
 *  mobile) Wix passes 82% and Shopify 78%, while Next.js sites pass 41%. */
export const BUILDER_SCORES = {
    hostinger: '66',
    webflow: '63.5',
    wix: '61.5',
    shopify: '48.5',
    wordpress: '45',
    squarespace: '30.5',
} as const
export const BUILDER_SCORES_SOURCE = 'https://httparchive.org/reports/techreport/tech?tech=Wix'
