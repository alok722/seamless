import { readingOrder } from '../../../model/geometry'
import { DEEP_SHADOW, designed, gradient, POLAROID, sky, solid, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (photos: string[], meta: Parameters<typeof designed>[0], draw: Parameters<typeof designed>[1]): Idea => {
  const t = designed(meta, draw)
  const order = readingOrder(t.build(meta.slides, 'portrait').slots.map((r, i) => ({ x: r.x, y: r.y, i })))
  return { occasion: 'city-break', samples: order.map((r) => photos[r.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string, extra = {}) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill, 0, extra)
const segment = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number) => {
  const dx = (x2 - x1) * 1080
  const dy = (y2 - y1) * 1350
  const len = Math.hypot(dx, dy) / 1080
  const band = (width * 3) / 1350
  return g.shape('line', (x1 + x2) / 2 - len / 2, (y1 + y2) / 2 - band / 2, len, band, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color, width } })
}
const path = (g: Grid, pts: [number, number][], color: string, width: number) => pts.slice(1).map(([x, y], i) => segment(g, pts[i][0], pts[i][1], x, y, color, width))
const barcode = (g: Grid, x: number, y: number, w: number, h: number, color: string) => {
  const widths = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1]
  const total = widths.reduce((a, b) => a + b, 0) * 2
  let at = x
  return widths.map((k) => {
    const bar = g.shape('rect', at, y, (k / total) * w, h, color)
    at += ((2 * k) / total) * w
    return bar
  })
}

const metro = idea(['city-break/419.jpg', 'city-break/670.jpg', 'city-break/164.jpg', 'city-break/342.jpg', 'city-break/690.jpg', 'city-break/376.jpg', 'city-break/629.jpg', 'city-break/257.jpg', 'vacation/397.jpg'], { id: 'city-break-metro-map', name: 'Metro map', tags: ['city-break', 'bold'], slots: 9, slides: 5 }, (g) => {
  const INK = '#1A1A1A'
  const RED = '#E4002B'
  const BLUE = '#0019A8'
  const YELLOW = '#FFD100'
  const card = { frame: 'card' as const, borderColor: '#ffffff', filter: 'vivid' as const, shadow: SOFT_SHADOW }
  const station = (x: number, y: number) => circle(g, x - 0.03, y - 0.024, 0.06, '#ffffff', { stroke: { color: INK, width: 7 } })
  const stop = (text: string, x: number, y: number, w: number, color: string, dark = false) => g.text('date', text, x, y, w, { fontSize: 46, color: dark ? INK : '#ffffff', letterSpacing: 3, pill: { color, padding: 12 } })
  return {
    background: solid('#F2F2F2'),
    slots: [
      g.slot(0.44, 0.27, 0.5, 0.29, card, 0),
      g.slot(0.74, 0.775, 0.56, 0.19, card, 0),
      g.slot(1.08, 0.2, 0.4, 0.36, card, 0),
      g.slot(1.8, 0.05, 0.5, 0.31, card, 0),
      g.slot(2.42, 0.05, 0.46, 0.31, card, 0),
      g.slot(2.74, 0.5, 0.56, 0.36, card, 0),
      g.slot(3.56, 0.08, 0.38, 0.47, card, 0),
      g.slot(3.82, 0.705, 0.48, 0.18, card, 0),
      g.slot(4.5, 0.3, 0.42, 0.26, card, 0),
    ],
    underlay: [
      ...path(g, [[0, 0.62], [1.5, 0.62], [1.75, 0.42], [3.3, 0.42], [3.55, 0.62], [5, 0.62]], RED, 22),
      ...path(g, [[0, 0.67], [1.5, 0.67], [1.75, 0.47], [3.3, 0.47], [3.55, 0.67], [5, 0.67]], BLUE, 22),
      ...path(g, [[0, 0.72], [2.4, 0.72], [2.65, 0.92], [5, 0.92]], YELLOW, 22),
    ],
    decorations: [
      g.text('date', 'LISBON', 0.06, 0.03, 0.88, { fontSize: 300, color: INK, align: 'left', letterSpacing: 6, lineHeight: 0.9 }),
      g.text('caption', '4 days\n62 km walked\n3 lines, 1 ticket', 0.07, 0.3, 0.36, { fontFamily: 'Inter', fontSize: 34, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.3 }),
      station(0.69, 0.62),
      station(1.02, 0.72),
      stop('NEXT STOP →', 0.06, 0.85, 0.34, RED),
      station(1.28, 0.62),
      stop('ALFAMA', 1.1, 0.12, 0.22, BLUE),
      g.text('caption', 'STATION 3:\nthe bakery', 1.34, 0.77, 0.5, { fontFamily: 'Permanent Marker', fontSize: 52, color: INK, align: 'left', lineHeight: 1.1 }),
      g.sticker('fl-1f950', 1.84, 0.78, 0.12, 12),
      station(2.05, 0.42),
      station(2.65, 0.42),
      stop('BAIRRO ALTO', 2.4, 0.33, 0.36, RED),
      g.text('caption', 'STATION 5:\ngot lost, liked it', 2.06, 0.52, 0.6, { fontFamily: 'Permanent Marker', fontSize: 46, color: INK, align: 'left', lineHeight: 1.1 }),
      station(3.02, 0.92),
      station(3.75, 0.62),
      stop('BELÉM', 3.62, 0.5, 0.2, YELLOW, true),
      station(4.06, 0.92),
      g.sticker('ph-tram', 3.12, 0.06, 0.16, 0, INK),
      g.text('date', 'END OF\nTHE LINE', 4.07, 0.03, 0.86, { fontSize: 190, color: INK, align: 'left', letterSpacing: 4, lineHeight: 0.9 }),
      station(4.71, 0.62),
      g.text('caption', 'please take all memories with you', 4.42, 0.76, 0.52, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.25 }),
      g.sticker('ph-train', 4.82, 0.84, 0.1, 0, RED),
    ],
  }
})

