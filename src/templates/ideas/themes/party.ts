import { readingOrder } from '../../../model/geometry'
import type { TextStyle } from '../../../model/types'
import { ARCH, designed, ELLIPSE, gradient, HEART, POLAROID, PRINT, round, SOFT_SHADOW, sky, texture, torn, type Design, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

type Meta = Omit<DesignedTemplate, 'build'>

const idea = (photos: string[], meta: Meta, draw: (g: Grid) => Design): Idea => {
  const t = designed(meta, draw)
  const slots = t.build(meta.slides, 'portrait').slots
  const order = readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'party', samples: order.map((o) => photos[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const type = (g: Grid, text: string, x: number, y: number, w: number, style: Partial<TextStyle>) => g.text('caption', text, x, y, w, { align: 'left', ...style })
const rule = (g: Grid, x: number, y: number, w: number, color: string, width = 3) => g.shape('line', x, y, w, 0.012, 'none', 0, { stroke: { color, width } })

const houseParty = (() => {
  const INK = '#111111'
  const TOMATO = '#D93A2B'
  const GREY = '#5E5A54'
  const film = { frame: 'line' as const, borderColor: INK, filter: 'film' as const }
  const mono = (g: Grid, text: string, x: number, y: number, w: number, extra: Partial<TextStyle> = {}) =>
    type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: INK, letterSpacing: 2, ...extra })
  return idea(
    ['party/195.jpg', 'party/351.jpg', 'party/223.jpg', 'party/548.jpg', 'party/407.jpg'],
    { id: 'party-house-party-issue', name: 'The house party issue', tags: ['party', 'editorial'], slots: 5, slides: 5 },
    (g) => ({
      background: texture('paper', ['#F4EFE6', '#E8DFCF'], 11),
      slots: [
        g.slot(0.24, 0.44, 0.52, 0.42, { ...ARCH, ...film }),
        g.slot(1.12, 0.12, 1.76, 0.58, { frame: 'line', borderColor: INK, filter: 'bw' }),
        g.slot(2.92, 0.1, 0.58, 0.34, { ...PRINT, filter: 'film' }, -3),
        g.slot(3.44, 0.48, 0.48, 0.36, { ...PRINT, filter: 'film' }, 2),
        g.slot(4.56, 0.6, 0.3, 0.24, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, filter: 'film' }, 4),
      ],
      underlay: [rule(g, 0.06, 0.05, 4.88, INK, 3), rule(g, 0.06, 0.946, 4.88, TOMATO, 4)],
      decorations: [
        mono(g, 'NO. 07 · SAT 14 JUNE', 0.08, 0.075, 0.6, { color: TOMATO }),
        mono(g, 'THE GUEST LIST', 1.12, 0.075, 0.6, { color: TOMATO }),
        mono(g, 'SECTION B', 3.1, 0.075, 0.5, { color: TOMATO }),
        mono(g, 'CREDITS', 4.1, 0.075, 0.5, { color: TOMATO }),
        type(g, 'The House\nParty Issue', 0.08, 0.11, 0.88, { fontFamily: 'Playfair Display', fontSize: 148, fontWeight: 700, color: INK, lineHeight: 1.0 }),
        type(g, 'an invite-only recap', 0.08, 0.345, 0.7, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: TOMATO }),
        mono(g, 'TURN THE PAGE →', 0.66, 0.885, 0.26, { fontSize: 20, color: '#F4EFE6', align: 'center', pill: { color: TOMATO, padding: 14 } }),
        type(g, '“Who brought\nthe fog machine?”', 1.12, 0.76, 0.82, { fontFamily: 'Playfair Display', italic: true, fontSize: 62, color: INK, lineHeight: 1.1 }),
        mono(g, 'FIG. 1 — THE KITCHEN, 1:14 AM', 2.12, 0.725, 0.76, { fontSize: 20, color: GREY, align: 'right' }),
        type(g, 'the good part.', 2.38, 0.8, 0.56, { fontFamily: 'Playfair Display', italic: true, fontSize: 64, color: TOMATO }),
        g.sticker('scraps-receipt', 2.06, 0.76, 0.24, -6),
        type(g, '“one more\nsong,” said\neveryone', 3.08, 0.5, 0.34, { fontFamily: 'Playfair Display', italic: true, fontSize: 48, color: TOMATO, lineHeight: 1.1 }),
        g.sticker('scribbles-swoosh-underline', 3.8, 0.13, 0.6, -4, TOMATO),
        type(g, 'Fin.', 4.08, 0.1, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 250, color: INK, lineHeight: 1.0 }),
        mono(g, 'HOSTED BY\n[MAYA & JO]\n\nDJ\nWHOEVER HAD THE AUX\n\nDRESS CODE\nIGNORED', 4.1, 0.43, 0.6, { fontSize: 26, lineHeight: 1.45, letterSpacing: 1 }),
        g.sticker('labels-postmark', 0.86, 0.56, 0.28, -8, TOMATO),
        g.sticker('ph-wine', 4.14, 0.7, 0.12, -8, TOMATO),
        ...[0, 1, 2, 3, 4].map((i) => mono(g, `0${i + 1} / 05`, i + 0.74, 0.958, 0.2, { fontSize: 18, color: GREY, align: 'right' })),
      ],
    }),
  )
})()

