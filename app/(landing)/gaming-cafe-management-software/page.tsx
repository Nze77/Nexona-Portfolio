'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence } from 'framer-motion'
import LandingHeader from '../../components/LandingHeader'
import ContactOverlay from '../../components/ContactOverlay'
import Footer from '../../components/Footer'
import { useContactPopup } from '../../lib/useContactPopup'
import { DARK, SAND, INTER, CLUTCH_URL } from '../../lib/constants'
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
    SCREEN_FRAME,
    ExternalLink,
    DataTable,
    EstimateForm,
} from '../../components/LandingBlocks'
import {
    LAST_UPDATED,
    LAST_UPDATED_ISO,
    INTRO,
    HERO_STATS,
    CHECKPOINT,
    CASE_POINTS,
    CASE_NUMBERS,
    CHECKPOINT_FACTS,
    CHECKPOINT_SCREENS,
    FEATURES,
    BILLING_TABLE,
    VENUES,
    HARDWARE,
    HARDWARE_SOURCE,
    COMPARE_TABLE,
    MARKET_PRICES,
    MARKET_SOURCES,
    PRICE_DRIVERS,
    PROCESS,
    FAQ_ITEMS,
} from './content'

const QUOTE_CTA = 'Get a quote for your gaming floor'
const LIGHT_LINK: React.CSSProperties = { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }
const FIGCAPTION: React.CSSProperties = { fontSize: '0.85rem', lineHeight: 1.6, opacity: 0.62, marginTop: '0.9rem' }