const guide = idea(['city-break/164.jpg', 'city-break/419.jpg', 'city-break/670.jpg', 'city-break/257.jpg', 'city-break/690.jpg', 'city-break/545.jpg'], { id: 'city-break-48-hours', name: '48 hours in', tags: ['city-break', 'editorial'], slots: 6, slides: 5 }, (g) => {
  const SLATE = '#22333B'
  const TERRA = '#B85C4C'
  const PAPER = '#F6F1E9'
  const matte = { filter: 'matte' as const, shadow: SOFT_SHADOW }
  const num = (n: string, word: string, x: number, y: number, color = TERRA, ink = SLATE) => [
    g.text('caption', n, x, y, 0.3, { fontFamily: 'DM Serif Display', fontSize: 170, color, align: 'left', lineHeight: 1.0 }),
    g.text('caption', word, x + 0.23, y + 0.055, 0.6, { fontFamily: 'Lora', fontSize: 64, italic: true, color: ink, align: 'left' }),
  ]
  const body = (text: string, x: number, y: number, w: number, color = SLATE) => g.text('caption', text, x, y, w, { fontFamily: 'Inter', fontSize: 28, color, align: 'left', lineHeight: 1.4 })
  return {
    background: texture('plaster', [PAPER, '#E9DFD1'], 21),
    slots: [
      g.slot(0.4, 0.44, 0.52, 0.5, { mask: { kind: 'arch' as const }, ...matte }),
      g.slot(0.8, 0.06, 0.6, 0.26, matte),
      g.slot(1.46, 0.46, 0.46, 0.44, matte),
      g.slot(2.08, 0.48, 0.5, 0.42, matte),
      g.slot(2.72, 0.08, 0.62, 0.34, matte),
      g.slot(3.62, 0.54, 0.62, 0.36, { mask: { kind: 'arch' as const }, ...matte }),
    ],
    underlay: [
      g.shape('rect', 3.5, 0, 1.5, 1, SLATE),
      g.shape('rect', 1.5, 0.42, 1.1, 0.004, TERRA),
      g.shape('rect', 3.25, 0.95, 1.2, 0.004, TERRA),
    ],
    decorations: [
      g.text('caption', 'ISSUE 07 · A CITY GUIDE', 0.08, 0.06, 0.6, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: TERRA, align: 'left', letterSpacing: 5 }),
      g.text('caption', '48 Hours\nin Lisbon', 0.08, 0.1, 0.7, { fontFamily: 'DM Serif Display', fontSize: 140, color: SLATE, align: 'left', lineHeight: 1.0 }),
      g.text('caption', 'a very personal guide', 0.08, 0.32, 0.7, { fontFamily: 'Lora', fontSize: 48, italic: true, color: TERRA, align: 'left' }),
      body('SWIPE FOR\nTHE GUIDE →', 0.08, 0.84, 0.3),
      ...num('01', 'Eat', 1.06, 0.34),
      body('the corner place\nwith no sign.\norder whatever\nthe table next\nto you ordered.', 1.08, 0.5, 0.36),
      g.sticker('ph-coffee', 1.08, 0.82, 0.08, 0, TERRA),
      ...num('02', 'Wander', 2.06, 0.08),
      body('no map. just hills,\ntiles and the 28 tram.', 2.08, 0.27, 0.6),
      ...num('03', 'Drink', 2.74, 0.48),
      body('sunset, rooftop,\nsomething orange.', 2.76, 0.66, 0.5),
      g.sticker('ph-map-pin', 3.02, 0.84, 0.08, 0, TERRA),
      ...num('04', 'Stay up late', 3.6, 0.08, '#E8A797', PAPER),
      body('the city gets\nbetter after 1am.', 3.62, 0.27, 0.6, PAPER),
      g.text('caption', 'Until next\ntime, Lisbon.', 4.3, 0.42, 0.66, { fontFamily: 'DM Serif Display', fontSize: 110, color: PAPER, align: 'left', lineHeight: 1.0 }),
      g.text('caption', 'fin.', 4.32, 0.7, 0.3, { fontFamily: 'Lora', fontSize: 56, italic: true, color: '#E8A797', align: 'left' }),
      g.sticker('labels-postmark', 4.6, 0.8, 0.2, -6, PAPER),
    ],
  }
})

