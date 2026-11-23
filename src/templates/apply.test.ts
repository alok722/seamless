import { describe, expect, it } from 'vitest'
import { createProject } from '../model/project'
import { item } from '../model/testHelpers'
import type { Item, ProjectDoc, TextItem } from '../model/types'
import { applyTemplate, photoOrder } from './apply'
import type { TemplateOption } from './types'

function option(n: number, extra: Partial<TemplateOption['layout']> = {}, id = 'grid:0'): TemplateOption {
  return {
    id,
    family: 'grid',
    name: 'Grid 1',
    layout: {
      slots: Array.from({ length: n }, (_, i) => ({ x: i * 300, y: 0, width: 280, height: 400, rotation: 0 })),
      slotStyle: { cornerRadius: 12, borderWidth: 0, borderColor: '#ffffff' },
      background: null,
      decorations: [],
      ...extra,
    },
  }
}

const text = (origin: 'user' | 'template'): TextItem => ({
  id: `t-${origin}`,
  kind: 'text',
  x: 0,
  y: 0,
  width: 100,
  height: 40,
  rotation: 0,
  opacity: 1,
  origin,
  text: 'Hi',
  style: {
    fontFamily: 'Inter',
    fontSize: 40,
    fontWeight: 400,
    color: '#000000',
    align: 'left',
    letterSpacing: 0,
    lineHeight: 1.2,
    uppercase: false,
    stroke: null,
    shadow: null,
    pill: null,
  },
})

const doc = (items: Item[], extra: Partial<ProjectDoc> = {}): ProjectDoc => ({ ...createProject({ slides: 2 }), items, ...extra })
const photos = (d: ProjectDoc) => d.items.filter((i) => i.kind === 'photo')

describe('applyTemplate', () => {
  it('fills slots in order and leaves extra slots empty', () => {
    const next = applyTemplate(doc([]), option(3), ['a', 'b'])
    expect(photos(next).map((i) => (i.kind === 'photo' ? i.photoId : 'x'))).toEqual(['a', 'b', null])
    expect(photos(next)[0]).toMatchObject({ origin: 'template', cornerRadius: 12, opacity: 1 })
  })

  it('keeps user text and stickers above slots', () => {
    const next = applyTemplate(doc([text('user'), item({ id: 'old', photoId: 'a' })]), option(2), ['a', 'b'])
    expect(next.items.map((i) => i.kind)).toEqual(['photo', 'photo', 'text'])
    expect(next.items.find((i) => i.id === 'old')).toBeUndefined()
  })

  it('replaces template decorations', () => {
    const next = applyTemplate(doc([text('template')]), option(1, { decorations: [text('template')] }), ['a'])
    expect(next.items.filter((i) => i.kind === 'text')).toHaveLength(1)
    expect(next.items[1].id).not.toBe('t-template')
  })

  it('crop travels with the photo', () => {
    const crop = { focusX: 0.2, focusY: 0.7, zoom: 2 }
    const next = applyTemplate(doc([item({ photoId: 'b', crop })]), option(2), ['b', 'a'])
    expect(photos(next)[0]).toMatchObject({ photoId: 'b', crop })
    expect(photos(next)[1]).toMatchObject({ photoId: 'a', crop: { focusX: 0.5, focusY: 0.5, zoom: 1 } })
  })

  it('keeps free photos whose ids do not get a slot', () => {
    const next = applyTemplate(doc([item({ id: 'free', photoId: 'c', origin: 'user' })]), option(2), ['a', 'b', 'c'])
    expect(next.items.map((i) => (i.kind === 'photo' ? i.photoId : null))).toEqual(['a', 'b', 'c'])
    expect(next.items.find((i) => i.id === 'free')).toBeDefined()
  })

  it('places a photo at most once', () => {
    const next = applyTemplate(doc([]), option(3), ['a', 'a', 'b'])
    expect(photos(next).map((i) => (i.kind === 'photo' ? i.photoId : 'x'))).toEqual(['a', 'b', null])
  })

  it('background follows the template unless the user changed it', () => {
    const film = option(1, { background: { kind: 'solid', color: '#111111' } }, 'film:0')
    const a = applyTemplate(doc([]), film, ['a'])
    expect(a.background).toEqual({ kind: 'solid', color: '#111111' })
    const b = applyTemplate(a, option(1), ['a'])
    expect(b.background).toEqual({ kind: 'solid', color: '#ffffff' })
    const custom = { ...a, background: { kind: 'solid' as const, color: '#ff0000' } }
    expect(applyTemplate(custom, option(1), ['a']).background).toEqual({ kind: 'solid', color: '#ff0000' })
    expect(b.templateRef).toEqual({ templateId: 'grid:0', background: null })
  })
})

describe('photoOrder', () => {
  it('reads current slots first, then the rest, skipping photos not allowed', () => {
    const d = doc([item({ photoId: 'c', x: 500 }), item({ photoId: 'a', x: 0 }), item({ photoId: 'hidden', x: 900 })])
    expect(photoOrder(d, ['a', 'b', 'c', 'd'])).toEqual(['a', 'c', 'b', 'd'])
  })
})
