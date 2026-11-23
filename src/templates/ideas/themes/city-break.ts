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

const metro = idea(['city-break/419.jpg', 'city-break/342.jpg', 'city-break/164.jpg', 'city-break/690.jpg', 'city-break/670.jpg', 'city-break/257.jpg'], { id: 'city-break-metro-map', name: 'Metro map', tags: ['city-break', 'bold'], slots: 6, slides: 5 }, (g) => {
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
      g.slot(0.06, 0.3, 1.0, 0.56, card, 0),
      g.slot(1.12, 0.05, 0.88, 0.43, card, 0),
      g.slot(1.6, 0.6, 0.96, 0.36, card, 0),
      g.slot(2.66, 0.05, 0.94, 0.43, card, 0),
      g.slot(3.44, 0.6, 0.96, 0.36, card, 0),
      g.slot(4.06, 0.05, 0.88, 0.43, card, 0),
    ],
    underlay: [
      ...path(g, [[0, 0.51], [5, 0.51]], RED, 22),
      ...path(g, [[0, 0.545], [5, 0.545]], BLUE, 22),
      ...path(g, [[0, 0.58], [5, 0.58]], YELLOW, 22),
    ],
    decorations: [
      g.text('date', 'LISBON', 0.06, 0.03, 0.88, { fontSize: 300, color: INK, align: 'left', letterSpacing: 6, lineHeight: 0.9 }),
      g.text('caption', '4 DAYS · 62 KM · 3 LINES, 1 TICKET', 0.07, 0.245, 0.86, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: INK, align: 'left', letterSpacing: 1 }),
      stop('NEXT STOP →', 0.06, 0.885, 0.34, RED),
      station(1.3, 0.51),
      stop('ALFAMA', 1.18, 0.415, 0.22, BLUE),
      station(2.1, 0.545),
      g.sticker('fl-1f950', 2.44, 0.86, 0.12, 12),
      station(2.95, 0.51),
      stop('BAIRRO ALTO', 2.72, 0.415, 0.36, RED),
      station(3.82, 0.545),
      g.sticker('ph-tram', 3.72, 0.2, 0.16, 0, INK),
      station(4.64, 0.58),
      g.text('date', 'END OF\nTHE LINE', 4.48, 0.66, 0.46, { fontSize: 120, color: INK, align: 'left', letterSpacing: 4, lineHeight: 0.9 }),
      g.sticker('ph-train', 4.6, 0.86, 0.1, 0, RED),
    ],
  }
})

const guide = idea(['city-break/164.jpg', 'city-break/419.jpg', 'city-break/670.jpg', 'city-break/257.jpg', 'city-break/690.jpg', 'city-break/545.jpg', 'city-break/342.jpg'], { id: 'city-break-48-hours', name: '48 hours in', tags: ['city-break', 'editorial'], slots: 7, slides: 6 }, (g) => {
  const SLATE = '#22333B'
  const TERRA = '#B85C4C'
  const PAPER = '#F6F1E9'
  const matte = { filter: 'matte' as const, shadow: SOFT_SHADOW }
  const entry = (text: string, x: number, y: number, w: number, color = SLATE) => g.text('caption', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: 54, color, align: 'left', lineHeight: 1.1 })
  return {
    background: texture('plaster', [PAPER, '#E9DFD1'], 21),
    slots: [
      g.slot(0.06, 0.3, 0.88, 0.64, { mask: { kind: 'arch' as const }, ...matte }),
      g.slot(0.96, 0.05, 0.84, 0.45, matte),
      g.slot(1.6, 0.54, 0.96, 0.41, matte),
      g.slot(2.7, 0.05, 0.96, 0.45, matte),
      g.slot(3.6, 0.52, 0.9, 0.43, { mask: { kind: 'arch' as const }, ...matte }),
      g.slot(4.6, 0.05, 0.96, 0.45, matte),
      g.slot(4.6, 0.54, 0.82, 0.41, matte),
    ],
    underlay: [g.shape('rect', 3.9, 0, 2.1, 1, SLATE)],
    decorations: [
      g.text('caption', '48 Hours\nin Lisbon', 0.08, 0.05, 0.7, { fontFamily: 'DM Serif Display', fontSize: 140, color: SLATE, align: 'left', lineHeight: 1.0 }),
      g.sticker('arrow-right', 0.86, 0.85, 0.12, 0, TERRA),
      entry('01 Eat.\nWhatever the next\ntable ordered.', 1.06, 0.58, 0.5),
      g.sticker('ph-coffee', 1.08, 0.82, 0.08, 0, TERRA),
      entry('02 Wander.\nNo map. Just hills,\ntiles and the 28 tram.', 2.06, 0.08, 0.6),
      g.sticker('ph-map-pin', 2.1, 0.32, 0.08, 0, TERRA),
      entry('03 Drink.\nSunset, rooftop,\nsomething orange.', 3.04, 0.6, 0.52),
      g.sticker('fl-1f378', 3.36, 0.82, 0.12, -8),
      entry('04 Stay up late.\nThe city gets\nbetter after 1am.', 4.04, 0.08, 0.52, PAPER),
      g.text('caption', 'Until next\ntime, Lisbon.', 5.46, 0.6, 0.5, { fontFamily: 'DM Serif Display', fontSize: 80, color: PAPER, align: 'left', lineHeight: 1.0 }),
      g.sticker('labels-postmark', 5.6, 0.8, 0.2, -6, PAPER),
    ],
  }
})

