import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, describe, expect, test } from 'vitest'
import { applySeo, DEFAULT_DESCRIPTION, DEFAULT_ROBOTS, DEFAULT_TITLE, SITE_URL } from '../useTitle'

describe('applySeo', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
    document.title = ''
  })

  test('sets default home metadata when title is null', () => {
    applySeo(null)
    expect(document.title).toBe(DEFAULT_TITLE)
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(DEFAULT_DESCRIPTION)
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(DEFAULT_ROBOTS)
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE_URL}/`)
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(DEFAULT_TITLE)
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(`${SITE_URL}/`)
    expect(document.head.querySelector('meta[name="twitter:title"]')?.getAttribute('content')).toBe(DEFAULT_TITLE)
  })

  test('updates route-specific title, description, canonical, and robots', () => {
    applySeo('Templates', { description: 'Browse templates', path: '/templates' })
    expect(document.title).toBe('Templates · Seamless')
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toBe('Browse templates')
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE_URL}/templates`)
    expect(document.head.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(`${SITE_URL}/templates`)

    applySeo('Untitled', { robots: 'noindex, nofollow' })
    expect(document.title).toBe('Untitled · Seamless')
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, nofollow')
  })

  test('index.html has required SEO, Open Graph, Twitter, and JSON-LD tags', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    expect(html).toContain(`<title>${DEFAULT_TITLE}</title>`)
    expect(html).toContain('rel="canonical" href="https://seamlessgram.vercel.app/"')
    expect(html).toContain('property="og:image" content="https://seamlessgram.vercel.app/og-image.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('type="application/ld+json"')
    expect(existsSync(resolve(process.cwd(), 'public/robots.txt'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'public/sitemap.xml'))).toBe(true)
    expect(existsSync(resolve(process.cwd(), 'public/og-image.png'))).toBe(true)
  })
})