const passport = idea(['city-break/234.jpg', 'city-break/690.jpg', 'city-break/164.jpg', 'city-break/419.jpg', 'city-break/257.jpg', 'city-break/629.jpg', 'city-break/342.jpg', 'city-break/670.jpg', 'city-break/545.jpg', 'city-break/376.jpg'], { id: 'city-break-passport-pages', name: 'Passport pages', tags: ['city-break', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
  const NAVY = '#003F88'
  const RED = '#D62828'
  const TEAL = '#1E8C80'
  const ORANGE = '#F77F00'
  const stamp = { frame: 'stamp' as const, borderColor: '#FFFDF5', filter: 'vintage' as const, shadow: SOFT_SHADOW }
  const pol = { ...POLAROID, filter: 'vintage' as const }
  const rings = (cx: number, cy: number, color: string) => [1.1, 0.9, 0.7, 0.5].map((s) => circle(g, cx - s / 2, cy - s * 0.4, s, 'none', { stroke: { color, width: 3 } }))
  const entry = (text: string, x: number, y: number, color: string, rot: number) => [
    rotate(g.shape('rect', x, y, 0.36, 0.1, 'none', 0, { stroke: { color, width: 6 }, cornerRadius: 14 }), rot),
    rotate(g.text('caption', text, x, y + 0.026, 0.36, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color, lineHeight: 1.15 }), rot),
  ]
  const hand = (text: string, x: number, y: number, w: number, rot: number, color = NAVY) => rotate(g.text('handwritten', text, x, y, w, { fontSize: 64, fontWeight: 700, color, lineHeight: 1.0 }), rot)
  return {
    background: texture('paper', ['#F4EBD9', '#E9DBBE'], 33),
    slots: [
      g.slot(0.18, 0.37, 0.62, 0.48, stamp, 3),
      g.slot(0.84, 0.08, 0.46, 0.3, pol, -6),
      g.slot(1.4, 0.1, 0.38, 0.3, stamp, 4),
      g.slot(1.08, 0.52, 0.4, 0.34, pol, -4),
      g.slot(1.72, 0.56, 0.58, 0.32, stamp, 3),
      g.slot(2.38, 0.06, 0.4, 0.42, pol, -3),
      g.slot(2.42, 0.62, 0.34, 0.27, stamp, 5),
      g.slot(2.86, 0.1, 0.5, 0.3, stamp, -4),
      g.slot(3.42, 0.48, 0.36, 0.32, pol, 5),
      g.slot(3.8, 0.58, 0.54, 0.32, stamp, -3),
    ],
    underlay: [...rings(0.5, 0.6, 'rgba(0,63,136,0.08)'), ...rings(2.5, 0.45, 'rgba(0,63,136,0.08)'), ...rings(4.5, 0.55, 'rgba(0,63,136,0.08)')],
    decorations: [
      g.text('caption', 'Bonjour,\nParis', 0.06, 0.04, 0.86, { fontFamily: 'Abril Fatface', fontSize: 140, color: NAVY, align: 'left', lineHeight: 1.0 }),
      ...entry('ARRIVED\n14 · 06 · 26', 0.56, 0.76, RED, -5),
      hand('swipe for stamps →', 0.04, 0.89, 0.6, -2, TEAL),
      g.sticker('plane', 0.7, 0.24, 0.12, -10),
      g.sticker('labels-postmark', 1.66, 0.36, 0.2, 8, NAVY),
      hand('espresso count: [N]', 1.04, 0.42, 0.7, 2, RED),
      ...entry('LOUVRE\nVISITED ✓', 1.86, 0.4, TEAL, 6),
      g.sticker('scraps-ticket-stub', 2.72, 0.48, 0.22, 10),
      g.sticker('labels-cancel-bars', 2.06, 0.06, 0.18, -6, RED),
      hand('metro card:\nmaxed out', 3.42, 0.08, 0.5, -3),
      g.sticker('scraps-receipt', 3.74, 0.2, 0.2, 8),
      g.sticker('labels-stamp-solid', 3.12, 0.82, 0.1, -8, ORANGE),
      g.text('caption', 'where to\nnext?', 4.42, 0.08, 0.56, { fontFamily: 'Abril Fatface', fontSize: 120, color: NAVY, align: 'left', lineHeight: 1.0 }),
      ...entry('DEPARTED\n18 · 06 · 26', 4.48, 0.4, NAVY, 5),
      g.sticker('fl-1f5fa-fe0f', 4.56, 0.6, 0.22, -6),
      g.sticker('labels-airmail-label', 4.7, 0.84, 0.18, 8),
    ],
  }
})

