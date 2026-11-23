import { readingOrder } from '../../../model/geometry'
import type { TextStyle } from '../../../model/types'
import { ARCH, designed, gradient, HEART, POLAROID, round, SOFT_SHADOW, sky, texture, type Design, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

type Meta = Omit<DesignedTemplate, 'build'>
type Box = { x: number; y: number; width: number; height: number; rotation: number }

const idea = (photos: string[], meta: Meta, draw: (g: Grid) => Design): Idea => {
  const t = designed(meta, draw)
  const slots = t.build(meta.slides, 'portrait').slots
  const order = readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'friends', samples: order.map((o) => photos[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const type = (g: Grid, text: string, x: number, y: number, w: number, style: Partial<TextStyle>) => g.text('caption', text, x, y, w, { align: 'left', ...style })
const rule = (g: Grid, x: number, y: number, w: number, color: string, width = 3) => g.shape('line', x, y, w, 0.012, 'none', 0, { stroke: { color, width } })
const bars = (g: Grid, x: number, y: number, h: number, color: string) =>
  [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3].map((w, i, a) => g.shape('rect', x + a.slice(0, i).reduce((s, v) => s + v + 2, 0) * 0.0042, y, w * 0.0042, h, color))
const spin = <T extends Box>(items: T[], deg: number, about: Box): T[] => {
  const cx = about.x + about.width / 2
  const cy = about.y + about.height / 2
  const r = (deg * Math.PI) / 180
  return items.map((it) => {
    const dx = it.x + it.width / 2 - cx
    const dy = it.y + it.height / 2 - cy
    return { ...it, x: cx + dx * Math.cos(r) - dy * Math.sin(r) - it.width / 2, y: cy + dx * Math.sin(r) + dy * Math.cos(r) - it.height / 2, rotation: deg }
  })
}

const mainCharacters = (() => {
  const CREAM = '#FFF5F8'
  const NIGHT = '#1B0B3A'
  const AMBER = '#FFBE0B'
  const vivid = { filter: 'vivid' as const }
  const card = { frame: 'card' as const, borderColor: CREAM, shadow: SOFT_SHADOW, ...vivid }
  const name = (g: Grid, text: string, x: number, y: number, w: number) => type(g, text, x, y, w, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: AMBER, align: 'center', pill: { color: NIGHT, padding: 16 } })
  return idea(
    ['friends/596.jpg', 'summer/64.jpg', 'friends/695.jpg', 'new-year/660.jpg', 'friends/469.jpg', 'summer/646.jpg', 'summer/777.jpg'],
    { id: 'friends-main-characters', name: 'Main characters', tags: ['friends', 'bold'], slots: 7, slides: 5 },
    (g) => ({
      background: gradient(0, [0, '#FF006E'], [0.26, '#FF006E'], [0.26, '#8338EC'], [0.52, '#8338EC'], [0.52, '#3A86FF'], [0.77, '#3A86FF'], [0.77, AMBER], [1, AMBER]),
      slots: [
        g.slot(0.1, 0.5, 0.72, 0.42, card, -2),
        g.slot(0.9, 0.1, 0.42, 0.42, card, 4),
        g.slot(1.44, 0.08, 0.4, 0.3, card, -3),
        g.slot(1.9, 0.5, 0.42, 0.4, card, 3),
        g.slot(2.42, 0.58, 0.4, 0.3, card, 4),
        g.slot(2.9, 0.12, 0.42, 0.42, card, -3),
        g.slot(3.9, 0.5, 0.42, 0.4, card, 3),
      ],
      decorations: [
        type(g, 'MAIN\nCHARACTERS', 0.07, 0.05, 0.9, { fontFamily: 'Anton', fontSize: 188, color: CREAM, lineHeight: 0.95, shadow: { color: NIGHT, blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'starring: [MIA, JO, PRIYA & KEMI]', 0.08, 0.375, 0.7, { fontFamily: 'Permanent Marker', fontSize: 38, color: NIGHT, align: 'center', pill: { color: AMBER, padding: 14 } }),
        name(g, '[MIA] — the planner', 0.9, 0.59, 0.42),
        name(g, '[JO] — the chaos', 1.9, 0.41, 0.36),
        name(g, '[PRIYA] — the snacks', 2.88, 0.6, 0.44),
        name(g, '[KEMI] — the aux', 3.9, 0.41, 0.36),
        type(g, 'no supporting\nroles here', 1.06, 0.66, 0.6, { fontFamily: 'Permanent Marker', fontSize: 56, color: CREAM, lineHeight: 1.1 }),
        type(g, 'EPISODE 1:\nTHE ONE WHERE\nWE ALL SHOWED UP', 3.38, 0.1, 0.46, { fontFamily: 'Anton', fontSize: 66, color: CREAM, lineHeight: 1.0 }),
        type(g, 'rated 10/10\nby us', 3.08, 0.72, 0.7, { fontFamily: 'Permanent Marker', fontSize: 52, color: CREAM, lineHeight: 1.1 }),
        type(g, 'SEASON 2\nCOMING SOON', 4.08, 0.07, 0.88, { fontFamily: 'Anton', fontSize: 172, color: NIGHT, lineHeight: 0.95, shadow: { color: '#FF006E', blur: 0, offsetX: 7, offsetY: 7 } }),
        type(g, 'same cast · new chaos · [2027]', 4.1, 0.355, 0.8, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: NIGHT }),
        type(g, 'MEET THE CAST →', 0.66, 0.935, 0.27, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: NIGHT, align: 'center', pill: { color: CREAM, padding: 14 } }),
        g.sticker('retro-sparkle-burst', 4.62, 0.56, 0.26, 0, '#FF006E'),
        g.sticker('fl-1f3ac', 4.5, 0.82, 0.16, -10),
        g.sticker('fl-1f37f', 4.76, 0.8, 0.16, 8),
        g.sticker('retro-y2k-star', 0.84, 0.02, 0.12, 12),
        g.sticker('retro-y2k-star', 2.4, 0.44, 0.1, -8),
        g.sticker('fl-1fa77', 1.78, 0.36, 0.12, -10),
        g.sticker('retro-y2k-star', 3.5, 0.5, 0.12, 10),
      ],
    }),
  )
})()

const tableForSix = (() => {
  const CREAM = '#F3E9DC'
  const BRASS = '#C9A227'
  const MERLOT = '#2A0A12'
  const matte = { frame: 'matte' as const, borderColor: CREAM, shadow: SOFT_SHADOW, filter: 'warm' as const }
  const card = (g: Grid, text: string, x: number, y: number, w: number, h: number, rot: number) => [
    rotate(g.shape('paper', x, y, w, h, CREAM), rot),
    rotate(type(g, text, x + 0.03, y + h / 2 - 0.045, w - 0.06, { fontFamily: 'Dancing Script', fontSize: 50, fontWeight: 700, color: MERLOT, align: 'center', lineHeight: 1.1 }), rot),
  ]
  return idea(
    ['food/999.jpg', 'food/674.jpg', 'valentines/365.jpg', 'photo-dump/42.jpg', 'photo-dump/431.jpg'],
    { id: 'friends-table-for-six', name: 'Table for six', tags: ['friends', 'editorial'], slots: 5, slides: 4 },
    (g) => ({
      background: texture('bokeh', [MERLOT, '#3D0F1B', BRASS, '#8C1C13'], 17),
      slots: [
        g.slot(0.28, 0.46, 0.46, 0.46, { ...ARCH, shadow: SOFT_SHADOW, filter: 'warm' }),
        g.slot(0.8, 0.08, 0.46, 0.32, matte, 4),
        g.slot(1.36, 0.46, 0.5, 0.44, matte, -2),
        g.slot(2.3, 0.08, 0.44, 0.38, matte, 3),
        g.slot(2.78, 0.56, 0.5, 0.34, matte, -3),
      ],
      underlay: [rule(g, 0.06, 0.03, 3.88, BRASS, 2), rule(g, 0.06, 0.955, 3.88, BRASS, 2), rule(g, 1.62, 0.41, 1.0, BRASS, 3)],
      decorations: [
        type(g, 'Table\nfor Six', 0.08, 0.05, 0.86, { fontFamily: 'Playfair Display', italic: true, fontSize: 196, color: CREAM, lineHeight: 0.98 }),
        type(g, "A GIRLS' NIGHT IN · FRI 08.11", 0.08, 0.38, 0.8, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: BRASS, letterSpacing: 6 }),
        ...card(g, '[NORA]\nbrought the good wine', 1.34, 0.13, 0.5, 0.2, -3),
        ...card(g, 'the conversation\noutlasted the candles', 2.06, 0.6, 0.6, 0.2, 3),
        type(g, 'COURSE TWO', 2.04, 0.36, 0.3, { fontFamily: 'Inter', fontSize: 20, fontWeight: 700, color: BRASS, letterSpacing: 5 }),
        type(g, 'Same table,\nalways.', 3.08, 0.1, 0.86, { fontFamily: 'Playfair Display', italic: true, fontSize: 140, color: CREAM, lineHeight: 1.0 }),
        type(g, 'NORA · ANA · LIV · SAM · JESS · ME', 3.1, 0.34, 0.84, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: BRASS, letterSpacing: 4 }),
        type(g, 'SWIPE →', 0.76, 0.905, 0.18, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: MERLOT, letterSpacing: 3, align: 'center', pill: { color: BRASS, padding: 14 } }),
        g.sticker('ph-wine', 3.5, 0.48, 0.18, -8, BRASS),
        g.sticker('fl-1f56f-fe0f', 0.76, 0.66, 0.14, 6),
        g.sticker('fl-1f377', 3.64, 0.74, 0.16, 10),
        g.sticker('twinkle', 1.96, 0.2, 0.06, 0, BRASS),
        g.sticker('twinkle', 0.86, 0.46, 0.05, 0, BRASS),
        g.sticker('twinkle', 3.88, 0.4, 0.07, 0, BRASS),
      ],
    }),
  )
})()

