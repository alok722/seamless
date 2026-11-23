import { readingOrder } from '../../../model/geometry'
import { blob, designed, gradient, sky, texture, ARCH, DEEP_SHADOW, ELLIPSE, HEART, POLAROID, SOFT_SHADOW, torn, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (bySlot: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'wedding', samples: order.map((o) => bySlot[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const rule = (g: Grid, x: number, y: number, w: number, color: string, width = 3) => g.shape('line', x, y, w, 0.01, 'none', 0, { stroke: { color, width } })

const chapelBells = idea(
  ['anniversary/129.jpg', 'valentines/815.jpg', 'anniversary/1012.jpg', 'party/407.jpg', 'party/56.jpg', 'party/548.jpg', 'valentines/696.jpg'],
  designed({ id: 'wedding-chapel-bells', name: 'Chapel bells', tags: ['wedding', 'bold'], slots: 7, slides: 5 }, (g) => {
    const warm = { filter: 'warm' as const }
    const card = { frame: 'card' as const, borderColor: '#F7EDE2', shadow: SOFT_SHADOW, ...warm }
    const arch = { ...ARCH, frame: 'keyline' as const, borderColor: '#F2CC8F', shadow: SOFT_SHADOW, ...warm }
    return {
      background: gradient(0, [0, '#0B5D4B'], [0.27, '#0B5D4B'], [0.27, '#F7EDE2'], [0.84, '#F7EDE2'], [0.84, '#0B5D4B'], [1, '#0B5D4B']),
      slots: [
        g.slot(0.1, 0.53, 0.46, 0.41, arch),
        g.slot(0.66, 0.58, 0.6, 0.36, card, 3),
        g.slot(1.5, 0.08, 0.9, 0.52, { frame: 'matte', ...warm }),
        g.slot(2.82, 0.55, 0.44, 0.36, card, -4),
        g.slot(3.14, 0.46, 0.38, 0.32, card, 5),
        g.slot(3.66, 0.06, 0.56, 0.36, card, 3),
        g.slot(4.5, 0.08, 0.4, 0.36, arch),
      ],
      underlay: [
        g.shape('rect', 2.7, 0.5, 0.68, 0.5, '#E07A5F'),
        circle(g, 2.44, 0.06, 0.42, '#F2CC8F'),
      ],
      decorations: [
        g.text('headline', 'JUST\nMARRIED', 0.08, 0.06, 0.86, { fontFamily: 'Abril Fatface', fontSize: 180, color: '#F7EDE2', align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('handwritten', 'Ava & Theo', 0.08, 0.34, 0.6, { fontFamily: 'Dancing Script', fontSize: 84, fontWeight: 700, color: '#F2CC8F', align: 'left' }),
        g.text('caption', '06 · 09 · 26', 0.09, 0.455, 0.5, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#F7EDE2', letterSpacing: 9, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.68, 0.48, 0.24, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#0B5D4B', letterSpacing: 3, pill: { color: '#F2CC8F', padding: 16 } }),
        g.text('handwritten', 'the vows got everyone', 1.48, 0.64, 0.94, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#B5502F', align: 'left' }),
        g.text('caption', 'THE CEREMONY · 4PM', 1.5, 0.74, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#3D405B', letterSpacing: 6, align: 'left' }),
        g.text('handwritten', 'dance floor:\ndestroyed', 3.54, 0.58, 0.46, { fontFamily: 'Dancing Script', fontSize: 66, fontWeight: 700, color: '#B5502F', lineHeight: 1.05 }),
        g.text('headline', 'HAPPILY\nEVER\nAFTER', 4.28, 0.5, 0.66, { fontFamily: 'Abril Fatface', fontSize: 132, color: '#F7EDE2', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'LISBON · 06.09.26', 4.29, 0.9, 0.6, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#F2CC8F', letterSpacing: 6, align: 'left' }),
        g.sticker('labels-banner-classic', 1.5, 0.7, 0.36, -3),
        rotate(g.text('caption', 'AVA + THEO', 1.55, 0.822, 0.26, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#F7EDE2', letterSpacing: 4 }), -3),
        g.text('handwritten', 'with\nthis\nring', 2.47, 0.165, 0.36, { fontFamily: 'Dancing Script', fontSize: 60, fontWeight: 700, color: '#0B5D4B', lineHeight: 0.95 }),
        g.sticker('fl-1f942', 3.66, 0.8, 0.14, 8),
        g.sticker('heart-outline', 2.12, 0.66, 0.1, 10, '#E07A5F'),
        g.sticker('twinkle', 0.84, 0.08, 0.08, 0, '#F2CC8F'),
        g.sticker('twinkle', 4.84, 0.48, 0.07, 0, '#F2CC8F'),
        g.sticker('sparkle', 1.36, 0.9, 0.07, 0, '#F2CC8F'),
      ],
    }
  }),
)

const orderOfService = idea(
  ['valentines/1027.jpg', 'valentines/82.jpg', 'anniversary/1012.jpg', 'anniversary/1004.jpg', 'valentines/365.jpg', 'summer/778.jpg', 'valentines/696.jpg'],
  designed({ id: 'wedding-order-of-service', name: 'Order of service', tags: ['wedding', 'editorial'], slots: 7, slides: 6 }, (g) => {
    const fade = { filter: 'fade' as const }
    const line = { frame: 'keyline' as const, borderColor: '#FBF8F3', ...fade }
    const gold = '#8C6A3A'
    const ink = '#2A2A2A'
    const spine = (i: number, label: string) => g.text('caption', label, i + 0.08, 0.05, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 32, color: gold, align: 'left' })
    const note = (x: number, y: number, w: number, text: string) => g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontSize: 30, color: ink, align: 'left' })
    return {
      background: texture('paper', ['#FBF8F3', '#F1EADF'], 11),
      slots: [
        g.slot(0.16, 0.5, 0.48, 0.42, { frame: 'matte', ...fade }),
        g.slot(0.78, 0.56, 0.44, 0.3, line),
        g.slot(1.36, 0.16, 0.48, 0.56, line),
        g.slot(2.24, 0.14, 0.44, 0.48, { frame: 'keyline', borderColor: '#FBF8F3', filter: 'bw' }),
        g.slot(2.78, 0.52, 0.46, 0.32, line),
        g.slot(4.22, 0.16, 0.46, 0.5, line),
        g.slot(4.78, 0.5, 0.46, 0.34, line),
      ],
      underlay: [g.shape('rect', 5.3, 0.16, 0.62, 0.7, '#DDE5D4')],
      decorations: [
        g.text('caption', 'The Wedding of', 0.08, 0.08, 0.84, { fontFamily: 'Lora', italic: true, fontSize: 40, color: gold }),
        g.text('headline', 'Mara\n& Jonah', 0.08, 0.13, 0.84, { fontFamily: 'Playfair Display', fontSize: 150, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        rule(g, 0.36, 0.375, 0.28, gold, 2),
        g.text('caption', 'THE GLASSHOUSE · 14.06.26', 0.08, 0.4, 0.84, { fontFamily: 'Lora', fontSize: 26, color: ink, letterSpacing: 6 }),
        g.text('caption', 'turn the page →', 0.66, 0.9, 0.32, { fontFamily: 'Lora', italic: true, fontSize: 28, color: gold }),
        spine(1, 'I. Ceremony'),
        note(1.36, 0.76, 0.6, 'we both cried. obviously.'),
        spine(2, 'II. Portraits'),
        note(2.24, 0.66, 0.5, 'golden hour, as promised'),
        spine(3, 'III. Dinner'),
        g.text('headline', 'Menu', 3.3, 0.2, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 110, color: ink, uppercase: false, shadow: null }),
        rule(g, 3.46, 0.32, 0.28, gold, 2),
        g.text('caption', 'Oysters & a toast\nThe good risotto\nCake, then more cake', 3.2, 0.36, 0.8, { fontFamily: 'Lora', fontSize: 34, color: ink, lineHeight: 1.7 }),
        g.text('caption', 'SEATED AT 7 · DANCING AT 9', 3.2, 0.56, 0.8, { fontFamily: 'Lora', fontSize: 22, color: gold, letterSpacing: 5 }),
        spine(4, 'IV. First Dance'),
        note(4.22, 0.7, 0.62, "we practised. it didn't help."),
        spine(5, 'V. Farewell'),
        g.text('handwritten', 'Thank you\nfor celebrating\nwith us', 5.32, 0.3, 0.58, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: ink, lineHeight: 1.15 }),
        g.text('caption', 'M & J', 5.32, 0.62, 0.58, { fontFamily: 'Playfair Display', fontSize: 48, color: gold }),
        rule(g, 0.06, 0.95, 5.88, gold, 2),
        g.sticker('ph-diamond', 0.465, 0.355, 0.07, 0, '#B08D57'),
        g.sticker('fl-1f48d', 5.55, 0.7, 0.1, 0),
        g.sticker('ph-leaf', 3.74, 0.66, 0.08, 20, '#8E9F7E'),
      ],
    }
  }),
)

const confettiChaos = idea(
  ['friends/390.jpg', 'anniversary/129.jpg', 'valentines/815.jpg', 'party/407.jpg', 'summer/778.jpg', 'party/395.jpg', 'new-year/660.jpg', 'party/56.jpg', 'summer/64.jpg', 'anniversary/1012.jpg', 'valentines/82.jpg'],
  designed({ id: 'wedding-confetti-chaos', name: 'Confetti & chaos', tags: ['wedding', 'scrapbook'], slots: 11, slides: 5 }, (g) => {
    const film = { filter: 'film' as const }
    const pol = { ...POLAROID, ...film }
    const booth = { frame: 'film' as const, ...film }
    const ink = '#3A3335'
    const rose = '#FF7096'
    return {
      background: texture('clouds', ['#FFD3C4', '#BDEBFF', '#FFF6F0'], 21),
      slots: [
        g.slot(0.1, 0.3, 0.62, 0.52, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }, 3),
        g.slot(0.84, 0.6, 0.42, 0.34, pol, -6),
        g.slot(1.36, 0.07, 0.46, 0.34, { ...torn(4), ...film }, -3),
        g.square(1.34, 0.56, 0.32, { ...HEART, shadow: SOFT_SHADOW, ...film }),
        g.slot(1.72, 0.1, 0.46, 0.38, pol, 5),
        g.slot(2.32, 0.06, 0.32, 0.27, booth),
        g.slot(2.32, 0.35, 0.32, 0.27, booth),
        g.slot(2.32, 0.64, 0.32, 0.27, booth),
        g.slot(2.76, 0.58, 0.48, 0.36, { ...torn(9), ...film }, -4),
        g.slot(3.3, 0.08, 0.44, 0.4, pol, 4),
        g.square(4.36, 0.5, 0.44, { ...HEART, shadow: SOFT_SHADOW, ...film }),
      ],
      underlay: [rotate(g.shape('paper', 2.24, 0.03, 0.48, 0.92, '#ffffff'), -1)],
      decorations: [
        rotate(g.text('headline', 'We Did It!', 0.06, 0.08, 0.88, { fontFamily: 'Pacifico', fontSize: 140, color: rose, uppercase: false, stroke: { color: '#ffffff', width: 10 }, shadow: { color: 'rgba(58,51,53,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', 'swipe for the chaos →', 0.08, 0.9, 0.5, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 14 } }),
        g.tape(1.06, 0.6, -8),
        g.tape(1.59, 0.075, 4),
        g.tape(1.95, 0.1, -6),
        g.sticker('bubbles-pastel-round', 1.72, 0.5, 0.32, 0),
        g.text('handwritten', 'I do\n(obviously)', 1.74, 0.545, 0.28, { fontFamily: 'Caveat', fontSize: 48, fontWeight: 700, color: ink, lineHeight: 1.0 }),
        rotate(g.text('handwritten', 'photobooth\nhall of fame', 2.68, 0.3, 0.32, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: rose, lineHeight: 1.0 }), 6),
        g.sticker('scribbles-curved-arrow', 2.6, 0.2, 0.1, 200, rose),
        g.tape(3.52, 0.08, 6),
        g.sticker('scraps-sticky-yellow', 3.82, 0.54, 0.32, 6),
        rotate(g.text('handwritten', 'bar tab:\n14 espresso\nmartinis', 3.86, 0.585, 0.26, { fontFamily: 'Caveat', fontSize: 44, fontWeight: 700, color: ink, lineHeight: 1.0 }), 6),
        g.text('handwritten', 'Love,\nthe Okafors', 4.08, 0.08, 0.86, { fontFamily: 'Pacifico', fontSize: 104, color: rose, lineHeight: 1.15, shadow: { color: 'rgba(255,255,255,0.9)', blur: 0, offsetX: 4, offsetY: 4 } }),
        g.text('caption', '21.05.26 · ROME', 4.3, 0.92, 0.5, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: ink, letterSpacing: 4 }),
        g.sticker('hearts-trio', 4.1, 0.42, 0.18, -10, rose),
        g.sticker('confetti', 4.72, 0.36, 0.2, 10),
        g.sticker('fl-1f382', 4.14, 0.72, 0.16, -6),
        g.sticker('sparkles', 0.78, 0.26, 0.12, 0),
        g.sticker('heart', 0.62, 0.82, 0.08, 14, rose),
        g.sticker('heart', 3.24, 0.52, 0.06, -12, '#70D6FF'),
      ],
    }
  }),
)

const afterDark = idea(
  ['party/351.jpg', 'party/407.jpg', 'party/195.jpg', 'new-year/660.jpg', 'party/395.jpg', 'party/56.jpg', 'valentines/815.jpg'],
  designed({ id: 'wedding-after-dark', name: 'After dark', tags: ['wedding', 'neon'], slots: 7, slides: 4 }, (g) => {
    const pink = '#FF3CAC'
    const cyan = '#2BF5FF'
    const lime = '#C6FF3D'
    const neon = (color: string) => ({ frame: 'line' as const, borderColor: color, cornerRadius: 28, shadow: { color, blur: 36, offsetY: 0 }, filter: 'vivid' as const })
    const glow = (color: string) => ({ color, blur: 28, offsetX: 0, offsetY: 0 })
    return {
      background: gradient(0, [0, '#1A0533'], [0.5, '#090A24'], [1, '#2A0838']),
      slots: [
        g.slot(0.08, 0.6, 0.56, 0.32, neon(pink), -3),
        g.slot(0.74, 0.5, 0.56, 0.36, neon(cyan), 4),
        g.slot(1.36, 0.5, 0.4, 0.42, neon(lime), -2),
        g.slot(1.72, 0.07, 0.58, 0.36, neon(pink), 3),
        g.slot(2.38, 0.5, 0.38, 0.4, neon(cyan), 3),
        g.slot(2.84, 0.58, 0.5, 0.32, neon(lime), -3),
        g.slot(3.46, 0.58, 0.44, 0.34, neon(pink), 3),
      ],
      decorations: [
        g.text('headline', 'AFTER\nDARK', 0.07, 0.03, 0.86, { fontFamily: 'Bebas Neue', fontSize: 330, color: '#FFE3F3', align: 'left', lineHeight: 0.9, shadow: glow(pink) }),
        g.text('handwritten', 'Mr & Mrs Rivera', 0.08, 0.5, 0.62, { fontFamily: 'Pacifico', fontSize: 58, color: cyan, align: 'left', shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.76, 0.91, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#090A24', pill: { color: lime, padding: 14 } }),
        g.text('handwritten', 'the DJ\ntook\nrequests', 1.36, 0.08, 0.34, { fontFamily: 'Permanent Marker', fontSize: 64, color: lime, align: 'left', lineHeight: 1.05, shadow: glow(lime) }),
        g.text('caption', '(big mistake)', 1.36, 0.25, 0.34, { fontFamily: 'Space Mono', fontSize: 24, color: '#FFE3F3', align: 'left' }),
        g.text('headline', 'SHOES OFF\nBY 11PM', 1.84, 0.62, 0.5, { fontFamily: 'Bebas Neue', fontSize: 120, color: '#F4FFD6', align: 'left', lineHeight: 0.95, shadow: glow(lime) }),
        g.text('headline', '2:47AM', 2.34, 0.06, 0.62, { fontFamily: 'Bebas Neue', fontSize: 200, color: '#E6FEFF', align: 'right', lineHeight: 1, shadow: glow(cyan) }),
        g.text('caption', 'LAST SONG. NOBODY LEFT.', 2.36, 0.24, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: lime, align: 'right' }),
        g.text('headline', 'LAST DANCE,\nFIRST\nOF MANY', 3.06, 0.06, 0.88, { fontFamily: 'Bebas Neue', fontSize: 170, color: '#FFE3F3', align: 'right', lineHeight: 0.92, shadow: glow(pink) }),
        g.text('caption', 'RIVERA × LAM · 10.10.26', 3.36, 0.5, 0.58, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: cyan, align: 'right' }),
        g.sticker('retro-disco-ball', 2.54, 0.33, 0.2, -8),
        g.sticker('fl-1f942', 3.08, 0.36, 0.14, 10),
        g.sticker('ph-heart', 0.64, 0.42, 0.1, 12, pink),
        g.sticker('twinkle', 1.16, 0.12, 0.08, 0, cyan),
        g.sticker('twinkle', 2.22, 0.92, 0.06, 0, lime),
        g.sticker('ph-music-notes', 3.88, 0.84, 0.1, -10, cyan),
      ],
    }
  }),
)

const groovyVows = idea(
  ['summer/64.jpg', 'friends/695.jpg', 'valentines/1027.jpg', 'summer/778.jpg', 'anniversary/129.jpg'],
  designed({ id: 'wedding-groovy-vows', name: 'Groovy vows', tags: ['wedding', 'retro'], slots: 5, slides: 3 }, (g) => {
    const vintage = { filter: 'vintage' as const }
    const card = { frame: 'card' as const, borderColor: '#FFF4DE', shadow: SOFT_SHADOW, ...vintage }
    const brown = '#5A2A0C'
    const orange = '#E8590C'
    const hard = { color: orange, blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('plaster', ['#FFF1D6', '#F6DDB0'], 5),
      slots: [
        g.slot(0.1, 0.46, 0.56, 0.42, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vintage }),
        g.slot(0.74, 0.5, 0.5, 0.34, card, 4),
        g.slot(1.34, 0.4, 0.42, 0.44, { ...blob(5), ...vintage }),
        g.slot(1.72, 0.07, 0.56, 0.34, card, -4),
        g.slot(2.42, 0.06, 0.48, 0.34, card, 4),
      ],
      underlay: [
        g.shape('rect', 0, 0.8, 3, 0.035, '#E8590C'),
        g.shape('rect', 0, 0.85, 3, 0.035, '#F2A81D'),
        g.shape('rect', 0, 0.9, 3, 0.035, '#7A3B12'),
        circle(g, 2.36, 0.46, 0.7, '#F2A81D'),
      ],
      decorations: [
        g.text('headline', 'TILL DEATH\nDO US\nBOOGIE', 0.07, 0.05, 0.88, { fontFamily: 'DM Serif Display', fontSize: 140, color: brown, align: 'left', lineHeight: 0.95, shadow: hard }),
        g.text('handwritten', 'Priya + Sam', 0.08, 0.36, 0.5, { fontFamily: 'Pacifico', fontSize: 56, color: orange, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.2, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFF1D6', pill: { color: brown, padding: 12 } }),
        g.text('handwritten', 'flower power,\nofficially', 1.32, 0.1, 0.38, { fontFamily: 'Pacifico', fontSize: 50, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('headline', 'FAR OUT\nFOREVER', 2.3, 0.5, 0.66, { fontFamily: 'DM Serif Display', fontSize: 124, color: brown, align: 'center', lineHeight: 0.95, shadow: { color: '#FFF1D6', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'EST. 08.08.26 · JAIPUR', 2.3, 0.71, 0.66, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: brown, letterSpacing: 5 }),
        g.sticker('retro-daisy', 0.62, 0.32, 0.16, -10),
        g.sticker('retro-flower-power', 1.66, 0.62, 0.18, 12),
        g.sticker('retro-smiley-flower', 2.26, 0.3, 0.14, -8),
        g.sticker('retro-sunburst', 1.04, 0.06, 0.2, 0, '#F2A81D'),
        g.sticker('retro-rainbow', 2.78, 0.36, 0.16, 6),
        g.sticker('retro-daisy', 1.22, 0.9, 0.1, 14),
      ],
    }
  }),
)

const dailyVows = idea(
  ['anniversary/1012.jpg', 'party/395.jpg', 'friends/390.jpg', 'anniversary/1004.jpg', 'party/407.jpg', 'valentines/1027.jpg'],
  designed({ id: 'wedding-daily-vows', name: 'The daily vows', tags: ['wedding', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const bw = { filter: 'bw' as const }
    const ink = '#141414'
    const red = '#D62828'
    const mono = (text: string, x: number, y: number, w: number, extra = {}) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 20, color: ink, align: 'left', ...extra })
    return {
      background: texture('linen', ['#F3F0E8', '#E3DED2'], 4),
      slots: [
        g.slot(0.07, 0.56, 1.12, 0.36, bw),
        g.slot(1.08, 0.24, 0.56, 0.28, bw),
        g.slot(1.74, 0.56, 0.54, 0.36, bw),
        g.slot(2.34, 0.14, 0.6, 0.4, bw),
        g.slot(2.8, 0.66, 0.5, 0.26, bw),
        g.square(3.52, 0.6, 0.38, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...bw }),
      ],
      underlay: [g.shape('rect', 2.32, 0.04, 0.64, 0.06, red)],
      decorations: [
        rule(g, 0.07, 0.035, 0.86, ink, 4),
        g.text('headline', 'The Daily Vows', 0.07, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 132, color: ink, uppercase: false, shadow: null }),
        rule(g, 0.07, 0.17, 0.86, ink, 4),
        mono('VOL. 1 · SAT 12 SEPT 2026 · PRICELESS', 0.07, 0.185, 0.86, { align: 'center', letterSpacing: 2 }),
        g.text('headline', "LOCAL COUPLE\nSAYS 'I DO'", 0.07, 0.24, 0.86, { fontFamily: 'Anton', fontSize: 132, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'CONTINUED P.2 →', 0.6, 0.465, 0.34, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        mono('FIG. 1 — Witnesses report crying', 0.07, 0.94, 0.8),
        g.text('headline', 'GUESTS CALL\nVIBES IMMACULATE', 1.08, 0.06, 0.86, { fontFamily: 'Anton', fontSize: 84, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('headline', '“10/10,\nwould\nattend\nagain”', 1.68, 0.23, 0.3, { fontFamily: 'DM Serif Display', italic: true, fontSize: 56, color: red, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        mono('Sources confirm:\nthe cake was\nincredible.', 1.24, 0.6, 0.44, { fontSize: 24, lineHeight: 1.4 }),
        g.text('caption', 'SOCIETY PAGES', 2.32, 0.051, 0.64, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#ffffff', letterSpacing: 6 }),
        mono('THE FIRST KISS, 4:12PM', 2.34, 0.56, 0.6),
        g.text('headline', 'FORECAST', 2.34, 0.66, 0.44, { fontFamily: 'Anton', fontSize: 52, color: ink, align: 'left', shadow: null }),
        mono('100% chance\nof happy tears.\nLight confetti\nfrom 6pm.', 2.34, 0.72, 0.44, { fontSize: 22, lineHeight: 1.45 }),
        g.text('headline', 'EXTRA!\nEXTRA!', 3.08, 0.05, 0.86, { fontFamily: 'Anton', fontSize: 190, color: red, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('headline', "THEY'RE\nMARRIED.", 3.08, 0.33, 0.86, { fontFamily: 'Anton', fontSize: 120, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        mono('Honeymoon issue out soon.', 3.1, 0.94, 0.8, { fontWeight: 700, color: red }),
        g.sticker('scribbles-emphasis-lines', 1.6, 0.16, 0.09, -100, red),
        g.sticker('scribbles-heart', 3.32, 0.78, 0.12, -10, red),
      ],
    }
  }),
)

const wholeWeekend = idea(
  ['anniversary/129.jpg', 'valentines/365.jpg', 'party/351.jpg', 'party/407.jpg', 'valentines/82.jpg', 'friends/695.jpg', 'valentines/815.jpg', 'summer/778.jpg', 'anniversary/1012.jpg', 'summer/64.jpg', 'photo-dump/431.jpg', 'valentines/696.jpg'],
  designed({ id: 'wedding-whole-weekend', name: 'The whole weekend', tags: ['wedding', 'pastel'], slots: 12, slides: 7 }, (g) => {
    const matte = { filter: 'matte' as const }
    const soft = { cornerRadius: 26, shadow: SOFT_SHADOW, ...matte }
    const plum = '#4A2545'
    const day = (label: string, x: number, y: number) => g.text('caption', label, x, y, 0.3, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#FBE7F0', letterSpacing: 8, pill: { color: plum, padding: 16 } })
    const note = (text: string, x: number, y: number, w: number, extra = {}) => g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: plum, align: 'left', lineHeight: 1.0, ...extra })
    return {
      background: gradient(0, [0, '#F9D9E6'], [0.36, '#E6DEFA'], [0.68, '#D5F1E4'], [1, '#FCE6D2']),
      slots: [
        g.slot(0.1, 0.47, 0.62, 0.45, soft),
        g.slot(0.8, 0.16, 0.44, 0.3, soft, 3),
        g.slot(1.3, 0.17, 0.46, 0.36, soft, -2),
        g.slot(1.86, 0.56, 0.42, 0.36, soft, 3),
        g.square(2.36, 0.66, 0.26, { ...ELLIPSE, shadow: SOFT_SHADOW, ...matte }),
        g.slot(2.72, 0.1, 0.56, 0.4, soft, 2),
        g.slot(3.32, 0.18, 0.62, 0.5, soft),
        g.slot(3.86, 0.6, 0.44, 0.33, soft, -3),
        g.slot(4.34, 0.53, 0.5, 0.39, soft, 2),
        g.slot(4.72, 0.08, 0.54, 0.36, soft, -2),
        g.slot(5.36, 0.3, 0.5, 0.38, soft, -3),
        g.slot(5.8, 0.63, 0.48, 0.3, soft, 4),
      ],
      decorations: [
        g.text('headline', 'The Whole\nWeekend', 0.07, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: plum, align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
        note("Lena & Kofi's wedding,\nstart to finish", 0.08, 0.31, 0.7, { fontSize: 54 }),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.2, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#FBE7F0', letterSpacing: 3, pill: { color: plum, padding: 12 } }),
        day('FRIDAY', 1.3, 0.06),
        note('welcome drinks,\nzero chill', 1.3, 0.58, 0.52, { fontSize: 70 }),
        note('rehearsal dinner\n(we winged it)', 2.32, 0.52, 0.62, { fontSize: 54 }),
        day('SATURDAY', 3.32, 0.06),
        g.text('headline', 'the big day', 3.3, 0.72, 0.56, { fontFamily: 'DM Serif Display', italic: true, fontSize: 84, color: plum, align: 'left', uppercase: false, shadow: null }),
        note('first dance:\n9/10', 4.32, 0.18, 0.4),
        g.text('caption', '(he stepped on\nmy dress)', 4.32, 0.36, 0.4, { fontFamily: 'Inter', fontSize: 24, color: plum, align: 'left', lineHeight: 1.3 }),
        day('SUNDAY', 5.34, 0.07),
        note('recovery brunch', 5.34, 0.16, 0.62, { fontSize: 56 }),
        g.text('headline', 'See you at\nthe first\nanniversary', 6.08, 0.08, 0.86, { fontFamily: 'DM Serif Display', fontSize: 118, color: plum, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        note('love, L + K', 6.1, 0.42, 0.6, { color: '#B0417E' }),
        g.text('caption', '12–14 JUNE · LAKE COMO', 6.1, 0.52, 0.8, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: plum, align: 'left', letterSpacing: 6 }),
        g.shape('line', 0.06, 0.955, 6.88, 0.01, 'none', 0, { stroke: { color: plum, width: 2 } }),
        g.tape(1.02, 0.15, -5),
        g.tape(2.0, 0.555, 4),
        g.tape(4.99, 0.075, -3),
        g.sticker('washi-sheer-lilac', 3.94, 0.57, 0.16, 20),
        g.sticker('fl-1f490', 2.38, 0.12, 0.24, -8),
        g.sticker('fl-1f338', 3.06, 0.56, 0.1, 12),
        g.sticker('ph-butterfly', 6.62, 0.66, 0.16, 14, '#B0417E'),
        g.sticker('fl-1f48d', 6.36, 0.72, 0.13, -10),
        g.sticker('retro-chrome-sparkle', 0.74, 0.04, 0.12, 0),
        g.sticker('retro-chrome-sparkle', 5.08, 0.86, 0.1, 0),
        g.sticker('hearts-trio', 4.86, 0.46, 0.12, 8, '#E07AA8'),
      ],
    }
  }),
)

const admitTwo = idea(
  ['anniversary/1012.jpg', 'party/351.jpg', 'valentines/815.jpg', 'friends/390.jpg', 'party/407.jpg'],
  designed({ id: 'wedding-admit-two', name: 'Admit two', tags: ['wedding', 'stationery'], slots: 5, slides: 3 }, (g) => {
    const cool = { filter: 'cool' as const }
    const cream = '#FFF3E0'
    const ink = '#14163A'
    const tomato = '#FF5A36'
    const cobalt = '#2340D8'
    const card = { frame: 'card' as const, borderColor: cream, shadow: DEEP_SHADOW, ...cool }
    const mono = (text: string, x: number, y: number, w: number, extra = {}) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ink, align: 'left', ...extra })
    const perf = Array.from({ length: 11 }, (_, i) => g.shape('rect', 1.395, 0.105 + i * 0.034, 0.008, 0.018, 'rgba(20,22,58,0.35)'))
    return {
      background: gradient(90, [0, '#2B4BEA'], [1, '#1A2C9E']),
      slots: [
        g.slot(0.1, 0.57, 0.56, 0.36, card, -2),
        g.slot(0.76, 0.6, 0.5, 0.32, card, 3),
        g.slot(1.36, 0.6, 0.4, 0.34, card, -3),
        g.slot(1.84, 0.28, 0.5, 0.4, card, 3),
        g.slot(2.42, 0.05, 0.48, 0.34, card, -3),
      ],
      underlay: [
        g.shape('rect', 0.08, 0.08, 1.7, 0.42, cream, 0, { cornerRadius: 34 }),
        circle(g, 1.36, 0.045, 0.08, cobalt),
        circle(g, 1.36, 0.485, 0.08, cobalt),
        ...perf,
        rotate(g.shape('rect', 2.38, 0.66, 0.52, 0.22, cream, 0, { cornerRadius: 10 }), 2),
      ],
      decorations: [
        mono('THE WEDDING OF', 0.16, 0.12, 0.7, { fontSize: 24, letterSpacing: 6, color: tomato }),
        g.text('headline', 'ADMIT\nTWO', 0.15, 0.15, 0.8, { fontFamily: 'Anton', fontSize: 210, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('handwritten', 'Noor & Eli', 0.74, 0.17, 0.6, { fontFamily: 'Caveat', fontSize: 84, fontWeight: 700, color: cobalt, align: 'left' }),
        mono('SAT 03.10.26\nDOORS 3PM\nDRESS: FANCY', 0.78, 0.29, 0.56, { fontSize: 24, lineHeight: 1.45 }),
        mono('ROW 1\nSEAT\nFOREVER', 1.46, 0.17, 0.3, { fontSize: 34, color: tomato, lineHeight: 1.2 }),
        mono('Nº 0001', 1.46, 0.4, 0.3, { fontSize: 20, color: ink }),
        g.text('caption', 'SWIPE →', 0.72, 0.515, 0.22, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#ffffff', pill: { color: tomato, padding: 10 } }),
        g.text('headline', 'NO REFUNDS,\nNO REGRETS', 2.08, 0.43, 0.86, { fontFamily: 'Anton', fontSize: 104, color: cream, align: 'right', lineHeight: 1.0, shadow: null }),
        rotate(mono('ITINERARY', 2.42, 0.68, 0.46, { fontSize: 20, color: tomato, letterSpacing: 4 }), 2),
        rotate(mono('4:00  VOWS\n7:00  DINNER\n9:00  DANCING\n2:00  TAXI', 2.42, 0.715, 0.46, { fontSize: 22, lineHeight: 1.45 }), 2),
        g.sticker('fl-1f48c', 2.06, 0.74, 0.14, -10),
        g.sticker('sparkle', 2.88, 0.38, 0.08, 0, cream),
        g.sticker('scribbles-curved-arrow', 1.88, 0.12, 0.12, 30, cream),
      ],
    }
  }),
)

const goldenHour = idea(
  ['vacation/947.jpg', 'anniversary/129.jpg', 'summer/777.jpg', 'valentines/815.jpg', 'summer/646.jpg', 'friends/695.jpg'],
  designed({ id: 'wedding-golden-hour', name: 'Golden hour vows', tags: ['wedding', 'sky'], slots: 6, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const }
    const print = { frame: 'print' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, ...warm }
    const lift = { color: 'rgba(40,12,30,0.45)', blur: 22, offsetX: 0, offsetY: 4 }
    const big = (text: string, x: number, y: number, w: number, size: number, align: 'left' | 'right' = 'left') => g.text('headline', text, x, y, w, { fontFamily: 'Oswald', fontWeight: 700, fontSize: size, color: '#ffffff', align, lineHeight: 0.92, shadow: lift })
    return {
      background: sky('qwantani_sunset_puresky', 0.12),
      slots: [
        g.slot(0.08, 0.57, 0.52, 0.35, print, -3),
        g.slot(0.68, 0.5, 0.58, 0.42, { ...ARCH, shadow: DEEP_SHADOW, ...warm }),
        g.slot(1.36, 0.58, 0.5, 0.34, print, 2),
        g.slot(1.78, 0.08, 0.56, 0.42, print, -2),
        g.slot(2.58, 0.56, 0.62, 0.36, print, 2),
        g.slot(3.42, 0.08, 0.46, 0.36, print, 3),
      ],
      decorations: [
        big('FOREVER\nSTARTS\nNOW', 0.07, 0.05, 0.86, 196),
        g.text('caption', 'SUNSET VOWS · OIA · 21.08.26', 0.08, 0.49, 0.6, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#3B1530', letterSpacing: 4, align: 'left', pill: { color: '#FFE6C7', padding: 12 } }),
        g.text('caption', 'SWIPE →', 0.08, 0.935, 0.2, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#3B1530', letterSpacing: 3, pill: { color: '#FFE6C7', padding: 12 } }),
        g.text('handwritten', 'even the sun\nshowed up', 1.32, 0.14, 0.44, { fontFamily: 'Playfair Display', italic: true, fontSize: 58, color: '#ffffff', align: 'left', lineHeight: 1.1, shadow: lift }),
        big('8:14PM', 2.34, 0.08, 0.62, 170, 'right'),
        g.text('caption', 'the exact minute we said it', 2.4, 0.24, 0.56, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: '#3B1530', pill: { color: '#FFE6C7', padding: 12 } }),
        big('SAME\nTIME\nNEXT\nYEAR?', 3.3, 0.5, 0.64, 128, 'right'),
        g.sticker('retro-sunset', 2.42, 0.34, 0.18, 0),
        g.sticker('ph-heart', 1.2, 0.46, 0.08, -12, '#FFE6C7'),
        g.sticker('twinkle', 0.86, 0.1, 0.08, 0, '#FFE6C7'),
        g.sticker('twinkle', 3.18, 0.3, 0.07, 0, '#FFE6C7'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [chapelBells, orderOfService, confettiChaos, afterDark, groovyVows, dailyVows, wholeWeekend, admitTwo, goldenHour]
