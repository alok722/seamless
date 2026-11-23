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
  ['summer/64.jpg', 'summer/824.jpg', 'summer/372.jpg', 'food/1080.jpg', 'vacation/645.jpg'],
  designed({ id: 'summer-popsicle-blocks', name: 'Popsicle blocks', tags: ['summer', 'bold'], slots: 5, slides: 4 }, (g) => {
    const deep = '#073B4C'
    const cream = '#FFF8F0'
    const v = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: cream, shadow: { color: 'rgba(7,59,76,0.4)', blur: 0, offsetY: 12 }, ...v }
    const fat = { color: cream, align: 'left' as const, lineHeight: 0.92, stroke: { color: deep, width: 4 }, shadow: { color: deep, blur: 0, offsetX: 9, offsetY: 9 } }
    return {
      background: gradient(0, [0, '#FF6F59'], [0.19, '#FF6F59'], [0.21, '#FFD166'], [0.465, '#FFD166'], [0.485, '#06D6A0'], [0.765, '#06D6A0'], [0.785, '#118AB2'], [1, '#118AB2']),
      slots: [
        g.slot(0.07, 0.33, 1.0, 0.6, card, -2),
        g.slot(1.14, 0.05, 0.74, 0.62, { mask: { kind: 'arch' }, shadow: { color: 'rgba(7,59,76,0.4)', blur: 0, offsetY: 12 }, ...v }),
        g.slot(1.72, 0.5, 0.92, 0.44, card, 2),
        g.slot(2.08, 0.05, 0.64, 0.42, { mask: { kind: 'blob', seed: 3 }, ...v }),
        g.slot(2.74, 0.06, 0.86, 0.48, card, -3),
      ],
      decorations: [
        g.text('headline', 'SUMMER\nMODE ON', 0.08, 0.04, 0.9, { fontSize: 190, ...fat }),
        g.text('caption', 'swipe →', 0.72, 0.9, 0.24, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: cream, pill: { color: deep, padding: 14 } }),
        g.text('handwritten', 'pool → nap\n→ repeat', 1.12, 0.72, 0.58, { fontFamily: 'Pacifico', fontSize: 62, color: deep, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'STAY\nSALTY', 3.1, 0.58, 0.86, { fontSize: 230, ...fat }),
        g.text('caption', 'JUNE–AUG 2026 · NO NOTES', 3.12, 0.92, 0.8, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: cream, align: 'left', letterSpacing: 3 }),
        g.sticker('fl-1f366', 0.76, 0.12, 0.24, -10),
        g.sticker('retro-flower-power', 1.6, 0.6, 0.14, 12),
        g.sticker('retro-smiley', 2.56, 0.38, 0.15, -8),
        g.sticker('fl-1f576-fe0f', 2.42, 0.88, 0.14, 8),
        g.sticker('fl-1f31e', 3.62, 0.42, 0.24, 10),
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
    const olive = '#4F6B53'
    const warm = { filter: 'warm' as const }
    const serif = { fontFamily: 'Playfair Display', uppercase: false, shadow: null, align: 'left' as const }
    const label = { fontFamily: 'Montserrat', fontWeight: 700 as const, letterSpacing: 5, align: 'left' as const }
    const scallops = Array.from({ length: 41 }, (_, i) => circle(g, i * 0.1 - 0.05, 0.84, 0.1, blue))
    return {
      background: texture('linen', [linen, '#EFE5D0'], 5),
      underlay: [circle(g, 0.56, 0.17, 0.4, lemon), g.shape('rect', 0, 0.88, 4, 0.12, blue), ...scallops],
      slots: [
        g.slot(0.07, 0.25, 0.84, 0.66, { mask: { kind: 'arch' }, ...warm }),
        g.slot(0.86, 0.05, 0.96, 0.5, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }, -2),
        g.slot(1.62, 0.42, 0.92, 0.5, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }, 2),
        g.slot(2.5, 0.05, 0.64, 0.62, { frame: 'line', borderColor: blue, ...warm }),
        g.slot(3.28, 0.28, 0.64, 0.56, { frame: 'print', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...warm }, 3),
      ],
      decorations: [
        g.text('headline', 'Long Days,\nLate Lunches', 0.07, 0.04, 0.72, { ...serif, fontWeight: 700, italic: true, fontSize: 92, color: blue, lineHeight: 1.05 }),
        g.text('caption', 'SWIPE FOR DESSERT →', 0.46, 0.93, 0.5, { ...label, fontSize: 22, letterSpacing: 3, color: linen, align: 'right' }),
        g.text('caption', '“the olives were the\nmain character”', 1.04, 0.62, 0.56, { ...serif, italic: true, fontSize: 42, color: blue, lineHeight: 1.2 }),
        g.text('headline', 'Summer, you\nwere perfect.', 3.22, 0.05, 0.74, { ...serif, fontWeight: 700, italic: true, fontSize: 96, color: blue, lineHeight: 1.02 }),
        g.text('caption', 'see you next lunch', 3.1, 0.93, 0.8, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 44, color: linen, align: 'left' }),
        g.sticker('fl-1f34b', 0.74, 0.76, 0.14, -12),
        g.sticker('fl-1fad2', 1.36, 0.76, 0.1, 10),
        g.sticker('ph-leaf', 3.06, 0.7, 0.1, 30, olive),
        g.sticker('fl-1f34b', 3.82, 0.78, 0.12, 16),
      ],
    }
  }),
)