const sleepover = (() => {
  const PINK = '#FF3D8F'
  const VIOLET = '#3B1F4A'
  const vivid = { filter: 'vivid' as const }
  const pol = { ...POLAROID, ...vivid }
  const instant = { frame: 'instant' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
  const script = { fontFamily: 'Pacifico', color: PINK, stroke: { color: '#ffffff', width: 6 }, shadow: { color: VIOLET, blur: 0, offsetX: 5, offsetY: 5 }, lineHeight: 1.25 }
  const bubble = (g: Grid, id: string, text: string, x: number, y: number, size: number, rot: number) => [
    g.sticker(id, x, y, size, rot),
    rotate(type(g, text, x + size * 0.12, y + (size * 0.8 * 0.42) - 0.035, size * 0.76, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: VIOLET, align: 'center', lineHeight: 0.95 }), rot),
  ]
  return idea(
    ['summer/64.jpg', 'photo-dump/691.jpg', 'valentines/815.jpg', 'summer/646.jpg', 'food/1080.jpg', 'photo-dump/823.jpg', 'valentines/365.jpg', 'friends/596.jpg', 'year-recap/816.jpg', 'new-year/660.jpg', 'party/407.jpg', 'summer/777.jpg'],
    { id: 'friends-sleepover-club', name: 'Sleepover club', tags: ['friends', 'y2k'], slots: 12, slides: 6 },
    (g) => ({
      background: texture('mesh', ['#FDE2FF', '#FF9ACB', '#8EE6FF', '#FFF3A8', '#C9B6FF'], 31),
      slots: [
        g.slot(0.18, 0.34, 0.6, 0.54, instant, 3),
        g.slot(0.82, 0.08, 0.4, 0.32, pol, -5),
        g.square(1.26, 0.5, 0.38, { ...HEART, shadow: SOFT_SHADOW, ...vivid }),
        g.slot(1.46, 0.1, 0.36, 0.32, instant, 6),
        g.slot(1.78, 0.6, 0.44, 0.3, pol, 4),
        g.slot(2.36, 0.1, 0.4, 0.34, instant, -4),
        g.slot(2.84, 0.12, 0.4, 0.3, pol, 5),
        g.slot(3.36, 0.1, 0.46, 0.4, instant, 3),
        g.slot(3.8, 0.6, 0.42, 0.3, pol, -4),
        g.slot(4.36, 0.54, 0.4, 0.36, instant, 5),
        g.slot(4.8, 0.1, 0.42, 0.32, pol, -3),
        g.slot(5.36, 0.5, 0.46, 0.4, instant, -3),
      ],
      decorations: [
        rotate(type(g, "girls' night!!", 0.05, 0.05, 0.92, { ...script, fontSize: 156 }), -4),
        type(g, '[SAT] · [ELLA’S PLACE] · PJs MANDATORY', 0.08, 0.91, 0.66, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: VIOLET, padding: 12 } }),
        g.sticker('washi-sheer-lilac', 0.88, -0.03, 0.24, -14),
        g.sticker('washi-dots-blush', 1.88, 0.5, 0.24, 10),
        g.sticker('washi-hearts-rose', 2.88, 0.02, 0.24, -8),
        g.sticker('washi-stripe-candy', 3.88, 0.5, 0.24, 12),
        g.sticker('washi-confetti', 4.88, 0.0, 0.24, -10),
        ...bubble(g, 'bubbles-pastel-round', 'spill\nthe tea', 1.02, 0.4, 0.26, -6),
        ...bubble(g, 'bubbles-pastel-cloud', 'who said\nthat??', 2.34, 0.5, 0.3, 4),
        ...bubble(g, 'bubbles-pastel-round', 'face masks &\nbad decisions', 2.96, 0.5, 0.4, -4),
        ...bubble(g, 'bubbles-pastel-thought', '3am snack\nrun?', 4.3, 0.12, 0.36, 6),
        rotate(type(g, 'love you,\nmean it', 5.3, 0.05, 0.66, { ...script, fontSize: 116, align: 'center' }), -4),
        type(g, 'best friends forever (no take-backs)', 5.1, 0.92, 0.82, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: VIOLET, align: 'center' }),
        g.sticker('swipe-hint', 0.8, 0.8, 0.16, 0),
        g.sticker('retro-y2k-star', 0.04, 0.3, 0.12, -12),
        g.sticker('retro-smiley', 1.66, 0.84, 0.14, 10),
        g.sticker('fl-1f98b', 2.66, 0.82, 0.16, -10),
        g.sticker('hearts-trio', 3.22, 0.84, 0.14, 0, PINK),
        g.sticker('retro-y2k-star', 4.18, 0.44, 0.12, 14),
        g.sticker('fl-1f98b', 5.8, 0.4, 0.14, 12),
        g.sticker('sparkles', 5.12, 0.42, 0.12, 0),
      ],
    }),
  )
})()