export default function GamingCafeManagementSoftwarePage() {
    const [isMobile, setIsMobile] = useState(false)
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
    const quoteButton = (
        <button type="button" onClick={openContact} style={{ ...CTA, marginTop: '2rem' }}>
            {QUOTE_CTA}
        </button>
    )
    const { floor, mobile, analytics } = CHECKPOINT_SCREENS

    return (
        <main style={{ backgroundColor: DARK, color: TEXT, fontFamily: INTER }}>
            <LandingHeader theme="dark" onContactClick={openContact} />

            {/* Hero */}
            <section data-theme="dark" style={{ padding: isMobile ? '4rem 5% 3rem' : '7rem 8% 4rem' }}>
                <div style={{ maxWidth: '1100px' }}>
                    <nav aria-label="Breadcrumb" style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '1.25rem' }}>
                        <Link href="/" style={{ color: 'inherit' }}>Home</Link>
                        <span aria-hidden="true"> / </span>
                        <span>Gaming Cafe Management Software</span>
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
                        Gaming Cafe Management Software, Built Around Your PS5, PC and VR Floor
                    </h1>
                    <p style={{ ...LEAD, marginTop: '1.75rem', maxWidth: '740px', opacity: 0.88 }}>{INTRO}</p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '2.25rem' }}>
                        <button type="button" onClick={openContact} style={CTA}>
                            {QUOTE_CTA}
                        </button>
                        <a href="#checkpoint-cafe" style={{ ...INLINE_LINK, fontSize: '0.92rem' }}>See the Checkpoint Cafe build</a>
                    </div>
                    <dl style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: isMobile ? '1.25rem' : '2rem', margin: '3.5rem 0 0', maxWidth: '1000px' }}>
                        {HERO_STATS.map((s) => (
                            <div key={s.label} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '0.9rem' }}>
                                <dt style={{ fontFamily: MONTSERRAT, fontSize: 'clamp(1.3rem, 2.4vw, 1.85rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>{s.value}</dt>
                                <dd style={{ margin: '0.3rem 0 0', fontSize: '0.85rem', opacity: 0.62 }}>{s.label}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Client story */}
            <section id="checkpoint-cafe" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Client story</span>
                    <h2 style={H2}>Checkpoint Cafe, Kharghar: floor utilisation from 40% to 70%+</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Checkpoint Cafe ran its floor on Google Sheets, and nobody could say which hours sat empty or which
                        station earned what. We built them one web system for the whole floor. Floor utilisation went from
                        40% to more than 70%.
                    </p>

                    <figure style={{ margin: '2.75rem 0 0' }}>
                        <div style={SCREEN_FRAME}>
                            <Image
                                src={floor.src}
                                width={floor.width}
                                height={floor.height}
                                sizes="(max-width: 768px) 90vw, 1150px"
                                priority
                                alt={floor.alt}
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                        <figcaption style={FIGCAPTION}>{floor.caption}</figcaption>
                    </figure>

                    <div style={{ ...grid(3, '1.5rem 2.5rem'), marginTop: '3rem' }}>
                        {CASE_POINTS.map(([name, body]) => (
                            <div key={name} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '1rem' }}>
                                <h3 style={H3}>{name}</h3>
                                <p style={CARD_BODY}>{body}</p>
                            </div>
                        ))}
                    </div>

                    <dl style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.25rem' : '2rem', margin: '3rem 0 0' }}>
                        {CASE_NUMBERS.map((n) => (
                            <div key={n.label} style={CARD}>
                                <dt style={{ fontFamily: MONTSERRAT, fontSize: 'clamp(1.4rem, 2.8vw, 2.1rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>{n.value}</dt>
                                <dd style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', opacity: 0.65 }}>{n.label}</dd>
                            </div>
                        ))}
                    </dl>

                    <p style={{ ...NOTE, maxWidth: '780px' }}>
                        The offer running in these screenshots is a 20% happy hour from 10 am to 3 pm. You set an offer like
                        that once you can see which hours sit idle, which is the part the spreadsheet never showed.
                    </p>

                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: isMobile ? '1fr' : '0.42fr 1fr',
                            gap: isMobile ? '2.5rem' : '3rem',
                            alignItems: 'start',
                            marginTop: '3rem',
                        }}
                    >
                        <figure style={{ margin: 0, maxWidth: isMobile ? '320px' : 'none' }}>
                            <div style={SCREEN_FRAME}>
                                <Image
                                    src={mobile.src}
                                    width={mobile.width}
                                    height={mobile.height}
                                    sizes="(max-width: 768px) 80vw, 330px"
                                    alt={mobile.alt}
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                            <figcaption style={FIGCAPTION}>
                                <strong>{mobile.title}. </strong>
                                {mobile.caption}
                            </figcaption>
                        </figure>
                        <figure style={{ margin: 0 }}>
                            <div style={SCREEN_FRAME}>
                                <Image
                                    src={analytics.src}
                                    width={analytics.width}
                                    height={analytics.height}
                                    sizes="(max-width: 768px) 90vw, 760px"
                                    alt={analytics.alt}
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                            <figcaption style={FIGCAPTION}>
                                <strong>{analytics.title}. </strong>
                                {analytics.caption}
                            </figcaption>
                        </figure>
                    </div>

                    <dl style={{ margin: '3rem 0 0', maxWidth: '860px' }}>
                        {CHECKPOINT_FACTS.map(([term, value]) => (
                            <div
                                key={term}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '11rem 1fr',
                                    gap: isMobile ? '0.2rem' : '1rem',
                                    borderTop: `1px solid ${LINE}`,
                                    padding: '0.85rem 0',
                                    fontSize: '0.92rem',
                                    lineHeight: 1.6,
                                }}
                            >
                                <dt style={{ fontWeight: 700 }}>{term}</dt>
                                <dd style={{ margin: 0, opacity: 0.75 }}>{value}</dd>
                            </div>
                        ))}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: isMobile ? '1fr' : '11rem 1fr',
                                gap: isMobile ? '0.2rem' : '1rem',
                                borderTop: `1px solid ${LINE}`,
                                borderBottom: `1px solid ${LINE}`,
                                padding: '0.85rem 0',
                                fontSize: '0.92rem',
                                lineHeight: 1.6,
                            }}
                        >
                            <dt style={{ fontWeight: 700 }}>Address</dt>
                            <dd style={{ margin: 0, opacity: 0.75 }}>
                                <address style={{ fontStyle: 'normal' }}>{CHECKPOINT.name}, {CHECKPOINT.address}</address>
                            </dd>
                        </div>
                    </dl>
                    <p style={{ ...NOTE, maxWidth: '780px' }}>
                        The full write-up sits on the <Link href="/projects/checkpoint-cafe" style={INLINE_LINK}>Checkpoint Cafe project page</Link>.
                        Across the harbour from Mumbai, we work as a{' '}
                        <Link href="/software-development-company-in-navi-mumbai" style={INLINE_LINK}>software development company in Navi Mumbai</Link>.
                    </p>
                    {quoteButton}
                </div>
            </section>

            {/* Definition. Trigger for the contact popup. */}
            <section id="what-is-gaming-cafe-software" ref={thirdSectionRef} data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>The basics</span>
                    <h2 style={H2}>What is gaming cafe management software?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.88 }}>
                        Gaming cafe management software is the system a gaming cafe runs its floor on. It times every session
                        on every console, PC or rig, works out the bill, adds the food and drinks, takes bookings, and tells
                        you what the floor earned and when. Some cafes rent it per station. Others have it built around how
                        they already charge.
                    </p>
                    <p style={{ ...NOTE, maxWidth: '780px', fontSize: '0.98rem' }}>
                        Rented software gives you its idea of a gaming cafe. A custom build starts from yours: the rate card
                        on the wall, the extra-controller charge, the Sunday tournament, the cold coffee that always goes on
                        PS5-03&rsquo;s tab. It&rsquo;s the same approach we take with any{' '}
                        <Link href="/business-management-software-development" style={INLINE_LINK}>business management software</Link>,
                        just pointed at a room full of consoles.
                    </p>
                </div>
            </section>

            {/* Features */}
            <section id="features" data-theme="light" style={{ backgroundColor: SAND, color: DARK, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                    <span style={{ ...EYEBROW, opacity: 0.6 }}>What&rsquo;s in it</span>
                    <h2 style={H2}>Gaming cafe POS, session billing and analytics in one system</h2>
                    <p style={{ fontSize: '1.02rem', lineHeight: 1.7, opacity: 0.78, marginTop: '1.25rem', maxWidth: '760px' }}>
                        Every module below is running at Checkpoint Cafe. Anything your floor needs on top, we add.
                    </p>
                    <div style={{ ...grid(2, '1.75rem 3rem'), marginTop: '2.75rem' }}>
                        {FEATURES.map((item) => (
                            <div key={item.title} style={{ borderTop: '1px solid rgba(46,42,38,0.18)', paddingTop: '1.1rem' }}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={{ fontSize: '0.93rem', lineHeight: 1.65, opacity: 0.75, margin: '0.5rem 0 0' }}>{item.body}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.72, marginTop: '2rem', maxWidth: '780px' }}>
                        Memberships, prepaid hours and offers to regulars who have gone quiet are the retention side, which we
                        build as{' '}
                        <Link href="/customer-retention-management-software" style={LIGHT_LINK}>customer retention software</Link>.
                        WhatsApp messages that send themselves after a tournament fall under{' '}
                        <Link href="/ai-automation-agency" style={LIGHT_LINK}>AI automation</Link>. Want a players&rsquo; app
                        with bookings and leaderboards? That&rsquo;s our{' '}
                        <Link href="/mobile-app-development-company-in-mumbai" style={LIGHT_LINK}>mobile app development</Link> team.
                    </p>
                </div>
            </section>

            {/* Billing rules */}
            <section id="session-billing" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <span style={EYEBROW}>PS5 session billing</span>
                    <h2 style={H2}>Per hour, per player, per controller or per game?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        All of them, usually at once. Most gaming cafes in India charge by the hour, then shift the rate for the
                        time of day, how many people are playing, how many controllers are out and, sometimes, the game.
                        Software that only knows one hourly rate pushes the rest back into someone&rsquo;s head.
                    </p>
                    <DataTable {...BILLING_TABLE} isMobile={isMobile} />
                    <p style={{ ...NOTE, maxWidth: '800px' }}>
                        On GST: keep gaming time and food as separate lines on the bill. Your CA sets the rates once, in
                        settings, and the software only applies them. Rates that live in code are a headache the first time
                        the council changes one.
                    </p>
                </div>
            </section>

            {/* Venues */}
            <section id="venues" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Who it&rsquo;s for</span>
                    <h2 style={H2}>Software for PS5 lounges, PC esports cafes, VR arenas and sim racing</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '760px', opacity: 0.82 }}>
                        The core stays the same: station, session, rate, bill. What changes is what you sell by the minute,
                        and gaming zone management software built for the wrong one never quite fits.
                    </p>
                    <div style={{ ...grid(3), marginTop: '2.75rem' }}>
                        {VENUES.map((item) => (
                            <div key={item.title} style={CARD}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={CARD_BODY}>{item.body}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ ...NOTE, maxWidth: '760px' }}>
                        Running a turf, a badminton court or a gym next door instead? That&rsquo;s closer to our{' '}
                        <Link href="/custom-gym-management-software" style={INLINE_LINK}>custom gym management software</Link>,
                        which covers court booking too.
                    </p>
                </div>
            </section>

            {/* Hardware */}
            <section id="hardware" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Hardware</span>
                    <h2 style={H2}>Can gaming cafe software switch PS5s, TVs and PCs on and off?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Yes, over the network, no smart plugs needed. A paired PS5 or PS4 can be woken when a session starts
                        and put to rest when it ends. Many smart TVs switch the same way. Gaming PCs get a small client that
                        locks the screen when time runs out. We wire in whichever of these your floor needs.
                    </p>
                    <div style={{ ...grid(2, '1.75rem 3rem'), marginTop: '2.5rem' }}>
                        {HARDWARE.map((item) => (
                            <div key={item.title} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '1rem' }}>
                                <h3 style={H3}>{item.title}</h3>
                                <p style={CARD_BODY}>{item.body}</p>
                            </div>
                        ))}
                    </div>
                    <p style={{ ...NOTE, maxWidth: '800px' }}>
                        A smart plug cuts the power to a PS5. It can&rsquo;t press the power button, so somebody still walks
                        the row every morning. Network control is the tidier way.
                    </p>
                    <p style={{ ...SOURCE, maxWidth: '800px' }}>
                        Console and TV support as described in the <ExternalLink href={HARDWARE_SOURCE.href}>{HARDWARE_SOURCE.name}</ExternalLink>,
                        read {LAST_UPDATED}. Check your exact console and TV models with us on the call.
                    </p>
                </div>
            </section>

            {/* Compare */}
            <section id="compare" data-theme="dark" style={{ padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Compare</span>
                    <h2 style={H2}>Custom gaming cafe software vs ready-made vs Google Sheets</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Under ten stations on one simple hourly rate, a ready-made tool is fine, honestly. Custom wins when
                        your pricing has rules a template can&rsquo;t hold, when you run more than one kind of station, or
                        when you want the numbers in a shape you picked.
                    </p>
                    <DataTable {...COMPARE_TABLE} isMobile={isMobile} />
                </div>
            </section>

            {/* Cost */}
            <section id="cost" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Gaming cafe software pricing in India</span>
                    <h2 style={H2}>How much does gaming cafe management software cost in India in 2026?</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}>
                        Ready-made gaming cafe software charges per PC or per station, every month: around USD 2 to 2.50 a PC
                        at the list prices we could read. Custom software from Nexona Labs is a build, quoted in writing after
                        a 30-minute call and set by your stations, your pricing rules and the hardware you want controlled.
                    </p>

                    <h3 style={{ ...H3, marginTop: '2.5rem' }}>What ready-made gaming cafe software charges</h3>
                    <DataTable {...MARKET_PRICES} isMobile={isMobile} />
                    <p style={{ ...NOTE, maxWidth: '800px' }}>
                        Thirty PCs at USD 2.50 is USD 75 a month, about ₹7,100. Fine. It also climbs with every station you
                        add, forever.
                    </p>
                    <p style={{ ...SOURCE, maxWidth: '800px' }}>
                        Vendor list prices, read {LAST_UPDATED}, converted at about ₹95 to the dollar. Vendors may show a local
                        price in India. Sources:{' '}
                        {MARKET_SOURCES.map((s, i) => (
                            <span key={s.name}>
                                {i > 0 && ', '}
                                <ExternalLink href={s.href}>{s.name}</ExternalLink>
                            </span>
                        ))}
                        .
                    </p>

                    <h3 style={{ ...H3, marginTop: '2.75rem' }}>What sets the price of a custom build</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
                        {PRICE_DRIVERS.map(([name, body]) => (
                            <li key={name} style={{ borderBottom: `1px solid ${LINE}`, padding: '0.8rem 0', fontSize: '0.93rem', lineHeight: 1.6 }}>
                                <strong>{name}. </strong>
                                <span style={{ opacity: 0.72 }}>{body}</span>
                            </li>
                        ))}
                    </ul>
                    <p style={{ ...NOTE, maxWidth: '780px' }}>
                        We scope first, then quote. One figure, in writing, before anything gets built.
                    </p>
                    {quoteButton}
                </div>
            </section>

            {/* Process */}
            <section data-theme="dark" style={{ padding: pad }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <span style={EYEBROW}>How it gets built</span>
                    <h2 style={H2}>From rate card to running floor</h2>
                    <ol style={{ listStyle: 'none', padding: 0, margin: '2.25rem 0 0' }}>
                        {PROCESS.map(([name, time, body], i) => (
                            <li
                                key={name}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '2.5rem 12rem 9rem 1fr',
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
                    {quoteButton}
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Questions</span>
                    <h2 style={H2}>Gaming cafe software questions, answered</h2>
                    <div style={{ marginTop: '2.5rem' }}>
                        {FAQ_ITEMS.map((faq) => (
                            <div key={faq.question} style={{ borderTop: `1px solid ${LINE}`, padding: '1.5rem 0' }}>
                                <h3 style={{ ...H3, lineHeight: 1.45 }}>{faq.question}</h3>
                                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.75, margin: '0.6rem 0 0', maxWidth: '720px' }}>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                    {quoteButton}
                </div>
            </section>

            {/* About + authorship */}
            <section data-theme="dark" style={{ padding: isMobile ? '3.5rem 5%' : '5rem 8%' }}>
                <div style={{ maxWidth: '860px', margin: '0 auto', ...CARD, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1.5rem', alignItems: isMobile ? 'flex-start' : 'center' }}>
                    <Image src="/logo.png" width={64} height={64} alt="Nexona Labs logo" style={{ borderRadius: '0.75rem', flexShrink: 0 }} />
                    <div>
                        <p style={{ ...EYEBROW, marginBottom: '0.4rem' }}>Written by</p>
                        <p style={{ ...H3, margin: 0 }}>The Nexona Labs team</p>
                        <p style={{ ...CARD_BODY, marginTop: '0.5rem' }}>
                            A <Link href="/software-development-agency-mumbai" style={INLINE_LINK}>Mumbai software studio</Link>.
                            We built the management system Checkpoint Cafe in Kharghar runs its gaming floor on. Last updated{' '}
                            <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>.
                        </p>
                        <p style={{ fontSize: '0.88rem', marginTop: '0.75rem', marginBottom: 0, display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                            <ExternalLink href="https://www.linkedin.com/company/nexonalabs">LinkedIn</ExternalLink>
                            <ExternalLink href={CLUTCH_URL}>Reviews on Clutch</ExternalLink>
                            <Link href="/reviews" style={INLINE_LINK}>Client reviews</Link>
                            <Link href="/projects/checkpoint-cafe" style={INLINE_LINK}>Checkpoint Cafe project</Link>
                        </p>
                    </div>
                </div>
            </section>

            {/* Estimate form */}
            <section id="estimate" data-theme="dark" style={{ backgroundColor: PANEL, padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                    <h2 style={H2}>Get a quote for your floor</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', opacity: 0.8 }}>
                        Three questions about your cafe. We come back with a rough estimate and a time to walk through it.
                    </p>
                    <EstimateForm
                        formLocation="estimate-form-gaming-cafe"
                        isMobile={isMobile}
                        fields={[
                            { name: 'stations', label: 'Stations on the floor', options: ['Under 10', '10 to 25', '25 to 60', 'Over 60'] },
                            { name: 'mix', label: 'What you run', options: ['Consoles only', 'PCs only', 'Consoles and PCs', 'Consoles and PCs, plus VR or sim racing'] },
                            { name: 'current', label: 'What do you run the floor on today?' },
                        ]}
                    />
                </div>
            </section>

            <AnimatePresence>
                {contactOpen && (
                    <ContactOverlay trigger={trigger} heading={QUOTE_CTA} submitLabel="Request a callback" onClose={closeContact} />
                )}
            </AnimatePresence>

            <Footer />
        </main>
    )
}