const afterDark = idea(['city-break/257.jpg', 'city-break/376.jpg', 'city-break/545.jpg', 'city-break/690.jpg', 'city-break/234.jpg', 'city-break/670.jpg'], { id: 'city-break-after-dark', name: 'After dark', tags: ['city-break', 'neon'], slots: 6, slides: 4 }, (g) => {
  const CYAN = '#2DE2E6'
  const MAGENTA = '#FF3D9A'
  const glow = (color: string) => ({ frame: 'none' as const, filter: 'cool' as const, cornerRadius: 18, shadow: { color, blur: 40, offsetY: 0 } })
  const big = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontSize: size, color: CYAN, align: 'left', lineHeight: 0.9, shadow: { color: MAGENTA, blur: 0, offsetX: 9, offsetY: 9 } })
  const note = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Playfair Display', fontSize: 58, italic: true, color: '#FFE3F1', align: 'left', lineHeight: 1.1 })
  return {
    background: texture('bokeh', ['#0A0F2C', '#1B0B3A', '#FF3D9A', '#2DE2E6'], 4),
    slots: [
      g.slot(0.42, 0.5, 0.86, 0.42, glow(CYAN), 0),
      g.slot(1.42, 0.08, 0.44, 0.38, glow(MAGENTA), 3),
      g.slot(1.66, 0.64, 0.64, 0.3, glow(CYAN), -2),
      g.slot(2.08, 0.1, 0.42, 0.42, glow(MAGENTA), -3),
      g.slot(2.62, 0.08, 0.68, 0.34, glow(CYAN), 2),
      g.slot(3.42, 0.08, 0.5, 0.38, glow(MAGENTA), 3),
    ],
    decorations: [
      big('AFTER\nDARK', 0.07, 0.05, 0.86, 260),
      g.text('caption', 'LISBON · 11PM–4AM', 0.07, 0.425, 0.46, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#0A0F2C', letterSpacing: 2, pill: { color: CYAN, padding: 14 } }),
      g.sticker('fl-1f319', 0.8, 0.06, 0.13, -10),
      g.text('caption', 'SWIPE →', 0.07, 0.88, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: MAGENTA, padding: 12 } }),
      note('last metro?\nmissed it.', 1.36, 0.48, 0.6),
      g.sticker('fl-1f695', 1.08, 0.08, 0.16, -6),
      note('3am pizza hits\ndifferent', 2.5, 0.48, 0.48),
      g.sticker('fl-1f355', 2.56, 0.7, 0.14, 14),
      g.sticker('fl-1f378', 2.2, 0.58, 0.12, -8),
      big('SAME TIME\nTOMORROW?', 3.07, 0.56, 0.88, 160),
      g.text('caption', 'the city never sleeps. neither did we.', 3.08, 0.86, 0.86, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: CYAN, align: 'left' }),
    ],
  }
})

