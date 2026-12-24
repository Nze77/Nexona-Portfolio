'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence } from 'framer-motion'
import LandingHeader from '../../../components/LandingHeader'
import ContactOverlay from '../../../components/ContactOverlay'
import Footer from '../../../components/Footer'
import { useContactPopup } from '../../../lib/useContactPopup'
import { DARK, SAND, INTER, CLUTCH_URL } from '../../../lib/constants'
import { REVIEWS, reviewerLine } from '../../../data/reviews'
import {
    TEXT,
    PANEL,
    LINE,
    MONTSERRAT,
    H2,
    EYEBROW,
    LEAD,
    H3,
    CARD,
    CARD_BODY,
    NOTE,
    SOURCE,
    INLINE_LINK,
    CTA,
    ExternalLink,
    DataTable,
    EstimateForm,
} from '../../../components/LandingBlocks'
import {
    LAST_UPDATED,
    LAST_UPDATED_ISO,
    CTA_TEXT,
    INTRO,
    HERO_STATS,
    SIGNS,
    DELIVERABLES,
    MARKET_TABLE,
    PRICE_DRIVERS,
    COMPARE_TABLE,
    TIME_ZONES,
    CONTRACT_CHECKS,
    PROCESS,
    FAQ_ITEMS,
} from './content'

const LIGHT_LINK: React.CSSProperties = { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }

/** Build clients, quoted verbatim from the reviews registry. */
const QUOTES = ['valyrian-voice-founder', 'startup-crm-erp'].flatMap((id) => REVIEWS.filter((r) => r.id === id))