const stickerBook = idea(
  ['summer/778.jpg', 'summer/824.jpg', 'summer/372.jpg', 'summer/646.jpg', 'summer/643.jpg', 'vacation/449.jpg'],
  designed({ id: 'summer-sticker-book', name: 'Sticker book', tags: ['summer', 'scrapbook'], slots: 6, slides: 5 }, (g) => {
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
        g.slot(0.07, 0.3, 0.92, 0.62, pola, -3),
        g.slot(0.92, 0.11, 0.72, 0.5, pola, 5),
        g.slot(1.5, 0.5, 0.9, 0.44, tornS(12), -4),
        g.square(2.3, 0.09, 0.64, { mask: { kind: 'heart' }, ...vin }),
        g.slot(2.8, 0.47, 0.84, 0.48, pola, 5),
        g.slot(3.62, 0.1, 0.96, 0.46, tornS(9), 3),
      ],
      decorations: [
        g.text('handwritten', "summer '26", 0.05, 0.085, 0.92, { fontFamily: 'Pacifico', fontSize: 170, color: red, lineHeight: 1.1, stroke: { color: cream, width: 8 }, shadow: { color: orange, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'SWIPE →', 0.62, 0.92, 0.26, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: cream, pill: { color: blue, padding: 14 } }),
        marker('tan lines\nloading...', 1.04, 0.66, 0.46, orange, 56),
        marker('sunscreen? never\nheard of her', 1.68, 0.14, 0.6, blue, 52),
        marker('best. summer.\never.', 2.96, 0.12, 0.62, red, 64),
        g.text('handwritten', 'see ya,\nsummer', 4.08, 0.58, 0.88, { fontFamily: 'Pacifico', fontSize: 150, color: red, lineHeight: 1.1, stroke: { color: cream, width: 6 }, shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.tape(1.28, 0.1, -6),
        g.tape(4.1, 0.09, 4),
        g.sticker('retro-daisy', 0.84, 0.28, 0.14, 10),
        g.sticker('fl-1f349', 0.02, 0.84, 0.14, -10),
        g.sticker('fl-1f576-fe0f', 2.5, 0.84, 0.14, 8),
        g.sticker('washi-stripe-candy', 3.02, 0.4, 0.2, 8),
        g.sticker('retro-cherry', 4.78, 0.5, 0.14, 10),
      ],
    }
  }),
)

const nightSwim = idea(
  ['friends/469.jpg', 'summer/845.jpg', 'friends/390.jpg', 'summer/900.jpg'],
  designed({ id: 'summer-night-swim', name: 'Night swim', tags: ['summer', 'neon'], slots: 4, slides: 3 }, (g) => {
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
        g.slot(0.08, 0.29, 0.9, 0.63, frame(aqua), -2),
        g.slot(0.98, 0.07, 0.78, 0.5, frame(coral), 4),
        g.slot(1.56, 0.52, 0.8, 0.42, frame(lime), 3),
        g.slot(2.36, 0.33, 0.58, 0.6, frame(aqua), -3),
      ],
      decorations: [
        g.text('caption', '11:47PM · WATER 24°C', 0.08, 0.035, 0.7, { ...mono, fontSize: 26, color: aqua, letterSpacing: 3 }),
        g.text('date', 'NIGHT SWIM', 0.06, 0.07, 0.9, { fontSize: 210, color: lime, align: 'left', letterSpacing: 6, lineHeight: 0.9, shadow: glow('rgba(198,255,61,0.7)') }),
        g.text('caption', 'DIVE IN →', 0.72, 0.9, 0.22, { ...mono, fontSize: 26, color: deep, align: 'center', pill: { color: lime, padding: 14 } }),
        g.text('handwritten', 'the pool was\nofficially closed.\n(we did not care)', 1.06, 0.64, 0.48, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: coral, align: 'left', lineHeight: 1.0, shadow: glow('rgba(255,90,122,0.6)') }),
        g.text('date', 'SAME TIME\nTOMORROW?', 2.08, 0.05, 0.86, { fontSize: 150, color: aqua, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: glow('rgba(61,245,255,0.7)') }),
        g.sticker('fl-1f319', 0.82, 0.2, 0.14, -12),
        g.sticker('ph-person-simple-swim', 1.86, 0.4, 0.12, 0, lime),
        g.sticker('fl-1f30a', 2.24, 0.82, 0.16, 6),
        g.sticker('twinkle', 1.92, 0.04, 0.06, 0, aqua),
        g.sticker('sparkle', 2.9, 0.28, 0.06, 0, coral),
      ],
    }
  }),
)

