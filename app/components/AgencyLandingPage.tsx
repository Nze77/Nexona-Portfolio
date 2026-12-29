'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence } from 'framer-motion'
import LandingHeader from './LandingHeader'
import ContactOverlay from './ContactOverlay'
import Footer from './Footer'
import { Inline } from './InlineText'
import { useContactPopup } from '../lib/useContactPopup'
import { DARK, SAND, INTER, CLUTCH_URL } from '../lib/constants'
import {
    TEXT,
    PANEL,
    LINE,
    MONTSERRAT,
    H2,
    H3,
    EYEBROW,
    LEAD,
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
    type EstimateField,
} from './LandingBlocks'

/* Layout for the people-supply cluster (recruitment, overseas, home healthcare,
   maid, staffing and Mumbai placement agency pages) and the two website development
   pages. Each page's content.ts holds
   an ordered list of sections, so the order and the depth differ per page while
   the styling stays in one place. Strings accept the blog inline syntax:
   **bold** and [text](/href). FAQ answers must be plain text: they double as
   FAQPage schema. */

export interface FaqItem {
    question: string
    answer: string
}

type Tone = 'good' | 'wait' | 'stop'

/** An illustrative screen. Always captioned as an example with sample data. */
export interface ExampleScreen {
    title: string
    subtitle: string
    filters: string[]
    columns: string[]
    rows: { cells: string[]; status: string; tone: Tone }[]
    side: { title: string; items: [string, string][] }
    caption: string
}

interface SectionBase {
    id?: string
    eyebrow: string
    h2: string
    lead?: string
    note?: string
    source?: string
    /** Repeat the page CTA button under this section. */
    cta?: boolean
}

export type AgencySection = SectionBase &
    (
        | { kind: 'screen'; screen: ExampleScreen }
        | { kind: 'cards' | 'columns' | 'features' | 'list'; items: [string, string][] }
        | { kind: 'table'; table: { caption: string; columns: string[]; rows: string[][] } }
        | { kind: 'steps'; items: [string, string, string][] }
    )

export interface AgencyPageContent {
    breadcrumb: string
    h1: string
    intro: string
    cta: string
    anchor: { href: string; label: string }
    points: { value: string; label: string }[]
    sections: AgencySection[]
    faqHeading: string
    related: { heading: string; links: { href: string; label: string; body: string }[] }
    author: string
    estimate: { heading: string; lead: string; formLocation: string; fields: EstimateField[] }
    updated: string
    updatedIso: string
}

const TONES: Record<Tone, string> = { good: '#9CC5A1', wait: '#E0B25C', stop: '#E39A8B' }

