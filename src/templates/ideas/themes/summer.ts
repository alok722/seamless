import { readingOrder } from '../../../model/geometry'
import { designed, gradient, sky, SOFT_SHADOW, texture, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (photos: string[], d: DesignedTemplate): Idea => {
  const slots = d.build(d.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i }))
  return { occasion: 'summer', ...d, samples: readingOrder(slots).map((s) => photos[s.i]) }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const popsicleBlocks = idea(
  ['summer/64.jpg', 'summer/824.jpg', 'summer/372.jpg', 'food/1080.jpg', 'summer/517.jpg', 'vacation/645.jpg'],
  designed({ id: 'summer-popsicle-blocks', name: 'Popsicle blocks', tags: ['summer', 'bold'], slots: 6, slides: 4 }, (g) => {
    const deep = '#073B4C'
    const cream = '#FFF8F0'
    const v = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: cream, shadow: { color: 'rgba(7,59,76,0.4)', blur: 0, offsetY: 12 }, ...v }
    const fat = { color: cream, align: 'left' as const, lineHeight: 0.92, stroke: { color: deep, width: 4 }, shadow: { color: deep, blur: 0, offsetX: 9, offsetY: 9 } }
    return {
      background: gradient(0, [0, '#FF6F59'], [0.19, '#FF6F59'], [0.21, '#FFD166'], [0.465, '#FFD166'], [0.485, '#06D6A0'], [0.765, '#06D6A0'], [0.785, '#118AB2'], [1, '#118AB2']),
      slots: [
        g.slot(0.08, 0.6, 0.56, 0.32, card, -3),
        g.slot(0.72, 0.06, 0.62, 0.56, { mask: { kind: 'arch' }, shadow: { color: 'rgba(7,59,76,0.4)', blur: 0, offsetY: 12 }, ...v }),
        g.slot(1.7, 0.5, 0.76, 0.42, card, 2),
        g.slot(2.08, 0.08, 0.5, 0.38, { mask: { kind: 'blob', seed: 3 }, ...v }),
        g.slot(2.54, 0.54, 0.38, 0.34, { mask: { kind: 'blob', seed: 8 }, ...v }),
        g.slot(2.84, 0.1, 0.52, 0.36, card, -3),
      ],
      decorations: [
        g.text('headline', 'SUMMER\nMODE\nON', 0.08, 0.05, 0.9, { fontSize: 230, ...fat }),
        g.text('caption', 'swipe →', 0.7, 0.9, 0.24, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: cream, pill: { color: deep, padding: 14 } }),
        g.text('handwritten', 'pool → nap\n→ repeat', 1.42, 0.08, 0.56, { fontFamily: 'Pacifico', fontSize: 66, color: deep, align: 'left', lineHeight: 1.3 }),
        g.text('caption', 'DAILY SCHEDULE, JULY', 1.44, 0.33, 0.5, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: deep, align: 'left', letterSpacing: 4 }),
        g.text('headline', 'STAY\nSALTY', 3.1, 0.5, 0.86, { fontSize: 250, ...fat }),
        g.text('caption', 'JUNE–AUG 2026 · NO NOTES', 3.12, 0.9, 0.8, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: cream, align: 'left', letterSpacing: 3 }),
        g.sticker('fl-1f366', 1.08, 0.6, 0.3, -10),
        g.sticker('retro-flower-power', 1.48, 0.42, 0.14, 12),
        g.sticker('retro-smiley', 2.06, 0.38, 0.16, -8),
        g.sticker('fl-1f576-fe0f', 2.26, 0.88, 0.14, 8),
        g.sticker('fl-1f31e', 3.5, 0.1, 0.3, 10),
        g.sticker('palm', 0.56, 0.47, 0.16, -6),
        g.sticker('twinkle', 2.96, 0.5, 0.08, 0, cream),
        g.sticker('twinkle', 0.66, 0.03, 0.07, 0, cream),
        g.sticker('arrow-curve', 1.68, 0.2, 0.12, 30, deep),
      ],
    }
  }),
)

