# Landing Page Playbook

How a Nexona Labs landing page gets made, from one primary keyword to a page that is live, indexed and quotable by answer engines.

**Input:** a primary target keyword, e.g. `school management software india`.
**Output:** a new page under `app/(landing)/<slug>/`, wired into the registry, structured data, sitemap, footer, `llms.txt` and `llms-full.txt`, with a short handoff note.

The reference implementation is `app/(landing)/cloud-contact-center-predictive-dialer/`. It is the newest page and follows every rule below. When this document and that page disagree, check which one is newer.

---

## 0. Ground rules (read before anything else)

1. **Copy voice.** Read `contentwritingrules.txt` (repo root, gitignored, never commit it) before writing a single line of copy. Read it again every time, because it changes.
2. **No prices.** Never publish a figure for what Nexona charges (no ₹, no USD, no range, no "starting from") unless the user gives a figure **for this page** in this request. A price approved for one page never spreads to another. With no price, the cost section explains what drives the number and ends with "we scope first, then quote".
3. **No invented proof.** Client names, results, quotes, review text and "we audited N companies" stats come only from the user or from proof already on the site (see §3.4). An illustrative scenario must be labelled "Worked example". Never add `Review`, `aggregateRating` or star schema unless the user supplied the review.
4. **Facts match everywhere.** A client figure that appears on two pages must be identical on both. If a new source conflicts with an existing page, flag it to the user rather than picking one.
5. **No cannibalisation.** Every keyword has exactly one owning page. If an existing page already owns the keyword, stop and recommend extending that page (§1.2).
6. **Nothing hidden.** Every FAQ answer and table renders open. No accordions, tabs or "read more" toggles around indexable copy.

---

## 1. Research (before planning anything)

### 1.1 Classify the keyword

| Intent | Shape | Example | `footerGroup` |
|---|---|---|---|
| Service | "X development company/agency/services" | `saas development services` | `services` |
| Solution / product | "X software / system / app" | `gym management software` | `solutions` |
| Local | "X in/near <city or locality>" | `software company in navi mumbai` | `local` |
| Cost / comparison | "X cost", "best X", "X vs Y" | `erp development cost india` | Usually a **blog post**, not a landing page. Say so. |

Purely informational keywords ("how to…", "what is…") belong in `app/data/blogs/`, linking to a landing page for the commercial intent. Tell the user before building a landing page for one.

### 1.2 Check what already exists

```bash
grep -n -i "<core term>" app/data/landingPages.ts        # slugs, keywords, "Owns …" comments
grep -rli "<core term>" app/data/blogs app/\(landing\)    # body copy that already targets it
grep -i "<core term>" analysis.csv                         # volume / difficulty data, if present
```

- **The keyword is in another page's `keywords` array or "Owns…" comment:** stop. Recommend extending that page and wait for the user.
- **There's a close sibling** (e.g. Mumbai vs Navi Mumbai): build, but keep the two disjoint. Use no shared keywords and no shared H1/H2 phrasing, and write a comment in both registry entries saying who owns what.
- **Check `analysis.csv`** for the primary keyword and its neighbours (Search Volume, SEO Difficulty) and carry the useful variants into the cluster.

### 1.3 SERP and answer-engine research

Run the searches in parallel, in one turn:

- `<primary keyword>`, plus `<primary keyword> India`, `best <keyword>`, `<keyword> cost`, `<keyword> vs`.
- Any regulation, standard or integration the topic depends on (TRAI, GST, DLT, Tally, RBI, UGC…).

From the top 5–8 results, record:

- **What every result covers.** This is table stakes; the page must cover it too.
- **What none of them cover.** This is the information gain, and the page should lead on it. Examples: rate limits on the dialer page, TRAI 2026 rules, per-seat maths.
- **People Also Ask questions and "best X for Y" phrasing.** These become the FAQs and H2s.
- **Named entities:** tools, competitors, laws and standards. Naming them lets answer engines place the page.
- **Third-party figures worth citing,** each with source URL and read date. Only primary or reputable sources; when a primary document is a scan, say which summary you used (see the dialer `content.ts` header).

### 1.4 Build the keyword cluster

- **Primary.** Exactly one, and it drives the slug, title, H1 and first sentence.
- **Secondary.** 10–16 variants: India and city modifiers, "software / system / app / company", "best", "cost", "for <industry>", "custom", "with <feature>". These go in `keywords` and are spread across H2s, H3s and FAQs.
- **Questions.** 8–10 real questions, phrased the way people type them into ChatGPT ("What is the best … for … in India?", "How much does … cost?", "Do you …?").

### 1.5 Post the brief, then keep going