const confettiCannon = (() => {
  const COBALT = '#3A5BE0'
  const INK = '#1E1E2A'
  const CREAM = '#FFF8EC'
  const warm = { filter: 'warm' as const }
  const pol = { ...POLAROID, ...warm }
  const instant = { frame: 'instant' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...warm }
  return idea(
    ['party/395.jpg', 'party/407.jpg', 'new-year/660.jpg', 'party/56.jpg', 'concert/452.jpg', 'party/223.jpg', 'party/351.jpg', 'party/548.jpg', 'friends/390.jpg'],
    { id: 'party-confetti-cannon', name: 'Confetti cannon', tags: ['party', 'scrapbook'], slots: 9, slides: 5 },
    (g) => ({
      background: texture('watercolor', [CREAM, '#FFD23F', '#FF6B9A', '#3DDC97', '#8FB3FF'], 23),
      slots: [
        g.slot(0.14, 0.36, 0.64, 0.5, pol, 3),
        g.slot(1.12, 0.08, 0.44, 0.34, instant, -6),
        g.slot(1.44, 0.3, 0.46, 0.36, instant, 5),
        g.slot(1.74, 0.58, 0.6, 0.34, pol, -4),
        g.square(2.48, 0.05, 0.44, { ...HEART, shadow: SOFT_SHADOW, ...warm }),
        g.slot(2.5, 0.58, 0.42, 0.3, { ...torn(5), ...warm }, 6),
        g.slot(2.86, 0.3, 0.42, 0.3, pol, -3),
        g.slot(3.42, 0.2, 0.5, 0.5, instant, 4),
        g.slot(4.24, 0.5, 0.5, 0.38, { frame: 'corners', borderColor: INK, ...warm }, -3),
      ],
      underlay: [rotate(g.shape('paper', 0.8, 0.62, 0.46, 0.24, '#FF8FB3'), -7), rotate(g.shape('paper', 3.42, 0.74, 0.42, 0.18, '#FFE27A'), 5)],
      decorations: [
        rotate(type(g, 'Party Recap!', 0.08, 0.08, 0.9, { fontFamily: 'Pacifico', fontSize: 146, color: COBALT, lineHeight: 1.3, stroke: { color: CREAM, width: 6 }, shadow: { color: 'rgba(30,30,42,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        type(g, "[ZOE]'S FLAT · 12.07", 0.18, 0.27, 0.5, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: INK, align: 'center', pill: { color: '#FFD23F', padding: 16 } }),
        g.tape(0.46, 0.355, -4),
        rotate(type(g, "we said\n'one drink'", 0.86, 0.66, 0.4, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: INK, align: 'center', lineHeight: 1.0 }), -7),
        g.sticker('bubbles-classic', 1.7, 0.0, 0.28, 8),
        rotate(type(g, 'ICONIC', 1.74, 0.085, 0.22, { fontFamily: 'Poppins', fontSize: 40, fontWeight: 700, color: INK, align: 'center' }), 8),
        g.tape(2.0, 0.575, 12),
        rotate(type(g, 'the dance floor\n(aka the kitchen)', 2.04, 0.44, 0.44, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: INK, align: 'center', lineHeight: 1.0 }), -4),
        g.sticker('washi-stripe-candy', 2.84, 0.22, 0.3, -12),
        rotate(type(g, 'photo cred:\n[SAM]', 3.46, 0.765, 0.36, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: INK, align: 'center', lineHeight: 1.0 }), 5),
        g.sticker('washi-confetti', 3.84, 0.56, 0.3, -8),
        type(g, '10/10 would\nparty again', 4.08, 0.08, 0.86, { fontFamily: 'Pacifico', fontSize: 104, color: COBALT, lineHeight: 1.3, stroke: { color: CREAM, width: 5 } }),
        type(g, 'same crew, next month?', 4.1, 0.37, 0.8, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: INK }),
        g.sticker('swipe-hint', 0.58, 0.88, 0.16, 0),
        g.sticker('confetti', 0.7, 0.02, 0.2, 8),
        g.sticker('confetti', 2.3, 0.86, 0.18, -12),
        g.sticker('confetti', 3.08, 0.02, 0.16, 20),
        g.sticker('confetti', 4.6, 0.86, 0.16, 6),
        g.sticker('balloon', 3.82, 0.4, 0.26, 8),
        g.sticker('fl-1f389', 1.08, 0.4, 0.14, -12),
        g.sticker('retro-smiley', 4.1, 0.78, 0.14, -10),
        g.sticker('sparkles', 2.9, 0.8, 0.12, 0),
        g.sticker('sparkles', 0.06, 0.88, 0.1, 0),
      ],
    }),
  )
})()

