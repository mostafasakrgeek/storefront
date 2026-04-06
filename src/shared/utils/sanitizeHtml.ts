'use client'

import parse, { HTMLReactParserOptions } from 'html-react-parser'
import DOMPurify from 'dompurify'

export function sanitizeAndParseHtml(
  html: string,
  options?: HTMLReactParserOptions
) {
  if (!html) return null

  // Only run DOMPurify in the browser (it requires a DOM)
  const clean =
    typeof window !== 'undefined'
      ? DOMPurify.sanitize(html, {
          USE_PROFILES: { html: true },
          ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'target', 'rel', 'class', 'style'],
          FORCE_BODY: true,
        })
      : html // SSR: trust the server output (sanitize server-side if needed)

  return parse(clean, options)
}