const passport = idea(['city-break/234.jpg', 'city-break/690.jpg', 'city-break/164.jpg', 'city-break/419.jpg', 'city-break/257.jpg', 'city-break/545.jpg'], { id: 'city-break-passport-pages', name: 'Passport pages', tags: ['city-break', 'scrapbook'], slots: 6, slides: 5 }, (g) => {
  const NAVY = '#003F88'
  const RED = '#D62828'
  const TEAL = '#1E8C80'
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
      g.slot(0.06, 0.28, 0.98, 0.58, stamp, 3),
      g.slot(1.1, 0.05, 0.8, 0.47, pol, -6),
      g.slot(1.58, 0.56, 0.94, 0.39, stamp, 3),
      g.slot(2.58, 0.05, 0.92, 0.5, pol, -3),
      g.slot(3.56, 0.5, 0.9, 0.45, stamp, -3),
      g.slot(3.62, 0.05, 0.86, 0.41, pol, 4),
    ],
    underlay: [...rings(0.5, 0.6, 'rgba(0,63,136,0.08)'), ...rings(2.5, 0.45, 'rgba(0,63,136,0.08)'), ...rings(4.5, 0.55, 'rgba(0,63,136,0.08)')],
    decorations: [
      g.text('caption', 'Bonjour,\nParis', 0.06, 0.03, 0.86, { fontFamily: 'Abril Fatface', fontSize: 140, color: NAVY, align: 'left', lineHeight: 1.0 }),
      g.sticker('plane', 0.74, 0.08, 0.12, -10),
      ...entry('ARRIVED\n14 · 06 · 26', 0.62, 0.78, RED, -5),
      hand('swipe for stamps →', 0.04, 0.89, 0.6, -2, TEAL),
      g.sticker('scraps-ticket-stub', 1.1, 0.62, 0.22, 10),
      g.sticker('labels-postmark', 1.94, 0.1, 0.2, 8, NAVY),
      hand('espresso count: [N]', 2.58, 0.66, 0.44, 2, RED),
      g.sticker('labels-airmail-label', 2.7, 0.78, 0.18, -6),
      g.text('caption', 'where to\nnext?', 4.54, 0.06, 0.42, { fontFamily: 'Abril Fatface', fontSize: 110, color: NAVY, align: 'left', lineHeight: 1.0 }),
      ...entry('DEPARTED\n18 · 06 · 26', 4.54, 0.56, NAVY, 5),
      g.sticker('fl-1f5fa-fe0f', 4.62, 0.74, 0.2, -6),
    ],
  }
})