const cloudNine = idea(
  ['summer/778.jpg', 'summer/824.jpg', 'summer/777.jpg', 'vacation/640.jpg', 'summer/517.jpg', 'vacation/645.jpg'],
  designed({ id: 'summer-cloud-nine', name: 'Cloud nine', tags: ['summer', 'sky'], slots: 6, slides: 5 }, (g) => {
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
        g.slot(0.07, 0.23, 0.9, 0.69, pola, -3),
        g.slot(0.92, 0.07, 0.78, 0.52, { mask: { kind: 'blob', seed: 2 }, shadow: SOFT_SHADOW, ...film }),
        g.slot(1.6, 0.44, 0.86, 0.5, pola, 3),
        g.slot(2.5, 0.07, 0.84, 0.52, inst, -4),
        g.slot(3.3, 0.45, 0.8, 0.5, { mask: { kind: 'blob', seed: 6 }, shadow: SOFT_SHADOW, ...film }),
        g.slot(4.3, 0.06, 0.62, 0.46, pola, 4),
      ],
      decorations: [
        g.text('caption', 'cloud nine', 0.07, 0.05, 0.9, { ...pop, fontSize: 150 }),
        g.tape(0.5, 0.225, -8),
        g.sticker('arrow-curve', 0.8, 0.9, 0.14, 20, white),
        note('head in the clouds,\nfeet in the pool', 1.04, 0.66, 0.6, 62),
        g.text('caption', 'UV INDEX:\nUNBOTHERED', 1.82, 0.1, 0.62, { ...pop, fontSize: 68 }),
        g.tape(2.9, 0.065, 6),
        note('zero clouds\n(we checked)', 2.56, 0.66, 0.5, 70),
        g.tape(4.6, 0.055, -6),
        g.text('caption', 'same sky,\nnext year', 4.1, 0.56, 0.88, { ...pop, fontSize: 130 }),
        pill('JULY 2026 · SOMEWHERE SUNNY', 4.12, 0.84, 0.68, 24),
        g.sticker('fl-2600-fe0f', 3.92, 0.04, 0.24, 10),
        g.sticker('plane', 2.36, 0.62, 0.12, -8),
        g.sticker('fl-1f324-fe0f', 0.85, 0.05, 0.14, 0),
      ],
    }
  }),
)

