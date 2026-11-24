import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { DeckSlider, type DeckCard } from '../DeckSlider'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

const CARDS: DeckCard[] = ['one', 'two', 'three'].map((id) => ({ id, label: id, tone: 'red', content: id }))

let matching: string[] = []
let cleanup = () => {}

beforeEach(() => {
  matching = []
  window.matchMedia = ((media: string) => ({
    matches: matching.some((m) => media.includes(m)),
    media,
    addEventListener: () => {},
    removeEventListener: () => {},
  })) as unknown as typeof window.matchMedia
})

afterEach(() => cleanup())

function mount() {
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  act(() => root.render(<DeckSlider cards={CARDS} intro={<h2 id="t">Deck</h2>} labelledBy="t" />))
  cleanup = () => {
    act(() => root.unmount())
    host.remove()
  }
  return host
}

const tabs = (host: HTMLElement) => [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
const selected = (host: HTMLElement) => tabs(host).findIndex((t) => t.getAttribute('aria-selected') === 'true')

function press(el: Element, key: string) {
  const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  act(() => {
    el.dispatchEvent(e)
  })
  return e
}

test('the tab list is vertical and Up/Down move between tabs', () => {
  const host = mount()
  expect(host.querySelector('[role="tablist"]')?.getAttribute('aria-orientation')).toBe('vertical')
  tabs(host)[0].focus()
  expect(press(tabs(host)[0], 'ArrowDown').defaultPrevented).toBe(true)
  expect(selected(host)).toBe(1)
  expect(document.activeElement).toBe(tabs(host)[1])
  press(tabs(host)[1], 'ArrowUp')
  expect(selected(host)).toBe(0)
  expect(document.activeElement).toBe(tabs(host)[0])
  press(tabs(host)[0], 'ArrowUp')
  expect(selected(host)).toBe(2)
})

test('Left/Right, Home and End still move between tabs', () => {
  const host = mount()
  press(tabs(host)[0], 'ArrowRight')
  expect(selected(host)).toBe(1)
  press(tabs(host)[1], 'ArrowLeft')
  expect(selected(host)).toBe(0)
  press(tabs(host)[0], 'End')
  expect(selected(host)).toBe(2)
  press(tabs(host)[2], 'Home')
  expect(selected(host)).toBe(0)
})

test('Up/Down outside the tab list are left to the page', () => {
  const host = mount()
  const panel = host.querySelector('[role="tabpanel"]')!
  expect(press(panel, 'ArrowDown').defaultPrevented).toBe(false)
  expect(selected(host)).toBe(0)
})

test('the tab list is horizontal when the layout stacks', () => {
  matching = ['max-width: 900px']
  const host = mount()
  expect(host.querySelector('[role="tablist"]')?.getAttribute('aria-orientation')).toBe('horizontal')
})

test('Up/Down on a horizontal tab list are left to the page', () => {
  matching = ['max-width: 900px']
  const host = mount()
  expect(press(tabs(host)[0], 'ArrowDown').defaultPrevented).toBe(false)
  expect(selected(host)).toBe(0)
})

test('the pause button keeps one name and toggles aria-pressed', () => {
  const host = mount()
  const button = host.querySelector<HTMLButtonElement>('[aria-pressed]')!
  expect(button.getAttribute('aria-label')).toBe('Pause slideshow')
  expect(button.getAttribute('aria-pressed')).toBe('false')
  act(() => button.click())
  expect(button.getAttribute('aria-label')).toBe('Pause slideshow')
  expect(button.getAttribute('aria-pressed')).toBe('true')
  expect(host.querySelector('.deck')?.classList.contains('is-paused')).toBe(true)
  act(() => button.click())
  expect(button.getAttribute('aria-pressed')).toBe('false')
  expect(host.querySelector('.deck')?.classList.contains('is-paused')).toBe(false)
})