const mirrorball = (() => {
  const INDIGO = '#1B1446'
  const MAGENTA = '#E5149E'
  const cool = { filter: 'cool' as const }
  const chrome = { ...round(36), frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...cool }
  const headline = { fontFamily: 'Anton', color: INDIGO, lineHeight: 0.95, stroke: { color: '#ffffff', width: 6 }, shadow: { color: MAGENTA, blur: 0, offsetX: 10, offsetY: 10 } }
  return idea(
    ['concert/158.jpg', 'concert/452.jpg', 'party/56.jpg', 'new-year/1079.jpg', 'party/395.jpg', 'new-year/274.jpg', 'party/407.jpg'],
    { id: 'party-disco-nap-skipped', name: 'Disco nap skipped', tags: ['party', 'y2k'], slots: 7, slides: 4 },
    (g) => ({
      background: gradient(20, [0, '#E3E7F2'], [0.22, '#BEC6DE'], [0.4, '#F6D8FF'], [0.58, '#C4E6FF'], [0.78, '#E9ECF6'], [1, '#C9C2EE']),
      slots: [
        g.square(0.2, 0.5, 0.56, { ...ELLIPSE, shadow: SOFT_SHADOW, ...cool }),
        g.slot(0.76, 0.06, 0.5, 0.38, chrome, 4),
        g.slot(1.36, 0.12, 0.56, 0.42, chrome, -3),
        g.slot(1.1, 0.6, 0.34, 0.28, chrome, -5),
        g.slot(1.66, 0.64, 0.62, 0.3, chrome, 3),
        g.slot(2.68, 0.08, 0.62, 0.4, chrome, -2),
        g.slot(3.38, 0.08, 0.54, 0.36, chrome, 3),
      ],
      underlay: [circle(g, 0.12, 0.44, 0.72, 'rgba(255,255,255,0.55)')],
      decorations: [
        type(g, 'DISCO\nNAP', 0.08, 0.05, 0.8, { ...headline, fontSize: 250 }),
        rotate(type(g, 'skipped.', 0.5, 0.29, 0.46, { fontFamily: 'Permanent Marker', fontSize: 92, color: MAGENTA }), -6),
        type(g, '★ FRI · 22:00 → SUNRISE ★', 1.42, 0.555, 0.46, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INDIGO, padding: 16 } }),
        type(g, 'the floor\nwas lava\n(lights)', 2.36, 0.52, 0.6, { fontFamily: 'Anton', fontSize: 112, color: INDIGO, lineHeight: 0.95, uppercase: true }),
        type(g, 'POV: you found\nthe mirrorball', 2.37, 0.77, 0.6, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: INDIGO, letterSpacing: 1 }),
        type(g, 'SEE YOU\nON THE\nFLOOR', 3.08, 0.54, 0.86, { ...headline, fontSize: 150, shadow: { color: '#00B7F0', blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'SWIPE ✦', 0.78, 0.92, 0.14, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: MAGENTA, padding: 14 } }),
        g.sticker('retro-disco-ball', 0.62, 0.44, 0.24, 10),
        g.sticker('retro-chrome-sparkle', 1.86, 0.0, 0.2, 0),
        g.sticker('retro-y2k-star', 0.04, 0.42, 0.12, -10),
        g.sticker('retro-y2k-star', 2.36, 0.4, 0.1, 14),
        g.sticker('retro-chrome-sparkle', 2.98, 0.34, 0.16, 0),
        g.sticker('retro-orb', 3.74, 0.4, 0.16, 0),
        g.sticker('retro-y2k-star', 3.88, 0.88, 0.1, 8),
        g.sticker('fl-1faa9', 2.2, 0.1, 0.28, -8),
      ],
    }),
  )
})()

