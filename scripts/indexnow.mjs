// Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that
// pages changed, so they are recrawled in hours instead of weeks. ChatGPT
// search draws on Bing's index, so this is the fastest route from "deployed"
// to "citable by ChatGPT".
//
// Run AFTER the deploy is live — the engines fetch the URLs straight away:
//
//   npm run indexnow                       (the default list below)
//   npm run indexnow -- /some-page /other  (specific paths)
//
// The key file public/<KEY>.txt must be live at the site root; IndexNow
// fetches it to prove we own the domain.

const SITE = 'https://www.nexonalabs.com'
const KEY = 'e69bf3f700ee41ba93a51bb5a4e92228'

// Pages changed with the cost guides and the DMS merge (2026-11-01).
const DEFAULT_PATHS = [
    // 2026-12-29: website development cluster, 2 landing pages + cost guide.
    '/website-development-services',
    '/website-development-company-in-mumbai',
    '/blogs/website-development-cost-in-india',
    // 2026-12-23: first US page, plus its India counterpart (hreflang added).
    '/us/fractional-cto-services',
    '/fractional-cto-as-a-service',
    // 2026-12-24: US hiring guide that feeds it.
    '/blogs/how-to-hire-a-fractional-cto',
    // 2026-12-20: people-supply agency cluster, 6 landing pages + 7 blogs.
    '/recruitment-agency-software',
    '/overseas-recruitment-agency-software',
    '/home-healthcare-software',
    '/maid-agency-software',
    '/staffing-agency-software',
    '/placement-agency-software-mumbai',
    '/blogs/recruitment-tracker-excel',
    '/blogs/manpower-supply-quotation-format',
    '/blogs/how-to-start-a-placement-agency-in-india',
    '/blogs/maharashtra-private-placement-agencies-act',
    '/blogs/ready-made-vs-custom-recruitment-software',
    '/blogs/how-to-track-overseas-candidates-without-excel',
    '/blogs/maid-and-nurse-agency-replacements',
    // 2026-12-09: gaming cafe landing page + Checkpoint Cafe project page.
    '/gaming-cafe-management-software',
    '/projects/checkpoint-cafe',
    '/blogs/business-app-development-cost-in-india',
    '/blogs/ready-made-vs-custom-distributor-management-system',
    '/distributor-management-system',
    '/mobile-app-development-company-in-mumbai',
    '/software-development-agency-mumbai',
    '/manufacturing-erp',
    '/business-management-software-development',
    '/blogs',
    '/llms.txt',
    '/llms-full.txt',
    '/sitemap.xml',
]

const paths = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_PATHS
const urlList = paths.map((p) => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? p : `/${p}`}`))

// Sanity check: the key file and the first page must already be live.
for (const url of [`${SITE}/${KEY}.txt`, urlList[0]]) {
    const res = await fetch(url, { redirect: 'manual' })
    if (res.status !== 200) {
        console.error(`✗ ${url} returned ${res.status}. Deploy first, then run this again.`)
        process.exit(1)
    }
}

const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
})

// 200 = accepted, 202 = accepted, key validation pending. Anything else failed.
if (res.status === 200 || res.status === 202) {
    console.log(`✓ IndexNow accepted ${urlList.length} URLs (HTTP ${res.status}):`)
    urlList.forEach((u) => console.log(`  ${u}`))
} else {
    console.error(`✗ IndexNow returned HTTP ${res.status}: ${await res.text()}`)
    process.exit(1)
}