const afterDark = idea(['city-break/257.jpg', 'city-break/376.jpg', 'city-break/545.jpg', 'city-break/690.jpg', 'city-break/670.jpg'], { id: 'city-break-after-dark', name: 'After dark', tags: ['city-break', 'neon'], slots: 5, slides: 4 }, (g) => {
  const CYAN = '#2DE2E6'
  const MAGENTA = '#FF3D9A'
  const glow = (color: string) => ({ frame: 'none' as const, filter: 'cool' as const, cornerRadius: 18, shadow: { color, blur: 40, offsetY: 0 } })
  const big = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontSize: size, color: CYAN, align: 'left', lineHeight: 0.9, shadow: { color: MAGENTA, blur: 0, offsetX: 9, offsetY: 9 } })
  const note = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Playfair Display', fontSize: 58, italic: true, color: '#FFE3F1', align: 'left', lineHeight: 1.1 })
  return {
    background: texture('bokeh', ['#0A0F2C', '#1B0B3A', '#FF3D9A', '#2DE2E6'], 4),
    slots: [
      g.slot(0.07, 0.4, 0.98, 0.54, glow(CYAN), 0),
      g.slot(1.14, 0.05, 0.8, 0.43, glow(MAGENTA), 3),
      g.slot(1.62, 0.54, 0.88, 0.41, glow(CYAN), -2),
      g.slot(2.3, 0.05, 1.0, 0.45, glow(MAGENTA), 2),
      g.slot(3.36, 0.05, 0.58, 0.49, glow(CYAN), -3),
    ],
    decorations: [
      big('AFTER\nDARK', 0.07, 0.04, 0.86, 220),
      g.text('caption', 'LISBON · 11PM–4AM', 0.07, 0.335, 0.46, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#0A0F2C', letterSpacing: 2, pill: { color: CYAN, padding: 14 } }),
      g.sticker('fl-1f319', 0.76, 0.08, 0.15, -10),
      g.text('caption', 'SWIPE →', 0.72, 0.92, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: MAGENTA, padding: 12 } }),
      note('last metro?\nmissed it.', 1.1, 0.58, 0.48),
      g.sticker('fl-1f695', 1.2, 0.8, 0.15, -6),
      note('3am pizza hits\ndifferent', 2.58, 0.6, 0.44),
      g.sticker('fl-1f355', 2.7, 0.8, 0.13, 14),
      g.sticker('fl-1f378', 2.06, 0.1, 0.12, -8),
      big('SAME TIME\nTOMORROW?', 3.07, 0.6, 0.88, 160),
    ],
  }
})

const cover = idea(['city-break/690.jpg', 'city-break/419.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'city-break/342.jpg'], { id: 'city-break-cover-story', name: 'Cover story', tags: ['city-break', 'magazine'], slots: 5, slides: 4 }, (g) => {
  const INK = '#151515'
  const RED = '#E63946'
  const CREAM = '#FFF6E9'
  const coverShadow = { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 }
  const film = { filter: 'film' as const }
  const keyed = { frame: 'keyline' as const, borderColor: CREAM, filter: 'film' as const, shadow: SOFT_SHADOW }
  return {
    background: gradient(0, [0, CREAM], [1, '#FFE6CF']),
    slots: [
      g.slot(0, 0, 1.24, 1, film, 0),
      g.slot(1.3, 0.06, 0.56, 0.5, film, 0),
      g.slot(1.94, 0.5, 0.68, 0.44, keyed, -3),
      g.slot(2.5, 0.06, 0.8, 0.4, film, 0),
      g.slot(3.06, 0.52, 0.86, 0.42, keyed, 3),
    ],
    underlay: [g.shape('rect', 1.88, 0, 0.56, 1, RED)],
    decorations: [
      g.text('caption', 'WANDER', 0.05, 0.03, 0.9, { fontFamily: 'Playfair Display', fontSize: 210, fontWeight: 700, color: '#ffffff', lineHeight: 1.0, letterSpacing: 4, shadow: coverShadow }),
      g.text('caption', '36 HOURS IN LONDON\nthe best croissant?\nwe ate eleven', 0.07, 0.32, 0.6, { fontFamily: 'Montserrat', fontSize: 40, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.15, shadow: coverShadow }),
      g.sticker('labels-seal-starburst', 0.7, 0.5, 0.22, 10, RED),
      rotate(g.text('caption', 'NEW\nISSUE', 0.72, 0.555, 0.18, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: '#ffffff', lineHeight: 1.0 }), 10),
      g.shape('rect', 0.07, 0.84, 0.24, 0.1, '#ffffff'),
      ...barcode(g, 0.09, 0.855, 0.2, 0.06, INK),
      g.text('caption', 'SWIPE TO READ →', 0.62, 0.9, 0.32, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: INK, letterSpacing: 2, pill: { color: '#ffffff', padding: 12 } }),
      g.text('caption', '“We walked\nuntil the map\ngave up.”', 1.32, 0.62, 0.54, { fontFamily: 'Playfair Display', fontSize: 72, italic: true, color: INK, align: 'left', lineHeight: 1.1 }),
      g.sticker('fl-1f950', 1.74, 0.44, 0.14, 12),
      g.sticker('fl-2615', 2.68, 0.58, 0.13, -8),
      g.text('caption', 'Fin.', 3.36, 0.06, 0.6, { fontFamily: 'Playfair Display', fontSize: 240, fontWeight: 700, color: RED, align: 'left', lineHeight: 1.0 }),
    ],
  }
})

