'use client'

import { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleRegistry, createStyleRegistry } from 'styled-jsx'

/**
 * Puts every `<style jsx>` block into the server HTML. The App Router doesn't do
 * this by itself: without it the styles only arrive with the JavaScript, so the
 * header's hidden Services menu took up space on first paint and the whole page
 * jumped once it loaded (CLS 0.69 on the homepage, December 2026). Don't remove
 * it while any component still uses styled-jsx.
 */
export default function StyledJsxRegistry({ children }: { children: React.ReactNode }) {
    const [registry] = useState(() => createStyleRegistry())

    useServerInsertedHTML(() => {
        const styles = registry.styles()
        registry.flush()
        return <>{styles}</>
    })

    return <StyleRegistry registry={registry}>{children}</StyleRegistry>
}