const rooftop = (() => {
  const PLUM = '#3B1C4A'
  const TANGERINE = '#FF5E3A'
  const warm = { ...PRINT, filter: 'warm' as const }
  const glow = { color: 'rgba(59,28,74,0.55)', blur: 18, offsetX: 0, offsetY: 4 }
  return idea(
    ['friends/390.jpg', 'party/223.jpg', 'party/395.jpg', 'summer/900.jpg', 'party/548.jpg'],
    { id: 'party-rooftop-szn', name: 'Rooftop szn', tags: ['party', 'sky'], slots: 5, slides: 3 },
    (g) => ({
      background: sky('belfast_sunset_puresky', 0.05),
      slots: [
        g.slot(0.12, 0.46, 0.56, 0.44, warm, -3),
        g.slot(0.74, 0.14, 0.56, 0.36, warm, 4),
        g.slot(1.4, 0.36, 0.46, 0.34, warm, -2),
        g.slot(1.7, 0.66, 0.56, 0.28, warm, 5),
        g.slot(2.4, 0.5, 0.48, 0.38, warm, 3),
      ],
      decorations: [
        type(g, 'Rooftop\nSzn', 0.07, 0.04, 0.9, { fontFamily: 'DM Serif Display', fontSize: 200, color: '#ffffff', lineHeight: 0.95, shadow: glow }),
        type(g, 'LEVEL 14 · SAT · 7:42 PM', 0.08, 0.355, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, align: 'center', pill: { color: TANGERINE, padding: 16 } }),
        type(g, 'golden hour, then the good hour', 1.08, 0.06, 0.9, { fontFamily: 'Dancing Script', fontSize: 64, fontWeight: 700, color: '#ffffff', shadow: glow }),
        type(g, 'GUEST LIST: EVERYONE WE LIKE', 1.06, 0.88, 0.6, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 2, align: 'center', pill: { color: PLUM, padding: 14 } }),
        type(g, 'Same roof,\nnext Friday?', 2.08, 0.07, 0.86, { fontFamily: 'DM Serif Display', fontSize: 130, color: '#ffffff', lineHeight: 0.98, shadow: glow }),
        type(g, '[RIO & FRIENDS]', 2.1, 0.33, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 4, shadow: glow }),
        type(g, 'swipe', 0.72, 0.92, 0.2, { fontFamily: 'Dancing Script', fontSize: 54, fontWeight: 700, color: '#ffffff', shadow: glow }),
        g.sticker('arrow-curve', 0.82, 0.83, 0.12, 10, '#ffffff'),
        g.sticker('fl-1f942', 0.6, 0.38, 0.14, 12),
        g.sticker('fl-1f378', 2.12, 0.78, 0.16, -10),
        g.sticker('twinkle', 1.94, 0.3, 0.07, 0, '#ffffff'),
        g.sticker('twinkle', 0.9, 0.56, 0.06, 0, '#ffffff'),
        g.sticker('twinkle', 2.82, 0.36, 0.08, 0, '#ffffff'),
      ],
    }),
  )
})()

