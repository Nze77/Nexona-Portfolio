import Link from 'next/link'

/* The blog inline syntax on its own, so client components can use it without
   pulling the whole blog registry into the browser bundle. */

const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

const linkStyle: React.CSSProperties = {
    color: 'inherit',
    textDecoration: 'underline',
    textDecorationThickness: '1px',
    textUnderlineOffset: '3px',
}

/** Renders the tiny inline syntax: **bold** and [text](href). */
export function Inline({ text }: { text: string }) {
    return (
        <>
            {text.split(INLINE).map((part, i) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={i} style={{ fontWeight: 700 }}>{part.slice(2, -2)}</strong>
                }
                const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
                if (link) {
                    const [, label, href] = link
                    if (href.startsWith('/templates/')) {
                        // A file, not a route: a plain anchor so it downloads.
                        return <a key={i} href={href} download style={linkStyle}>{label}</a>
                    }
                    return href.startsWith('/') ? (
                        <Link key={i} href={href} style={linkStyle}>{label}</Link>
                    ) : (
                        <a key={i} href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{label}</a>
                    )
                }
                return part
            })}
        </>
    )
}