Send the user one short message with:

- slug
- title
- H1
- the cluster
- the section list
- which proof you'll use

Ask only what blocks the build, all in one question batch:

- **Price.** Is a "starts from" figure allowed for this page? The default is no.
- **Proof.** Is there a real client or result for this topic beyond what's already on the site?
- **Header nav.** Should it go in the `StickyHeader` menu? The default is no: footer plus contextual links.

If nothing blocks, carry on building with the defaults in the same turn.

---

## 2. Page plan

### 2.1 Slug, title, description

| Field | Rule | Example |
|---|---|---|
| `slug` | Lowercase, hyphenated, contains the primary keyword, ≤ 6 words, **never changed after publishing**. Folder name = slug. | `cloud-contact-center-predictive-dialer` |
| `title` | ≤ 65 characters where possible. Primary keyword first, a differentiator, then `\| Nexona Labs`. | `Predictive Dialer Software India \| Cloud Call Center Dialer for BPOs \| Nexona Labs` |
| `description` | ≤ 155 characters. Keyword in the first half, one concrete proof point or number, and a CTA or differentiator. | "…Flat pricing, no per-agent fee. FC BPO cut costs 70%." |
| `og.title` / `og.description` | Can be friendlier than the SERP title; same facts. | |
| `navLabel` | 2–4 words, used for footer link text and the breadcrumb. | `Cloud Contact Center Dialer` |

### 2.2 H1 and intro

- **H1:** opens with the exact primary keyword, then the differentiator. Use one H1 only. Example: *"Cloud Contact Center Predictive Dialer for Indian BPOs. No Per-Agent Fees."*
- **`INTRO`:** 40–60 words that can be quoted alone. The first sentence opens with the primary keyword and says what it is, who it's for, and how it's priced (or "quoted after a call"), plus one proof point. This is the paragraph answer engines lift, so front-load the answer.

### 2.3 Section blueprint

Default order. Drop a section that has nothing real to say, and add a topic-specific one where the research found information gain.

| # | Section | Purpose | Notes |
|---|---|---|---|
| 1 | **Hero** | Keyword, answer, CTA | Breadcrumb (`Home / navLabel · Last updated <date>`), H1, `INTRO`, primary CTA button + an anchor link to the proof section, a 3–4 item stat `<dl>` |
| 2 | **Proof, early** | What competitors don't have | Named client story: before / what changed / after, plus numbers. If there's no real proof for this topic, use the nearest real build and say plainly what it is, or skip. Never fake it. |
| 3 | **Definition: "What is X?"** | The definitional answer engines quote | 40–60 word direct answer first, then detail. **This is the third section, so it gets the contact-popup `triggerRef`.** |
| 4 | **Features / what we build** | Named outputs, not capability labels | 6–8 items, `{ title, body }`. Each body is one or two concrete sentences. |
| 5 | **Comparison** | "X vs Y" and "best X" queries | `DataTable`: custom vs rented SaaS vs DIY/open source. Include an honest "best for" row that admits when the alternative wins. |
| 6 | **Cost** | "X cost / price India" queries | What drives the number (`PRICE_DRIVERS`), why the common pricing model hurts, then a CTA. A figure only if approved (§0.2). Third-party market figures are fine if attributed and linked. |
| 7 | **Topic-specific depth** | Information gain | Regulations (TRAI, GST), integrations (Tally, Razorpay, WhatsApp Business API), dialing modes, data models. Whatever the SERP lacked. Cite sources with the date read. |
| 8 | **Who it's for** | Industry and long-tail queries | 4 cards, each naming a specific segment and its specific problem. |
| 9 | **Process** | "How long does it take" | `[step, duration, body]` rows with real durations. |
| 10 | **FAQ** | FAQPage schema + `llms-full.txt` | 8–10 Q&As, rendered open, every answer starts with the answer. |
| 11 | **Author + trust** | E-E-A-T | "Written by The Nexona Labs team", one line on what we've actually built in this space, last-updated `<time>`, links to LinkedIn, Clutch, `/reviews` and the relevant `/projects/<id>`. |
| 12 | **Estimate form** | Conversion | `EstimateForm` with 2–3 qualifying fields specific to the topic. |

**Headings:**
- Write H2s as the queries people search, and phrase at least half as questions.
- Put each secondary keyword in an H2 or H3 at most once, and only where it reads naturally.
- Eyebrow labels (`EYEBROW`) above each H2 are short topic tags.

**Section rhythm:**
- The page starts on `DARK` and alternates with `PANEL`.
- Exactly one section (usually Features) is `SAND` with dark text.
- Every `<section>` carries `data-theme="dark"` or `data-theme="light"`.