const longLunch = idea(
  ['summer/517.jpg', 'food/292.jpg', 'vacation/397.jpg', 'food/835.jpg', 'vacation/947.jpg'],
  designed({ id: 'summer-long-lunch', name: 'Long lunch', tags: ['summer', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const blue = '#1E4D8C'
    const lemon = '#F4C430'
    const linen = '#FBF6EC'
    const ink = '#2B2B2B'
    const olive = '#4F6B53'
    const warm = { filter: 'warm' as const }
    const serif = { fontFamily: 'Playfair Display', uppercase: false, shadow: null, align: 'left' as const }
    const label = { fontFamily: 'Montserrat', fontWeight: 700 as const, letterSpacing: 5, align: 'left' as const }
    const scallops = Array.from({ length: 41 }, (_, i) => circle(g, i * 0.1 - 0.05, 0.84, 0.1, blue))
    return {
      background: texture('linen', [linen, '#EFE5D0'], 5),
      underlay: [circle(g, 0.6, 0.3, 0.38, lemon), g.shape('rect', 0, 0.88, 4, 0.12, blue), ...scallops],
      slots: [
        g.slot(0.08, 0.36, 0.46, 0.44, { mask: { kind: 'arch' }, ...warm }),
        g.slot(0.82, 0.32, 0.66, 0.44, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }),
        g.slot(1.7, 0.07, 0.7, 0.42, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }),
        g.slot(2.5, 0.14, 0.42, 0.5, { frame: 'line', borderColor: blue, ...warm }),
        g.slot(3.5, 0.44, 0.42, 0.34, { frame: 'print', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }, 3),
      ],
      decorations: [
        g.text('headline', 'Long Days,\nLate Lunches', 0.08, 0.07, 0.9, { ...serif, fontWeight: 700, italic: true, fontSize: 104, color: blue, lineHeight: 1.05 }),
        g.text('caption', 'A SUMMER MENU IN FOUR COURSES', 0.09, 0.255, 0.86, { ...label, fontSize: 20, color: olive }),
        g.text('caption', 'SWIPE FOR DESSERT →', 0.46, 0.925, 0.5, { ...label, fontSize: 22, letterSpacing: 3, color: linen, align: 'right' }),
        g.text('handwritten', 'nowhere to be', 1.54, 0.55, 0.5, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 76, color: ink, align: 'left' }),
        g.text('caption', 'TABLE FOR TWO · 2PM', 1.56, 0.645, 0.44, { ...label, fontSize: 20, color: olive }),
        g.text('caption', '“the olives were the\nmain character”', 2.08, 0.69, 0.56, { ...serif, italic: true, fontSize: 42, color: blue, lineHeight: 1.2 }),
        g.text('headline', 'Summer,\nyou were\nperfect.', 3.08, 0.07, 0.86, { ...serif, fontWeight: 700, italic: true, fontSize: 116, color: blue, lineHeight: 1.02 }),
        g.text('caption', 'AUGUST · PUGLIA', 3.1, 0.48, 0.4, { ...label, fontSize: 20, color: olive }),
        g.text('caption', 'see you next lunch', 3.1, 0.925, 0.8, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 44, color: linen, align: 'left' }),
        g.sticker('fl-1f34b', 0.4, 0.74, 0.14, -12),
        g.sticker('fl-1fad2', 1.84, 0.7, 0.1, 10),
        g.sticker('ph-leaf', 2.86, 0.6, 0.1, 30, olive),
        g.sticker('fl-1f34b', 3.24, 0.62, 0.1, 16),
        g.sticker('ph-sun', 3.8, 0.3, 0.12, 0, lemon),
      ],
    }
  }),
)