const itemised = idea(
  ['summer/64.jpg', 'food/1080.jpg', 'vacation/449.jpg', 'summer/372.jpg', 'vacation/640.jpg', 'summer/778.jpg'],
  designed({ id: 'summer-itemised', name: 'Summer, itemised', tags: ['summer', 'receipt'], slots: 6, slides: 6 }, (g) => {
    const ink = '#1A1A1A'
    const paper = '#FFFDF8'
    const pink = '#E0137A'
    const film = { filter: 'film' as const }
    const print = { frame: 'print' as const, borderColor: paper, shadow: { color: 'rgba(60,0,30,0.35)', blur: 18, offsetY: 10 }, ...film }
    const mono = { fontFamily: 'Space Mono', fontWeight: 700 as const, color: ink, align: 'left' as const }
    const tally = 'RECEIPT NO. 0726 · ICE CREAM x23 · SUNBURN x3 · FRECKLES x41 · BEACH DAYS x38 · PLANS MADE x0 · PLANS KEPT x0 · SUNSETS x52 · SANDALS LOST x2 · LATE NIGHTS x∞ · VOICE NOTES x204 · REGRETS x0 · NO REFUNDS · NO RETURNS'
    const bars = [3, 1, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 4]
    let bx = 5.1
    const barcode = bars.map((b, i) => {
      const r = g.shape('rect', bx, 0.635, b * 0.005, 0.05, i % 2 ? 'rgba(0,0,0,0)' : ink)
      bx += b * 0.005
      return r
    })
    return {
      background: gradient(0, [0, '#FF4FA3'], [0.55, '#FF7A59'], [1, '#FF9F1C']),
      underlay: [g.shape('torn-strip', -0.02, 0.8, 6.04, 0.17, paper)],
      slots: [
        g.slot(0.07, 0.17, 0.9, 0.6, print, 2),
        g.slot(1.08, 0.04, 0.96, 0.54, print, -3),
        g.slot(1.92, 0.27, 0.96, 0.5, print, 3),
        g.slot(2.94, 0.04, 0.96, 0.54, print, 2),
        g.slot(3.88, 0.27, 0.96, 0.5, print, -3),
        g.slot(4.9, 0.04, 0.96, 0.44, print, 3),
      ],
      decorations: [
        g.text('headline', 'SUMMER, ITEMISED.', 0.06, 0.035, 0.9, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 110, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'SWIPE FOR TOTAL →', 0.56, 0.7, 0.38, { ...mono, fontSize: 22, color: paper, align: 'center', pill: { color: pink, padding: 12 } }),
        g.text('caption', tally, 0.08, 0.86, 5.86, { ...mono, fontSize: 46 }),
        g.text('caption', 'PRICELESS', 5.08, 0.505, 0.6, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 110, color: ink, align: 'left', lineHeight: 1.0 }),
        rotate(g.text('handwritten', 'worth it', 5.5, 0.615, 0.36, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: ink, align: 'left' }), -8),
        ...barcode,
        g.text('headline', 'SEE YOU NEXT JUNE', 5.08, 0.705, 0.86, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 72, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('scribbles-underline', 5.06, 0.435, 0.46, 0, paper),
        g.sticker('scraps-binder-clip', 1.5, 0.01, 0.1, 8),
        g.sticker('scraps-binder-clip', 3.36, 0.01, 0.1, -6),
        g.sticker('fl-1f366', 1.2, 0.62, 0.14, 10),
        g.sticker('fl-1fa74', 3.08, 0.62, 0.13, 14),
        g.sticker('fl-1f60e', 4.1, 0.08, 0.14, 8),
      ],
    }
  }),
)