const groupChat = (() => {
  const INK = '#1F2340'
  const BLUE = '#2F6BFF'
  const GREY = '#5A6080'
  const fade = { ...round(40), shadow: SOFT_SHADOW, filter: 'fade' as const }
  const msg = (g: Grid, text: string, x: number, y: number, w: number, mine: boolean) => {
    const lines = text.split('\n').length
    const h = (lines * 34 * 1.25 + 44) / 1350
    return [
      g.shape('rect', x, y, w, h, mine ? BLUE : '#FFFFFF', 0, { cornerRadius: 40 }),
      type(g, text, x + 0.04, y + 22 / 1350, w - 0.08, { fontFamily: 'Inter', fontSize: 34, color: mine ? '#ffffff' : INK, lineHeight: 1.25, align: mine ? 'right' : 'left' }),
    ]
  }
  const meta = (g: Grid, text: string, x: number, y: number, w: number, align: 'left' | 'right' = 'left') => type(g, text, x, y, w, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: GREY, letterSpacing: 1, align })
  return idea(
    ['friends/390.jpg', 'friends/596.jpg', 'party/407.jpg', 'concert/452.jpg', 'summer/64.jpg', 'road-trip/655.jpg', 'summer/777.jpg'],
    { id: 'friends-group-chat', name: 'The group chat', tags: ['friends', 'pastel'], slots: 7, slides: 4 },
    (g) => ({
      background: gradient(0, [0, '#C9F2E4'], [0.45, '#D9E4FF'], [1, '#F9D7EC']),
      slots: [
        g.slot(0.1, 0.52, 0.6, 0.4, fade),
        g.slot(1.38, 0.1, 0.52, 0.36, fade),
        g.slot(1.1, 0.62, 0.32, 0.28, fade),
        g.slot(1.6, 0.6, 0.66, 0.32, fade),
        g.slot(2.42, 0.1, 0.46, 0.38, fade),
        g.slot(2.96, 0.14, 0.44, 0.3, fade),
        g.slot(3.44, 0.52, 0.46, 0.34, fade),
      ],
      decorations: [
        type(g, 'THE\nGROUP\nCHAT', 0.08, 0.05, 0.6, { fontFamily: 'Poppins', fontSize: 156, fontWeight: 700, color: INK, lineHeight: 0.95 }),
        meta(g, '4 MEMBERS · 9,412 UNREAD', 0.08, 0.43, 0.6),
        meta(g, '[MIA]', 0.72, 0.245, 0.4),
        ...msg(g, 'omw (not omw)', 0.7, 0.28, 0.6, false),
        meta(g, 'ME · 9:41 PM', 0.1, 0.935, 0.3),
        ...msg(g, 'send the blurry\nones too', 1.4, 0.48, 0.48, true),
        meta(g, '[JO] · 11:58 PM', 1.62, 0.935, 0.4),
        ...msg(g, 'PHOTO DUMP\nINCOMING', 2.06, 0.505, 0.44, false),
        meta(g, '[PRIYA]', 2.08, 0.47, 0.3),
        ...msg(g, 'who took this??', 2.5, 0.68, 0.46, true),
        meta(g, '[KEMI] · 2:13 AM', 2.96, 0.455, 0.36),
        type(g, 'log off?\nnever.', 3.44, 0.07, 0.52, { fontFamily: 'Poppins', fontSize: 104, fontWeight: 700, color: INK, lineHeight: 1.0 }),
        ...msg(g, 'love this group\nchat fr', 3.46, 0.3, 0.46, true),
        meta(g, '[MIA] IS TYPING…', 3.08, 0.86, 0.36),
        meta(g, 'SEEN BY EVERYONE ✓✓', 3.44, 0.88, 0.46, 'right'),
        g.shape('rect', 3.08, 0.9, 0.24, 0.06, '#FFFFFF', 0, { cornerRadius: 40 }),
        circle(g, 3.13, 0.915, 0.035, '#A3A9C2'),
        circle(g, 3.183, 0.915, 0.035, '#A3A9C2'),
        circle(g, 3.236, 0.915, 0.035, '#A3A9C2'),
        type(g, 'SWIPE →', 0.79, 0.93, 0.13, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: BLUE, padding: 12 } }),
        g.sticker('fl-1f602', 1.22, 0.32, 0.09, 10),
        g.sticker('fl-2764-fe0f', 1.84, 0.56, 0.08, -8),
        g.sticker('fl-1f92d', 2.44, 0.575, 0.08, 8),
        g.sticker('fl-1f97a', 2.92, 0.75, 0.08, -6),
        g.sticker('fl-1f525', 3.82, 0.5, 0.09, 10),
      ],
    }),
  )
})()

