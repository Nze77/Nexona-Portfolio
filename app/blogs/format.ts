/** "2026-09-24" → "24 September 2026", or "September 24, 2026" on US posts.
 *  Parsed as UTC so the day never shifts. */
export function formatPostDate(iso: string, region?: 'US'): string {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString(region === 'US' ? 'en-US' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
    })
}
