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
  const film = { frame: 'line' as const, borderColor: INK, filter: 'film' as const }
  const mono = (g: Grid, text: string, x: number, y: number, w: number, extra: Partial<TextStyle> = {}) =>
    type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: INK, letterSpacing: 2, ...extra })
  return idea(
    ['party/195.jpg', 'party/351.jpg', 'party/223.jpg', 'party/548.jpg', 'party/407.jpg'],
    { id: 'party-house-party-issue', name: 'The house party issue', tags: ['party', 'editorial'], slots: 5, slides: 5 },
    (g) => ({
      background: texture('paper', ['#F4EFE6', '#E8DFCF'], 11),
      slots: [
        g.slot(0.07, 0.35, 0.86, 0.6, { ...ARCH, ...film }),
        g.slot(1.06, 0.1, 1.7, 0.62, { frame: 'line', borderColor: INK, filter: 'bw' }),
        g.slot(2.84, 0.06, 0.8, 0.5, { ...PRINT, filter: 'film' }, -3),
        g.slot(3.36, 0.5, 0.8, 0.46, { ...PRINT, filter: 'film' }, 2),
        g.slot(4.4, 0.58, 0.56, 0.36, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, filter: 'film' }, 4),
      ],
      underlay: [rule(g, 0.06, 0.04, 4.88, INK, 3), rule(g, 0.06, 0.962, 4.88, TOMATO, 4)],
      decorations: [
        type(g, 'The House\nParty Issue', 0.08, 0.075, 0.88, { fontFamily: 'Playfair Display', fontSize: 148, fontWeight: 700, color: INK, lineHeight: 1.0 }),
        mono(g, 'TURN THE PAGE →', 0.64, 0.9, 0.26, { fontSize: 20, color: '#F4EFE6', align: 'center', pill: { color: TOMATO, padding: 14 } }),
        type(g, '“Who brought\nthe fog machine?”', 1.1, 0.76, 0.82, { fontFamily: 'Playfair Display', italic: true, fontSize: 62, color: INK, lineHeight: 1.1 }),
        type(g, '“one more song,”\nsaid everyone', 2.08, 0.77, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: TOMATO, lineHeight: 1.1 }),
        g.sticker('scraps-receipt', 2.62, 0.74, 0.2, -6),
        g.sticker('scribbles-swoosh-underline', 4.18, 0.09, 0.5, -4, TOMATO),
        type(g, 'Fin.', 4.22, 0.06, 0.7, { fontFamily: 'Playfair Display', italic: true, fontSize: 250, color: INK, lineHeight: 1.0 }),
        mono(g, 'HOSTED BY\n[MAYA & JO]\n\nDJ\nWHOEVER HAD THE AUX\n\nDRESS CODE\nIGNORED', 4.24, 0.35, 0.6, { fontSize: 26, lineHeight: 1.45, letterSpacing: 1 }),
        g.sticker('labels-postmark', 0.84, 0.5, 0.28, -8, TOMATO),
        g.sticker('ph-wine', 4.8, 0.4, 0.12, -8, TOMATO),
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
    ['party/395.jpg', 'new-year/660.jpg', 'party/56.jpg', 'concert/452.jpg', 'party/351.jpg', 'party/548.jpg', 'friends/390.jpg'],
    { id: 'party-confetti-cannon', name: 'Confetti cannon', tags: ['party', 'scrapbook'], slots: 7, slides: 5 },
    (g) => ({
      background: texture('watercolor', [CREAM, '#FFD23F', '#FF6B9A', '#3DDC97', '#8FB3FF'], 23),
      slots: [
        g.slot(0.07, 0.33, 0.84, 0.6, pol, 3),
        g.slot(0.98, 0.06, 0.64, 0.5, instant, -5),
        g.slot(1.5, 0.5, 0.8, 0.46, pol, -4),
        g.square(2.42, 0.04, 0.64, { ...HEART, shadow: SOFT_SHADOW, ...warm }),
        g.slot(2.66, 0.52, 0.76, 0.44, { ...torn(5), ...warm }, 5),
        g.slot(3.3, 0.08, 0.58, 0.56, instant, 4),
        g.slot(3.9, 0.36, 0.92, 0.56, { frame: 'corners', borderColor: INK, ...warm }, -3),
      ],
      underlay: [rotate(g.shape('paper', 1.02, 0.63, 0.44, 0.24, '#FF8FB3'), -7)],
      decorations: [
        rotate(type(g, 'Party Recap!', 0.08, 0.06, 0.9, { fontFamily: 'Pacifico', fontSize: 146, color: COBALT, lineHeight: 1.3, stroke: { color: CREAM, width: 6 }, shadow: { color: 'rgba(30,30,42,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        type(g, "[ZOE]'S FLAT · 12.07", 0.18, 0.245, 0.5, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: INK, align: 'center', pill: { color: '#FFD23F', padding: 16 } }),
        g.tape(0.46, 0.315, -4),
        rotate(type(g, "we said\n'one drink'", 1.04, 0.67, 0.4, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: INK, align: 'center', lineHeight: 1.0 }), -7),
        g.sticker('bubbles-classic', 1.66, 0.04, 0.28, 8),
        rotate(type(g, 'ICONIC', 1.7, 0.125, 0.22, { fontFamily: 'Poppins', fontSize: 40, fontWeight: 700, color: INK, align: 'center' }), 8),
        g.tape(1.9, 0.49, 12),
        rotate(type(g, 'the dance floor\n(aka the kitchen)', 2.02, 0.22, 0.38, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: INK, align: 'center', lineHeight: 1.0 }), -4),
        type(g, '10/10 would\nparty again', 4.08, 0.06, 0.86, { fontFamily: 'Pacifico', fontSize: 104, color: COBALT, lineHeight: 1.3, stroke: { color: CREAM, width: 5 } }),
        g.sticker('swipe-hint', 0.6, 0.88, 0.16, 0),
        g.sticker('confetti', 0.72, 0.02, 0.2, 8),
        g.sticker('confetti', 2.24, 0.82, 0.18, -12),
        g.sticker('balloon', 3.74, 0.6, 0.24, 8),
        g.sticker('retro-smiley', 4.72, 0.84, 0.14, -10),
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
    ['concert/158.jpg', 'concert/452.jpg', 'party/56.jpg', 'party/395.jpg', 'new-year/274.jpg', 'party/407.jpg'],
    { id: 'party-disco-nap-skipped', name: 'Disco nap skipped', tags: ['party', 'y2k'], slots: 6, slides: 4 },
    (g) => ({
      background: gradient(20, [0, '#E3E7F2'], [0.22, '#BEC6DE'], [0.4, '#F6D8FF'], [0.58, '#C4E6FF'], [0.78, '#E9ECF6'], [1, '#C9C2EE']),
      slots: [
        g.square(0.1, 0.3, 0.8, { ...ELLIPSE, shadow: SOFT_SHADOW, ...cool }),
        g.slot(0.92, 0.04, 0.68, 0.46, chrome, 4),
        g.slot(1.66, 0.08, 0.5, 0.4, chrome, -3),
        g.slot(1.2, 0.56, 1.0, 0.38, chrome, 3),
        g.slot(2.5, 0.06, 0.8, 0.52, chrome, -2),
        g.slot(3.34, 0.06, 0.62, 0.46, chrome, 3),
      ],
      underlay: [circle(g, 0.05, 0.26, 0.9, 'rgba(255,255,255,0.55)')],
      decorations: [
        type(g, 'DISCO NAP', 0.07, 0.035, 0.88, { ...headline, fontSize: 210 }),
        rotate(type(g, 'skipped.', 0.5, 0.18, 0.46, { fontFamily: 'Permanent Marker', fontSize: 92, color: MAGENTA }), -6),
        type(g, '★ FRI · 22:00 → SUNRISE ★', 1.0, 0.505, 0.46, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INDIGO, padding: 16 } }),
        type(g, 'the floor\nwas lava\n(lights)', 2.28, 0.62, 0.6, { fontFamily: 'Anton', fontSize: 112, color: INDIGO, lineHeight: 0.95, uppercase: true }),
        type(g, 'SEE YOU\nON THE\nFLOOR', 3.08, 0.56, 0.86, { ...headline, fontSize: 150, shadow: { color: '#00B7F0', blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'SWIPE ✦', 0.78, 0.92, 0.14, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: MAGENTA, padding: 14 } }),
        g.sticker('retro-disco-ball', 0.72, 0.28, 0.22, 10),
        g.sticker('retro-chrome-sparkle', 2.22, 0.06, 0.18, 0),
        g.sticker('retro-y2k-star', 0.04, 0.26, 0.1, -10),
        g.sticker('retro-orb', 3.84, 0.44, 0.14, 0),
        g.sticker('fl-1faa9', 2.76, 0.64, 0.18, -8),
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
    ['friends/390.jpg', 'party/395.jpg', 'summer/900.jpg', 'party/548.jpg'],
    { id: 'party-rooftop-szn', name: 'Rooftop szn', tags: ['party', 'sky'], slots: 4, slides: 3 },
    (g) => ({
      background: sky('belfast_sunset_puresky', 0.05),
      slots: [
        g.slot(0.1, 0.26, 0.8, 0.64, warm, -3),
        g.slot(0.92, 0.16, 0.66, 0.48, warm, 4),
        g.slot(1.46, 0.5, 0.76, 0.46, warm, -2),
        g.slot(2.28, 0.34, 0.66, 0.58, warm, 3),
      ],
      decorations: [
        type(g, 'Rooftop Szn', 0.07, 0.035, 0.9, { fontFamily: 'DM Serif Display', fontSize: 170, color: '#ffffff', lineHeight: 0.95, shadow: glow }),
        type(g, 'LEVEL 14 · SAT · 7:42 PM', 0.08, 0.175, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#ffffff', letterSpacing: 3, align: 'center', pill: { color: TANGERINE, padding: 16 } }),
        type(g, 'golden hour, then the good hour', 1.08, 0.05, 0.9, { fontFamily: 'Dancing Script', fontSize: 64, fontWeight: 700, color: '#ffffff', shadow: glow }),
        type(g, 'GUEST LIST: EVERYONE WE LIKE', 0.98, 0.72, 0.46, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 2, align: 'center', pill: { color: PLUM, padding: 14 } }),
        type(g, 'Same roof,\nnext Friday?', 2.08, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 130, color: '#ffffff', lineHeight: 0.98, shadow: glow }),
        type(g, 'swipe', 0.62, 0.92, 0.2, { fontFamily: 'Dancing Script', fontSize: 54, fontWeight: 700, color: '#ffffff', shadow: glow }),
        g.sticker('arrow-curve', 0.8, 0.86, 0.12, 10, '#ffffff'),
        g.sticker('fl-1f942', 0.74, 0.18, 0.14, 12),
        g.sticker('fl-1f378', 2.14, 0.84, 0.15, -10),
        g.sticker('twinkle', 1.9, 0.28, 0.07, 0, '#ffffff'),
        g.sticker('twinkle', 1.2, 0.86, 0.06, 0, '#ffffff'),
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
    ['party/395.jpg', 'party/407.jpg', 'party/351.jpg', 'concert/158.jpg', 'party/548.jpg'],
    { id: 'party-bar-tab', name: 'The bar tab', tags: ['party', 'receipt'], slots: 5, slides: 4 },
    (g) => ({
      background: texture('concrete', ['#1E4C52', '#153A3F', '#2C6A70'], 5),
      slots: [
        g.slot(0.06, 0.25, 0.74, 0.68, card, -3),
        g.slot(1.52, 0.06, 0.7, 0.44, card, 4),
        g.slot(1.5, 0.54, 1.1, 0.42, card, -2),
        g.slot(2.5, 0.06, 0.8, 0.52, card, 3),
        g.slot(3.08, 0.5, 0.86, 0.44, card, -3),
      ],
      underlay: [
        rotate(g.shape('torn-strip', 0.84, 0.05, 0.6, 0.88, PAPER), 2),
        rotate(g.shape('torn-strip', 3.38, 0.03, 0.56, 0.4, PAPER), -2),
      ],
      decorations: [
        type(g, 'THE BAR TAB', 0.07, 0.035, 0.8, { fontFamily: 'Bebas Neue', fontSize: 200, color: PAPER, lineHeight: 0.88, letterSpacing: 2 }),
        rotate(mono(g, '*** [THE LOCAL] ***\nSAT 23:58 · TAB: [ALEX]\n--------------------\n1x DANCE FLOOR 0.00\n3x "LAST" ROUND 0.00\n1x KARAOKE 0.00\n2x SECOND WIND 0.00\n--------------------', 0.9, 0.1, 0.52, { fontSize: 28, lineHeight: 1.42 }), 2),
        rotate(mono(g, 'TOTAL\nNO REGRETS', 0.9, 0.39, 0.52, { fontFamily: 'Bebas Neue', fontSize: 112, fontWeight: 400, lineHeight: 0.95, color: SIGNAL }), 2),
        rotate(mono(g, 'THANK YOU\nCOME AGAIN', 3.44, 0.065, 0.48, { fontFamily: 'Bebas Neue', fontSize: 100, fontWeight: 400, lineHeight: 0.9 }), -2),
        rotate(mono(g, 'SAME TABLE?\nNEXT SATURDAY.', 3.45, 0.21, 0.48, { fontSize: 26, color: SIGNAL }), -2),
        ...bars(g, 3.47, 0.315),
        mono(g, 'TAB →', 0.6, 0.93, 0.1, { color: INK, fontSize: 22, lineHeight: 1.2, align: 'center', pill: { color: PAPER, padding: 12 } }),
        g.sticker('fl-1f37b', 2.3, 0.38, 0.14, 10),
        g.sticker('ph-martini', 0.66, 0.2, 0.12, -10, SIGNAL),
        g.sticker('fl-1f3a4', 3.18, 0.46, 0.14, -6),
        g.sticker('scraps-coffee-ring', 1.02, 0.66, 0.2, 0, '#A67C52'),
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
    ['party/548.jpg', 'party/407.jpg', 'summer/778.jpg', 'party/195.jpg', 'concert/836.jpg', 'party/223.jpg', 'year-recap/401.jpg', 'friends/390.jpg'],
    { id: 'party-far-out-friday', name: 'Far out Friday', tags: ['party', 'retro'], slots: 8, slides: 6 },
    (g) => ({
      background: gradient(90, [0, CREAM], [0.72, CREAM], [0.72, MUSTARD], [0.78, MUSTARD], [0.78, ORANGE], [0.84, ORANGE], [0.84, ROSE], [0.9, ROSE], [0.9, BROWN], [1, BROWN]),
      slots: [
        g.slot(0.08, 0.35, 0.84, 0.61, { ...ARCH, ...vin }),
        g.slot(0.96, 0.06, 0.74, 0.46, { ...round(200), ...vin }, 5),
        g.slot(1.62, 0.46, 0.66, 0.5, { ...ARCH, ...vin }),
        g.slot(2.3, 0.06, 0.62, 0.58, { mask: { kind: 'blob', seed: 4 }, ...vin }),
        g.slot(2.84, 0.46, 0.7, 0.5, { ...ARCH, ...vin }, 3),
        g.slot(3.44, 0.06, 0.8, 0.48, { ...round(40), ...vin }, -3),
        g.slot(4.3, 0.46, 0.8, 0.48, { ...round(200), ...vin }, 4),
        g.slot(5.12, 0.44, 0.76, 0.52, { ...ARCH, ...vin }),
      ],
      underlay: [circle(g, 0.66, 0.02, 0.5, MUSTARD), circle(g, 1.82, 0.04, 0.44, ROSE), circle(g, 3.66, 0.58, 0.4, ORANGE), circle(g, 5.4, 0.0, 0.56, MUSTARD)],
      decorations: [
        type(g, 'Far Out\nFriday', 0.07, 0.04, 0.9, { fontFamily: 'Abril Fatface', fontSize: 170, color: BROWN, lineHeight: 0.98, shadow: { color: ORANGE, blur: 0, offsetX: 6, offsetY: 6 } }),
        type(g, 'DOORS 8PM · [THE BASEMENT]', 0.08, 0.295, 0.58, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: CREAM, letterSpacing: 3, align: 'center', pill: { color: BROWN, padding: 14 } }),
        type(g, 'groove is\nmandatory', 1.06, 0.58, 0.5, { fontFamily: 'Permanent Marker', fontSize: 56, color: ROSE, lineHeight: 1.05 }),
        type(g, 'flares: optional\nvibes: immaculate', 4.32, 0.12, 0.6, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: BROWN, lineHeight: 1.0 }),
        type(g, 'Stay\nGroovy', 5.08, 0.05, 0.86, { fontFamily: 'Abril Fatface', fontSize: 200, color: BROWN, lineHeight: 0.98, shadow: { color: ORANGE, blur: 0, offsetX: 7, offsetY: 7 } }),
        type(g, 'SWIPE →', 0.73, 0.92, 0.16, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: BROWN, align: 'center', pill: { color: CREAM, padding: 14 } }),
        g.sticker('retro-sunburst', 0.8, 0.16, 0.18, 0, ORANGE),
        g.sticker('retro-daisy', 1.2, 0.8, 0.16, 10),
        g.sticker('retro-rainbow-wave', 2.32, 0.68, 0.24, -6),
        g.sticker('retro-smiley-melt', 4.74, 0.26, 0.16, 8),
        g.sticker('retro-lava-lamp', 3.78, 0.62, 0.22, -6),
        g.sticker('retro-vinyl', 5.72, 0.34, 0.24, 12),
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
    ['concert/453.jpg', 'new-year/274.jpg', 'party/395.jpg', 'concert/452.jpg'],
    { id: 'party-after-hours', name: 'After hours', tags: ['party', 'neon'], slots: 4, slides: 3 },
    (g) => ({
      background: texture('bokeh', ['#07021A', '#160532', '#FF2BD6', '#00E5FF'], 9),
      slots: [
        g.slot(0.08, 0.28, 0.84, 0.63, tube(CYAN), -2),
        g.slot(0.96, 0.06, 0.7, 0.44, tube(PINK), 3),
        g.slot(1.4, 0.5, 0.84, 0.44, tube(CYAN), -2),
        g.slot(2.28, 0.42, 0.64, 0.52, tube(PINK), 3),
      ],
      decorations: [
        type(g, 'AFTER HOURS', 0.07, 0.035, 0.88, { fontFamily: 'Bebas Neue', fontSize: 210, color: 'rgba(0,0,0,0)', lineHeight: 0.86, letterSpacing: 6, stroke: { color: PINK, width: 6 }, shadow: neon(PINK) }),
        type(g, 'open late', 0.42, 0.175, 0.5, { fontFamily: 'Dancing Script', fontSize: 80, fontWeight: 700, color: CYAN, shadow: neon(CYAN) }),
        type(g, 'the good part starts at 2am', 0.98, 0.555, 0.4, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: 'rgba(255,43,214,0.85)', padding: 14 } }),
        type(g, 'no one\nchecked\nthe time', 1.72, 0.07, 0.3, { fontFamily: 'Bebas Neue', fontSize: 100, color: '#ffffff', lineHeight: 0.92, letterSpacing: 3, shadow: neon(CYAN) }),
        type(g, 'LAST\nCALL.', 2.3, 0.04, 0.66, { fontFamily: 'Bebas Neue', fontSize: 240, color: 'rgba(0,0,0,0)', lineHeight: 0.86, letterSpacing: 6, stroke: { color: CYAN, width: 7 }, shadow: neon(CYAN) }),
        type(g, 'SWIPE →', 0.8, 0.93, 0.12, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#07021A', align: 'center', pill: { color: CYAN, padding: 12 } }),
        g.sticker('ph-moon-stars', 0.8, 0.185, 0.11, -10, CYAN),
        g.sticker('ph-martini', 2.08, 0.34, 0.12, 10, PINK),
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
  const letter = (g: Grid, ch: string, x: number) => type(g, ch, x, 0.25, 1, { fontFamily: 'Anton', fontSize: 600, color: INK, align: 'center', lineHeight: 1.0, shadow: { color: FLAME, blur: 0, offsetX: 16, offsetY: 16 } })
  const tag = (g: Grid, text: string, x: number, y: number, w: number) => type(g, text, x, y, w, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INK, padding: 16 } })
  return idea(
    ['party/395.jpg', 'concert/452.jpg', 'party/548.jpg', 'new-year/660.jpg', 'concert/836.jpg', 'friends/390.jpg'],
    { id: 'party-weekend-was-loud', name: 'Weekend was loud', tags: ['party', 'big type'], slots: 6, slides: 7 },
    (g) => ({
      background: gradient(0, [0, '#D7FF3B'], [0.5, '#8AF7A0'], [1, '#3BE3FF']),
      slots: [
        g.slot(0.08, 0.34, 1.3, 0.62, card, -2),
        g.slot(1.6, 0.03, 0.84, 0.58, card, 3),
        g.slot(2.58, 0.39, 0.84, 0.58, card, -3),
        g.slot(3.58, 0.03, 0.84, 0.58, card, 2),
        g.slot(4.58, 0.39, 0.84, 0.58, card, -2),
        g.slot(5.6, 0.03, 1.32, 0.56, card, 2),
      ],
      decorations: [
        type(g, 'THIS WEEKEND\nWAS…', 0.08, 0.035, 0.86, { fontFamily: 'Anton', fontSize: 150, color: INK, lineHeight: 0.92 }),
        type(g, 'FRI → SUN · [ALL OF US]', 0.08, 0.255, 0.4, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: FLAME, padding: 14 } }),
        letter(g, 'L', 1),
        letter(g, 'O', 2),
        letter(g, 'U', 3),
        letter(g, 'D', 4),
        letter(g, '!', 5),
        tag(g, 'ears still ringing', 1.62, 0.82, 0.34),
        tag(g, 'best kind of chaos', 4.62, 0.12, 0.36),
        type(g, 'BACK TO\nREALITY:\nMONDAY', 6.08, 0.62, 0.86, { fontFamily: 'Anton', fontSize: 150, color: INK, lineHeight: 0.92, shadow: { color: FLAME, blur: 0, offsetX: 8, offsetY: 8 } }),
        type(g, 'SWIPE →', 0.76, 0.26, 0.15, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', align: 'center', pill: { color: INK, padding: 12 } }),
        g.sticker('fl-1f50a', 2.08, 0.74, 0.16, -10),
        g.sticker('fl-1f525', 3.72, 0.74, 0.14, 8),
        g.sticker('scribbles-emphasis-lines', 5.66, 0.66, 0.2, 20, FLAME),
        g.sticker('fl-1f973', 6.66, 0.74, 0.2, 10),
      ],
    }),
  )
})()

export const IDEAS: Idea[] = [houseParty, confettiCannon, mirrorball, rooftop, barTab, farOut, afterHours, weekend]