export default function UsFractionalCtoServicesPage() {
    const [isMobile, setIsMobile] = useState(false)
    // Same popup as every landing page: 20 seconds or the third section, once per session.
    const { triggerRef: thirdSectionRef, contactOpen, openContact, closeContact, trigger } =
        useContactPopup<HTMLElement>()

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth <= 768)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])

    const pad = isMobile ? '4rem 5%' : '7rem 8%'
    const grid = (desktopCols: number, gap = '1.25rem'): React.CSSProperties => ({
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : `repeat(${desktopCols}, 1fr)`,
        gap,
    })
    const callButton = (
        <button type="button" onClick={openContact} style={{ ...CTA, marginTop: '2rem' }}>
            {CTA_TEXT}
        </button>
    )

    return (
        <main lang="en-US" style={{ backgroundColor: DARK, color: TEXT, fontFamily: INTER }}>
            <LandingHeader theme="dark" onContactClick={openContact} />

            {/* Hero */}
            <section data-theme="dark" style={{ padding: isMobile ? '9.5rem 5% 3rem' : '7rem 8% 4rem' }}>
                <div style={{ maxWidth: '1100px' }}>
                    <nav aria-label="Breadcrumb" style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '1.25rem' }}>
                        <Link href="/" style={{ color: 'inherit' }}>Home</Link>
                        <span aria-hidden="true"> / </span>
                        <span>Fractional CTO (US)</span>
                        <span aria-hidden="true"> · </span>
                        <span>
                            Last updated <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>
                        </span>
                    </nav>
                    <h1
                        style={{
                            fontFamily: MONTSERRAT,
                            fontSize: 'clamp(2.1rem, 5.5vw, 4.25rem)',
                            fontWeight: 800,
                            lineHeight: 1.03,
                            letterSpacing: '-0.03em',
                            margin: 0,
                            maxWidth: '1000px',
                        }}
                    >
                        Fractional CTO Services for Founders Who Need a Straight Answer
                    </h1>
                    <p style={{ ...LEAD, marginTop: '1.75rem', maxWidth: '740px', opacity: 0.88 }}>{INTRO}</p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '2.25rem' }}>
                        <button type="button" onClick={openContact} style={CTA}>
                            {CTA_TEXT}
                        </button>
                        <a href="#cost" style={{ ...INLINE_LINK, fontSize: '0.92rem' }}>See what it costs in the US</a>
                    </div>
                    <dl style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: isMobile ? '1.25rem' : '2rem', margin: '3.5rem 0 0', maxWidth: '1000px' }}>
                        {HERO_STATS.map((s) => (
                            <div key={s.label} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '0.9rem' }}>
                                <dt style={{ fontFamily: MONTSERRAT, fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>{s.value}</dt>
                                <dd style={{ margin: '0.3rem 0 0', fontSize: '0.85rem', opacity: 0.62 }}>{s.label}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Signs */}
            <section id="signs" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Is this you?</span>
                    <h2 style={H2}>When should you hire a fractional CTO?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        When a technical decision is about to cost real money and nobody on your side can judge it. That&rsquo;s
                        the short version. It usually looks like one of these four.
                    </p>
                    <div style={{ ...grid(2), marginTop: '2.5rem' }}>
                        {SIGNS.map((item) => (
                            <div key={item.title} style={CARD}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={CARD_BODY}>{item.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Definition. Third section: trigger for the contact popup. */}
            <section id="what-is-a-fractional-cto" ref={thirdSectionRef} data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>The short definition</span>
                    <h2 style={H2}>What is a fractional CTO?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.88 }}>
                        A fractional CTO is a chief technology officer who works for your company part of the week, on a
                        monthly retainer. They set the technical direction, lead your engineers or your dev shop, and answer
                        for the result. You get the judgment. You skip the full-time executive package.
                    </p>
                    <p style={{ ...NOTE, maxWidth: '780px', fontSize: '1rem' }}>
                        It&rsquo;s not consulting. Well, some of it looks like consulting. A consultant hands over a deck and
                        moves on to the next client. We&rsquo;re still on the call in March, when the thing we recommended
                        either worked or didn&rsquo;t.
                    </p>
                    {callButton}
                </div>
            </section>

            {/* Deliverables */}
            <section id="services" data-theme="light" style={{ backgroundColor: SAND, color: DARK, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                    <span style={{ ...EYEBROW, opacity: 0.6 }}>What you get</span>
                    <h2 style={H2}>What&rsquo;s included in our fractional CTO services</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.8 }}>
                        Eight things. You won&rsquo;t need all of them at once, and we&rsquo;d worry if you did.
                    </p>
                    <div style={{ ...grid(2, '1.75rem 3rem'), marginTop: '2.75rem' }}>
                        {DELIVERABLES.map((item) => (
                            <div key={item.title} style={{ borderTop: '1px solid rgba(46,42,38,0.18)', paddingTop: '1.1rem' }}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={{ fontSize: '0.93rem', lineHeight: 1.65, opacity: 0.75, margin: '0.5rem 0 0' }}>{item.body}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.72, marginTop: '2rem', maxWidth: '780px' }}>
                        Already know what you want built? Then you may not need a CTO first. Go straight to{' '}
                        <Link href="/ai-agent-development-company" style={LIGHT_LINK}>AI agent development</Link>,{' '}
                        <Link href="/ai-automation-agency" style={LIGHT_LINK}>business automation</Link>{' '}or{' '}
                        <Link href="/business-management-software-development" style={LIGHT_LINK}>custom business software</Link>.
                    </p>
                </div>
            </section>

            {/* Cost */}
            <section id="cost" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>US cost</span>
                    <h2 style={H2}>How much does a fractional CTO cost?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Ours starts from $60 an hour. The median posted rate in the US is $208, and a full-time CTO averages
                        $310,004 a year. Why the gap? We&rsquo;re in Mumbai. That&rsquo;s most of it. The other two numbers
                        are here so you can judge whoever quotes you.
                    </p>
                    <DataTable {...MARKET_TABLE} isMobile={isMobile} />
                    <p style={SOURCE}>
                        Sources:{' '}
                        <ExternalLink href="https://www.salary.com/research/salary/benchmark/chief-technology-officer-salary">Salary.com</ExternalLink>
                        {' '}and{' '}
                        <ExternalLink href="https://www.fractionaljobs.io/blog/the-5-best-fractional-cto-platforms-and-services-2026">Fractional Jobs&rsquo; 2026 guide</ExternalLink>
                        , read {LAST_UPDATED}. Fractional Jobs runs a hiring marketplace, so treat its rate as a guide.
                    </p>

                    <h3 style={{ ...H3, marginTop: '2.5rem' }}>What moves your quote</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
                        {PRICE_DRIVERS.map(([name, body]) => (
                            <li key={name} style={{ borderBottom: `1px solid ${LINE}`, padding: '0.8rem 0', fontSize: '0.93rem', lineHeight: 1.6 }}>
                                <strong>{name}. </strong>
                                <span style={{ opacity: 0.72 }}>{body}</span>
                            </li>
                        ))}
                    </ul>
                    {callButton}
                </div>
            </section>

            {/* Compare */}
            <section id="compare" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Compare</span>
                    <h2 style={H2}>Fractional CTO vs. full-time, interim, or a dev shop</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        If software is your product and you have 25-plus engineers, hire full-time. Below that, fractional is
                        usually the better first move. We have an obvious interest in saying so. Here&rsquo;s the table anyway.
                    </p>
                    <DataTable {...COMPARE_TABLE} isMobile={isMobile} />
                </div>
            </section>

            {/* Time zones */}
            <section id="time-zones" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Working with us from the US</span>
                    <h2 style={H2}>We&rsquo;re in Mumbai. Here&rsquo;s how the hours work.</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Your morning is our evening, so live calls happen before your lunch. Reviews and written work happen
                        while you sleep. You send the question at 5, and it&rsquo;s been looked at by the time you&rsquo;re up.
                    </p>
                    <DataTable {...TIME_ZONES} isMobile={isMobile} />
                    <p style={{ ...NOTE, maxWidth: '780px' }}>
                        Eastern and Central are comfortable. Pacific takes more planning, and we&rsquo;ll be straight with you
                        about it on the first call. Need somebody in the building three days a week? Hire local. Really.
                    </p>
                </div>
            </section>

            {/* Contract checklist */}
            <section id="before-you-sign" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Before you sign</span>
                    <h2 style={H2}>Six questions to ask any fractional CTO</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Ask the other two firms on your list. Most of the websites we read skip this part, so here are our answers too.
                    </p>
                    <div style={{ ...grid(2, '1.75rem 3rem'), marginTop: '2.5rem' }}>
                        {CONTRACT_CHECKS.map((item) => (
                            <div key={item.title} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '1rem' }}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={CARD_BODY}>{item.body}</p>
                                {item.ours && (
                                    <p style={{ fontSize: '0.92rem', lineHeight: 1.65, margin: '0.6rem 0 0' }}>
                                        <strong>Our answer: </strong>
                                        {item.ours}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                    <p style={{ ...NOTE, maxWidth: '800px' }}>
                        Still comparing people? Our guide on{' '}
                        <Link href="/blogs/how-to-hire-a-fractional-cto" style={INLINE_LINK}>how to hire a fractional CTO</Link>{' '}
                        has an interview scorecard and a four-hour paid test you can run on anyone, us included.
                    </p>
                    <p style={{ ...SOURCE, maxWidth: '800px' }}>
                        General information, not legal advice. Source on code ownership:{' '}
                        <ExternalLink href="https://www.copyright.gov/circs/circ30.pdf">US Copyright Office, Circular 30</ExternalLink>
                        , read {LAST_UPDATED}.
                    </p>
                </div>
            </section>

            {/* Process */}
            <section id="how-it-works" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>How it works</span>
                    <h2 style={H2}>From first call to first 90 days</h2>
                    <ol style={{ listStyle: 'none', padding: 0, margin: '2.25rem 0 0' }}>
                        {PROCESS.map(([name, time, body], i) => (
                            <li
                                key={name}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '2.5rem 11rem 9rem 1fr',
                                    gap: isMobile ? '0.2rem' : '1rem',
                                    borderTop: `1px solid ${LINE}`,
                                    padding: '1.1rem 0',
                                    fontSize: '0.93rem',
                                    lineHeight: 1.6,
                                }}
                            >
                                <span aria-hidden="true" style={{ fontWeight: 700, opacity: 0.4 }}>{String(i + 1).padStart(2, '0')}</span>
                                <strong>{name}</strong>
                                <span style={{ opacity: 0.6 }}>{time}</span>
                                <span style={{ opacity: 0.75 }}>{body}</span>
                            </li>
                        ))}
                    </ol>
                    {callButton}
                </div>
            </section>

            {/* Proof */}
            <section id="clients" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <span style={EYEBROW}>What clients say</span>
                    <h2 style={H2}>We build software too. These clients can tell you how that went.</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Both of these were build projects, not fractional CTO engagements. It&rsquo;s the same team, though, and
                        the reviews are word for word.
                    </p>
                    <div style={{ ...grid(2), marginTop: '2.5rem' }}>
                        {QUOTES.map((r) => (
                            <figure key={r.id} style={{ ...CARD, margin: 0 }}>
                                <blockquote style={{ ...LEAD, margin: 0 }}>&ldquo;{r.pullQuote}&rdquo;</blockquote>
                                <figcaption style={CARD_BODY}>
                                    {r.businessIsNamed ? reviewerLine(r) : r.business}. {r.project}.{' '}
                                    <Link href={`/reviews#${r.id}`} style={INLINE_LINK}>Read the full review</Link>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Questions</span>
                    <h2 style={H2}>Fractional CTO questions, answered</h2>
                    <div style={{ marginTop: '2.5rem' }}>
                        {FAQ_ITEMS.map((faq) => (
                            <div key={faq.question} style={{ borderTop: `1px solid ${LINE}`, padding: '1.5rem 0' }}>
                                <h3 style={{ ...H3, lineHeight: 1.45 }}>{faq.question}</h3>
                                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.75, margin: '0.6rem 0 0', maxWidth: '720px' }}>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                    <p style={NOTE}>
                        Hiring in India instead?{' '}
                        <Link href="/fractional-cto-as-a-service" style={INLINE_LINK}>Fractional CTO as a Service</Link>{' '}
                        covers that.
                    </p>
                </div>
            </section>

            {/* About + authorship */}
            <section data-theme="dark" style={{ padding: isMobile ? '0 5% 3.5rem' : '0 8% 5rem' }}>
                <div style={{ maxWidth: '860px', margin: '0 auto', ...CARD, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1.5rem', alignItems: isMobile ? 'flex-start' : 'center' }}>
                    <Image src="/logo.png" width={64} height={64} alt="Nexona Labs, fractional CTO services" style={{ borderRadius: '0.75rem', flexShrink: 0 }} />
                    <div>
                        <p style={{ ...EYEBROW, marginBottom: '0.4rem' }}>Written by</p>
                        <p style={{ ...H3, margin: 0 }}>The Nexona Labs team</p>
                        <p style={{ ...CARD_BODY, marginTop: '0.5rem' }}>
                            A software studio in Mumbai, India. We build AI agents, ERPs and CRMs, including the calling platform
                            behind Valyrian Voice. Last updated <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>.
                        </p>
                        <p style={{ fontSize: '0.88rem', marginTop: '0.75rem', marginBottom: 0, display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                            <ExternalLink href="https://www.linkedin.com/company/nexonalabs">LinkedIn</ExternalLink>
                            <ExternalLink href={CLUTCH_URL}>Reviews on Clutch</ExternalLink>
                            <Link href="/reviews" style={INLINE_LINK}>Client reviews</Link>
                            <Link href="/projects" style={INLINE_LINK}>Projects</Link>
                        </p>
                    </div>
                </div>
            </section>

            {/* Estimate form */}
            <section id="estimate" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                    <h2 style={H2}>Tell us what&rsquo;s stuck</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', opacity: 0.8 }}>
                        Three questions. We come back with a rough estimate and a time for the call.
                    </p>
                    <EstimateForm
                        formLocation="estimate-form-us-fractional-cto"
                        isMobile={isMobile}
                        phoneOptional
                        fields={[
                            { name: 'team', label: 'Who builds your software today?', options: ['Nobody yet', 'A dev shop or freelancers', '1 to 5 engineers', '6 to 25 engineers', 'More than 25'] },
                            { name: 'timezone', label: 'Your time zone', options: ['Eastern', 'Central', 'Mountain', 'Pacific', 'Other'] },
                            { name: 'problem', label: 'What do you need help with first?' },
                        ]}
                    />
                </div>
            </section>

            <AnimatePresence>
                {contactOpen && (
                    <ContactOverlay trigger={trigger} heading={CTA_TEXT} submitLabel="Request my call" phoneOptional onClose={closeContact} />
                )}
            </AnimatePresence>

            <Footer />
        </main>
    )
}