const cover = idea(['city-break/690.jpg', 'city-break/419.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'city-break/342.jpg', 'city-break/234.jpg'], { id: 'city-break-cover-story', name: 'Cover story', tags: ['city-break', 'magazine'], slots: 6, slides: 4 }, (g) => {
  const INK = '#151515'
  const RED = '#E63946'
  const CREAM = '#FFF6E9'
  const coverShadow = { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 }
  const line = (text: string, y: number, size = 34) => g.text('caption', text, 0.07, y, 0.6, { fontFamily: 'Montserrat', fontSize: size, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.1, shadow: coverShadow })
  const film = { filter: 'film' as const }
  const keyed = { frame: 'keyline' as const, borderColor: CREAM, filter: 'film' as const, shadow: SOFT_SHADOW }
  return {
    background: gradient(0, [0, CREAM], [1, '#FFE6CF']),
    slots: [
      g.slot(0, 0, 1.24, 1, film, 0),
      g.slot(1.32, 0.5, 0.5, 0.42, film, 0),
      g.slot(1.92, 0.1, 0.42, 0.36, keyed, 3),
      g.slot(2.12, 0.58, 0.46, 0.32, keyed, -3),
      g.slot(2.72, 0.56, 0.6, 0.34, film, 0),
      g.slot(3.5, 0.5, 0.42, 0.3, keyed, 4),
    ],
    underlay: [g.shape('rect', 1.88, 0, 0.56, 1, RED)],
    decorations: [
      g.text('caption', 'WANDER', 0.05, 0.03, 0.9, { fontFamily: 'Playfair Display', fontSize: 210, fontWeight: 700, color: '#ffffff', lineHeight: 1.0, letterSpacing: 4, shadow: coverShadow }),
      g.text('caption', "NO. 07 · THE CITY ISSUE · SPRING '26", 0.07, 0.2, 0.86, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 4, shadow: coverShadow }),
      line('36 HOURS\nIN LONDON', 0.32, 56),
      line('the best croissant?\nwe ate eleven', 0.47, 32),
      line('PLUS: getting lost, properly', 0.6, 28),
      g.sticker('labels-seal-starburst', 0.7, 0.36, 0.22, 10, RED),
      rotate(g.text('caption', 'NEW\nISSUE', 0.72, 0.415, 0.18, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: '#ffffff', lineHeight: 1.0 }), 10),
      g.shape('rect', 0.07, 0.84, 0.24, 0.1, '#ffffff'),
      ...barcode(g, 0.09, 0.855, 0.2, 0.06, INK),
      g.text('caption', 'SWIPE TO READ →', 0.62, 0.9, 0.32, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: INK, letterSpacing: 2, pill: { color: '#ffffff', padding: 12 } }),
      g.text('caption', 'The Getaway\nIssue', 1.32, 0.08, 0.56, { fontFamily: 'Playfair Display', fontSize: 100, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.0 }),
      g.text('caption', 'Three days, one city,\nzero plans.', 1.32, 0.3, 0.56, { fontFamily: 'Lora', fontSize: 40, italic: true, color: RED, align: 'left', lineHeight: 1.2 }),
      g.text('caption', 'p. 12', 1.32, 0.94, 0.2, { fontFamily: 'Space Mono', fontSize: 22, color: INK, align: 'left' }),
      g.text('caption', '“', 2.48, 0.02, 0.3, { fontFamily: 'Playfair Display', fontSize: 260, fontWeight: 700, color: RED, align: 'left', lineHeight: 1.0 }),
      g.text('caption', 'We walked\nuntil the map\ngave up.', 2.48, 0.18, 0.5, { fontFamily: 'Playfair Display', fontSize: 76, italic: true, color: INK, align: 'left', lineHeight: 1.1 }),
      g.text('caption', '— [NAME], somewhere in Soho', 2.48, 0.46, 0.5, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: INK, align: 'left' }),
      g.text('caption', 'Fin.', 3.08, 0.06, 0.8, { fontFamily: 'Playfair Display', fontSize: 240, fontWeight: 700, color: RED, align: 'left', lineHeight: 1.0 }),
      g.text('caption', 'see you in\nthe next issue', 3.1, 0.3, 0.6, { fontFamily: 'Lora', fontSize: 50, italic: true, color: INK, align: 'left', lineHeight: 1.15 }),
      g.text('caption', 'p. 13', 3.84, 0.94, 0.12, { fontFamily: 'Space Mono', fontSize: 22, color: INK, align: 'right' }),
      g.sticker('fl-2615', 3.8, 0.1, 0.12, -8),
    ],
  }
})