const bestieClub = (() => {
  const GREEN = '#0B4F3C'
  const TOMATO = '#E8463A'
  const PAPER = '#FFFDF6'
  const film = { ...round(18), filter: 'film' as const }
  const mono = (g: Grid, text: string, x: number, y: number, w: number, extra: Partial<TextStyle> = {}) => type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: GREEN, lineHeight: 1.35, ...extra })
  const member = (g: Grid, x: number, y: number, deg: number, no: string, who: string, role: string) => {
    const base = g.shape('rect', x, y, 0.98, 0.36, PAPER, 0, { cornerRadius: 28 })
    const band = g.shape('rect', x, y, 0.98, 0.07, GREEN, 0, { cornerRadius: 28 })
    const photo = g.slot(x + 0.04, y + 0.09, 0.32, 0.24, film)
    const items = [
      mono(g, 'BESTIE CLUB · MEMBER CARD', x + 0.05, y + 0.018, 0.88, { color: PAPER, fontSize: 22, letterSpacing: 3 }),
      mono(g, `No. ${no}`, x + 0.4, y + 0.095, 0.54, { color: TOMATO, fontSize: 26 }),
      type(g, who, x + 0.4, y + 0.14, 0.56, { fontFamily: 'DM Serif Display', fontSize: 60, color: GREEN }),
      mono(g, role, x + 0.4, y + 0.215, 0.56, { fontSize: 22 }),
      ...bars(g, x + 0.4, y + 0.28, 0.045, GREEN),
    ]
    return { under: spin([base, band], deg, base), slot: spin([photo], deg, base)[0], over: spin(items, deg, base) }
  }
  return idea(
    ['summer/64.jpg', 'friends/390.jpg', 'friends/469.jpg', 'summer/646.jpg', 'friends/596.jpg'],
    { id: 'friends-bestie-club', name: 'Bestie club', tags: ['friends', 'stationery'], slots: 5, slides: 3 },
    (g) => {
      const a = member(g, 0.14, 0.44, -3, '001', '[Mia Santos]', 'ROLE: GROUP MOM\nSINCE: 2014')
      const b = member(g, 1.42, 0.52, 4, '002', '[Jo Kim]', 'ROLE: GETAWAY DRIVER\nSINCE: 2016')
      return {
        background: texture('linen', ['#FFE08A', '#F2C94C'], 7),
        slots: [a.slot, g.slot(1.22, 0.07, 0.42, 0.34, { ...POLAROID, filter: 'film' }, -4), g.slot(1.1, 0.84, 0.26, 0.14, { frame: 'stamp', borderColor: PAPER, shadow: SOFT_SHADOW, filter: 'film' }, 5), b.slot, g.slot(2.5, 0.5, 0.42, 0.4, { ...POLAROID, filter: 'film' }, -4)],
        underlay: [...a.under, ...b.under],
        decorations: [
          type(g, 'Official\nBestie Club', 0.08, 0.06, 0.88, { fontFamily: 'DM Serif Display', fontSize: 150, color: GREEN, lineHeight: 1.0 }),
          mono(g, 'EST. [2014] · MEMBERS ONLY', 0.08, 0.31, 0.8, { color: TOMATO, letterSpacing: 4 }),
          ...a.over,
          ...b.over,
          rotate(type(g, 'dues: snacks.\nmeetings: always.', 1.68, 0.12, 0.3, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: GREEN, lineHeight: 1.0 }), 4),
          type(g, 'Membership\nrenewed\nfor life.', 2.08, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 124, color: GREEN, lineHeight: 1.0 }),
          mono(g, 'NO REFUNDS · NO EXITS', 2.1, 0.4, 0.6, { color: TOMATO, letterSpacing: 3, fontSize: 22 }),
          g.sticker('labels-seal-starburst', 2.66, 0.32, 0.26, 10, TOMATO),
          rotate(type(g, 'FOR\nLIFE', 2.7, 0.375, 0.18, { fontFamily: 'Anton', fontSize: 52, color: PAPER, align: 'center', lineHeight: 0.95 }), 10),
          mono(g, 'SWIPE →', 0.8, 0.9, 0.13, { color: PAPER, fontSize: 22, align: 'center', pill: { color: GREEN, padding: 12 } }),
          g.sticker('scraps-paper-clip', 0.2, 0.38, 0.12, -20, '#8A8F98'),
          g.sticker('scraps-paper-clip', 2.26, 0.47, 0.12, 15, '#8A8F98'),
          g.sticker('hearts-trio', 0.72, 0.3, 0.12, 8, TOMATO),
          g.tape(1.43, 0.075, -6),
        ],
      }
    },
  )
})()