const tram = idea(['city-break/419.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'vacation/397.jpg', 'city-break/690.jpg', 'city-break/257.jpg', 'vacation/947.jpg', 'city-break/545.jpg'], { id: 'city-break-tram-ticket', name: 'Tram ticket', tags: ['city-break', 'ticket'], slots: 8, slides: 7 }, (g) => {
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
  const bebas = (text: string, x: number, y: number, w: number, size: number, color = INK) => g.text('date', text, x, y, w, { fontSize: size, color, align: 'left', letterSpacing: 2, lineHeight: 0.9 })
  const hand = (text: string, x: number, y: number, w: number, rot: number) => rotate(g.text('handwritten', text, x, y, w, { fontSize: 64, fontWeight: 700, color: INK, lineHeight: 1.0 }), rot)
  return {
    background: gradient(90, [0, '#FFD23F'], [1, '#FFB400']),
    slots: [
      g.slot(0.09, 0.17, 0.82, 0.67, photo),
      g.slot(1.13, 0.06, 1.0, 0.48, photo),
      g.slot(1.56, 0.6, 0.78, 0.36, pol, -4),
      g.slot(2.98, 0.04, 0.76, 0.4, pol, 3),
      g.slot(2.43, 0.49, 1.0, 0.44, photo),
      g.slot(3.83, 0.06, 1.0, 0.48, photo),
      g.slot(5.2, 0.04, 0.76, 0.4, pol, -3),
      g.slot(5.23, 0.49, 1.0, 0.44, photo),
    ],
    underlay: [
      g.shape('rect', 0.05, 0.04, 0.9, 0.92, CREAM, 0, { cornerRadius: 22 }),
      g.shape('rect', 0.05, 0.04, 0.9, 0.105, RED, 0, { cornerRadius: 22 }),
      ...Array.from({ length: 13 }, (_, i) => segment(g, 0.1 + i * 0.062, 0.865, 0.13 + i * 0.062, 0.865, 'rgba(29,29,27,0.45)', 4)),
      circle(g, 0.02, 0.841, 0.06, BG),
      circle(g, 0.92, 0.841, 0.06, BG),
      ...ticket(1.1, 0.03, 1.32, 0.54, 2.18),
      ...barcode(g, 2.22, 0.12, 0.16, 0.36, INK),
      ...ticket(2.4, 0.46, 1.32, 0.5, 3.47),
      ...barcode(g, 3.51, 0.54, 0.16, 0.34, INK),
      ...ticket(3.8, 0.03, 1.32, 0.54, 4.88),
      ...barcode(g, 4.92, 0.12, 0.16, 0.36, INK),
      ...ticket(5.2, 0.46, 1.32, 0.5, 6.27),
      ...barcode(g, 6.31, 0.54, 0.16, 0.34, INK),
    ],
    decorations: [
      bebas('ONE WAY TO LISBON', 0.1, 0.055, 0.8, 110, CREAM),
      ...barcode(g, 0.1, 0.885, 0.4, 0.05, INK),
      g.text('caption', 'SWIPE →', 0.66, 0.88, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: CREAM, letterSpacing: 2, pill: { color: RED, padding: 14 } }),
      g.sticker('scraps-ticket-stub', 0.9, 0.28, 0.2, 10),
      bebas('DAY 1 BELÉM', 1.14, 0.6, 0.48, 100, RED),
      hand('uphill.\nboth ways.', 1.14, 0.7, 0.36, -4),
      bebas('DAY 2 SINTRA', 2.46, 0.08, 0.5, 100, RED),
      bebas('DAY 3 FADO', 3.84, 0.6, 0.48, 100, RED),
      hand('fado made\nme cry (twice)', 3.84, 0.7, 0.5, 3),
      g.sticker('fl-2615', 4.5, 0.78, 0.12, 10),
      bebas('RETURN\nTICKET?', 6.06, 0.08, 0.86, 150),
      g.sticker('ph-tram', 6.1, 0.32, 0.12, -6, INK),
      g.sticker('fl-1f68b', 6.58, 0.8, 0.16, -4),
    ],
  }
})