const tram = idea(['city-break/419.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'vacation/397.jpg', 'city-break/629.jpg', 'city-break/690.jpg', 'city-break/257.jpg', 'vacation/947.jpg', 'city-break/545.jpg'], { id: 'city-break-tram-ticket', name: 'Tram ticket', tags: ['city-break', 'ticket'], slots: 9, slides: 6 }, (g) => {
  const INK = '#1D1D1B'
  const RED = '#D7263D'
  const CREAM = '#FFF8E7'
  const BG = '#FFC72C'
  const photo = { filter: 'warm' as const, cornerRadius: 10 }
  const pol = { ...POLAROID, filter: 'warm' as const }
  const perf = (x: number, y: number, h: number) => [
    circle(g, x - 0.03, y - 0.024, 0.06, BG),
    circle(g, x - 0.03, y + h - 0.024, 0.06, BG),
    ...Array.from({ length: Math.floor(h / 0.03) - 2 }, (_, i) => segment(g, x, y + 0.03 + i * 0.03, x, y + 0.045 + i * 0.03, 'rgba(29,29,27,0.45)', 4)),
  ]
  const ticket = (x: number, y: number, w: number, h: number, perfX: number) => [g.shape('rect', x, y, w, h, CREAM, 0, { cornerRadius: 22 }), ...perf(perfX, y, h)]
  const mono = (text: string, x: number, y: number, w: number, size = 24, color = INK) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color, align: 'left', lineHeight: 1.35 })
  const bebas = (text: string, x: number, y: number, w: number, size: number, color = INK) => g.text('date', text, x, y, w, { fontSize: size, color, align: 'left', letterSpacing: 2, lineHeight: 0.9 })
  const hand = (text: string, x: number, y: number, w: number, rot: number) => rotate(g.text('handwritten', text, x, y, w, { fontSize: 64, fontWeight: 700, color: INK, lineHeight: 1.0 }), rot)
  return {
    background: gradient(90, [0, '#FFD23F'], [1, '#FFB400']),
    slots: [
      g.slot(0.12, 0.41, 0.76, 0.34, photo),
      g.slot(1.3, 0.12, 0.4, 0.3, photo),
      g.slot(1.2, 0.54, 0.44, 0.34, pol, -4),
      g.slot(2.5, 0.07, 0.42, 0.38, pol, 3),
      g.slot(2.92, 0.58, 0.46, 0.3, photo),
      g.slot(3.72, 0.1, 0.58, 0.34, pol, 4),
      g.slot(4.3, 0.56, 0.46, 0.3, photo),
      g.slot(4.42, 0.06, 0.46, 0.36, pol, -3),
      g.slot(5.6, 0.52, 0.34, 0.36, pol, 3),
    ],
    underlay: [
      g.shape('rect', 0.07, 0.05, 0.86, 0.9, CREAM, 0, { cornerRadius: 22 }),
      g.shape('rect', 0.07, 0.05, 0.86, 0.075, RED, 0, { cornerRadius: 22 }),
      ...Array.from({ length: 13 }, (_, i) => segment(g, 0.1 + i * 0.062, 0.8, 0.13 + i * 0.062, 0.8, 'rgba(29,29,27,0.45)', 4)),
      circle(g, 0.04, 0.776, 0.06, BG),
      circle(g, 0.9, 0.776, 0.06, BG),
      ...ticket(1.24, 0.08, 1.24, 0.38, 2.18),
      ...ticket(2.56, 0.54, 1.34, 0.38, 2.86),
      ...ticket(4.24, 0.52, 1.32, 0.38, 5.24),
      ...ticket(5.1, 0.06, 0.82, 0.4, 5.1),
    ],
    decorations: [
      mono('CARRIS · ELÉCTRICO 28 · Nº 0042', 0.12, 0.068, 0.76, 24, CREAM),
      bebas('ONE WAY\nTO LISBON', 0.12, 0.145, 0.76, 190),
      mono('VALID 4 DAYS · ZONE ALL · SEAT 12A', 0.12, 0.755, 0.76, 22),
      ...barcode(g, 0.12, 0.85, 0.42, 0.065, INK),
      g.text('caption', 'SWIPE →', 0.64, 0.86, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: CREAM, letterSpacing: 2, pill: { color: RED, padding: 14 } }),
      rotate(g.shape('rect', 0.84, 0.2, 0.46, 0.13, RED, 0, { cornerRadius: 14 }), -6),
      rotate(bebas('ADMIT ONE', 0.84, 0.225, 0.46, 70, CREAM), -6),
      bebas('DAY 01', 1.75, 0.12, 0.4, 80, RED),
      mono('BELÉM →\nALFAMA\n09:14', 1.75, 0.22, 0.4, 26),
      bebas('28', 2.22, 0.17, 0.24, 150, RED),
      hand('pastel de\nnata #6', 1.66, 0.6, 0.32, 5),
      g.sticker('fl-1f68b', 2.12, 0.66, 0.16, -4),
      hand('uphill.\nboth ways.', 2.06, 0.82, 0.42, -4),
      bebas('02', 2.6, 0.64, 0.24, 150, RED),
      bebas('DAY 02\nSINTRA\nSIDE QUEST', 3.42, 0.6, 0.46, 72),
      bebas('MIND\nTHE\nHILLS', 3.07, 0.07, 0.6, 150),
      g.sticker('fl-2615', 3.14, 0.45, 0.12, 10),
      bebas('DAY 03\nFADO &\nFAREWELLS', 4.8, 0.58, 0.44, 72),
      bebas('03', 5.29, 0.62, 0.24, 150, RED),
      hand('fado made\nme cry (twice)', 4.06, 0.42, 0.5, 3),
      bebas('RETURN\nTICKET?', 5.16, 0.09, 0.76, 150),
      mono('LISBON → HOME\nNON-REFUNDABLE', 5.16, 0.33, 0.7, 24, RED),
      g.sticker('ph-tram', 5.22, 0.86, 0.12, -6, INK),
    ],
  }
})

