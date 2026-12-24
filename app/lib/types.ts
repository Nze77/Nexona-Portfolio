export interface Product {
    name?: string    
    src: string
    alt: string
    style: React.CSSProperties
    parallaxY: number   // total px to drift over the section's scroll-through
    description?: string
    link?: string
}

export interface SectionData {
    id: string
    category: string
    dark: boolean
    products: Product[]
}

export interface ProjectDetail {
    id: string
    /** ISO date the page's content last changed. Used as the sitemap lastmod. */
    updated: string
    name: string
    client: string
    year: string
    role: string
    description: string
    image: string
    /** Descriptive alt text for `image`. Falls back to the project name. */
    imageAlt?: string
    /** Search title / description for /projects/<id>. Fall back to a generic template. */
    seoTitle?: string
    seoDescription?: string
    /** Site-relative 1200x630 share image. */
    ogImage?: string
    deliverables: string[]
    landingPage?: string
    /** Internal page covering this kind of work, linked under the description. */
    relatedPage?: { href: string; label: string }
    caseStudy?: {
        images: string[]
        /** Alt text per image, same order as `images`. */
        imageAlts?: string[]
        title: string
        text: string
    }
}