const barTab = (() => {
  const PAPER = '#FBF8F1'
  const INK = '#1A1A1A'
  const SIGNAL = '#FF6A1A'
  const card = { frame: 'card' as const, borderColor: PAPER, shadow: SOFT_SHADOW, filter: 'matte' as const }
  const mono = (g: Grid, text: string, x: number, y: number, w: number, extra: Partial<TextStyle> = {}) =>
    type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: INK, lineHeight: 1.5, ...extra })
  const bars = (g: Grid, x: number, y: number) =>
    [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3].map((w, i, a) => {
      const at = a.slice(0, i).reduce((s, v) => s + v + 2, 0)
      return g.shape('rect', x + at * 0.0042, y, w * 0.0042, 0.06, INK)
    })
  return idea(
    ['party/395.jpg', 'party/407.jpg', 'party/351.jpg', 'concert/158.jpg', 'party/223.jpg', 'concert/117.jpg', 'party/548.jpg'],
    { id: 'party-bar-tab', name: 'The bar tab', tags: ['party', 'receipt'], slots: 7, slides: 4 },
    (g) => ({
      background: texture('concrete', ['#1E4C52', '#153A3F', '#2C6A70'], 5),
      slots: [
        g.slot(0.08, 0.42, 0.54, 0.5, card, -3),
        g.slot(1.5, 0.08, 0.44, 0.38, card, 4),
        g.slot(1.6, 0.58, 0.72, 0.34, card, -2),
        g.slot(2.42, 0.06, 0.48, 0.34, card, 3),
        g.slot(2.44, 0.5, 0.34, 0.28, card, -4),
        g.slot(2.84, 0.3, 0.5, 0.38, card, 2),
        g.slot(3.52, 0.62, 0.38, 0.3, card, -3),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.7, 0.06, 0.64, 0.86, PAPER), 2),
        rotate(g.shape('torn-strip', 3.36, 0.04, 0.58, 0.56, PAPER), -2),
      ],
      decorations: [
        type(g, 'THE BAR\nTAB', 0.08, 0.04, 0.62, { fontFamily: 'Bebas Neue', fontSize: 230, color: PAPER, lineHeight: 0.88, letterSpacing: 2 }),
        mono(g, 'TABLE 7 · OPEN', 0.1, 0.345, 0.4, { color: '#ffffff', fontSize: 22, align: 'center', lineHeight: 1.2, pill: { color: SIGNAL, padding: 14 } }),
        rotate(mono(g, '*** [THE LOCAL] ***\nSAT 23:58\n--------------------\n1x DANCE FLOOR  0.00\n3x "LAST" ROUND 0.00\n1x KARAOKE      0.00\n2x SECOND WIND  0.00\n1x GROUP PHOTO  0.00\n--------------------', 0.78, 0.12, 0.56, { fontSize: 31, lineHeight: 1.42 }), 2),
        rotate(mono(g, 'TOTAL\nNO REGRETS', 0.8, 0.47, 0.54, { fontFamily: 'Bebas Neue', fontSize: 112, fontWeight: 400, lineHeight: 0.95, color: SIGNAL }), 2),
        rotate(mono(g, 'PAID IN FULL\nBY [ALEX]', 0.82, 0.67, 0.5, { fontSize: 24 }), 2),
        mono(g, 'ITEM 02 — THE SPARKLER', 1.52, 0.5, 0.26, { align: 'center', fontSize: 18, color: INK, lineHeight: 1.2, pill: { color: PAPER, padding: 12 } }),
        mono(g, 'ITEM 04 — THE PIT', 2.12, 0.935, 0.2, { align: 'center', fontSize: 18, color: INK, lineHeight: 1.2, pill: { color: PAPER, padding: 12 } }),
        mono(g, 'ITEM 06 — 2AM AGAIN', 2.9, 0.73, 0.23, { align: 'center', fontSize: 18, color: INK, lineHeight: 1.2, pill: { color: PAPER, padding: 12 } }),
        rotate(mono(g, 'THANK YOU\nCOME AGAIN', 3.43, 0.09, 0.5, { fontFamily: 'Bebas Neue', fontSize: 108, fontWeight: 400, lineHeight: 0.9 }), -2),
        rotate(mono(g, 'SAME TABLE?\nNEXT SATURDAY.', 3.45, 0.29, 0.6, { fontSize: 28, color: SIGNAL }), -2),
        ...bars(g, 3.46, 0.42),
        mono(g, 'TAB →', 0.52, 0.935, 0.1, { color: INK, fontSize: 22, lineHeight: 1.2, align: 'center', pill: { color: PAPER, padding: 12 } }),
        g.sticker('fl-1f37b', 1.26, 0.86, 0.14, 10),
        g.sticker('ph-martini', 2.06, 0.42, 0.12, -10, SIGNAL),
        g.sticker('fl-1f3a4', 3.24, 0.64, 0.14, -6),
        g.sticker('scraps-coffee-ring', 1.02, 0.74, 0.2, 0, '#A67C52'),
      ],
    }),
  )
})()

