import { readingOrder } from '../../../model/geometry'
import type { TextStyle } from '../../../model/types'
import { ARCH, designed, gradient, HEART, POLAROID, PRINT, round, SOFT_SHADOW, sky, texture, type Design, type DesignedTemplate, type Grid } from '../../designed/dsl'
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
    ['friends/596.jpg', 'summer/64.jpg', 'new-year/660.jpg', 'summer/646.jpg', 'friends/695.jpg', 'summer/777.jpg', 'friends/469.jpg'],
    { id: 'friends-main-characters', name: 'Main characters', tags: ['friends', 'bold'], slots: 7, slides: 5 },
    (g) => ({
      background: gradient(0, [0, '#FF006E'], [0.26, '#FF006E'], [0.26, '#8338EC'], [0.52, '#8338EC'], [0.52, '#3A86FF'], [0.77, '#3A86FF'], [0.77, AMBER], [1, AMBER]),
      slots: [
        g.slot(0.07, 0.34, 0.86, 0.62, card, -2),
        g.slot(0.98, 0.04, 0.62, 0.52, card, 4),
        g.slot(1.68, 0.4, 0.66, 0.54, card, 3),
        g.slot(2.42, 0.04, 0.7, 0.54, card, -3),
        g.slot(3.2, 0.06, 0.52, 0.36, card, 4),
        g.slot(3.5, 0.44, 0.7, 0.52, card, -2),
        g.slot(4.3, 0.42, 0.64, 0.5, card, 3),
      ],
      decorations: [
        type(g, 'MAIN\nCHARACTERS', 0.07, 0.04, 0.9, { fontFamily: 'Anton', fontSize: 188, color: CREAM, lineHeight: 0.95, shadow: { color: NIGHT, blur: 0, offsetX: 8, offsetY: 8 } }),
        name(g, '[MIA] — the planner', 1.06, 0.53, 0.46),
        name(g, '[JO] — the chaos', 1.8, 0.89, 0.4),
        name(g, '[PRIYA] — the snacks', 2.54, 0.55, 0.48),
        name(g, '[KEMI] — the aux', 3.64, 0.9, 0.4),
        type(g, 'SEASON 2\nCOMING SOON', 4.08, 0.07, 0.88, { fontFamily: 'Anton', fontSize: 172, color: NIGHT, lineHeight: 0.95, shadow: { color: '#FF006E', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.sticker('arrow-right', 0.8, 0.84, 0.16, 0, AMBER),
        g.sticker('retro-y2k-star', 0.86, 0.0, 0.12, 12),
        g.sticker('fl-1fa77', 1.2, 0.72, 0.14, -10),
        g.sticker('retro-y2k-star', 2.6, 0.72, 0.16, -8),
        g.sticker('retro-sparkle-burst', 4.66, 0.3, 0.2, 0, '#FF006E'),
        g.sticker('fl-1f37f', 4.78, 0.8, 0.16, 8),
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
        g.slot(0.07, 0.34, 0.86, 0.62, { ...ARCH, shadow: SOFT_SHADOW, filter: 'warm' }),
        g.slot(0.96, 0.06, 0.64, 0.5, matte, 4),
        g.slot(1.62, 0.42, 0.7, 0.52, matte, -2),
        g.slot(2.46, 0.06, 0.7, 0.5, matte, 3),
        g.slot(3.22, 0.36, 0.72, 0.58, matte, -3),
      ],
      underlay: [rule(g, 0.06, 0.012, 3.88, BRASS, 2), rule(g, 0.06, 0.972, 3.88, BRASS, 2)],
      decorations: [
        type(g, 'Table\nfor Six', 0.08, 0.04, 0.86, { fontFamily: 'Playfair Display', italic: true, fontSize: 160, color: CREAM, lineHeight: 0.98 }),
        type(g, "A GIRLS' NIGHT IN · FRI 08.11", 0.08, 0.29, 0.8, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: BRASS, letterSpacing: 6 }),
        ...card(g, '[NORA]\nbrought the good wine', 1.06, 0.64, 0.52, 0.2, -3),
        ...card(g, 'the conversation\noutlasted the candles', 2.36, 0.66, 0.6, 0.2, 3),
        type(g, 'Same table,\nalways.', 3.22, 0.07, 0.76, { fontFamily: 'Playfair Display', italic: true, fontSize: 130, color: CREAM, lineHeight: 1.0 }),
        type(g, 'SWIPE →', 0.74, 0.9, 0.18, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: MERLOT, letterSpacing: 3, align: 'center', pill: { color: BRASS, padding: 14 } }),
        g.sticker('ph-wine', 2.08, 0.14, 0.16, -8, BRASS),
        g.sticker('fl-1f56f-fe0f', 0.86, 0.58, 0.14, 6),
        g.sticker('fl-1f377', 3.8, 0.82, 0.16, 10),
        g.sticker('twinkle', 1.86, 0.2, 0.06, 0, BRASS),
        g.sticker('twinkle', 2.9, 0.9, 0.07, 0, BRASS),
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
  const washi = (g: Grid, x: number, y: number, rot: number, fill: string) => rotate(g.shape('rect', x, y, 0.18, 0.04, fill), rot)
  return idea(
    ['summer/64.jpg', 'valentines/815.jpg', 'photo-dump/823.jpg', 'food/1080.jpg', 'friends/596.jpg', 'photo-dump/691.jpg', 'new-year/660.jpg', 'summer/646.jpg', 'summer/777.jpg'],
    { id: 'friends-sleepover-club', name: 'Sleepover club', tags: ['friends', 'y2k'], slots: 9, slides: 6 },
    (g) => ({
      background: texture('mesh', ['#FDE2FF', '#FF9ACB', '#8EE6FF', '#FFF3A8', '#C9B6FF'], 31),
      slots: [
        g.slot(0.1, 0.26, 0.84, 0.64, instant, 3),
        g.square(0.96, 0.04, 0.5, { ...HEART, shadow: SOFT_SHADOW, ...vivid }),
        g.slot(1.08, 0.5, 0.6, 0.46, pol, -4),
        g.slot(1.6, 0.05, 0.66, 0.5, instant, 5),
        g.slot(2.1, 0.5, 0.74, 0.46, pol, 3),
        g.slot(2.82, 0.05, 0.66, 0.5, instant, -4),
        g.slot(3.2, 0.5, 0.7, 0.46, pol, -3),
        g.slot(3.88, 0.05, 0.62, 0.5, instant, 4),
        g.slot(4.62, 0.42, 0.9, 0.54, pol, -3),
      ],
      decorations: [
        rotate(type(g, "girls' night!!", 0.05, 0.05, 0.92, { ...script, fontSize: 150 }), -4),
        type(g, '[SAT] · [ELLA’S PLACE] · PJs MANDATORY', 0.08, 0.915, 0.66, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: VIOLET, padding: 12 } }),
        washi(g, 1.84, 0.03, -8, 'rgba(255,154,203,0.75)'),
        washi(g, 2.38, 0.48, 6, 'rgba(201,182,255,0.8)'),
        washi(g, 3.06, 0.03, 5, 'rgba(142,230,255,0.8)'),
        washi(g, 4.98, 0.4, -6, 'rgba(255,243,168,0.85)'),
        ...bubble(g, 'bubbles-pastel-round', 'spill\nthe tea', 1.72, 0.6, 0.28, -6),
        ...bubble(g, 'bubbles-pastel-round', 'face masks &\nbad decisions', 2.36, 0.06, 0.4, -4),
        ...bubble(g, 'bubbles-pastel-thought', '3am snack\nrun?', 3.5, 0.08, 0.34, 6),
        rotate(type(g, 'love you,\nmean it', 5.28, 0.05, 0.68, { ...script, fontSize: 116, align: 'center' }), -4),
        g.sticker('swipe-hint', 0.8, 0.78, 0.16, 0),
        g.sticker('fl-1f98b', 5.6, 0.3, 0.16, 12),
        g.sticker('retro-y2k-star', 4.1, 0.66, 0.14, 14),
      ],
    }),
  )
})()

