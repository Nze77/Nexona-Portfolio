import { MetadataRoute } from 'next'
import { SECTIONS } from './data/sections'
import { LANDING_PAGES } from './data/landingPages'
import { BLOG_POSTS, postPath } from './data/blogs'
import { PROJECT_DETAILS } from './data/projectDetails'

// Every lastmod here is the date the content really changed, never the build
// time. Google ignores lastmod on sites where it moves without the page moving.
// Bump these by hand when the page itself changes.
const HOME_UPDATED = '2026-11-05'
const REVIEWS_UPDATED = '2026-11-08'
const PRIVACY_UPDATED = '2026-10-11'

/** Newest of a list of YYYY-MM-DD dates, for index pages that list other pages. */
const newest = (dates: string[]) => new Date(dates.reduce((a, b) => (a > b ? a : b)))

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.nexonalabs.com'
  const projectUpdated = new Map(PROJECT_DETAILS.map((p) => [`/projects/${p.id}`, p.updated]))

  // Project detail pages, derived from the sections data
  const projectUrls = SECTIONS.flatMap((section) =>
    section.products.map((product) => {
      const updated = projectUpdated.get(product.link ?? '')
      return {
        url: `${baseUrl}${product.link}`,
        ...(updated ? { lastModified: new Date(updated) } : {}),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }
    })
  )

  // SEO landing pages under the app/(landing) route group
  const landingUrls = LANDING_PAGES.map((page) => ({
    url: `${baseUrl}/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: 'monthly' as const,
    priority: page.priority ?? 0.9,
  }))

  // Blog posts — lastModified is the post's own date, not the build time, so
  // the signal only moves when the copy does.
  const blogUrls = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${postPath(post)}`,
    lastModified: new Date(post.updated ?? post.published),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(HOME_UPDATED),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: newest(PROJECT_DETAILS.map((p) => p.updated)),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: newest(BLOG_POSTS.map((p) => p.updated ?? p.published)),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: new Date(REVIEWS_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/meta-privacy-policy`,
      lastModified: new Date(PRIVACY_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...landingUrls,
    ...blogUrls,
    ...projectUrls,
  ]
}