const mainCharacter = idea(['vacation/947.jpg', 'city-break/234.jpg', 'city-break/164.jpg', 'city-break/342.jpg', 'city-break/670.jpg'], { id: 'city-break-main-character', name: 'Main character', tags: ['city-break', 'y2k'], slots: 5, slides: 3 }, (g) => {
  const PLUM = '#2A1B5C'
  const PINK = '#FF5FD2'
  const chrome = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: size, fontWeight: 700, color: '#F7F8FF', align: 'left', lineHeight: 1.0, stroke: { color: '#6C5CE7', width: 6 }, shadow: { color: PLUM, blur: 0, offsetX: 7, offsetY: 7 } })
  const gloss = { frame: 'keyline' as const, borderColor: '#ffffff', cornerRadius: 44, filter: 'vivid' as const, shadow: DEEP_SHADOW }
  return {
    background: texture('mesh', ['#C9D6FF', '#E2C9FF', '#A0F1FF', '#FFC6EC', '#F5F7FA'], 14),
    slots: [
      g.slot(0.06, 0.35, 0.84, 0.6, gloss, -4),
      g.slot(0.84, 0.04, 0.66, 0.48, { mask: { kind: 'ellipse' as const }, filter: 'vivid' as const, shadow: DEEP_SHADOW }),
      g.slot(1.08, 0.56, 0.68, 0.4, gloss, 3),
      g.square(1.8, 0.44, 0.64, { mask: { kind: 'heart' as const }, filter: 'vivid' as const, shadow: DEEP_SHADOW }),
      g.slot(2.48, 0.34, 0.46, 0.6, gloss, 4),
    ],
    decorations: [
      chrome('MAIN\nCHARACTER', 0.06, 0.06, 0.9, 128),
      g.text('caption', 'ERA: PARIS · 3 DAYS', 0.07, 0.28, 0.46, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#E9DDFF', letterSpacing: 2, pill: { color: PLUM, padding: 14 } }),
      g.sticker('retro-chrome-sparkle', 0.66, 0.22, 0.14, 8),
      g.sticker('swipe-hint', 0.66, 0.86, 0.13, 0),
      g.sticker('retro-y2k-star', 0.92, 0.84, 0.12, 12),
      g.text('caption', 'outfit check ✓', 1.1, 0.52, 0.32, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: '#ffffff', pill: { color: PINK, padding: 16 } }),
      g.text('caption', 'croissant count: 9', 1.56, 0.1, 0.42, { fontFamily: 'Pacifico', fontSize: 50, color: PLUM, align: 'left' }),
      g.sticker('fl-1f576-fe0f', 1.66, 0.24, 0.14, -12),
      chrome('plot twist:\nI live here now', 2.07, 0.07, 0.9, 92),
      g.text('caption', '(I do not. yet.)', 2.08, 0.23, 0.5, { fontFamily: 'Pacifico', fontSize: 46, color: PLUM, align: 'left' }),
      g.sticker('fl-1f6cd-fe0f', 2.3, 0.3, 0.12, 8),
    ],
  }
})

const greetings = idea(['vacation/947.jpg', 'city-break/629.jpg', 'vacation/397.jpg', 'city-break/545.jpg', 'city-break/164.jpg'], { id: 'city-break-greetings-from', name: 'Greetings from', tags: ['city-break', 'sky'], slots: 5, slides: 4 }, (g) => {
  const NAVY = '#1E2A78'
  const YELLOW = '#FFD23F'
  const lift = { color: 'rgba(30,42,120,0.5)', blur: 14, offsetX: 0, offsetY: 4 }
  const print = { frame: 'print' as const, borderColor: '#FFFDF7', filter: 'fade' as const, shadow: DEEP_SHADOW }
  const block = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontSize: size, color: YELLOW, align: 'left', lineHeight: 0.9, stroke: { color: NAVY, width: 10 }, shadow: { color: NAVY, blur: 0, offsetX: 12, offsetY: 12 } })
  const script = (text: string, x: number, y: number, w: number, size: number) => g.text('caption', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: '#ffffff', align: 'left', lineHeight: 1.15, shadow: lift })
  return {
    background: sky('rosendal_park_sunset_puresky', 0.08),
    slots: [
      g.slot(0.07, 0.36, 0.97, 0.58, print, -3),
      g.slot(1.12, 0.06, 0.78, 0.44, print, 4),
      g.slot(1.6, 0.54, 0.9, 0.41, print, -4),
      g.slot(2.42, 0.06, 0.88, 0.44, print, 3),
      g.slot(2.66, 0.55, 0.94, 0.4, print, 3),
    ],
    decorations: [
      script('Greetings from', 0.07, 0.03, 0.86, 80),
      block('ROMA', 0.06, 0.1, 0.9, 320),
      g.sticker('labels-stamp-sunset', 0.8, 0.1, 0.14, 8),
      g.sticker('arrow-right', 0.82, 0.84, 0.12, 0, YELLOW),
      script('gelato count:\nwe lost track', 1.1, 0.58, 0.48, 60),
      g.sticker('fl-1f366', 1.2, 0.78, 0.13, 10),
      script('every street\nis a movie set', 1.96, 0.08, 0.44, 58),
      g.sticker('fl-1f3db-fe0f', 2.06, 0.27, 0.15, -6),
      block('CIAO\nFOR NOW', 3.34, 0.06, 0.62, 190),
      g.text('caption', 'SAME FOUNTAIN, NEXT YEAR', 3.36, 0.36, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: YELLOW, letterSpacing: 2, pill: { color: NAVY, padding: 12 } }),
      g.sticker('labels-postmark', 3.7, 0.72, 0.22, -10, '#ffffff'),
    ],
  }
})