---

## 3. Writing the copy

### 3.1 Voice

Follow `contentwritingrules.txt`. After drafting, grep your own copy for its banned transitions and comfort phrases and rewrite every hit:

```bash
grep -n -i -E "however|furthermore|moreover|in conclusion|delve|game-changer|worth noting|at the end of the day|landed differently|seamless|cutting-edge|robust" app/\(landing\)/<slug>/
```

(Client review text quoted verbatim is exempt.)

### 3.2 Answer-engine (AEO) rules

- **Answer first, everywhere.** Each section's first paragraph must stand alone if quoted out of context, and each FAQ answer's first sentence must answer the question.
- **Use specific numbers,** not "many" or "several": 60 agents, 3:1 ratio, 2–5 days.
- **Name entities explicitly:** Nexona Labs, Mumbai, India, and the tools, laws and competitors involved. Write "Tally", not "your accounting software".
- **Use tables for comparisons.** `DataTable` renders a real `<table>` with `<th scope>` and a caption, which extractors read cleanly, and stacks the rows on phones.
- **Keep FAQ answers to 40–60 words.** They double as FAQPage schema and the `llms-full.txt` export.
- **Attribute sources inline,** with an `ExternalLink` and "read <date>".
- **Let opinions be opinions.** "Under about 20 agents, a per-agent dialer is fine, honestly" is more citable than balanced mush.
- **Visible freshness:** `LAST_UPDATED` in the hero breadcrumb and in the author block.

### 3.3 Keyword placement checklist

The primary keyword (exact or near-exact) must appear in:

- [ ] slug
- [ ] `title`
- [ ] `description`
- [ ] H1
- [ ] first sentence of `INTRO`
- [ ] at least one H2
- [ ] the first FAQ question
- [ ] one image `alt`, if there's an image

Then read the page aloud. If it sounds stuffed, cut. Secondary keywords appear once or twice each, mostly in H2s, H3s and FAQs.

Target 1,800–3,000 words of visible copy. The dialer page is about 2,500.

### 3.4 Proof inventory (what's real and usable today)

Check this list against the code before using any item, and quote its figures exactly as they appear in the source file.

| Proof | Where it lives | Usable for |
|---|---|---|
| **Aim Fitness**, Lokmanya Nagar, Thane West: gym management system + CRM + app | `custom-gym-management-software/content.ts` (`AIM_RESULTS`), `/reviews` (Akash Mhase, Owner) | Gym, fitness, CRM, small-business automation, Thane |
| **Valyrian Voice**: AI voice agent / dialer SaaS we built and manage | `saas-development-services/content.ts` (`PROJECTS`, `CLUTCH_REVIEW`), `/reviews` (Founder of Valyrian Voice) | SaaS, AI voice, calling, AI agents |
| **FC BPO**: 60 agents, 70% lower costs, much higher rate limits | `cloud-contact-center-predictive-dialer/content.ts` | Dialers, BPO, call center. **Only these three facts.** |
| **Unnamed startup (40+ employees)**: custom CRM + ERP with RBAC, MVP in under 8 weeks, cost recovered in under 8 months | `app/data/reviews.ts` | CRM, ERP, RBAC, replacing per-seat SaaS. **Never name it.** |
| Portfolio projects | `app/data/projectDetails.ts`, linked as `/projects/<id>` | Supporting links only, not outcome claims |
| Clutch / Google profiles | `CLUTCH_URL`, `GBP_URL` in `app/lib/constants.ts` | Trust links |

If a topic has no matching proof, say so in the brief (§1.5) and ask the user. Don't stretch an unrelated client to fit.

---

## 4. Building it

### 4.1 Files to create

```
app/(landing)/<slug>/
  content.ts    ← all copy and data. No JSX.
  layout.tsx    ← metadata + JSON-LD. Copy exactly.
  page.tsx      ← UI only, reads everything from content.ts
public/<slug>/  ← real screenshots / images, if any
```

**`content.ts`.** Start with the rules header so the next editor doesn't break them:

```ts
export interface FaqItem {
    question: string
    answer: string
}

/** Visible "last updated" date. Keep equal to `updated` in landingPages.ts. */
export const LAST_UPDATED = '23 November 2026'
export const LAST_UPDATED_ISO = '2026-11-23'

// ── Rules for this page ──────────────────────────────────────────────────────
// PRICE: <none by default | "starts from" ₹X, user-approved YYYY-MM-DD, never a range>
// PROOF: <exactly what the user/site supplied, and what must NOT be added>
// SOURCES: <third-party facts, where from, date read>

/** Front-loaded intro: what, who, pricing model, proof. 40–60 words. */
export const INTRO = '…'
export const HERO_STATS = [{ value: '…', label: '…' }]
export const FEATURES = [{ title: '…', body: '…' }]
export const COMPARE_TABLE = { caption: '…', columns: ['', '…'], rows: [['…', '…']] }
export const PRICE_DRIVERS: [string, string][] = [['…', '…']]
export const PROCESS: [string, string, string][] = [['Step', 'Duration', 'What happens']]
export const FAQ_ITEMS: FaqItem[] = [{ question: '…', answer: '…' }]
```

**`layout.tsx`.** Use this verbatim, changing only `SLUG`:

```tsx
import { buildLandingMetadata } from '../../lib/landingSeo'
import LandingJsonLd from '../../components/LandingJsonLd'
import { FAQ_ITEMS } from './content'

const SLUG = '<slug>'

// Self-referencing canonical + metadata, all sourced from the central registry.
export const metadata = buildLandingMetadata(SLUG)

export default function LandingLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <LandingJsonLd slug={SLUG} faqItems={FAQ_ITEMS} />
            {children}
        </>
    )
}
```

**`page.tsx`.** Copy the dialer page's skeleton and replace the sections:

- `'use client'`, plus an `isMobile` state set from `window.innerWidth <= 768` with a resize listener.
- `pad = isMobile ? '4rem 5%' : '7rem 8%'` and a `grid(cols, gap)` helper.
- Header: `<LandingHeader theme="dark" onContactClick={openContact} />`.
- Contact popup: `useContactPopup<HTMLElement>()`, with `triggerRef` on the **third** section, and `<AnimatePresence>{contactOpen && <ContactOverlay trigger={trigger} heading={CTA_TEXT} submitLabel="…" onClose={closeContact} />}</AnimatePresence>`.
- Styles: import the shared tokens and components from `app/components/LandingBlocks.tsx` (`H2`, `H3`, `EYEBROW`, `LEAD`, `CARD`, `CARD_BODY`, `NOTE`, `SOURCE`, `INLINE_LINK`, `CTA`, `PANEL`, `LINE`, `TEXT`, `MONTSERRAT`, `ExternalLink`, `DataTable`, `EstimateForm`). Don't redefine them per page.
- One CTA text constant for the page (e.g. `'Get a flat price for your floor'`), reused by every CTA button and the overlay heading.
- `EstimateForm` with `formLocation="estimate-form-<short-slug>"`, so leads are attributed.
- `<Footer />` last.