const mainCharacter = idea(['vacation/947.jpg', 'city-break/234.jpg', 'city-break/164.jpg', 'city-break/342.jpg', 'city-break/629.jpg'], { id: 'city-break-main-character', name: 'Main character', tags: ['city-break', 'y2k'], slots: 5, slides: 3 }, (g) => {
  const PLUM = '#2A1B5C'
  const PINK = '#FF5FD2'
  const chrome = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: size, fontWeight: 700, color: '#F7F8FF', align: 'left', lineHeight: 1.0, stroke: { color: '#6C5CE7', width: 6 }, shadow: { color: PLUM, blur: 0, offsetX: 7, offsetY: 7 } })
  const gloss = { frame: 'keyline' as const, borderColor: '#ffffff', cornerRadius: 44, filter: 'vivid' as const, shadow: DEEP_SHADOW }
  return {
    background: texture('mesh', ['#C9D6FF', '#E2C9FF', '#A0F1FF', '#FFC6EC', '#F5F7FA'], 14),
    slots: [
      g.slot(0.08, 0.4, 0.58, 0.5, gloss, -4),
      g.slot(0.72, 0.44, 0.58, 0.4, { mask: { kind: 'ellipse' as const }, filter: 'vivid' as const, shadow: DEEP_SHADOW }),
      g.slot(1.38, 0.06, 0.52, 0.4, gloss, 3),
      g.square(1.74, 0.56, 0.48, { mask: { kind: 'heart' as const }, filter: 'vivid' as const, shadow: DEEP_SHADOW }),
      g.slot(2.42, 0.4, 0.5, 0.44, gloss, 4),
    ],
    decorations: [
      chrome('MAIN\nCHARACTER', 0.06, 0.06, 0.9, 128),
      g.text('caption', 'ERA: PARIS · 3 DAYS', 0.07, 0.3, 0.46, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#E9DDFF', letterSpacing: 2, pill: { color: PLUM, padding: 14 } }),
      g.sticker('retro-chrome-sparkle', 0.7, 0.26, 0.18, 8),
      g.sticker('swipe-hint', 0.62, 0.9, 0.13, 0),
      g.text('caption', 'outfit check ✓', 1.36, 0.5, 0.4, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: '#ffffff', pill: { color: PINK, padding: 16 } }),
      g.text('caption', 'croissant count: 9', 1.32, 0.6, 0.5, { fontFamily: 'Pacifico', fontSize: 50, color: PLUM, align: 'left' }),
      g.sticker('fl-1f576-fe0f', 1.1, 0.88, 0.14, -12),
      g.sticker('retro-y2k-star', 1.86, 0.02, 0.14, 12),
      g.sticker('retro-orb', 1.12, 0.06, 0.1, 0),
      chrome('plot twist:\nI live here now', 2.07, 0.07, 0.9, 92),
      g.text('caption', '(I do not. yet.)', 2.08, 0.26, 0.5, { fontFamily: 'Pacifico', fontSize: 46, color: PLUM, align: 'left' }),
      g.sticker('fl-1f6cd-fe0f', 2.1, 0.84, 0.13, 8),
      g.sticker('retro-chrome-sparkle', 2.8, 0.3, 0.14, -10),
      g.sticker('sparkle', 2.36, 0.86, 0.07, 0, '#ffffff'),
    ],
  }
})

const greetings = idea(['vacation/947.jpg', 'city-break/629.jpg', 'vacation/397.jpg', 'city-break/234.jpg', 'city-break/164.jpg', 'city-break/419.jpg', 'city-break/545.jpg'], { id: 'city-break-greetings-from', name: 'Greetings from', tags: ['city-break', 'sky'], slots: 7, slides: 4 }, (g) => {
  const NAVY = '#1E2A78'
  const YELLOW = '#FFD23F'
  const lift = { color: 'rgba(30,42,120,0.5)', blur: 14, offsetX: 0, offsetY: 4 }
  const print = { frame: 'print' as const, borderColor: '#FFFDF7', filter: 'fade' as const, shadow: DEEP_SHADOW }
  const block = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontSize: size, color: YELLOW, align: 'left', lineHeight: 0.9, stroke: { color: NAVY, width: 10 }, shadow: { color: NAVY, blur: 0, offsetX: 12, offsetY: 12 } })
  const script = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: '#ffffff', align: 'left', lineHeight: 1.15, shadow: lift })
  return {
    background: sky('rosendal_park_sunset_puresky', 0.08),
    slots: [
      g.slot(0.08, 0.53, 0.58, 0.39, print, -3),
      g.slot(0.74, 0.6, 0.56, 0.3, print, 5),
      g.slot(1.36, 0.06, 0.44, 0.36, print, -3),
      g.slot(1.84, 0.12, 0.52, 0.32, print, 4),
      g.slot(2.1, 0.54, 0.44, 0.36, print, -4),
      g.slot(2.66, 0.56, 0.58, 0.32, print, 3),
      g.slot(3.42, 0.5, 0.5, 0.38, print, 4),
    ],
    decorations: [
      script('Greetings\nfrom', 0.07, 0.03, 0.8, 96),
      block('ROMA', 0.06, 0.2, 0.9, 360),
      g.text('caption', '3 DAYS · 11 GELATOS', 0.07, 0.47, 0.44, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: YELLOW, letterSpacing: 2, pill: { color: NAVY, padding: 12 } }),
      g.sticker('arrow-right', 0.62, 0.45, 0.12, 0, '#ffffff'),
      g.sticker('labels-stamp-sunset', 0.82, 0.08, 0.14, 8),
      script('gelato count:\nwe lost track', 1.36, 0.46, 0.6, 60),
      g.sticker('fl-1f366', 1.8, 0.5, 0.13, 10),
      g.sticker('labels-airmail-label', 1.3, 0.72, 0.22, -6),
      g.sticker('scribbles-loop-arrow', 1.64, 0.74, 0.16, 10, '#ffffff'),
      script('every street\nis a movie set', 2.42, 0.08, 0.56, 58),
      g.sticker('fl-1f3db-fe0f', 2.7, 0.3, 0.16, -6),
      block('CIAO\nFOR NOW', 3.06, 0.06, 0.9, 220),
      g.text('caption', 'SAME FOUNTAIN, NEXT YEAR', 3.08, 0.39, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: YELLOW, letterSpacing: 2, pill: { color: NAVY, padding: 12 } }),
      g.sticker('labels-postmark', 3.1, 0.62, 0.22, -10, '#ffffff'),
    ],
  }
})