const sorbetSeason = idea(
  ['summer/646.jpg', 'food/493.jpg', 'food/1080.jpg', 'summer/64.jpg', 'summer/824.jpg', 'summer/517.jpg'],
  designed({ id: 'summer-sorbet-season', name: 'Sorbet season', tags: ['summer', 'pastel'], slots: 6, slides: 4 }, (g) => {
    const plum = '#3B2A4D'
    const fade = { filter: 'fade' as const, shadow: { color: 'rgba(59,42,77,0.22)', blur: 26, offsetY: 10 } }
    const script = (t: string, x: number, y: number, w: number, size: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: size, color: plum, align: 'left', lineHeight: 0.98 })
    const pill = (t: string, x: number, y: number, w: number, color: string) => g.text('caption', t, x, y, w, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color, letterSpacing: 2, pill: { color: plum, padding: 14 } })
    return {
      background: texture('watercolor', ['#FFE3D3', '#E5D9FF', '#D4F5E6', '#FFF6C9'], 8),
      slots: [
        g.slot(0.07, 0.2, 0.82, 0.74, { mask: { kind: 'arch' }, ...fade }),
        g.square(0.86, 0.05, 0.64, { mask: { kind: 'ellipse' }, ...fade }),
        g.square(1.56, 0.4, 0.72, { mask: { kind: 'heart' }, ...fade }),
        g.slot(2.3, 0.05, 0.82, 0.5, { cornerRadius: 48, ...fade }, 3),
        g.square(2.42, 0.58, 0.5, { mask: { kind: 'ellipse' }, ...fade }),
        g.slot(3.2, 0.36, 0.72, 0.58, { mask: { kind: 'arch' }, ...fade }),
      ],
      decorations: [
        script('sorbet season', 0.07, 0.04, 0.9, 150),
        pill('swipe →', 0.62, 0.9, 0.24, '#C8F5DE'),
        script('brain freeze,\nzero regrets', 1.06, 0.63, 0.5, 66),
        pill('MINT CHIP > EVERYTHING', 1.06, 0.82, 0.46, '#C8F5DE'),
        script('until next\nscoop', 3.2, 0.04, 0.76, 120),
        pill('SEE YOU IN THE FREEZER AISLE', 3.2, 0.265, 0.5, '#FFF1A8'),
        g.sticker('fl-1f366', 0.74, 0.78, 0.16, 10),
        g.sticker('fl-1f353', 1.46, 0.46, 0.11, -14),
        g.sticker('fl-1f368', 2.98, 0.66, 0.14, 8),
        g.sticker('fl-1f367', 3.82, 0.82, 0.14, -8),
        g.sticker('heart', 2.2, 0.3, 0.08, 12, '#FF9EC7'),
      ],
    }
  }),
)

const zesty = idea(
  ['summer/777.jpg', 'summer/517.jpg', 'summer/372.jpg', 'summer/64.jpg', 'vacation/215.jpg', 'summer/646.jpg'],
  designed({ id: 'summer-stay-zesty', name: 'Stay zesty', tags: ['summer', 'monochrome'], slots: 6, slides: 5 }, (g) => {
    const ink = '#111111'
    const lemon = '#FFE03A'
    const bw = { filter: 'bw' as const }
    const anton = { color: ink, align: 'left' as const, lineHeight: 0.95, shadow: null }
    const label = { fontFamily: 'Inter', fontWeight: 700 as const, color: ink, align: 'left' as const, letterSpacing: 5 }
    return {
      background: texture('concrete', ['#F2F0EB', '#E2DFD8'], 4),
      underlay: [g.shape('rect', 0.7, 0, 0.84, 0.66, lemon), g.shape('rect', 2.3, 0.4, 0.9, 0.6, lemon), g.shape('rect', 4.24, 0, 0.76, 1, lemon)],
      slots: [
        g.slot(0.07, 0.3, 0.96, 0.62, bw),
        g.slot(1.06, 0.06, 0.8, 0.52, bw),
        g.slot(1.7, 0.46, 0.92, 0.48, bw),
        g.slot(2.62, 0.06, 0.86, 0.5, bw),
        g.slot(3.56, 0.4, 0.82, 0.54, bw),
        g.slot(4.22, 0.06, 0.7, 0.42, bw),
      ],
      decorations: [
        g.text('headline', 'WHEN LIFE GIVES\nYOU JULY.', 0.07, 0.05, 0.9, { fontSize: 136, ...anton }),
        g.text('caption', 'SWIPE →', 0.7, 0.9, 0.22, { ...label, fontSize: 24, letterSpacing: 3, color: lemon, align: 'center', pill: { color: ink, padding: 14 } }),
        g.text('caption', 'make lemonade.', 1.08, 0.66, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 60, color: ink, align: 'left' }),
        g.text('headline', 'SQUEEZE\nTHE DAY', 2.7, 0.62, 0.8, { fontSize: 140, ...anton }),
        g.text('headline', 'STAY\nZESTY.', 4.44, 0.53, 0.54, { fontSize: 190, ...anton }),
        g.text('caption', 'SUMMER 2026 · ZEST REGARDS', 4.44, 0.86, 0.5, { ...label, fontSize: 16, letterSpacing: 3 }),
        g.sticker('fl-1f34b', 1.74, 0.02, 0.2, -12),
        g.sticker('fl-1f34b', 3.52, 0.2, 0.14, 18),
        g.sticker('scribbles-asterisk', 0.92, 0.2, 0.08, 0, ink),
        g.sticker('scribbles-asterisk', 4.88, 0.46, 0.08, 0, ink),
      ],
    }
  }),
)