const farOut = (() => {
  const BROWN = '#5A3220'
  const ORANGE = '#F26B1D'
  const MUSTARD = '#F5B700'
  const ROSE = '#D9455F'
  const CREAM = '#FFF1D6'
  const vin = { filter: 'vintage' as const, shadow: SOFT_SHADOW }
  return idea(
    ['party/548.jpg', 'summer/646.jpg', 'party/407.jpg', 'summer/778.jpg', 'party/195.jpg', 'concert/836.jpg', 'summer/64.jpg', 'party/223.jpg', 'year-recap/401.jpg', 'friends/390.jpg'],
    { id: 'party-far-out-friday', name: 'Far out Friday', tags: ['party', 'retro'], slots: 10, slides: 6 },
    (g) => ({
      background: gradient(90, [0, CREAM], [0.72, CREAM], [0.72, MUSTARD], [0.78, MUSTARD], [0.78, ORANGE], [0.84, ORANGE], [0.84, ROSE], [0.9, ROSE], [0.9, BROWN], [1, BROWN]),
      slots: [
        g.slot(0.18, 0.45, 0.52, 0.47, { ...ARCH, ...vin }),
        g.slot(0.88, 0.07, 0.42, 0.34, { ...round(200), ...vin }, 5),
        g.slot(1.36, 0.46, 0.4, 0.4, { ...ARCH, ...vin }),
        g.square(1.62, 0.2, 0.3, { ...ELLIPSE, ...vin }),
        g.slot(1.8, 0.56, 0.5, 0.32, { ...round(40), ...vin }, -4),
        g.slot(2.48, 0.1, 0.44, 0.42, { mask: { kind: 'blob', seed: 4 }, ...vin }),
        g.slot(2.86, 0.52, 0.46, 0.38, { ...ARCH, ...vin }, 3),
        g.slot(3.5, 0.1, 0.42, 0.34, { ...round(40), ...vin }, -3),
        g.slot(3.84, 0.5, 0.5, 0.4, { ...round(200), ...vin }, 4),
        g.slot(4.42, 0.12, 0.46, 0.34, { ...ARCH, ...vin }),
      ],
      underlay: [circle(g, 0.6, 0.3, 0.5, MUSTARD), circle(g, 2.2, 0.06, 0.5, ROSE), circle(g, 4.0, 0.08, 0.36, ORANGE), circle(g, 5.2, 0.3, 0.6, MUSTARD)],
      decorations: [
        type(g, 'Far Out\nFriday', 0.07, 0.04, 0.9, { fontFamily: 'Abril Fatface', fontSize: 212, color: BROWN, lineHeight: 0.98, shadow: { color: ORANGE, blur: 0, offsetX: 7, offsetY: 7 } }),
        type(g, 'DOORS 8PM · [THE BASEMENT]', 0.08, 0.37, 0.58, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: CREAM, letterSpacing: 3, align: 'center', pill: { color: BROWN, padding: 14 } }),
        type(g, 'groove is\nmandatory', 1.38, 0.05, 0.5, { fontFamily: 'Permanent Marker', fontSize: 56, color: ROSE, lineHeight: 1.05 }),
        type(g, 'flares: optional\nvibes: immaculate', 2.36, 0.555, 0.5, { fontFamily: 'Caveat', fontSize: 48, fontWeight: 700, color: BROWN, lineHeight: 1.0 }),
        type(g, 'peace, love &\none more song', 3.0, 0.3, 0.5, { fontFamily: 'Abril Fatface', fontSize: 56, color: BROWN, lineHeight: 1.05 }),
        type(g, 'Stay\nGroovy', 5.08, 0.05, 0.86, { fontFamily: 'Abril Fatface', fontSize: 220, color: BROWN, lineHeight: 0.98, shadow: { color: ORANGE, blur: 0, offsetX: 7, offsetY: 7 } }),
        type(g, 'see you on the floor, [FRI 18.07]', 5.1, 0.44, 0.8, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: ROSE }),
        type(g, 'SWIPE →', 0.78, 0.925, 0.13, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: BROWN, align: 'center', pill: { color: CREAM, padding: 14 } }),
        g.sticker('retro-sunburst', 0.7, 0.42, 0.22, 0, ORANGE),
        g.sticker('retro-daisy', 1.2, 0.84, 0.18, 10),
        g.sticker('retro-rainbow-wave', 1.96, 0.4, 0.26, -6),
        g.sticker('retro-smiley-melt', 4.08, 0.12, 0.2, 8),
        g.sticker('retro-lava-lamp', 4.18, 0.62, 0.24, -6),
        g.sticker('retro-vinyl', 4.84, 0.6, 0.3, 12),
        g.sticker('retro-flower-power', 5.5, 0.62, 0.22, -10),
        g.sticker('retro-rainbow', 5.12, 0.6, 0.3, 0),
      ],
    }),
  )
})()