const lostIn = idea(['city-break/234.jpg', 'city-break/690.jpg', 'city-break/342.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'city-break/419.jpg', 'city-break/376.jpg', 'city-break/629.jpg', 'city-break/257.jpg', 'vacation/397.jpg', 'city-break/545.jpg', 'vacation/947.jpg'], { id: 'city-break-lost-in-paris', name: 'Lost in', tags: ['city-break', 'monochrome'], slots: 12, slides: 7 }, (g) => {
  const INK = '#111111'
  const RED = '#E10600'
  const bw = { filter: 'bw' as const }
  const chapter = (x: number, label: string, line: string, note: string) => [
    g.text('caption', label, x, 0.07, 0.58, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: RED, align: 'left', letterSpacing: 4 }),
    g.text('caption', line, x, 0.11, 0.58, { fontFamily: 'Playfair Display', fontSize: 80, italic: true, color: INK, align: 'left', lineHeight: 1.05 }),
    rotate(g.text('handwritten', note, x, 0.33, 0.58, { fontSize: 60, fontWeight: 700, color: RED, align: 'left' }), -3),
  ]
  return {
    background: solid('#FAFAF7'),
    slots: [
      g.slot(0.07, 0.54, 0.6, 0.42, bw),
      g.slot(0.74, 0.6, 0.56, 0.3, bw),
      g.slot(1.5, 0.58, 0.38, 0.38, bw),
      g.slot(1.72, 0.07, 0.56, 0.36, bw),
      g.slot(2.08, 0.64, 0.36, 0.26, bw),
      g.slot(2.7, 0.6, 0.6, 0.3, bw),
      g.slot(3.44, 0.56, 0.46, 0.4, bw),
      g.slot(3.68, 0.07, 0.62, 0.34, bw),
      g.slot(4.08, 0.6, 0.38, 0.3, bw),
      g.slot(4.72, 0.6, 0.56, 0.32, bw),
      g.slot(5.42, 0.56, 0.42, 0.42, bw),
      g.slot(5.7, 0.07, 0.6, 0.36, bw),
    ],
    underlay: [g.shape('rect', 0, 0.508, 7, 0.004, RED), ...[0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5].map((x) => circle(g, x - 0.012, 0.5, 0.024, RED))],
    decorations: [
      g.text('caption', 'A PHOTO ESSAY · VOL. 1', 0.07, 0.04, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: RED, align: 'left', letterSpacing: 4 }),
      g.text('caption', 'Lost\nin Paris', 0.07, 0.075, 0.88, { fontFamily: 'Playfair Display', fontSize: 180, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.0 }),
      rotate(g.text('handwritten', '(on purpose)', 0.42, 0.37, 0.52, { fontSize: 84, fontWeight: 700, color: RED }), -5),
      g.shape('arrow', 0.66, 0.493, 0.28, 0.035, 'none', 0, { stroke: { color: RED, width: 8 } }),
      ...chapter(1.06, '01 / MORNING', 'Coffee first,\nmaps later.', '← best croissant'),
      ...chapter(2.36, '02 / WANDERING', 'Took the long\nway. Twice.', 'zero regrets'),
      ...chapter(3.06, '03 / LUNCH', 'Three hours.\nNo notes.', 'worth the queue'),
      ...chapter(4.36, '04 / GOLDEN HOUR', 'The whole city\nturned pink.', 'still not over it'),
      ...chapter(5.06, '05 / MIDNIGHT', 'Last one home\nwins.', 'nobody won'),
      g.text('caption', '5 DAYS\n61,204 STEPS\n0 MAPS USED', 6.4, 0.1, 0.52, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.5, letterSpacing: 2 }),
      g.sticker('scribbles-heart', 6.66, 0.3, 0.14, 8, RED),
      g.text('caption', 'Found,\nsort of.', 6.07, 0.56, 0.88, { fontFamily: 'Playfair Display', fontSize: 170, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.0 }),
      rotate(g.text('handwritten', 'à bientôt, Paris', 6.08, 0.83, 0.8, { fontSize: 84, fontWeight: 700, color: RED, align: 'left' }), -3),
    ],
  }
})

export const IDEAS: Idea[] = [metro, guide, passport, afterDark, cover, tram, mainCharacter, greetings, lostIn]