const loveLetter = idea(
  ['summer/778.jpg', 'summer/824.jpg', 'summer/64.jpg', 'vacation/449.jpg', 'summer/372.jpg', 'food/1080.jpg', 'summer/646.jpg', 'summer/643.jpg'],
  designed({ id: 'summer-love-letter', name: 'Love letter to summer', tags: ['summer', 'big type'], slots: 8, slides: 7 }, (g) => {
    const ink = '#2A1B3D'
    const v = { filter: 'vivid' as const }
    const pola = { frame: 'polaroid' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...v }
    const letters: [string, string][] = [['S', '#FF5A5F'], ['U', '#FFB400'], ['M', '#00A8A8'], ['M', '#7B5CFF'], ['E', '#FF4FA3'], ['R', '#2BB673']]
    const abril = { fontFamily: 'Abril Fatface', uppercase: false, shadow: null }
    return {
      background: texture('terrazzo', ['#FFF6E9', '#FF6B6B', '#FFC93C', '#4ECDC4', '#7B5CFF'], 7),
      underlay: letters.map(([l, c], i) => g.text('headline', l, i + 0.5, i % 2 ? 0.53 : 0.02, 1, { ...abril, fontSize: 600, color: c, lineHeight: 1, shadow: { color: ink, blur: 0, offsetX: 12, offsetY: 12 } })),
      slots: [
        g.slot(0.06, 0.25, 0.78, 0.7, pola, -3),
        g.slot(1.18, 0.05, 0.64, 0.7, card, 3),
        g.slot(2.18, 0.2, 0.58, 0.76, pola, -3),
        g.slot(3.25, 0.04, 0.7, 0.44, card, 3),
        g.slot(3.05, 0.53, 0.7, 0.43, card, -2),
        g.slot(4.25, 0.06, 0.56, 0.86, pola, 2),
        g.slot(5.2, 0.05, 0.6, 0.8, card, -3),
        g.slot(6.22, 0.34, 0.7, 0.6, pola, 3),
      ],
      decorations: [
        g.text('headline', 'a love letter\nto...', 0.07, 0.04, 0.78, { ...abril, fontSize: 124, color: ink, align: 'left', lineHeight: 0.98 }),
        g.text('caption', 'keep swiping →', 0.5, 0.92, 0.36, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.text('headline', 'see you\nnext June.', 6.22, 0.05, 0.7, { ...abril, fontSize: 116, color: ink, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'xo, us', 6.66, 0.22, 0.3, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 72, color: '#FF4FA3', align: 'left' }),
        g.sticker('fl-1f31e', 0.66, 0.2, 0.14, 8),
        g.sticker('fl-1f349', 1.3, 0.8, 0.13, -10),
        g.sticker('fl-1f576-fe0f', 2.26, 0.06, 0.12, 6),
        g.sticker('fl-1f30a', 4.06, 0.3, 0.13, 8),
        g.sticker('fl-1f366', 5.3, 0.84, 0.12, -6),
        g.sticker('heart', 6.84, 0.86, 0.1, 10, '#FF4FA3'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [popsicleBlocks, longLunch, stickerBook, nightSwim, cloudNine, itemised, sorbetSeason, zesty, loveLetter]
