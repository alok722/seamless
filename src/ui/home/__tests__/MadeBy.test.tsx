import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { MadeBy } from '../MadeBy'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

test('credits the maker and links to the source and LinkedIn in a new tab', () => {
  const host = document.createElement('div')
  const root = createRoot(host)
  act(() => root.render(<MadeBy />))
  expect(host.textContent).toContain('Made with')
  expect(host.textContent).toContain('Alok Raj')
  expect(host.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe('love')
  const links = Object.fromEntries([...host.querySelectorAll('a')].map((a) => [a.textContent, a]))
  expect(links.GitHub.getAttribute('href')).toBe('https://github.com/alok722/seamless')
  expect(links.LinkedIn.getAttribute('href')).toBe('https://www.linkedin.com/in/alok722/')
  for (const a of Object.values(links)) {
    expect(a.target).toBe('_blank')
    expect(a.rel).toContain('noopener')
  }
  act(() => root.unmount())
})