function Screen({ screen, isMobile }: { screen: ExampleScreen; isMobile: boolean }) {
    const cols = `1.3fr ${screen.columns.slice(1).map(() => '1fr').join(' ')} 0.9fr`
    return (
        <figure style={{ margin: '2.5rem 0 0' }}>
            <div style={{ ...SCREEN_FRAME, backgroundColor: '#1C1A18' }}>
                <div style={{ padding: '1.1rem 1.25rem', borderBottom: `1px solid ${LINE}`, display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                        <p style={{ ...H3, fontSize: '1rem' }}>{screen.title}</p>
                        <p style={{ margin: '0.2rem 0 0', fontSize: '0.8rem', opacity: 0.6 }}>{screen.subtitle}</p>
                    </div>
                    <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '0.45rem', margin: 0, padding: 0 }}>
                        {screen.filters.map((f) => (
                            <li key={f} style={{ border: `1px solid ${LINE}`, borderRadius: '999px', padding: '0.3rem 0.75rem', fontSize: '0.75rem', opacity: 0.85 }}>{f}</li>
                        ))}
                    </ul>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 270px' }}>
                    <div style={{ padding: '0.5rem 1.25rem 1rem' }}>
                        {!isMobile && (
                            <div style={{ display: 'grid', gridTemplateColumns: cols, gap: '1rem', padding: '0.8rem 0', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.5, fontWeight: 700 }}>
                                {screen.columns.map((c) => <span key={c}>{c}</span>)}
                                <span>Status</span>
                            </div>
                        )}
                        {screen.rows.map((row) => (
                            <div key={row.cells[0]} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : cols, gap: isMobile ? '0.25rem' : '1rem', padding: '0.8rem 0', borderTop: `1px solid ${LINE}`, fontSize: '0.87rem', lineHeight: 1.45, alignItems: 'center' }}>
                                {row.cells.map((cell, i) => (
                                    <span key={screen.columns[i]} style={{ fontWeight: i === 0 ? 700 : 400, opacity: i === 0 ? 1 : 0.75 }}>
                                        {isMobile && i > 0 ? `${screen.columns[i]}: ` : ''}{cell}
                                    </span>
                                ))}
                                <span style={{ color: TONES[row.tone], fontWeight: 700, fontSize: '0.8rem' }}>{row.status}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ padding: '1.25rem', borderLeft: isMobile ? 'none' : `1px solid ${LINE}`, borderTop: isMobile ? `1px solid ${LINE}` : 'none', backgroundColor: 'rgba(232,223,211,0.03)' }}>
                        <p style={{ ...H3, fontSize: '0.9rem' }}>{screen.side.title}</p>
                        <dl style={{ margin: '0.6rem 0 0' }}>
                            {screen.side.items.map(([label, value]) => (
                                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', padding: '0.5rem 0', borderTop: `1px solid ${LINE}`, fontSize: '0.83rem' }}>
                                    <dt style={{ opacity: 0.65 }}>{label}</dt>
                                    <dd style={{ margin: 0, fontWeight: 700, textAlign: 'right' }}>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
            <figcaption style={{ fontSize: '0.85rem', lineHeight: 1.6, opacity: 0.62, marginTop: '0.9rem' }}>{screen.caption}</figcaption>
        </figure>
    )
}

export default function AgencyLandingPage({ content, faq }: { content: AgencyPageContent; faq: FaqItem[] }) {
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
    const ctaButton = (
        <button type="button" onClick={openContact} style={{ ...CTA, marginTop: '2rem' }}>
            {content.cta}
        </button>
    )
    // Sections alternate after the hero. The sand section sits outside the count,
    // so the two dark tones never touch themselves on either side of it.
    const bgFor = (index: number) => (index % 2 === 0 ? PANEL : DARK)
    const tail = content.sections.length

    const body = (s: AgencySection) => {
        switch (s.kind) {
            case 'screen':
                return <Screen screen={s.screen} isMobile={isMobile} />
            case 'table':
                return <DataTable {...s.table} isMobile={isMobile} />
            case 'cards':
                return (
                    <div style={{ ...grid(2), marginTop: '2.5rem' }}>
                        {s.items.map(([title, text]) => (
                            <div key={title} style={CARD}>
                                <h3 style={H3}>{title}</h3>
                                <p style={CARD_BODY}><Inline text={text} /></p>
                            </div>
                        ))}
                    </div>
                )
            case 'columns':
            case 'features':
                return (
                    <div style={{ ...grid(s.kind === 'columns' && s.items.length % 3 === 0 ? 3 : 2, '1.75rem 3rem'), marginTop: '2.5rem' }}>
                        {s.items.map(([title, text]) => (
                            <div key={title} style={{ borderTop: `1px solid ${s.kind === 'features' ? 'rgba(46,42,38,0.18)' : LINE}`, paddingTop: '1.1rem' }}>
                                <h3 style={H3}>{title}</h3>
                                <p style={{ fontSize: '0.93rem', lineHeight: 1.65, opacity: 0.76, margin: '0.5rem 0 0' }}><Inline text={text} /></p>
                            </div>
                        ))}
                    </div>
                )
            case 'list':
                return (
                    <ul style={{ listStyle: 'none', padding: 0, margin: '1.75rem 0 0' }}>
                        {s.items.map(([title, text]) => (
                            <li key={title} style={{ borderBottom: `1px solid ${LINE}`, padding: '0.9rem 0', fontSize: '0.95rem', lineHeight: 1.65 }}>
                                <strong>{title}. </strong>
                                <span style={{ opacity: 0.76 }}><Inline text={text} /></span>
                            </li>
                        ))}
                    </ul>
                )
            case 'steps':
                return (
                    <ol style={{ listStyle: 'none', padding: 0, margin: '2.25rem 0 0' }}>
                        {s.items.map(([name, time, text], i) => (
                            <li
                                key={name}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: isMobile ? '1fr' : '2.5rem 13rem 9rem 1fr',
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
                                <span style={{ opacity: 0.76 }}><Inline text={text} /></span>
                            </li>
                        ))}
                    </ol>
                )
        }
    }

    return (
        <main style={{ backgroundColor: DARK, color: TEXT, fontFamily: INTER }}>
            <LandingHeader theme="dark" onContactClick={openContact} />

            {/* Hero. Its phone layout lives in globals.css, not isMobile: isMobile is only
                known after JS runs, so using it here makes the first screen jump on phones. */}
            <section data-theme="dark" className="landing-hero">
                <div style={{ maxWidth: '1100px' }}>
                    <nav aria-label="Breadcrumb" style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '1.25rem' }}>
                        <Link href="/" style={{ color: 'inherit' }}>Home</Link>
                        <span aria-hidden="true"> / </span>
                        <span>{content.breadcrumb}</span>
                        <span aria-hidden="true"> · </span>
                        <span>
                            Last updated <time dateTime={content.updatedIso}>{content.updated}</time>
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
                        {content.h1}
                    </h1>
                    <p style={{ ...LEAD, marginTop: '1.75rem', maxWidth: '740px', opacity: 0.88 }}>{content.intro}</p>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '2.25rem' }}>
                        <button type="button" onClick={openContact} style={CTA}>{content.cta}</button>
                        <Link href={content.anchor.href} style={{ ...INLINE_LINK, fontSize: '0.92rem' }}>{content.anchor.label}</Link>
                    </div>
                    <dl className="landing-hero-points" style={{ margin: '3.5rem 0 0', maxWidth: '1000px' }}>
                        {content.points.map((s) => (
                            <div key={s.label} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '0.9rem' }}>
                                <dt style={{ fontFamily: MONTSERRAT, fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>{s.value}</dt>
                                <dd style={{ margin: '0.3rem 0 0', fontSize: '0.85rem', opacity: 0.62 }}>{s.label}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Page sections. The second one (third on the page) triggers the contact popup. */}
            {content.sections.map((s, i) => {
                const light = s.kind === 'features'
                return (
                    <section
                        key={s.h2}
                        id={s.id}
                        ref={i === 1 ? thirdSectionRef : undefined}
                        data-theme={light ? 'light' : 'dark'}
                        style={{ backgroundColor: light ? SAND : bgFor(i), color: light ? DARK : TEXT, padding: pad, scrollMarginTop: '5rem' }}
                    >
                        <div style={{ maxWidth: s.kind === 'list' || s.kind === 'steps' ? '1000px' : '1150px', margin: '0 auto' }}>
                            <span style={{ ...EYEBROW, opacity: light ? 0.65 : 0.55 }}>{s.eyebrow}</span>
                            <h2 style={H2}>{s.h2}</h2>
                            {s.lead && (
                                <p style={{ ...LEAD, marginTop: '1.25rem', maxWidth: '780px', opacity: 0.85 }}><Inline text={s.lead} /></p>
                            )}
                            {body(s)}
                            {s.note && <p style={{ ...NOTE, marginTop: '1.75rem', maxWidth: '800px', opacity: light ? 0.78 : 0.7 }}><Inline text={s.note} /></p>}
                            {s.source && <p style={{ ...SOURCE, maxWidth: '800px' }}><Inline text={s.source} /></p>}
                            {s.cta && ctaButton}
                        </div>
                    </section>
                )
            })}

            {/* FAQ */}
            <section data-theme="dark" style={{ backgroundColor: bgFor(tail), padding: pad }}>
                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                    <span style={EYEBROW}>Questions</span>
                    <h2 style={H2}>{content.faqHeading}</h2>
                    <div style={{ marginTop: '2.5rem' }}>
                        {faq.map((item) => (
                            <div key={item.question} style={{ borderTop: `1px solid ${LINE}`, padding: '1.5rem 0' }}>
                                <h3 style={{ ...H3, lineHeight: 1.45 }}>{item.question}</h3>
                                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.76, margin: '0.6rem 0 0', maxWidth: '720px' }}>{item.answer}</p>
                            </div>
                        ))}
                    </div>
                    {ctaButton}
                </div>
            </section>

            {/* Related reading + authorship */}
            <section data-theme="dark" style={{ backgroundColor: bgFor(tail + 1), padding: pad }}>
                <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
                    <h2 style={{ ...H2, fontSize: 'clamp(1.4rem, 2.6vw, 2rem)' }}>{content.related.heading}</h2>
                    <ul style={{ ...grid(3, '1.5rem 2.5rem'), listStyle: 'none', padding: 0, margin: '2rem 0 0' }}>
                        {content.related.links.map((l) => (
                            <li key={l.href} style={{ borderTop: `1px solid ${LINE}`, paddingTop: '1rem' }}>
                                <Link href={l.href} style={{ ...INLINE_LINK, fontWeight: 700, fontSize: '1rem' }}>{l.label}</Link>
                                <p style={{ ...CARD_BODY, marginTop: '0.45rem' }}>{l.body}</p>
                            </li>
                        ))}
                    </ul>

                    <div style={{ ...CARD, marginTop: '3.5rem', maxWidth: '860px', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1.5rem', alignItems: isMobile ? 'flex-start' : 'center' }}>
                        <Image src="/logo.png" width={64} height={64} alt="Nexona Labs logo" style={{ borderRadius: '0.75rem', flexShrink: 0 }} />
                        <div>
                            <p style={{ ...EYEBROW, marginBottom: '0.4rem' }}>Written by</p>
                            <p style={{ ...H3, margin: 0 }}>The Nexona Labs team</p>
                            <p style={{ ...CARD_BODY, marginTop: '0.5rem' }}>
                                <Inline text={content.author} /> Last updated <time dateTime={content.updatedIso}>{content.updated}</time>.
                            </p>
                            <p style={{ fontSize: '0.88rem', marginTop: '0.75rem', marginBottom: 0, display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                                <ExternalLink href="https://www.linkedin.com/company/nexonalabs">LinkedIn</ExternalLink>
                                <ExternalLink href={CLUTCH_URL}>Reviews on Clutch</ExternalLink>
                                <Link href="/reviews" style={INLINE_LINK}>Client reviews</Link>
                                <Link href="/projects" style={INLINE_LINK}>Projects</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Estimate form */}
            <section id="estimate" data-theme="dark" style={{ backgroundColor: bgFor(tail + 2), padding: pad, scrollMarginTop: '5rem' }}>
                <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                    <h2 style={H2}>{content.estimate.heading}</h2>
                    <p style={{ ...LEAD, marginTop: '1.25rem', opacity: 0.8 }}>{content.estimate.lead}</p>
                    <EstimateForm formLocation={content.estimate.formLocation} isMobile={isMobile} fields={content.estimate.fields} />
                </div>
            </section>

            <AnimatePresence>
                {contactOpen && (
                    <ContactOverlay trigger={trigger} heading={content.cta} submitLabel="Request a callback" onClose={closeContact} />
                )}
            </AnimatePresence>

            <Footer />
        </main>
    )
}
