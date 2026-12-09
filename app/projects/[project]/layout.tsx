import type { Metadata } from 'next'
import { PROJECT_DETAILS } from '../../data/projectDetails'

// Dynamic, self-referencing canonical: each project detail page points its
// canonical at its OWN URL (/projects/<slug>) rather than at a parent page.
// A project with `seoTitle` / `seoDescription` in projectDetails.ts gets its own
// search snippet; the rest fall back to the generic template.
export async function generateMetadata({
    params,
}: {
    params: Promise<{ project: string }>
}): Promise<Metadata> {
    const { project } = await params
    const detail = PROJECT_DETAILS.find((p) => p.id === project)
    const name = decodeURIComponent(project)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())

    const title = detail?.seoTitle ?? `${name} | Nexona Projects`
    const description =
        detail?.seoDescription ?? `${name} — a project delivered by Nexona, covering design, development, and deployment.`

    return {
        title,
        description,
        alternates: {
            canonical: `/projects/${project}`,
        },
        ...(detail?.ogImage && {
            openGraph: {
                title,
                description,
                url: `/projects/${project}`,
                images: [{ url: detail.ogImage, width: 1200, height: 630 }],
            },
            twitter: { card: 'summary_large_image', title, description, images: [detail.ogImage] },
        }),
    }
}

export default function ProjectDetailLayout({ children }: { children: React.ReactNode }) {
    return children
}