const afterHours = (() => {
  const PINK = '#FF2BD6'
  const CYAN = '#00E5FF'
  const neon = (c: string) => ({ color: c, blur: 34, offsetX: 0, offsetY: 0 })
  const tube = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 36, offsetY: 0 }, filter: 'noir' as const })
  return idea(
    ['concert/453.jpg', 'new-year/274.jpg', 'party/395.jpg', 'party/351.jpg', 'concert/452.jpg'],
    { id: 'party-after-hours', name: 'After hours', tags: ['party', 'neon'], slots: 5, slides: 3 },
    (g) => ({
      background: texture('bokeh', ['#07021A', '#160532', '#FF2BD6', '#00E5FF'], 9),
      slots: [
        g.slot(0.14, 0.44, 0.6, 0.48, tube(CYAN), -2),
        g.slot(0.8, 0.1, 0.48, 0.32, tube(PINK), 3),
        g.slot(1.4, 0.36, 0.48, 0.44, tube(CYAN), -2),
        g.slot(1.82, 0.66, 0.5, 0.26, tube(PINK), 3),
        g.slot(2.42, 0.48, 0.44, 0.34, tube(CYAN), -3),
      ],
      decorations: [
        type(g, 'AFTER\nHOURS', 0.08, 0.04, 0.84, { fontFamily: 'Bebas Neue', fontSize: 260, color: 'rgba(0,0,0,0)', lineHeight: 0.86, letterSpacing: 6, stroke: { color: PINK, width: 7 }, shadow: neon(PINK) }),
        type(g, 'open late', 0.4, 0.33, 0.5, { fontFamily: 'Dancing Script', fontSize: 80, fontWeight: 700, color: CYAN, shadow: neon(CYAN) }),
        type(g, 'the good part starts at 2am', 1.04, 0.885, 0.42, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: 'rgba(255,43,214,0.85)', padding: 14 } }),
        type(g, 'no one\nchecked\nthe time', 1.42, 0.07, 0.54, { fontFamily: 'Bebas Neue', fontSize: 100, color: '#ffffff', lineHeight: 0.92, letterSpacing: 3, shadow: neon(CYAN) }),
        type(g, 'LAST\nCALL.', 2.08, 0.04, 0.86, { fontFamily: 'Bebas Neue', fontSize: 240, color: 'rgba(0,0,0,0)', lineHeight: 0.86, letterSpacing: 6, stroke: { color: CYAN, width: 7 }, shadow: neon(CYAN) }),
        type(g, 'til next time, [NIGHT OWLS]', 2.1, 0.37, 0.86, { fontFamily: 'Dancing Script', fontSize: 56, fontWeight: 700, color: PINK, shadow: neon(PINK) }),
        type(g, 'SWIPE →', 0.82, 0.93, 0.12, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#07021A', align: 'center', pill: { color: CYAN, padding: 12 } }),
        g.sticker('ph-moon-stars', 0.78, 0.36, 0.12, -10, CYAN),
        g.sticker('ph-martini', 1.78, 0.14, 0.12, 10, PINK),
        g.sticker('ph-lightning', 2.78, 0.3, 0.12, 12, '#FFE14D'),
      ],
    }),
  )
})()