const dayOnes = (() => {
  const INK = '#121212'
  const RED = '#E10600'
  const bw = { filter: 'bw' as const }
  const label = (g: Grid, text: string, x: number, y: number, w: number, color = INK) => type(g, text, x, y, w, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color, letterSpacing: 5 })
  return idea(
    ['friends/390.jpg', 'friends/469.jpg', 'summer/777.jpg', 'friends/695.jpg', 'friends/596.jpg', 'year-recap/590.jpg'],
    { id: 'friends-day-ones', name: 'Day ones', tags: ['friends', 'monochrome'], slots: 6, slides: 4 },
    (g) => ({
      background: texture('plaster', ['#F3F1EC', '#E4E0D8', '#FFFFFF'], 13),
      slots: [
        g.slot(0.3, 0.55, 0.62, 0.38, bw),
        g.slot(0.74, 0.06, 0.48, 0.34, bw),
        g.slot(1.36, 0.16, 0.5, 0.6, bw),
        g.slot(1.94, 0.6, 0.5, 0.32, bw),
        g.slot(2.54, 0.56, 0.36, 0.34, bw),
        g.slot(2.84, 0.1, 0.5, 0.36, bw),
      ],
      underlay: [g.shape('rect', 0.06, 0.508, 3.88, 0.008, RED)],
      decorations: [
        type(g, 'DAY\nONES', 0.07, 0.03, 0.7, { fontFamily: 'Anton', fontSize: 320, color: INK, lineHeight: 0.86 }),
        circle(g, 0.6, 0.38, 0.07, RED),
        label(g, 'SINCE [2009] · STILL HERE', 0.08, 0.465, 0.6, RED),
        label(g, 'FIG. 01 — THE ORIGINAL LINEUP', 1.36, 0.8, 0.6),
        type(g, 'never needed\na reason', 2.08, 0.1, 0.7, { fontFamily: 'Playfair Display', italic: true, fontSize: 68, color: RED, lineHeight: 1.05 }),
        label(g, 'SAME JOKES, NEW YEAR', 2.08, 0.32, 0.6),
        type(g, 'SAME FACES,\nNEW YEARS.', 3.3, 0.57, 0.66, { fontFamily: 'Anton', fontSize: 118, color: INK, lineHeight: 0.92 }),
        label(g, '[MIA · JO · PRIYA · KEMI]', 3.32, 0.77, 0.6, RED),
        g.sticker('scribbles-heart', 3.48, 0.08, 0.16, 8, RED),
        label(g, '01 / 04', 0.08, 0.95, 0.2),
        label(g, 'SWIPE →', 0.78, 0.95, 0.18, RED),
      ],
    }),
  )
})()

