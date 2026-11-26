import { useEffect } from 'react'

export const SITE_URL = 'https://seamlessgram.vercel.app'
export const DEFAULT_TITLE = 'Seamless — Free Instagram Panorama Carousel Maker'
export const DEFAULT_DESCRIPTION = 'Create seamless Instagram panorama carousels in your browser. 216+ templates, 1–20 slides, text & stickers. Free, private, no account, works offline.'
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large'

export interface SeoOptions {
  description?: string
  path?: string
  robots?: string
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applySeo(title: string | null, seo?: SeoOptions) {
  const fullTitle = title ? `${title} · Seamless` : DEFAULT_TITLE
  const description = seo?.description ?? DEFAULT_DESCRIPTION
  const path = seo?.path ?? '/'
  const url = `${SITE_URL}${path === '/' ? '/' : path}`
  const robots = seo?.robots ?? DEFAULT_ROBOTS

  document.title = fullTitle
  setMeta('name', 'description', description)
  setMeta('name', 'robots', robots)
  setCanonical(url)
  setMeta('property', 'og:title', fullTitle)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:title', fullTitle)
  setMeta('name', 'twitter:description', description)
}

export function useTitle(title: string | null, seo?: SeoOptions) {
  const description = seo?.description
  const path = seo?.path
  const robots = seo?.robots
  useEffect(() => {
    applySeo(title, { description, path, robots })
  }, [title, description, path, robots])
}