const weekend = (() => {
  const INK = '#101010'
  const FLAME = '#FF4F1F'
  const vivid = { filter: 'vivid' as const }
  const card = { frame: 'card' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
  const dot = { ...ELLIPSE, shadow: SOFT_SHADOW, ...vivid }
  const letter = (g: Grid, ch: string, x: number) => type(g, ch, x, 0.25, 1, { fontFamily: 'Anton', fontSize: 600, color: INK, align: 'center', lineHeight: 1.0, shadow: { color: FLAME, blur: 0, offsetX: 16, offsetY: 16 } })
  const tag = (g: Grid, text: string, x: number, y: number, w: number) => type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INK, padding: 16 } })
  return idea(
    ['party/395.jpg', 'party/407.jpg', 'concert/452.jpg', 'new-year/660.jpg', 'party/223.jpg', 'friends/390.jpg', 'concert/158.jpg', 'party/548.jpg', 'new-year/959.jpg', 'summer/646.jpg', 'party/56.jpg', 'concert/836.jpg'],
    { id: 'party-weekend-was-loud', name: 'Weekend was loud', tags: ['party', 'big type'], slots: 12, slides: 7 },
    (g) => ({
      background: gradient(0, [0, '#D7FF3B'], [0.5, '#8AF7A0'], [1, '#3BE3FF']),
      slots: [
        g.slot(0.1, 0.5, 0.56, 0.42, card, -3),
        g.slot(0.74, 0.05, 0.52, 0.26, card, 5),
        g.slot(1.12, 0.74, 0.34, 0.2, card, -4),
        g.slot(1.64, 0.71, 0.62, 0.25, card, -3),
        g.square(2.2, 0.04, 0.26, dot),
        g.slot(2.66, 0.05, 0.56, 0.26, card, 4),
        g.slot(3.12, 0.74, 0.34, 0.2, card, 5),
        g.slot(3.62, 0.71, 0.62, 0.25, card, -3),
        g.square(4.22, 0.04, 0.26, dot),
        g.slot(4.66, 0.05, 0.56, 0.26, card, 3),
        g.slot(5.12, 0.74, 0.34, 0.2, card, -5),
        g.slot(5.64, 0.66, 0.62, 0.28, card, -3),
      ],
      decorations: [
        type(g, 'THIS\nWEEKEND\nWAS…', 0.08, 0.04, 0.84, { fontFamily: 'Anton', fontSize: 170, color: INK, lineHeight: 0.92 }),
        type(g, 'FRI → SUN · [ALL OF US]', 0.08, 0.425, 0.4, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: FLAME, padding: 14 } }),
        letter(g, 'L', 1),
        letter(g, 'O', 2),
        letter(g, 'U', 3),
        letter(g, 'D', 4),
        letter(g, '!', 5),
        tag(g, 'ears still ringing', 1.83, 0.42, 0.34),
        tag(g, 'zero chill', 2.89, 0.56, 0.22),
        tag(g, 'bass in our bones', 3.83, 0.42, 0.34),
        tag(g, 'best kind of chaos', 4.82, 0.56, 0.36),
        type(g, 'BACK TO\nREALITY:\nMONDAY', 6.08, 0.05, 0.86, { fontFamily: 'Anton', fontSize: 170, color: INK, lineHeight: 0.92, shadow: { color: FLAME, blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'same time next weekend?', 6.1, 0.44, 0.8, { fontFamily: 'Permanent Marker', fontSize: 52, color: INK }),
        type(g, 'SWIPE →', 0.8, 0.94, 0.13, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INK, padding: 12 } }),
        g.sticker('fl-1f50a', 1.1, 0.46, 0.16, -10),
        g.sticker('fl-1f525', 4.12, 0.5, 0.14, 8),
        g.sticker('scribbles-emphasis-lines', 5.6, 0.3, 0.2, 20, FLAME),
        g.sticker('fl-1f973', 6.66, 0.56, 0.2, 10),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [houseParty, confettiCannon, mirrorball, rooftop, barTab, farOut, afterHours, weekend]