const lostIn = idea(['city-break/234.jpg', 'city-break/690.jpg', 'city-break/164.jpg', 'city-break/670.jpg', 'city-break/419.jpg', 'city-break/376.jpg', 'city-break/257.jpg', 'city-break/342.jpg', 'city-break/545.jpg'], { id: 'city-break-lost-in-paris', name: 'Lost in', tags: ['city-break', 'monochrome'], slots: 9, slides: 8 }, (g) => {
  const INK = '#111111'
  const RED = '#E10600'
  const bw = { filter: 'bw' as const }
  const chapter = (k: number, label: string, title: string) => {
    const y = k % 2 ? 0.57 : 0.07
    return [
      g.text('caption', label, k + 0.24, y, 0.6, { fontFamily: 'Space Mono', fontSize: 32, fontWeight: 700, color: RED, align: 'left', letterSpacing: 4 }),
      g.text('caption', title, k + 0.24, y + 0.045, 0.72, { fontFamily: 'Playfair Display', fontSize: 96, italic: true, color: INK, align: 'left', lineHeight: 1.05 }),
    ]
  }
  return {
    background: solid('#FAFAF7'),
    slots: [
      g.slot(0.07, 0.29, 1.01, 0.64, bw),
      g.slot(1.12, 0.04, 1.06, 0.44, bw),
      g.slot(2.12, 0.52, 1.06, 0.44, bw),
      g.slot(3.12, 0.04, 1.06, 0.44, bw),
      g.slot(4.12, 0.52, 1.06, 0.44, bw),
      g.slot(5.12, 0.04, 1.06, 0.44, bw),
      g.slot(6.12, 0.52, 1.06, 0.44, bw),
      g.slot(6.24, 0.04, 0.68, 0.44, bw),
      g.slot(7.12, 0.04, 0.84, 0.44, bw),
    ],
    underlay: [g.shape('rect', 0, 0.498, 8, 0.004, RED), ...[1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5].map((x) => circle(g, x - 0.012, 0.49, 0.024, RED))],
    decorations: [
      g.text('caption', 'Lost in Paris', 0.07, 0.05, 0.88, { fontFamily: 'Playfair Display', fontSize: 140, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.0 }),
      rotate(g.text('handwritten', '(on purpose)', 0.5, 0.15, 0.42, { fontSize: 84, fontWeight: 700, color: RED }), -5),
      g.shape('arrow', 0.66, 0.945, 0.28, 0.035, 'none', 0, { stroke: { color: RED, width: 8 } }),
      ...chapter(1, '01 MORNING', 'Coffee first'),
      g.sticker('fl-2615', 1.5, 0.76, 0.14, -8),
      ...chapter(2, '02 WANDER', 'The long way'),
      ...chapter(3, '03 LUNCH', 'Three hours'),
      g.sticker('fl-1f950', 3.5, 0.76, 0.14, 10),
      ...chapter(4, '04 SUNSET', 'Turned pink'),
      ...chapter(5, '05 MIDNIGHT', 'Home by 4am'),
      g.text('caption', 'Found,\nsort of.', 7.24, 0.58, 0.72, { fontFamily: 'Playfair Display', fontSize: 150, fontWeight: 700, color: INK, align: 'left', lineHeight: 1.0 }),
      g.sticker('scribbles-heart', 7.78, 0.84, 0.12, 8, RED),
    ],
  }
})

export const IDEAS: Idea[] = [metro, guide, passport, afterDark, cover, tram, mainCharacter, greetings, lostIn]