const stickerBook = idea(
  ['summer/778.jpg', 'summer/777.jpg', 'summer/824.jpg', 'food/1080.jpg', 'summer/372.jpg', 'summer/646.jpg', 'summer/643.jpg', 'summer/64.jpg', 'vacation/449.jpg', 'summer/517.jpg'],
  designed({ id: 'summer-sticker-book', name: 'Sticker book', tags: ['summer', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const red = '#F94144'
    const orange = '#F9844A'
    const blue = '#277DA1'
    const cream = '#FFF1D6'
    const vin = { filter: 'vintage' as const }
    const pola = { frame: 'polaroid' as const, borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...vin }
    const tornS = (seed: number) => ({ mask: { kind: 'torn' as const, seed, edges: ['top' as const, 'right' as const, 'bottom' as const, 'left' as const] }, shadow: SOFT_SHADOW, ...vin })
    const checks = Array.from({ length: 100 }, (_, i) => g.shape('rect', (i % 50) * 0.1 + (i < 50 ? 0 : 0.05), i < 50 ? 0 : 0.04, 0.05, 0.04, orange))
    const marker = (t: string, x: number, y: number, w: number, color: string, size = 50) => g.text('handwritten', t, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color, align: 'left', lineHeight: 1.1 })
    return {
      background: texture('paper', [cream, '#F6E2BC'], 6),
      underlay: [...checks, g.shape('rect', 0, 0.08, 5, 0.006, red)],
      slots: [
        g.slot(0.14, 0.47, 0.58, 0.42, pola, -3),
        g.slot(0.82, 0.56, 0.4, 0.34, pola, 6),
        g.slot(1.28, 0.14, 0.34, 0.3, { frame: 'instant', borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...vin }, 4),
        g.slot(1.32, 0.58, 0.36, 0.3, tornS(12), -5),
        g.slot(1.72, 0.12, 0.56, 0.34, tornS(4), -4),
        g.square(2.3, 0.46, 0.42, { mask: { kind: 'heart' }, ...vin }),
        g.slot(2.78, 0.54, 0.44, 0.36, pola, 5),
        g.slot(3.3, 0.5, 0.36, 0.38, { frame: 'instant', borderColor: '#FFFDF6', shadow: SOFT_SHADOW, ...vin }, -3),
        g.slot(3.74, 0.12, 0.54, 0.34, tornS(9), 3),
        g.slot(4.4, 0.12, 0.48, 0.36, pola, 4),
      ],
      decorations: [
        g.text('handwritten', "summer\n'26", 0.04, 0.06, 0.92, { fontFamily: 'Pacifico', fontSize: 250, color: red, lineHeight: 0.92, stroke: { color: cream, width: 8 }, shadow: { color: orange, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'SWIPE →', 0.5, 0.915, 0.26, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: cream, pill: { color: blue, padding: 14 } }),
        g.sticker('retro-daisy', 0.62, 0.43, 0.14, 10),
        g.sticker('retro-flower-power', 1.56, 0.5, 0.12, -12),
        marker('tan lines\nloading...', 1.06, 0.45, 0.5, orange, 58),
        g.sticker('retro-daisy', 2.18, 0.1, 0.12, -8),
        marker('sunscreen? never\nheard of her', 2.32, 0.15, 0.66, blue, 60),
        g.sticker('retro-flower-power', 3.1, 0.5, 0.12, 14),
        marker('best. summer.\never.', 3.08, 0.14, 0.62, red, 68),
        g.sticker('retro-daisy', 4.18, 0.08, 0.12, 6),
        g.text('handwritten', 'see ya,\nsummer', 4.08, 0.54, 0.88, { fontFamily: 'Pacifico', fontSize: 170, color: red, lineHeight: 1.1, stroke: { color: cream, width: 6 }, shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('retro-cherry', 4.78, 0.44, 0.14, 10),
        g.sticker('fl-1f349', 0.06, 0.86, 0.14, -10),
        g.sticker('fl-1f576-fe0f', 2.08, 0.84, 0.14, 8),
        g.sticker('retro-smiley', 3.66, 0.84, 0.14, -10),
        g.sticker('washi-stripe-candy', 0.86, 0.53, 0.2, -10),
        g.sticker('washi-stripe-candy', 2.88, 0.51, 0.2, 8),
        g.sticker('washi-stripe-candy', 4.5, 0.09, 0.2, -6),
      ],
    }
  }),
)

const nightSwim = idea(
  ['friends/469.jpg', 'summer/845.jpg', 'friends/390.jpg', 'summer/900.jpg', 'summer/643.jpg'],
  designed({ id: 'summer-night-swim', name: 'Night swim', tags: ['summer', 'neon'], slots: 5, slides: 3 }, (g) => {
    const deep = '#021A1E'
    const lime = '#C6FF3D'
    const aqua = '#3DF5FF'
    const coral = '#FF5A7A'
    const cool = { filter: 'cool' as const }
    const glow = (c: string) => ({ color: c, blur: 30, offsetX: 0, offsetY: 0 })
    const frame = (c: string) => ({ frame: 'keyline' as const, borderColor: c, cornerRadius: 28, shadow: { color: c, blur: 26, offsetY: 0 }, ...cool })
    const mono = { fontFamily: 'Space Mono', fontWeight: 700 as const, align: 'left' as const }
    return {
      background: texture('bokeh', [deep, '#06343B', '#0E6E73', aqua], 3),
      slots: [
        g.slot(0.1, 0.5, 0.62, 0.42, frame(aqua), -2),
        g.slot(0.78, 0.08, 0.5, 0.38, frame(coral), 4),
        g.slot(1.1, 0.54, 0.46, 0.38, frame(lime), 3),
        g.slot(1.7, 0.46, 0.66, 0.46, frame(aqua), -3),
        g.slot(2.5, 0.56, 0.42, 0.34, frame(coral), 3),
      ],
      decorations: [
        g.text('caption', '11:47PM · WATER 24°C', 0.08, 0.05, 0.7, { ...mono, fontSize: 26, color: aqua, letterSpacing: 3 }),
        g.text('date', 'NIGHT\nSWIM', 0.06, 0.08, 0.8, { fontSize: 300, color: lime, align: 'left', letterSpacing: 6, lineHeight: 0.86, shadow: glow('rgba(198,255,61,0.7)') }),
        g.text('caption', 'DIVE IN →', 0.74, 0.92, 0.22, { ...mono, fontSize: 26, color: deep, align: 'center', pill: { color: lime, padding: 14 } }),
        g.text('handwritten', 'the pool was\nofficially closed', 1.34, 0.1, 0.62, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 80, color: coral, align: 'left', lineHeight: 1.0, shadow: glow('rgba(255,90,122,0.6)') }),
        g.text('caption', '(we did not care)', 1.36, 0.33, 0.56, { ...mono, fontSize: 24, color: aqua }),
        g.text('date', 'SAME TIME\nTOMORROW?', 2.08, 0.07, 0.86, { fontSize: 170, color: aqua, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: glow('rgba(61,245,255,0.7)') }),
        g.text('caption', 'BRING TOWELS · BRING SNACKS', 2.1, 0.39, 0.84, { ...mono, fontSize: 24, color: lime, letterSpacing: 2 }),
        g.sticker('fl-1f319', 0.8, 0.5, 0.14, -12),
        g.sticker('ph-person-simple-swim', 1.68, 0.36, 0.12, 0, lime),
        g.sticker('fl-1f30a', 2.12, 0.78, 0.16, 6),
        g.sticker('twinkle', 0.72, 0.04, 0.07, 0, lime),
        g.sticker('twinkle', 1.94, 0.06, 0.06, 0, aqua),
        g.sticker('twinkle', 2.86, 0.48, 0.06, 0, coral),
        g.sticker('sparkle', 1.04, 0.47, 0.05, 0, aqua),
      ],
    }
  }),
)

const cloudNine = idea(
  ['summer/778.jpg', 'summer/646.jpg', 'summer/824.jpg', 'vacation/640.jpg', 'summer/777.jpg', 'summer/372.jpg', 'summer/517.jpg', 'vacation/645.jpg'],
  designed({ id: 'summer-cloud-nine', name: 'Cloud nine', tags: ['summer', 'sky'], slots: 8, slides: 5 }, (g) => {
    const white = '#FFFFFF'
    const blue = '#1F5FCC'
    const film = { filter: 'film' as const }
    const pola = { frame: 'polaroid' as const, borderColor: white, shadow: SOFT_SHADOW, ...film }
    const inst = { frame: 'instant' as const, borderColor: white, shadow: SOFT_SHADOW, ...film }
    const soft = { color: 'rgba(16,52,120,0.45)', blur: 18, offsetX: 0, offsetY: 6 }
    const pop = { fontFamily: 'Poppins', fontWeight: 700 as const, color: white, align: 'left' as const, lineHeight: 0.98, shadow: soft }
    const pill = (t: string, x: number, y: number, w: number, size = 22) => g.text('caption', t, x, y, w, { fontFamily: 'Poppins', fontSize: size, fontWeight: 700, color: blue, letterSpacing: 3, pill: { color: white, padding: 12 } })
    const note = (t: string, x: number, y: number, w: number, size = 70) => g.text('handwritten', t, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: size, color: white, align: 'left', lineHeight: 1.0, shadow: soft })
    return {
      background: sky('qwantani_noon_puresky', 0, 0),
      slots: [
        g.slot(0.14, 0.5, 0.52, 0.42, pola, -4),
        g.slot(0.8, 0.56, 0.4, 0.36, inst, 6),
        g.slot(1.3, 0.08, 0.5, 0.42, { mask: { kind: 'blob', seed: 2 }, shadow: SOFT_SHADOW, ...film }),
        g.slot(1.86, 0.12, 0.4, 0.4, pola, -5),
        g.slot(2.32, 0.42, 0.5, 0.44, pola, 3),
        g.slot(2.86, 0.58, 0.36, 0.32, inst, -6),
        g.slot(3.34, 0.42, 0.46, 0.4, { mask: { kind: 'blob', seed: 6 }, shadow: SOFT_SHADOW, ...film }),
        g.slot(3.78, 0.08, 0.46, 0.4, pola, 4),
      ],
      decorations: [
        g.text('caption', 'cloud\nnine', 0.07, 0.05, 0.9, { ...pop, fontSize: 230 }),
        pill('A SUMMER WITH ZERO PLANS', 0.08, 0.41, 0.6, 26),
        g.tape(0.4, 0.5, -8),
        g.tape(0.98, 0.56, 10),
        g.sticker('arrow-curve', 0.72, 0.42, 0.14, 20, white),
        note('head in the clouds,\nfeet in the pool', 1.24, 0.58, 0.66),
        g.tape(2.06, 0.12, 6),
        g.text('caption', 'UV INDEX:\nUNBOTHERED', 2.32, 0.1, 0.66, { ...pop, fontSize: 72 }),
        g.tape(3.02, 0.58, -12),
        note('zero clouds\n(we checked)', 3.26, 0.14, 0.5, 76),
        g.tape(4.0, 0.08, -6),
        g.text('caption', 'same sky,\nnext year', 4.08, 0.52, 0.88, { ...pop, fontSize: 140 }),
        pill('JULY 2026 · SOMEWHERE SUNNY', 4.1, 0.8, 0.7, 26),
        g.sticker('fl-2600-fe0f', 4.5, 0.12, 0.3, 10),
        g.sticker('plane', 2.8, 0.3, 0.12, -8),
        g.sticker('scribbles-dashed-arrow', 1.94, 0.6, 0.2, -6, white),
        g.sticker('fl-1f324-fe0f', 0.6, 0.27, 0.15, 0),
        g.sticker('sparkle', 3.9, 0.56, 0.07, 0, white),
      ],
    }
  }),
)

const itemised = idea(
  ['summer/64.jpg', 'food/1080.jpg', 'summer/824.jpg', 'vacation/449.jpg', 'summer/372.jpg', 'summer/517.jpg', 'vacation/640.jpg', 'summer/643.jpg', 'summer/778.jpg'],
  designed({ id: 'summer-itemised', name: 'Summer, itemised', tags: ['summer', 'receipt'], slots: 9, slides: 6 }, (g) => {
    const ink = '#1A1A1A'
    const paper = '#FFFDF8'
    const pink = '#E0137A'
    const film = { filter: 'film' as const }
    const print = { frame: 'print' as const, borderColor: paper, shadow: { color: 'rgba(60,0,30,0.35)', blur: 18, offsetY: 10 }, ...film }
    const mono = { fontFamily: 'Space Mono', fontWeight: 700 as const, color: ink, align: 'left' as const }
    const lines = (t: string, x: number, y = 0.39) => g.text('caption', t, x, y, 0.88, { ...mono, fontSize: 42, lineHeight: 1.6 })
    const bars = [3, 1, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 4]
    let bx = 5.1
    const barcode = bars.map((b, i) => {
      const r = g.shape('rect', bx, 0.565, b * 0.005, 0.07, i % 2 ? paper : ink)
      bx += b * 0.005
      return r
    })
    return {
      background: gradient(0, [0, '#FF4FA3'], [0.55, '#FF7A59'], [1, '#FF9F1C']),
      underlay: [g.shape('torn-strip', -0.02, 0.29, 6.04, 0.44, paper)],
      slots: [
        g.slot(0.46, 0.62, 0.48, 0.34, print, 4),
        g.slot(0.82, 0.03, 0.44, 0.31, print, -3),
        g.slot(1.18, 0.65, 0.44, 0.3, print, 3),
        g.slot(1.76, 0.04, 0.48, 0.3, print, 3),
        g.slot(2.78, 0.64, 0.46, 0.32, print, -3),
        g.slot(3.8, 0.03, 0.42, 0.32, print, 4),
        g.slot(3.34, 0.66, 0.38, 0.3, print, 2),
        g.slot(4.76, 0.62, 0.48, 0.34, print, -3),
        g.slot(5.52, 0.04, 0.4, 0.3, print, 3),
      ],
      decorations: [
        g.text('headline', 'SUMMER,\nITEMISED.', 0.06, 0.03, 0.8, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 146, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        lines('RECEIPT NO. 0726\nSTORE: THE BEACH\nCASHIER: THE SUN', 0.08),
        g.text('caption', 'SWIPE FOR TOTAL →', 0.06, 0.92, 0.38, { ...mono, fontSize: 22, color: paper, align: 'center', pill: { color: ink, padding: 12 } }),
        lines('ICE CREAM ......x23\nSUNBURN ........x3\nFRECKLES .......x41', 1.08),
        lines('BEACH DAYS .....x38\nPLANS MADE .....x0\nPLANS KEPT .....x0', 2.08),
        lines('MOSQUITO BITES .x17\nSUNSETS ........x52\nSANDALS LOST ...x2', 3.08),
        lines('LATE NIGHTS ....x∞\nVOICE NOTES ....x204\nREGRETS ........x0', 4.08),
        g.text('caption', 'TOTAL', 5.1, 0.34, 0.3, { ...mono, fontSize: 36 }),
        g.text('caption', 'PRICELESS', 5.1, 0.395, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 96, color: pink, align: 'left', lineHeight: 1.0 }),
        ...barcode,
        g.text('caption', 'NO REFUNDS · NO RETURNS', 5.1, 0.655, 0.84, { ...mono, fontSize: 20 }),
        g.text('headline', 'SEE YOU\nNEXT JUNE', 5.3, 0.76, 0.66, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 92, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        rotate(g.text('handwritten', 'worth it', 5.58, 0.33, 0.36, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: pink, align: 'left' }), -8),
        g.sticker('scribbles-underline', 5.08, 0.34, 0.4, 0, pink),
        g.sticker('scraps-binder-clip', 1.0, 0.02, 0.1, 8),
        g.sticker('scraps-binder-clip', 3.96, 0.02, 0.1, -6),
        g.sticker('scraps-paper-clip', 0.84, 0.6, 0.1, 20, ink),
        g.sticker('fl-1f366', 1.78, 0.36, 0.13, 10),
        g.sticker('fl-1f9f4', 2.8, 0.38, 0.12, -10),
        g.sticker('fl-1fa74', 3.78, 0.5, 0.11, 14),
        g.sticker('fl-1f60e', 0.66, 0.36, 0.12, 8),
      ],
    }
  }),
)

const sorbetSeason = idea(
  ['summer/646.jpg', 'food/493.jpg', 'summer/64.jpg', 'food/1080.jpg', 'summer/824.jpg', 'summer/517.jpg', 'summer/778.jpg'],
  designed({ id: 'summer-sorbet-season', name: 'Sorbet season', tags: ['summer', 'pastel'], slots: 7, slides: 4 }, (g) => {
    const plum = '#3B2A4D'
    const fade = { filter: 'fade' as const, shadow: { color: 'rgba(59,42,77,0.22)', blur: 26, offsetY: 10 } }
    const script = (t: string, x: number, y: number, w: number, size: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: size, color: plum, align: 'left', lineHeight: 0.98 })
    const pill = (t: string, x: number, y: number, w: number, color: string) => g.text('caption', t, x, y, w, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color, letterSpacing: 2, pill: { color: plum, padding: 14 } })
    return {
      background: texture('watercolor', ['#FFE3D3', '#E5D9FF', '#D4F5E6', '#FFF6C9'], 8),
      slots: [
        g.slot(0.1, 0.46, 0.5, 0.46, { mask: { kind: 'arch' }, ...fade }),
        g.square(0.72, 0.1, 0.5, { mask: { kind: 'ellipse' }, ...fade }),
        g.slot(1.1, 0.58, 0.46, 0.34, { cornerRadius: 48, ...fade }, -3),
        g.square(1.7, 0.5, 0.56, { mask: { kind: 'heart' }, ...fade }),
        g.slot(2.32, 0.52, 0.44, 0.38, { cornerRadius: 48, ...fade }, 3),
        g.slot(2.8, 0.08, 0.44, 0.46, { mask: { kind: 'arch' }, ...fade }),
        g.square(3.42, 0.52, 0.4, { mask: { kind: 'ellipse' }, ...fade }),
      ],
      decorations: [
        script('sorbet\nseason', 0.07, 0.05, 0.9, 210),
        pill('SCOOPS OF JULY · VOL. 3', 0.08, 0.37, 0.5, '#FFD6E8'),
        pill('swipe →', 0.66, 0.91, 0.24, '#C8F5DE'),
        script('brain freeze,\nzero regrets', 1.3, 0.14, 0.66, 74),
        pill('MINT CHIP > EVERYTHING', 1.32, 0.34, 0.5, '#C8F5DE'),
        script('three scoops,\nminimum', 2.28, 0.14, 0.5, 64),
        script('until next\nscoop', 3.3, 0.1, 0.66, 140),
        pill('SEE YOU IN THE FREEZER AISLE', 3.26, 0.9, 0.7, '#FFF1A8'),
        g.sticker('fl-1f366', 0.6, 0.62, 0.16, 10),
        g.sticker('fl-1f353', 1.58, 0.5, 0.11, -14),
        g.sticker('fl-1f368', 2.2, 0.36, 0.14, 8),
        g.sticker('fl-1f367', 3.78, 0.4, 0.14, -8),
        g.sticker('heart', 1.02, 0.5, 0.08, -10, '#FF9EC7'),
        g.sticker('heart', 2.64, 0.46, 0.06, 12, '#B9A6FF'),
        g.sticker('sparkles', 0.9, 0.02, 0.1, 0),
        g.sticker('twinkle', 3.2, 0.62, 0.07, 0, plum),
        g.sticker('bubbles-pastel-cloud', 1.94, 0.18, 0.18, -6),
      ],
    }
  }),
)