const noPlans = (() => {
  const NAVY = '#0B2545'
  const CORAL = '#FF5E5B'
  const pol = { ...POLAROID, filter: 'cool' as const }
  return idea(
    ['friends/390.jpg', 'friends/469.jpg', 'friends/596.jpg', 'summer/845.jpg', 'friends/695.jpg'],
    { id: 'friends-no-plans-just-us', name: 'No plans, just us', tags: ['friends', 'sky'], slots: 5, slides: 3 },
    (g) => ({
      background: sky('sunflowers_puresky'),
      slots: [
        g.slot(0.14, 0.46, 0.6, 0.46, pol, -3),
        g.slot(0.8, 0.12, 0.44, 0.34, pol, 5),
        g.slot(1.36, 0.5, 0.44, 0.38, pol, -4),
        g.slot(1.82, 0.58, 0.46, 0.32, pol, 6),
        g.slot(2.38, 0.5, 0.46, 0.4, pol, 3),
      ],
      decorations: [
        type(g, 'NO PLANS,\nJUST US', 0.07, 0.05, 0.88, { fontFamily: 'Bebas Neue', fontSize: 230, color: NAVY, lineHeight: 0.88, letterSpacing: 2 }),
        type(g, 'a whole day of nothing, together', 0.08, 0.36, 0.86, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: NAVY }),
        type(g, 'plans: none\nvibes: elite', 1.36, 0.1, 0.56, { fontFamily: 'Caveat', fontSize: 72, fontWeight: 700, color: NAVY, lineHeight: 1.0 }),
        type(g, 'SAME TIME\nNEXT SKY?', 2.08, 0.05, 0.86, { fontFamily: 'Bebas Neue', fontSize: 200, color: NAVY, lineHeight: 0.88, letterSpacing: 2 }),
        type(g, '[THE USUAL FOUR]', 2.1, 0.37, 0.36, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, align: 'center', pill: { color: CORAL, padding: 14 } }),
        type(g, 'SWIPE →', 0.78, 0.925, 0.15, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 2, align: 'center', pill: { color: CORAL, padding: 12 } }),
        g.sticker('fl-1fa81', 1.8, 0.1, 0.22, 12),
        g.sticker('plane', 2.6, 0.38, 0.14, -10),
        g.sticker('sun', 0.7, 0.2, 0.16, 0, '#FFC93C'),
        g.sticker('fl-1f60e', 1.2, 0.86, 0.12, -10),
        g.sticker('twinkle', 2.88, 0.9, 0.06, 0, '#ffffff'),
      ],
    }),
  )
})()