const groupChat = (() => {
  const INK = '#1F2340'
  const BLUE = '#2F6BFF'
  const fade = { ...round(40), shadow: SOFT_SHADOW, filter: 'fade' as const }
  const msg = (g: Grid, text: string, x: number, y: number, w: number, mine: boolean) => {
    const lines = text.split('\n').length
    const h = (lines * 34 * 1.25 + 44) / 1350
    return [
      g.shape('rect', x, y, w, h, mine ? BLUE : '#FFFFFF', 0, { cornerRadius: 40 }),
      type(g, text, x + 0.04, y + 22 / 1350, w - 0.08, { fontFamily: 'Inter', fontSize: 34, color: mine ? '#ffffff' : INK, lineHeight: 1.25, align: mine ? 'right' : 'left' }),
    ]
  }
  return idea(
    ['friends/390.jpg', 'friends/596.jpg', 'concert/452.jpg', 'road-trip/655.jpg', 'summer/777.jpg'],
    { id: 'friends-group-chat', name: 'The group chat', tags: ['friends', 'pastel'], slots: 5, slides: 4 },
    (g) => ({
      background: gradient(0, [0, '#C9F2E4'], [0.45, '#D9E4FF'], [1, '#F9D7EC']),
      slots: [
        g.slot(0.07, 0.28, 0.9, 0.64, fade),
        g.slot(1.08, 0.14, 0.66, 0.5, fade),
        g.slot(1.8, 0.46, 0.74, 0.5, fade),
        g.slot(2.56, 0.06, 0.7, 0.42, fade),
        g.slot(3.1, 0.46, 0.84, 0.48, fade),
      ],
      decorations: [
        type(g, 'THE\nGROUP CHAT', 0.08, 0.04, 0.84, { fontFamily: 'Poppins', fontSize: 130, fontWeight: 700, color: INK, lineHeight: 0.95 }),
        ...msg(g, 'omw (not omw)', 0.84, 0.05, 0.46, false),
        ...msg(g, 'send the blurry\nones too', 1.2, 0.68, 0.48, true),
        ...msg(g, 'who took this??', 2.06, 0.26, 0.46, true),
        type(g, 'log off?\nnever.', 3.44, 0.07, 0.52, { fontFamily: 'Poppins', fontSize: 104, fontWeight: 700, color: INK, lineHeight: 1.0 }),
        g.shape('rect', 2.62, 0.62, 0.24, 0.06, '#FFFFFF', 0, { cornerRadius: 40 }),
        circle(g, 2.67, 0.635, 0.035, '#A3A9C2'),
        circle(g, 2.723, 0.635, 0.035, '#A3A9C2'),
        circle(g, 2.776, 0.635, 0.035, '#A3A9C2'),
        type(g, 'SWIPE →', 0.79, 0.93, 0.13, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: BLUE, padding: 12 } }),
        g.sticker('fl-1f602', 1.24, 0.02, 0.09, 10),
        g.sticker('fl-2764-fe0f', 2.46, 0.42, 0.08, -8),
        g.sticker('fl-1f97a', 2.46, 0.2, 0.08, -6),
        g.sticker('fl-1f525', 3.86, 0.42, 0.09, 10),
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
  const member = (g: Grid, x: number, y: number, deg: number, text: string) => {
    const base = g.shape('rect', x, y, 0.66, 0.84, PAPER, 0, { cornerRadius: 28 })
    const band = g.shape('rect', x, y, 0.66, 0.07, GREEN, 0, { cornerRadius: 28 })
    const photo = g.slot(x + 0.04, y + 0.09, 0.58, 0.52, film)
    const items = [mono(g, text, x + 0.05, y + 0.64, 0.56), ...bars(g, x + 0.05, y + 0.76, 0.045, GREEN)]
    return { under: spin([base, band], deg, base), slot: spin([photo], deg, base)[0], over: spin(items, deg, base) }
  }
  return idea(
    ['friends/390.jpg', 'summer/64.jpg', 'summer/646.jpg', 'friends/596.jpg'],
    { id: 'friends-bestie-club', name: 'Bestie club', tags: ['friends', 'stationery'], slots: 4, slides: 3 },
    (g) => {
      const a = member(g, 0.96, 0.08, 3, 'No. 001 · [MIA SANTOS]\nROLE: GROUP MOM')
      const b = member(g, 1.66, 0.1, -4, 'No. 002 · [JO KIM]\nROLE: GETAWAY DRIVER')
      return {
        background: texture('linen', ['#FFE08A', '#F2C94C'], 7),
        slots: [g.slot(0.07, 0.29, 0.86, 0.64, { ...POLAROID, filter: 'film' }, -3), a.slot, b.slot, g.slot(2.36, 0.4, 0.6, 0.54, { ...POLAROID, filter: 'film' }, 4)],
        underlay: [...a.under, ...b.under],
        decorations: [
          type(g, 'Official\nBestie Club', 0.08, 0.04, 0.88, { fontFamily: 'DM Serif Display', fontSize: 140, color: GREEN, lineHeight: 1.0 }),
          ...a.over,
          ...b.over,
          type(g, 'Membership\nrenewed\nfor life.', 2.36, 0.05, 0.62, { fontFamily: 'DM Serif Display', fontSize: 104, color: GREEN, lineHeight: 1.0 }),
          rotate(type(g, 'dues: snacks. meetings: always.', 2.36, 0.305, 0.6, { fontFamily: 'Caveat', fontSize: 44, fontWeight: 700, color: TOMATO, lineHeight: 1.0 }), -2),
          mono(g, 'SWIPE →', 0.8, 0.9, 0.13, { color: PAPER, fontSize: 22, align: 'center', pill: { color: GREEN, padding: 12 } }),
          g.sticker('scraps-paper-clip', 1.04, 0.02, 0.12, -20, '#8A8F98'),
          g.sticker('scraps-paper-clip', 2.1, 0.04, 0.12, 15, '#8A8F98'),
          g.sticker('hearts-trio', 0.82, 0.24, 0.12, 8, TOMATO),
          g.tape(2.66, 0.4, -6),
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
    ['friends/390.jpg', 'summer/777.jpg', 'friends/695.jpg', 'friends/469.jpg', 'friends/596.jpg'],
    { id: 'friends-day-ones', name: 'Day ones', tags: ['friends', 'monochrome'], slots: 5, slides: 4 },
    (g) => ({
      background: texture('plaster', ['#F3F1EC', '#E4E0D8', '#FFFFFF'], 13),
      slots: [
        g.slot(0.06, 0.41, 1.04, 0.54, bw),
        g.slot(1.18, 0.06, 0.56, 0.7, bw),
        g.slot(1.8, 0.56, 0.76, 0.4, bw),
        g.slot(2.5, 0.05, 0.76, 0.44, bw),
        g.slot(3.28, 0.36, 0.68, 0.58, bw),
      ],
      underlay: [g.shape('rect', 0.06, 0.508, 3.88, 0.008, RED)],
      decorations: [
        type(g, 'DAY\nONES', 0.07, 0.03, 0.7, { fontFamily: 'Anton', fontSize: 250, color: INK, lineHeight: 0.86 }),
        circle(g, 0.48, 0.28, 0.055, RED),
        label(g, 'SINCE [2009] · STILL HERE', 0.08, 0.365, 0.6, RED),
        type(g, 'never needed\na reason', 2.06, 0.12, 0.42, { fontFamily: 'Playfair Display', italic: true, fontSize: 64, color: RED, lineHeight: 1.05 }),
        type(g, 'SAME FACES,\nNEW YEARS.', 3.32, 0.07, 0.64, { fontFamily: 'Anton', fontSize: 108, color: INK, lineHeight: 0.92 }),
        label(g, '[MIA · JO · PRIYA · KEMI]', 3.34, 0.25, 0.6, RED),
        label(g, 'SWIPE →', 0.8, 0.96, 0.18, RED),
        g.sticker('scribbles-heart', 3.84, 0.24, 0.12, 8, RED),
        g.sticker('scribbles-underline', 2.04, 0.1, 0.32, -2, RED),
        g.sticker('scribbles-down-arrow', 2.3, 0.36, 0.1, -12, RED),
      ],
    }),
  )
})()

const noPlans = (() => {
  const NAVY = '#0B2545'
  const CORAL = '#FF5E5B'
  const pol = { ...POLAROID, filter: 'cool' as const }
  return idea(
    ['friends/390.jpg', 'friends/469.jpg', 'friends/596.jpg', 'friends/695.jpg'],
    { id: 'friends-no-plans-just-us', name: 'No plans, just us', tags: ['friends', 'sky'], slots: 4, slides: 3 },
    (g) => ({
      background: sky('sunflowers_puresky'),
      slots: [
        g.slot(0.06, 0.36, 0.86, 0.6, pol, -3),
        g.slot(0.9, 0.04, 0.62, 0.5, pol, 5),
        g.slot(1.56, 0.46, 0.74, 0.5, pol, -4),
        g.slot(2.36, 0.44, 0.6, 0.5, pol, 3),
      ],
      decorations: [
        type(g, 'NO PLANS,\nJUST US', 0.07, 0.04, 0.86, { fontFamily: 'Bebas Neue', fontSize: 200, color: NAVY, lineHeight: 0.88, letterSpacing: 2 }),
        type(g, 'a whole day of nothing, together', 0.08, 0.3, 0.86, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: NAVY }),
        type(g, 'plans: none\nvibes: elite', 1.08, 0.62, 0.46, { fontFamily: 'Caveat', fontSize: 72, fontWeight: 700, color: NAVY, lineHeight: 1.0 }),
        type(g, 'SAME TIME\nNEXT SKY?', 2.08, 0.05, 0.86, { fontFamily: 'Bebas Neue', fontSize: 200, color: NAVY, lineHeight: 0.88, letterSpacing: 2 }),
        type(g, '[THE USUAL FOUR]', 2.1, 0.33, 0.36, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, align: 'center', pill: { color: CORAL, padding: 14 } }),
        type(g, 'SWIPE →', 0.76, 0.915, 0.15, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 2, align: 'center', pill: { color: CORAL, padding: 12 } }),
        g.sticker('fl-1fa81', 1.74, 0.08, 0.22, 12),
        g.sticker('plane', 2.64, 0.3, 0.12, -10),
        g.sticker('sun', 0.7, 0.16, 0.14, 0, '#FFC93C'),
        g.sticker('fl-1f60e', 1.38, 0.84, 0.12, -10),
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
    ['summer/64.jpg', 'friends/390.jpg', 'summer/646.jpg', 'party/395.jpg', 'road-trip/1013.jpg', 'summer/777.jpg'],
    { id: 'friends-besties-weekly', name: 'Besties weekly', tags: ['friends', 'magazine'], slots: 6, slides: 5 },
    (g) => ({
      background: gradient(0, [0, CORAL], [0.236, CORAL], [0.236, CREAM], [1, CREAM]),
      slots: [
        g.slot(0.08, 0.24, 0.84, 0.68, { shadow: SOFT_SHADOW, ...matte }),
        g.slot(1.26, 0.06, 0.68, 0.52, card, -2),
        g.slot(1.94, 0.5, 0.68, 0.46, card, 3),
        g.slot(2.3, 0.05, 0.86, 0.5, card, -2),
        g.slot(3.44, 0.46, 0.76, 0.5, card, 2),
        g.slot(4.36, 0.34, 0.58, 0.6, card, 3),
      ],
      underlay: [rule(g, 1.26, 0.97, 3.68, INK, 2)],
      decorations: [
        type(g, 'BESTIES', 0.05, 0.03, 0.92, { fontFamily: 'Abril Fatface', fontSize: 240, color: CREAM, lineHeight: 1.0, shadow: { color: 'rgba(42,18,21,0.35)', blur: 0, offsetX: 6, offsetY: 6 } }),
        label(g, 'EXCLUSIVE:\nWHO ATE THE\nLAST SLICE?', 0.12, 0.52, 0.36, { fontSize: 26, lineHeight: 1.3, pill: { color: GOLD, padding: 16 } }),
        label(g, 'P.2 →', 0.86, 0.935, 0.16, { fontSize: 22, color: CREAM, align: 'center', pill: { color: INK, padding: 12 } }),
        type(g, '“we were only\nsupposed to stay\nfor one drink”', 1.26, 0.64, 0.66, { fontFamily: 'Abril Fatface', fontSize: 60, color: CORAL, lineHeight: 1.1 }),
        type(g, 'best\ndressed:\nnobody', 3.26, 0.08, 0.4, { fontFamily: 'Abril Fatface', fontSize: 60, color: INK, lineHeight: 1.0 }),
        type(g, 'NEXT ISSUE:\nTHE REUNION', 4.12, 0.08, 0.84, { fontFamily: 'Abril Fatface', fontSize: 104, color: INK, lineHeight: 1.0 }),
        g.sticker('fl-1f484', 2.04, 0.22, 0.14, -14),
        g.sticker('fl-1f451', 4.76, 0.28, 0.14, 12),
        g.sticker('hearts-trio', 3.7, 0.3, 0.12, 8, CORAL),
      ],
    }),
  )
})()

const contactSheet = (() => {
  const CREAM = '#F4EBDD'
  const ORANGE = '#FF9F1C'
  const RED = '#FF3B30'
  const vintage = { filter: 'vintage' as const }
  const frame = (g: Grid, x: number) => g.slot(x, 0.5, 0.88, 0.36, vintage)
  const loose = { ...POLAROID, ...vintage }
  const holes = (g: Grid) => Array.from({ length: 70 }, (_, i) => [g.shape('rect', 0.05 + i * 0.1, 0.468, 0.045, 0.022, '#3A3530', 0, { cornerRadius: 4 }), g.shape('rect', 0.05 + i * 0.1, 0.872, 0.045, 0.022, '#3A3530', 0, { cornerRadius: 4 })]).flat()
  const marker = (g: Grid, text: string, x: number, y: number, w: number, color = RED, rot = -4) => rotate(type(g, text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: 62, color, lineHeight: 1.05 }), rot)
  return idea(
    ['friends/390.jpg', 'summer/778.jpg', 'friends/596.jpg', 'photo-dump/823.jpg', 'year-recap/590.jpg', 'friends/469.jpg', 'road-trip/655.jpg', 'summer/64.jpg', 'friends/695.jpg', 'new-year/660.jpg'],
    { id: 'friends-contact-sheet', name: 'Contact sheet', tags: ['friends', 'film'], slots: 10, slides: 7 },
    (g) => ({
      background: texture('concrete', ['#1E1C1A', '#262320', '#34302B'], 21),
      slots: [
        g.slot(0.07, 0.2, 0.96, 0.68, { ...PRINT, borderColor: CREAM, shadow: SOFT_SHADOW, ...vintage }, -2),
        frame(g, 1.06),
        frame(g, 2.06),
        frame(g, 3.06),
        frame(g, 4.06),
        frame(g, 5.06),
        frame(g, 6.06),
        g.slot(1.62, 0.03, 0.76, 0.44, loose, -4),
        g.slot(3.62, 0.04, 0.76, 0.44, loose, 5),
        g.slot(5.5, 0.03, 0.76, 0.44, loose, -3),
      ],
      underlay: [g.shape('rect', 0, 0.455, 7, 0.45, '#0F0E0D'), ...holes(g)],
      decorations: [
        type(g, 'ROLL NO. 24', 0.07, 0.02, 0.86, { fontFamily: 'Oswald', fontSize: 140, fontWeight: 700, color: CREAM, lineHeight: 0.95 }),
        type(g, '36 EXP · ISO 400 · [SUMMER ’26]', 0.08, 0.145, 0.86, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ORANGE, letterSpacing: 2 }),
        g.sticker('scribbles-circle', 1.2, 0.42, 0.56, -4, RED),
        marker(g, 'keeper!', 1.12, 0.3, 0.4),
        g.sticker('scribbles-cross', 3.7, 0.49, 0.16, 0, RED),
        marker(g, 'eyes closed (iconic)', 3.14, 0.905, 0.7, RED, 2),
        g.sticker('scribbles-tick', 5.72, 0.62, 0.16, 0, '#FFD23F'),
        type(g, 'END OF\nROLL.', 6.3, 0.05, 0.64, { fontFamily: 'Oswald', fontSize: 160, fontWeight: 700, color: CREAM, lineHeight: 0.95 }),
        type(g, 'SWIPE →', 0.8, 0.925, 0.15, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#1E1C1A', align: 'center', pill: { color: ORANGE, padding: 12 } }),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [mainCharacters, tableForSix, sleepover, groupChat, bestieClub, dayOnes, noPlans, bestiesWeekly, contactSheet]