const zesty = idea(
  ['summer/777.jpg', 'summer/517.jpg', 'summer/372.jpg', 'food/835.jpg', 'summer/64.jpg', 'summer/824.jpg', 'vacation/215.jpg', 'summer/646.jpg'],
  designed({ id: 'summer-stay-zesty', name: 'Stay zesty', tags: ['summer', 'monochrome'], slots: 8, slides: 5 }, (g) => {
    const ink = '#111111'
    const lemon = '#FFE03A'
    const bw = { filter: 'bw' as const }
    const anton = { color: ink, align: 'left' as const, lineHeight: 0.95, shadow: null }
    const label = { fontFamily: 'Inter', fontWeight: 700 as const, color: ink, align: 'left' as const, letterSpacing: 5 }
    return {
      background: texture('concrete', ['#F2F0EB', '#E2DFD8'], 4),
      underlay: [g.shape('rect', 0.66, 0, 0.76, 0.62, lemon), g.shape('rect', 2.3, 0.38, 0.82, 0.62, lemon), g.shape('rect', 4.2, 0, 0.8, 1, lemon)],
      slots: [
        g.slot(0.08, 0.5, 0.56, 0.42, bw),
        g.slot(1.1, 0.1, 0.48, 0.4, bw),
        g.slot(1.72, 0.58, 0.62, 0.34, bw),
        g.slot(2.46, 0.08, 0.38, 0.26, bw),
        g.slot(2.42, 0.48, 0.44, 0.42, bw),
        g.slot(3.2, 0.1, 0.38, 0.34, bw),
        g.slot(3.66, 0.06, 0.62, 0.4, bw),
        g.slot(4.42, 0.06, 0.5, 0.36, bw),
      ],
      decorations: [
        g.text('headline', 'WHEN LIFE\nGIVES YOU\nJULY.', 0.07, 0.06, 0.9, { fontSize: 170, ...anton }),
        g.text('caption', 'SWIPE →', 0.7, 0.9, 0.22, { ...label, fontSize: 24, letterSpacing: 3, color: lemon, align: 'center', pill: { color: ink, padding: 14 } }),
        g.text('caption', 'make lemonade.', 1.1, 0.66, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 64, color: ink, align: 'left' }),
        g.text('caption', 'FIG. A — LEMONS, PROBABLY', 1.72, 0.52, 0.62, { ...label, fontSize: 18 }),
        g.text('caption', 'NO. 02', 2.46, 0.36, 0.3, { ...label, fontSize: 18 }),
        g.text('headline', 'SQUEEZE\nTHE DAY', 3.16, 0.56, 0.86, { fontSize: 150, ...anton }),
        g.text('caption', 'sweet, sour, mostly sunny', 3.18, 0.86, 0.8, { fontFamily: 'Lora', italic: true, fontSize: 40, color: ink, align: 'left' }),
        g.text('headline', 'STAY\nZESTY.', 4.28, 0.48, 0.7, { fontSize: 220, ...anton }),
        g.text('caption', 'SUMMER 2026 · ZEST REGARDS', 4.3, 0.86, 0.66, { ...label, fontSize: 18 }),
        g.sticker('fl-1f34b', 1.86, 0.14, 0.3, -12),
        g.sticker('fl-1f34b', 3.0, 0.88, 0.12, 18),
        g.sticker('scribbles-asterisk', 0.66, 0.44, 0.08, 0, ink),
        g.sticker('scribbles-asterisk', 4.88, 0.44, 0.08, 0, ink),
      ],
    }
  }),
)