const bestiesWeekly = (() => {
  const CORAL = '#FF5A5F'
  const CREAM = '#FFF4EC'
  const INK = '#2A1215'
  const GOLD = '#F2B134'
  const matte = { filter: 'matte' as const }
  const card = { frame: 'print' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...matte }
  const label = (g: Grid, text: string, x: number, y: number, w: number, extra: Partial<TextStyle> = {}) => type(g, text, x, y, w, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: INK, letterSpacing: 4, ...extra })
  return idea(
    ['summer/64.jpg', 'friends/390.jpg', 'friends/596.jpg', 'summer/646.jpg', 'road-trip/1013.jpg', 'party/395.jpg', 'new-year/660.jpg', 'summer/777.jpg'],
    { id: 'friends-besties-weekly', name: 'Besties weekly', tags: ['friends', 'magazine'], slots: 8, slides: 5 },
    (g) => ({
      background: gradient(0, [0, CORAL], [0.236, CORAL], [0.236, CREAM], [1, CREAM]),
      slots: [
        g.slot(0.1, 0.24, 0.8, 0.68, { shadow: SOFT_SHADOW, ...matte }),
        g.slot(1.26, 0.12, 0.56, 0.48, card, -2),
        g.slot(1.9, 0.1, 0.62, 0.4, card, 3),
        g.slot(2.3, 0.56, 0.4, 0.34, card, -3),
        g.slot(2.78, 0.62, 0.5, 0.3, card, 2),
        g.slot(3.38, 0.1, 0.72, 0.46, card, -2),
        g.slot(3.4, 0.64, 0.32, 0.26, card, 4),
        g.slot(4.52, 0.5, 0.4, 0.38, card, 3),
      ],
      underlay: [rule(g, 1.26, 0.955, 3.68, INK, 2)],
      decorations: [
        label(g, 'ISSUE 07 · NOV 2026 · PRICELESS', 0.1, 0.03, 0.8, { color: CREAM, fontSize: 20 }),
        type(g, 'BESTIES', 0.05, 0.04, 0.92, { fontFamily: 'Abril Fatface', fontSize: 240, color: CREAM, lineHeight: 1.0, shadow: { color: 'rgba(42,18,21,0.35)', blur: 0, offsetX: 6, offsetY: 6 } }),
        label(g, 'EXCLUSIVE:\nWHO ATE THE\nLAST SLICE?', 0.12, 0.5, 0.36, { fontSize: 26, lineHeight: 1.3, pill: { color: GOLD, padding: 16 } }),
        label(g, '12 INSIDE JOKES,\nEXPLAINED (NOT REALLY)', 0.42, 0.77, 0.46, { fontSize: 22, lineHeight: 1.3, color: CREAM, pill: { color: INK, padding: 14 } }),
        label(g, 'P.2 →', 0.88, 0.935, 0.16, { fontSize: 22, color: CREAM, align: 'center', pill: { color: INK, padding: 12 } }),
        label(g, 'THE FEATURE', 1.26, 0.06, 0.5, { color: CORAL }),
        type(g, '“we were only\nsupposed to stay\nfor one drink”', 1.26, 0.66, 0.68, { fontFamily: 'Abril Fatface', fontSize: 60, color: CORAL, lineHeight: 1.1 }),
        label(g, 'IN THIS ISSUE', 2.58, 0.06, 0.38, { color: CORAL, fontSize: 20 }),
        type(g, '04 the road trip\n12 karaoke crimes\n19 who’s the mom?', 2.58, 0.1, 0.4, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 400, color: INK, lineHeight: 1.45 }),
        type(g, 'best\ndressed:\nnobody', 2.58, 0.29, 0.38, { fontFamily: 'Abril Fatface', fontSize: 54, color: INK, lineHeight: 1.0 }),
        label(g, 'ON LOCATION · [LISBON]', 3.76, 0.66, 0.24, { fontSize: 20, lineHeight: 1.4 }),
        type(g, 'NEXT ISSUE:\nTHE REUNION', 4.16, 0.1, 0.8, { fontFamily: 'Abril Fatface', fontSize: 104, color: INK, lineHeight: 1.0 }),
        label(g, 'ON STANDS WHENEVER\nWE’RE ALL FREE', 4.18, 0.33, 0.7, { color: CORAL, lineHeight: 1.4 }),
        g.shape('rect', 4.08, 0.76, 0.4, 0.14, '#ffffff'),
        ...bars(g, 4.105, 0.775, 0.08, INK),
        label(g, '0 07 2026 · BESTIES', 4.105, 0.862, 0.36, { fontSize: 16, letterSpacing: 2 }),
        ...[1, 2, 3, 4].map((i) => label(g, `${String(i * 2).padStart(2, '0')}`, i + 0.86, 0.965, 0.1, { fontSize: 16, align: 'right' })),
        g.sticker('labels-seal-starburst', 0.68, 0.26, 0.22, 12, GOLD),
        rotate(type(g, 'ALL\nNEW!', 0.705, 0.315, 0.16, { fontFamily: 'Anton', fontSize: 50, color: INK, align: 'center', lineHeight: 0.95 }), 12),
        g.sticker('fl-1f484', 2.06, 0.54, 0.12, -14),
        g.sticker('fl-1f451', 4.78, 0.44, 0.14, 12),
      ],
    }),
  )
})()