**Code rules:**
- **Inline styles only,** with `useState` for hover. Never put styled-jsx classes on `motion.*` components (they silently don't apply in the App Router).
- **Avoid `whileInView` / `initial={{ opacity: 0 }}` on body copy.** The newest pages use no scroll animation, so all text is visible in the server HTML and in screenshots answer engines take.
- **Images:** use `next/image` with explicit `width`/`height`, and a descriptive `alt` that states what the screen shows and who it was built for. **Redact real names and phone numbers** in client screenshots, and never serve the raw file (see the `.gitignore` entry for `public/gymsoftware/Screenshot*`).
- **Text:** use `&rsquo;` / `&ldquo;` in JSX text, or curly quotes in `content.ts` strings, consistently.

### 4.2 Files to edit

1. **`app/data/landingPages.ts`.** Add the entry:
   ```ts
   {
       // Owns the "<primary>" cluster: <what>. <sibling slug> keeps "<its intent>".
       // Price: <none | approved figure + date>. Proof: <what's used>.
       slug: '<slug>',
       footerGroup: 'services' | 'solutions' | 'local',
       title: '…',
       description: '…',
       priority: 0.9,
       navLabel: '…',
       updated: '<LAST_UPDATED_ISO>',
       keywords: [/* primary first, then the cluster */],
       og: { title: '…', description: '…' /*, image: '/<slug>/og.png' (1200×630) */ },
       business: {
           areaServedCity: 'Mumbai',
           // alsoServed: ['Thane', 'Navi Mumbai'],   // local pages only
           serviceType: [/* 3–5 services, each becomes a Service node */],
           // startingPrice: { amount, currency: 'INR' }, // ONLY if user-approved for this page
       },
       // mentions: [{ '@type': 'Organization', name: '<named client>' }],  // only clients named in visible copy
       // software: {…}  // only with a real screenshot AND an approved startingPrice
       // article: true  // only for reference-style pages; needs `updated`
   },
   ```
   This entry automatically provides: canonical, metadata, WebPage + Breadcrumb + ProfessionalService + Service + FAQPage JSON-LD, the footer link, the sitemap entry and the `llms.txt` line.

2. **`app/llms-full.txt/route.ts`.** Import the FAQ and add it to `FAQ_BY_SLUG`:
   ```ts
   import { FAQ_ITEMS as <NAME>_FAQ } from '../(landing)/<slug>/content'
   // …
   '<slug>': <NAME>_FAQ,
   ```

3. **Internal links (both directions):**
   - **Out:** 3–5 contextual links from the new page to related landing pages, written into sentences (see the "No CRM yet…" paragraph in the dialer Features section). Anchor text describes the target page, not "click here".
   - **In:** add 2–4 contextual links **to** the new page from the most related existing landing pages and blog posts. Usually that's a `NOTE` paragraph in a relevant section, plus the services list sentence in `software-development-agency-mumbai/page.tsx`.
   - **Header:** add it to `SERVICES` in `app/components/StickyHeader.tsx` only if the user asked.

4. **`scripts/indexnow.mjs`.** Add `/<slug>` to `DEFAULT_PATHS`, with a dated comment, so the post-deploy ping includes it.

---

## 5. QA before handing off

### 5.1 Build checks

```bash
npx tsc --noEmit -p .
npx eslint "app/(landing)/<slug>" app/data/landingPages.ts
```

### 5.2 Rendered checks

Start the dev server **in the background** on a spare port (`npx next dev --turbopack -p 3123`). Stop it afterwards, by its own task or PID only, and never kill all `node.exe` processes.

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3123/<slug>           # 200
curl -s http://localhost:3123/<slug> > /tmp/p.html
grep -o '<title>[^<]*' /tmp/p.html                                              # title from registry
grep -o 'rel="canonical" href="[^"]*' /tmp/p.html                               # self-referencing
grep -c '<h1' /tmp/p.html                                                       # exactly 1
grep -o '"@type":"[A-Za-z]*"' /tmp/p.html | sort | uniq -c                      # WebPage, BreadcrumbList, ProfessionalService, Service, FAQPage
grep -c "<first FAQ answer fragment>" /tmp/p.html                               # copy present in server HTML
curl -s http://localhost:3123/llms-full.txt | grep -A3 "<title>"                # FAQ inlined
curl -s http://localhost:3123/llms.txt | grep "<slug>"
curl -s http://localhost:3123/sitemap.xml | grep "<slug>"
```

### 5.3 Content checks

- [ ] Keyword placement checklist (§3.3) ticked
- [ ] Banned-phrase grep (§3.1) returns nothing outside quoted reviews
- [ ] No price figure, unless user-approved for this page
- [ ] Every client fact traces to §3.4 or to the user's message, and matches the other pages word for word
- [ ] Every third-party figure has a linked source and a read date
- [ ] FAQ answers open with the answer and run 40–60 words
- [ ] `LAST_UPDATED_ISO` = registry `updated`
- [ ] Mobile layout reviewed at 375px if a browser is available; otherwise say it wasn't viewed

---

## 6. Handoff

Reply to the user with:

1. URL path, title and H1.
2. What the page owns (primary + main secondaries), and anything deliberately left to a sibling page.
3. Proof used, and any conflict found (e.g. two pages giving different figures for the same client).
4. Decisions needed from them, each as one line.
5. Status: "Not committed" unless they asked for a commit.
6. After deploy:
   - Run `npm run indexnow -- /<slug> /llms.txt /llms-full.txt /sitemap.xml`.
   - Request indexing for `/<slug>` in Google Search Console.
   - Validate the URL in the Rich Results Test.

---

## Appendix: why the pieces exist

| Piece | Why |
|---|---|
| Self-referencing canonical per page (`buildLandingMetadata`) | A canonical in the root layout would fold every page into the homepage. |
| `updated` / `LAST_UPDATED` | Freshness is a heavy re-ranking signal in AI search. Bump it only when copy materially changes; a date that moves every deploy gets discounted. |
| FAQ in `content.ts` | One source feeds the visible FAQ, FAQPage schema and `llms-full.txt`, so they never drift. |
| `mentions` for named clients | Ties the client entity to Nexona in the graph. Only for clients the visible copy names. |
| No `aggregateRating` | Ratings in schema must come from visible, real reviews, and self-hosted reviews don't earn stars anyway. |
| Contact popup on the third section or after 20s, once per session | Same behaviour on every landing page; see `app/lib/useContactPopup.ts`. |
| `EstimateForm` `formLocation` | Lead attribution in the inbox, including the ChatGPT-lead subject tag. |
| IndexNow after deploy | Bing recrawls in hours, and ChatGPT search draws on Bing's index. |