const loveLetter = idea(
  ['summer/778.jpg', 'summer/824.jpg', 'summer/64.jpg', 'vacation/449.jpg', 'summer/372.jpg', 'food/1080.jpg', 'summer/646.jpg', 'summer/517.jpg', 'vacation/645.jpg', 'summer/845.jpg', 'summer/777.jpg', 'summer/643.jpg'],
  designed({ id: 'summer-love-letter', name: 'Love letter to summer', tags: ['summer', 'big type'], slots: 12, slides: 7 }, (g) => {
    const ink = '#2A1B3D'
    const v = { filter: 'vivid' as const }
    const pola = { frame: 'polaroid' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const letters: [string, string][] = [['S', '#FF5A5F'], ['U', '#FFB400'], ['M', '#00A8A8'], ['M', '#7B5CFF'], ['E', '#FF4FA3'], ['R', '#2BB673']]
    const abril = { fontFamily: 'Abril Fatface', uppercase: false, shadow: null }
    return {
      background: texture('terrazzo', ['#FFF6E9', '#FF6B6B', '#FFC93C', '#4ECDC4', '#7B5CFF'], 7),
      underlay: letters.map(([l, c], i) => g.text('headline', l, i + 0.5, 0.14, 1, { ...abril, fontSize: 600, color: c, lineHeight: 1, shadow: { color: ink, blur: 0, offsetX: 12, offsetY: 12 } })),
      slots: [
        g.slot(0.08, 0.59, 0.46, 0.34, pola, -4),
        g.slot(1.26, 0.04, 0.5, 0.34, card, 4),
        g.slot(1.32, 0.64, 0.38, 0.3, pola, -3),
        g.slot(2.3, 0.06, 0.4, 0.28, pola, -5),
        g.slot(2.26, 0.6, 0.52, 0.36, card, 3),
        g.slot(3.3, 0.04, 0.42, 0.36, card, -3),
        g.slot(3.32, 0.66, 0.36, 0.28, pola, 4),
        g.slot(4.26, 0.06, 0.5, 0.3, pola, 3),
        g.slot(4.3, 0.62, 0.42, 0.34, card, -4),
        g.slot(5.3, 0.04, 0.4, 0.34, card, 4),
        g.slot(5.28, 0.64, 0.46, 0.3, pola, -3),
        g.slot(6.48, 0.56, 0.42, 0.36, pola, 4),
      ],
      decorations: [
        g.text('headline', 'a love\nletter\nto...', 0.07, 0.05, 0.62, { ...abril, fontSize: 206, color: ink, align: 'left', lineHeight: 0.98 }),
        g.text('caption', 'JUNE · JULY · AUGUST', 0.08, 0.525, 0.6, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: ink, align: 'left', letterSpacing: 5 }),
        g.text('caption', 'keep swiping →', 0.6, 0.93, 0.36, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.text('headline', 'see you\nnext June.', 6.44, 0.08, 0.54, { ...abril, fontSize: 116, color: ink, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'xo, us', 6.46, 0.36, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 72, color: '#FF4FA3', align: 'left' }),
        g.sticker('fl-1f31e', 0.52, 0.42, 0.13, 8),
        g.sticker('fl-1f349', 1.74, 0.42, 0.13, -10),
        g.sticker('fl-1f576-fe0f', 2.7, 0.42, 0.12, 6),
        g.sticker('fl-1f366', 3.72, 0.44, 0.12, -6),
        g.sticker('fl-1f30a', 4.74, 0.44, 0.13, 8),
        g.sticker('fl-1f334', 5.72, 0.42, 0.13, -8),
        g.sticker('heart', 6.82, 0.44, 0.1, 10, '#FF4FA3'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [popsicleBlocks, longLunch, stickerBook, nightSwim, cloudNine, itemised, sorbetSeason, zesty, loveLetter]