const contactSheet = (() => {
  const CREAM = '#F4EBDD'
  const ORANGE = '#FF9F1C'
  const RED = '#FF3B30'
  const vintage = { filter: 'vintage' as const }
  const frame = (g: Grid, x: number) => g.slot(x, 0.51, 0.7, 0.3, vintage)
  const loose = { ...POLAROID, ...vintage }
  const holes = (g: Grid) => Array.from({ length: 70 }, (_, i) => [g.shape('rect', 0.05 + i * 0.1, 0.475, 0.045, 0.022, '#3A3530', 0, { cornerRadius: 4 }), g.shape('rect', 0.05 + i * 0.1, 0.825, 0.045, 0.022, '#3A3530', 0, { cornerRadius: 4 })]).flat()
  const num = (g: Grid, text: string, x: number) => type(g, text, x, 0.86, 0.3, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ORANGE, letterSpacing: 2 })
  const marker = (g: Grid, text: string, x: number, y: number, w: number, color = RED, rot = -4) => rotate(type(g, text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: 62, color, lineHeight: 1.05 }), rot)
  return idea(
    ['friends/390.jpg', 'summer/778.jpg', 'friends/596.jpg', 'photo-dump/823.jpg', 'year-recap/590.jpg', 'friends/469.jpg', 'road-trip/655.jpg', 'summer/64.jpg', 'friends/695.jpg', 'new-year/660.jpg', 'hiking/177.jpg', 'party/395.jpg'],
    { id: 'friends-contact-sheet', name: 'Contact sheet', tags: ['friends', 'film'], slots: 12, slides: 7 },
    (g) => ({
      background: texture('concrete', ['#1E1C1A', '#262320', '#34302B'], 21),
      slots: [
        frame(g, 0.15),
        frame(g, 1.15),
        frame(g, 2.15),
        frame(g, 3.15),
        frame(g, 4.15),
        frame(g, 5.15),
        frame(g, 6.15),
        g.slot(1.74, 0.07, 0.52, 0.34, loose, -4),
        g.slot(2.78, 0.1, 0.4, 0.3, loose, 5),
        g.slot(3.72, 0.05, 0.58, 0.36, loose, -3),
        g.slot(4.84, 0.09, 0.36, 0.28, loose, 6),
        g.slot(5.74, 0.07, 0.5, 0.34, loose, -5),
      ],
      underlay: [g.shape('rect', 0, 0.46, 7, 0.4, '#0F0E0D'), ...holes(g)],
      decorations: [
        type(g, 'ROLL\nNO. 24', 0.08, 0.03, 0.86, { fontFamily: 'Oswald', fontSize: 200, fontWeight: 700, color: CREAM, lineHeight: 0.95 }),
        type(g, '36 EXP · ISO 400 · [SUMMER ’26]', 0.08, 0.35, 0.86, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: ORANGE, letterSpacing: 2 }),
        ...['01', '02A', '03', '04A', '05', '06A', '07'].map((t, i) => num(g, `▸ ${t}`, i + 0.15)),
        ...[0, 1, 2, 3, 4, 5, 6].map((i) => type(g, 'KODAK 400TX', i + 0.55, 0.86, 0.3, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: ORANGE, letterSpacing: 2, align: 'right' })),
        g.sticker('scribbles-circle', 1.26, 0.42, 0.56, -4, RED),
        marker(g, 'keeper!', 1.2, 0.33, 0.4),
        g.sticker('scribbles-cross', 3.68, 0.49, 0.16, 0, RED),
        marker(g, 'eyes closed (iconic)', 3.14, 0.9, 0.7, RED, 2),
        marker(g, 'print this one', 5.1, 0.37, 0.6, '#FFD23F', -3),
        g.sticker('scribbles-tick', 5.72, 0.62, 0.16, 0, '#FFD23F'),
        type(g, 'END OF\nROLL.', 6.3, 0.05, 0.64, { fontFamily: 'Oswald', fontSize: 160, fontWeight: 700, color: CREAM, lineHeight: 0.95 }),
        marker(g, 'load another?', 6.3, 0.36, 0.64, ORANGE, -4),
        type(g, 'SWIPE →', 0.78, 0.93, 0.15, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#1E1C1A', align: 'center', pill: { color: ORANGE, padding: 12 } }),
        g.sticker('scribbles-hook-arrow', 2.32, 0.34, 0.14, 160, '#FFD23F'),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [mainCharacters, tableForSix, sleepover, groupChat, bestieClub, dayOnes, noPlans, bestiesWeekly, contactSheet]
