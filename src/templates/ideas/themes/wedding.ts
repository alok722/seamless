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
  ['anniversary/129.jpg', 'valentines/815.jpg', 'anniversary/1012.jpg', 'party/407.jpg', 'party/548.jpg', 'party/56.jpg', 'valentines/696.jpg'],
  designed({ id: 'wedding-chapel-bells', name: 'Chapel bells', tags: ['wedding', 'bold'], slots: 7, slides: 5 }, (g) => {
    const warm = { filter: 'warm' as const }
    const card = { frame: 'card' as const, borderColor: '#F7EDE2', shadow: SOFT_SHADOW, ...warm }
    const arch = { ...ARCH, frame: 'keyline' as const, borderColor: '#F2CC8F', shadow: SOFT_SHADOW, ...warm }
    return {
      background: gradient(0, [0, '#0B5D4B'], [0.27, '#0B5D4B'], [0.27, '#F7EDE2'], [0.84, '#F7EDE2'], [0.84, '#0B5D4B'], [1, '#0B5D4B']),
      slots: [
        g.slot(0.07, 0.37, 0.92, 0.58, arch),
        g.slot(1.08, 0.56, 0.7, 0.4, card, 3),
        g.slot(1.5, 0.05, 1.0, 0.5, { frame: 'matte', ...warm }),
        g.slot(2.56, 0.56, 0.62, 0.4, card, -4),
        g.slot(2.6, 0.05, 0.86, 0.46, card, 3),
        g.slot(3.48, 0.52, 0.7, 0.42, card, 4),
        g.slot(4.3, 0.05, 0.62, 0.42, arch),
      ],
      underlay: [g.shape('rect', 2.7, 0.5, 0.68, 0.5, '#E07A5F')],
      decorations: [
        g.text('headline', 'JUST\nMARRIED', 0.08, 0.04, 0.86, { fontFamily: 'Abril Fatface', fontSize: 150, color: '#F7EDE2', align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('handwritten', 'Ava & Theo', 0.08, 0.265, 0.6, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#F2CC8F', align: 'left' }),
        g.text('caption', 'SWIPE →', 0.82, 0.9, 0.24, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#0B5D4B', letterSpacing: 3, pill: { color: '#F2CC8F', padding: 16 } }),
        g.text('handwritten', 'the vows got\neveryone', 1.84, 0.6, 0.62, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#B5502F', align: 'left', lineHeight: 1.0 }),
        g.text('handwritten', 'dance floor:\ndestroyed', 3.52, 0.12, 0.56, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#B5502F', align: 'left', lineHeight: 1.05 }),
        g.text('headline', 'HAPPILY\nEVER\nAFTER', 4.26, 0.52, 0.7, { fontFamily: 'Abril Fatface', fontSize: 120, color: '#F7EDE2', align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('fl-1f942', 4.72, 0.82, 0.14, 8),
        g.sticker('heart-outline', 2.2, 0.83, 0.1, 10, '#E07A5F'),
        g.sticker('twinkle', 0.86, 0.06, 0.08, 0, '#F2CC8F'),
        g.sticker('twinkle', 4.86, 0.5, 0.07, 0, '#F2CC8F'),
        g.sticker('sparkle', 1.3, 0.47, 0.07, 0, '#F2CC8F'),
      ],
    }
  }),
)

const orderOfService = idea(
  ['valentines/1027.jpg', 'anniversary/1012.jpg', 'anniversary/1004.jpg', 'valentines/82.jpg', 'valentines/365.jpg', 'summer/778.jpg', 'valentines/696.jpg'],
  designed({ id: 'wedding-order-of-service', name: 'Order of service', tags: ['wedding', 'editorial'], slots: 7, slides: 6 }, (g) => {
    const fade = { filter: 'fade' as const }
    const line = { frame: 'keyline' as const, borderColor: '#FBF8F3', ...fade }
    const gold = '#8C6A3A'
    const ink = '#2A2A2A'
    const note = (x: number, y: number, w: number, text: string) => g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontSize: 32, color: ink, align: 'left' })
    return {
      background: texture('paper', ['#FBF8F3', '#F1EADF'], 11),
      slots: [
        g.slot(0.07, 0.38, 0.92, 0.56, { frame: 'matte', ...fade }),
        g.slot(1.14, 0.05, 0.66, 0.7, line),
        g.slot(1.88, 0.16, 0.74, 0.66, { frame: 'keyline', borderColor: '#FBF8F3', filter: 'bw' }),
        g.slot(2.7, 0.5, 0.64, 0.45, line),
        g.slot(3.36, 0.42, 0.5, 0.52, line),
        g.slot(3.9, 0.06, 0.68, 0.66, line),
        g.slot(4.66, 0.36, 0.66, 0.58, line),
      ],
      underlay: [g.shape('rect', 5.38, 0.14, 0.56, 0.72, '#DDE5D4')],
      decorations: [
        g.text('headline', 'Mara\n& Jonah', 0.08, 0.04, 0.84, { fontFamily: 'Playfair Display', fontSize: 140, color: ink, uppercase: false, lineHeight: 1.0, shadow: null }),
        rule(g, 0.36, 0.265, 0.28, gold, 2),
        g.text('caption', 'THE GLASSHOUSE · 14.06.26', 0.08, 0.3, 0.84, { fontFamily: 'Lora', fontSize: 26, color: ink, letterSpacing: 6 }),
        note(1.14, 0.79, 0.7, 'we both cried. obviously.'),
        g.text('caption', 'Dinner\nOysters & a toast\nThe good risotto\nCake, then more cake', 3.24, 0.07, 0.72, { fontFamily: 'Lora', italic: true, fontSize: 42, color: ink, lineHeight: 1.5 }),
        note(3.9, 0.77, 0.7, "we practised. it didn't help."),
        g.text('handwritten', 'Thank you\nfor celebrating\nwith us', 5.4, 0.3, 0.52, { fontFamily: 'Dancing Script', fontSize: 66, fontWeight: 700, color: ink, lineHeight: 1.15 }),
        rule(g, 0.06, 0.965, 5.88, gold, 2),
        g.sticker('ph-diamond', 0.465, 0.245, 0.07, 0, '#B08D57'),
        g.sticker('arrow-right', 0.78, 0.29, 0.12, 0, gold),
        g.sticker('fl-1f48d', 5.6, 0.62, 0.12, 0),
        g.sticker('ph-leaf', 3.56, 0.3, 0.08, 20, '#8E9F7E'),
      ],
    }
  }),
)

const confettiChaos = idea(
  ['friends/390.jpg', 'anniversary/129.jpg', 'valentines/815.jpg', 'party/407.jpg', 'party/395.jpg', 'new-year/660.jpg', 'party/56.jpg', 'summer/778.jpg', 'anniversary/1012.jpg', 'valentines/82.jpg'],
  designed({ id: 'wedding-confetti-chaos', name: 'Confetti & chaos', tags: ['wedding', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const film = { filter: 'film' as const }
    const pol = { ...POLAROID, ...film }
    const booth = { frame: 'film' as const, ...film }
    const ink = '#3A3335'
    const rose = '#FF7096'
    return {
      background: texture('clouds', ['#FFD3C4', '#BDEBFF', '#FFF6F0'], 21),
      slots: [
        g.slot(0.07, 0.25, 0.9, 0.63, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }, 3),
        g.slot(0.9, 0.56, 0.6, 0.4, pol, -6),
        g.slot(1.24, 0.05, 0.62, 0.44, { ...torn(4), ...film }, -3),
        g.square(1.5, 0.54, 0.48, { ...HEART, shadow: SOFT_SHADOW, ...film }),
        g.slot(2.26, 0.06, 0.56, 0.29, booth),
        g.slot(2.26, 0.365, 0.56, 0.29, booth),
        g.slot(2.26, 0.67, 0.56, 0.29, booth),
        g.slot(2.94, 0.52, 0.66, 0.42, { ...torn(9), ...film }, -4),
        g.slot(2.96, 0.05, 0.7, 0.44, pol, 4),
        g.square(4.3, 0.4, 0.62, { ...HEART, shadow: SOFT_SHADOW, ...film }),
      ],
      underlay: [rotate(g.shape('paper', 2.22, 0.03, 0.64, 0.94, '#ffffff'), -1)],
      decorations: [
        rotate(g.text('headline', 'We Did It!', 0.06, 0.06, 0.88, { fontFamily: 'Pacifico', fontSize: 130, color: rose, uppercase: false, stroke: { color: '#ffffff', width: 10 }, shadow: { color: 'rgba(58,51,53,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', 'swipe for the chaos →', 0.08, 0.91, 0.5, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 14 } }),
        g.tape(1.2, 0.56, -8),
        g.tape(1.55, 0.055, 4),
        rotate(g.text('handwritten', 'photobooth\nhall of fame', 1.88, 0.2, 0.36, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: rose, lineHeight: 1.0 }), 6),
        g.sticker('bubbles-pastel-round', 1.92, 0.44, 0.3, 0),
        g.text('handwritten', 'I do\n(obviously)', 1.94, 0.49, 0.26, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: ink, lineHeight: 1.0 }),
        g.tape(3.3, 0.04, 6),
        g.sticker('scraps-sticky-yellow', 3.78, 0.54, 0.32, 6),
        rotate(g.text('handwritten', 'bar tab:\n14 espresso\nmartinis', 3.82, 0.585, 0.26, { fontFamily: 'Caveat', fontSize: 44, fontWeight: 700, color: ink, lineHeight: 1.0 }), 6),
        g.text('handwritten', 'Love,\nthe Okafors', 4.08, 0.05, 0.86, { fontFamily: 'Pacifico', fontSize: 100, color: rose, lineHeight: 1.15, shadow: { color: 'rgba(255,255,255,0.9)', blur: 0, offsetX: 4, offsetY: 4 } }),
        g.sticker('confetti', 4.76, 0.3, 0.18, 10),
        g.sticker('fl-1f382', 4.12, 0.8, 0.14, -6),
        g.sticker('sparkles', 0.8, 0.16, 0.12, 0),
        g.sticker('heart', 3.86, 0.36, 0.08, -12, '#70D6FF'),
      ],
    }
  }),
)

const afterDark = idea(
  ['party/351.jpg', 'party/195.jpg', 'party/395.jpg', 'party/407.jpg', 'new-year/660.jpg', 'party/56.jpg'],
  designed({ id: 'wedding-after-dark', name: 'After dark', tags: ['wedding', 'neon'], slots: 6, slides: 4 }, (g) => {
    const pink = '#FF3CAC'
    const cyan = '#2BF5FF'
    const lime = '#C6FF3D'
    const neon = (color: string) => ({ frame: 'line' as const, borderColor: color, cornerRadius: 28, shadow: { color, blur: 36, offsetY: 0 }, filter: 'vivid' as const })
    const glow = (color: string) => ({ color, blur: 28, offsetX: 0, offsetY: 0 })
    return {
      background: gradient(0, [0, '#1A0533'], [0.5, '#090A24'], [1, '#2A0838']),
      slots: [
        g.slot(0.07, 0.33, 1.0, 0.6, neon(pink), -2),
        g.slot(1.16, 0.28, 0.56, 0.66, neon(lime), 2),
        g.slot(1.82, 0.06, 0.84, 0.48, neon(cyan), 3),
        g.slot(1.84, 0.6, 0.8, 0.34, neon(pink), -3),
        g.slot(2.76, 0.4, 0.62, 0.5, neon(lime), 3),
        g.slot(3.42, 0.44, 0.52, 0.48, neon(pink), 3),
      ],
      decorations: [
        g.text('headline', 'AFTER DARK', 0.07, 0.03, 0.88, { fontFamily: 'Bebas Neue', fontSize: 250, color: '#FFE3F3', align: 'left', lineHeight: 0.9, shadow: glow(pink) }),
        g.text('handwritten', 'Mr & Mrs Rivera', 0.08, 0.21, 0.62, { fontFamily: 'Pacifico', fontSize: 56, color: cyan, align: 'left', shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.8, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#090A24', pill: { color: lime, padding: 14 } }),
        g.text('handwritten', 'the DJ took\nrequests\n(big mistake)', 1.14, 0.05, 0.62, { fontFamily: 'Permanent Marker', fontSize: 56, color: lime, align: 'left', lineHeight: 1.05, shadow: glow(lime) }),
        g.text('headline', '2:47AM', 2.74, 0.06, 0.62, { fontFamily: 'Bebas Neue', fontSize: 200, color: '#E6FEFF', align: 'left', lineHeight: 1, shadow: glow(cyan) }),
        g.text('headline', 'LAST DANCE,\nFIRST\nOF MANY', 3.06, 0.06, 0.88, { fontFamily: 'Bebas Neue', fontSize: 130, color: '#FFE3F3', align: 'right', lineHeight: 0.92, shadow: glow(pink) }),
        g.sticker('retro-disco-ball', 2.7, 0.24, 0.16, -8),
        g.sticker('fl-1f942', 2.6, 0.82, 0.13, 10),
        g.sticker('ph-heart', 0.78, 0.25, 0.1, 12, pink),
        g.sticker('twinkle', 1.74, 0.22, 0.07, 0, cyan),
        g.sticker('ph-music-notes', 3.84, 0.86, 0.1, -10, cyan),
      ],
    }
  }),
)

const groovyVows = idea(
  ['summer/64.jpg', 'valentines/1027.jpg', 'summer/778.jpg', 'anniversary/129.jpg', 'friends/695.jpg'],
  designed({ id: 'wedding-groovy-vows', name: 'Groovy vows', tags: ['wedding', 'retro'], slots: 5, slides: 3 }, (g) => {
    const vintage = { filter: 'vintage' as const }
    const card = { frame: 'card' as const, borderColor: '#FFF4DE', shadow: SOFT_SHADOW, ...vintage }
    const brown = '#5A2A0C'
    const orange = '#E8590C'
    const hard = { color: orange, blur: 0, offsetX: 6, offsetY: 6 }
    return {
      background: texture('plaster', ['#FFF1D6', '#F6DDB0'], 5),
      slots: [
        g.slot(0.07, 0.3, 1.0, 0.58, card, -2),
        g.slot(1.14, 0.36, 0.58, 0.56, { ...blob(5), ...vintage }),
        g.slot(1.72, 0.06, 0.7, 0.46, card, -4),
        g.square(2.42, 0.04, 0.54, { ...ELLIPSE, shadow: SOFT_SHADOW, ...vintage }),
        g.slot(1.8, 0.56, 0.6, 0.38, card, 4),
      ],
      underlay: [
        g.shape('rect', 0, 0.8, 3, 0.035, '#E8590C'),
        g.shape('rect', 0, 0.85, 3, 0.035, '#F2A81D'),
        g.shape('rect', 0, 0.9, 3, 0.035, '#7A3B12'),
        circle(g, 2.3, 0.44, 0.68, '#F2A81D'),
      ],
      decorations: [
        g.text('headline', 'TILL DEATH\nDO US BOOGIE', 0.07, 0.04, 0.9, { fontFamily: 'DM Serif Display', fontSize: 118, color: brown, align: 'left', lineHeight: 0.95, shadow: hard }),
        g.text('handwritten', 'Priya + Sam', 0.08, 0.22, 0.5, { fontFamily: 'Pacifico', fontSize: 50, color: orange, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.84, 0.92, 0.2, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFF1D6', pill: { color: brown, padding: 12 } }),
        g.text('handwritten', 'flower power,\nofficially', 1.12, 0.06, 0.56, { fontFamily: 'Pacifico', fontSize: 50, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('headline', 'FAR OUT\nFOREVER', 2.32, 0.52, 0.64, { fontFamily: 'DM Serif Display', fontSize: 110, color: brown, align: 'center', lineHeight: 0.95, shadow: { color: '#FFF1D6', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'EST. 08.08.26 · JAIPUR', 2.32, 0.7, 0.64, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: brown, letterSpacing: 4 }),
        g.sticker('retro-daisy', 0.9, 0.22, 0.16, -10),
        g.sticker('retro-flower-power', 1.6, 0.84, 0.16, 12),
        g.sticker('retro-smiley-flower', 2.3, 0.3, 0.13, -8),
        g.sticker('retro-sunburst', 1.5, 0.12, 0.18, 0, '#F2A81D'),
        g.sticker('retro-rainbow', 2.74, 0.8, 0.16, 6),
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
    return {
      background: texture('linen', ['#F3F0E8', '#E3DED2'], 4),
      slots: [
        g.slot(0.07, 0.4, 0.98, 0.54, bw),
        g.slot(1.14, 0.05, 0.8, 0.5, bw),
        g.slot(1.64, 0.56, 0.82, 0.38, bw),
        g.slot(2.04, 0.05, 0.62, 0.48, bw),
        g.slot(2.6, 0.56, 0.84, 0.38, bw),
        g.square(3.5, 0.52, 0.46, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...bw }),
      ],
      decorations: [
        rule(g, 0.07, 0.035, 0.86, ink, 4),
        g.text('headline', 'The Daily Vows', 0.07, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 132, color: ink, uppercase: false, shadow: null }),
        rule(g, 0.07, 0.17, 0.86, ink, 4),
        g.text('headline', "LOCAL COUPLE\nSAYS 'I DO'", 0.07, 0.19, 0.86, { fontFamily: 'Anton', fontSize: 120, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('headline', '“10/10,\nwould attend\nagain”', 1.14, 0.6, 0.46, { fontFamily: 'DM Serif Display', italic: true, fontSize: 58, color: red, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'FORECAST\n100% chance\nof happy tears.\nLight confetti\nfrom 6pm.', 2.72, 0.06, 0.3, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.45 }),
        g.text('headline', 'EXTRA!\nEXTRA!', 3.08, 0.05, 0.86, { fontFamily: 'Anton', fontSize: 170, color: red, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('headline', "THEY'RE\nMARRIED.", 3.08, 0.31, 0.86, { fontFamily: 'Anton', fontSize: 104, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('arrow-right', 0.82, 0.88, 0.12, 0, red),
        g.sticker('scribbles-emphasis-lines', 1.0, 0.56, 0.09, -100, red),
        g.sticker('scribbles-heart', 3.84, 0.82, 0.12, -10, red),
      ],
    }
  }),
)

const wholeWeekend = idea(
  ['anniversary/129.jpg', 'valentines/365.jpg', 'party/351.jpg', 'party/407.jpg', 'friends/695.jpg', 'valentines/815.jpg', 'summer/778.jpg', 'anniversary/1012.jpg', 'summer/64.jpg'],
  designed({ id: 'wedding-whole-weekend', name: 'The whole weekend', tags: ['wedding', 'pastel'], slots: 9, slides: 7 }, (g) => {
    const matte = { filter: 'matte' as const }
    const soft = { cornerRadius: 26, shadow: SOFT_SHADOW, ...matte }
    const plum = '#4A2545'
    const day = (label: string, x: number, y: number, w: number) => g.text('caption', label, x, y, w, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#FBE7F0', letterSpacing: 2, pill: { color: plum, padding: 16 } })
    const high = (x: number, rotation: number, w = 0.9) => g.slot(x, 0.05, w, 0.43, soft, rotation)
    const low = (x: number, rotation: number, w = 0.9) => g.slot(x, 0.52, w, 0.43, soft, rotation)
    return {
      background: gradient(0, [0, '#F9D9E6'], [0.36, '#E6DEFA'], [0.68, '#D5F1E4'], [1, '#FCE6D2']),
      slots: [
        g.slot(0.07, 0.37, 1.0, 0.57, soft),
        high(1.16, 3),
        low(1.84, -2),
        high(2.52, -2),
        low(3.2, 3),
        high(3.88, 2),
        low(4.56, -3),
        high(5.24, 3, 0.82),
        low(5.92, -2, 0.86),
      ],
      decorations: [
        g.text('headline', 'The Whole\nWeekend', 0.07, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: plum, align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
        g.text('handwritten', "Lena & Kofi's wedding, start to finish", 0.08, 0.28, 0.86, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: plum, align: 'left' }),
        day('FRI · welcome drinks, zero chill', 1.12, 0.58, 0.64),
        day('SAT · first dance: 9/10', 3.38, 0.2, 0.48),
        day('SUN · recovery brunch', 5.42, 0.62, 0.48),
        g.text('headline', 'See you at\nthe first\nanniversary', 6.1, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 112, color: plum, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null }),
        g.shape('line', 0.06, 0.965, 6.88, 0.01, 'none', 0, { stroke: { color: plum, width: 2 } }),
        g.tape(1.6, 0.035, -5),
        g.tape(2.96, 0.035, 4),
        g.tape(5.64, 0.035, -3),
        g.sticker('arrow-right', 0.84, 0.18, 0.12, 0, plum),
        g.sticker('fl-1f490', 2.1, 0.1, 0.22, -8),
        g.sticker('hearts-trio', 4.84, 0.12, 0.14, 8, '#E07AA8'),
        g.sticker('ph-butterfly', 4.14, 0.66, 0.14, 14, '#B0417E'),
        g.sticker('fl-1f48d', 6.72, 0.42, 0.13, -10),
        g.sticker('retro-chrome-sparkle', 2.86, 0.7, 0.1, 0),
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
    const perf = Array.from({ length: 9 }, (_, i) => g.shape('rect', 1.075, 0.07 + i * 0.034, 0.008, 0.018, 'rgba(20,22,58,0.35)'))
    return {
      background: gradient(90, [0, '#2B4BEA'], [1, '#1A2C9E']),
      slots: [
        g.slot(0.06, 0.42, 0.96, 0.54, card, -2),
        g.slot(1.12, 0.44, 0.62, 0.5, card, 3),
        g.slot(1.5, 0.05, 0.8, 0.44, card, -3),
        g.slot(1.8, 0.56, 0.6, 0.38, card, 3),
        g.slot(2.38, 0.05, 0.56, 0.36, card, 3),
      ],
      underlay: [
        g.shape('rect', 0.07, 0.04, 1.32, 0.34, cream, 0, { cornerRadius: 34 }),
        circle(g, 1.04, 0.005, 0.08, cobalt),
        circle(g, 1.04, 0.35, 0.08, cobalt),
        ...perf,
        rotate(g.shape('rect', 2.4, 0.66, 0.52, 0.24, cream, 0, { cornerRadius: 10 }), 2),
      ],
      decorations: [
        g.text('headline', 'ADMIT TWO', 0.13, 0.06, 0.92, { fontFamily: 'Anton', fontSize: 190, color: ink, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('handwritten', 'Noor & Eli', 0.14, 0.205, 0.5, { fontFamily: 'Caveat', fontSize: 80, fontWeight: 700, color: cobalt, align: 'left' }),
        mono('SAT 03.10.26\nDOORS 3PM', 0.62, 0.22, 0.4, { fontSize: 24, lineHeight: 1.45, color: tomato }),
        mono('ROW 1\nSEAT\nFOREVER', 1.12, 0.1, 0.26, { fontSize: 32, color: tomato, lineHeight: 1.2 }),
        g.text('headline', 'NO REFUNDS,\nNO REGRETS', 2.08, 0.44, 0.86, { fontFamily: 'Anton', fontSize: 100, color: cream, align: 'right', lineHeight: 1.0, shadow: null }),
        rotate(mono('ITINERARY\n4:00  VOWS\n7:00  DINNER\n9:00  DANCING\n2:00  TAXI', 2.44, 0.675, 0.46, { fontSize: 21, lineHeight: 1.4 }), 2),
        g.sticker('arrow-right', 0.84, 0.86, 0.13, 0, tomato),
        g.sticker('fl-1f48c', 2.14, 0.8, 0.13, -10),
        g.sticker('sparkle', 2.3, 0.4, 0.08, 0, cream),
      ],
    }
  }),
)

const goldenHour = idea(
  ['vacation/947.jpg', 'anniversary/129.jpg', 'friends/695.jpg', 'summer/646.jpg', 'valentines/815.jpg', 'summer/777.jpg'],
  designed({ id: 'wedding-golden-hour', name: 'Golden hour vows', tags: ['wedding', 'sky'], slots: 6, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const }
    const print = { frame: 'print' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, ...warm }
    const lift = { color: 'rgba(40,12,30,0.45)', blur: 22, offsetX: 0, offsetY: 4 }
    const pill = { fontFamily: 'Inter', fontSize: 22, fontWeight: 700 as const, color: '#3B1530', letterSpacing: 3, pill: { color: '#FFE6C7', padding: 12 } }
    const big = (text: string, x: number, y: number, w: number, size: number, align: 'left' | 'right' = 'left') => g.text('headline', text, x, y, w, { fontFamily: 'Oswald', fontWeight: 700, fontSize: size, color: '#ffffff', align, lineHeight: 0.92, shadow: lift })
    return {
      background: sky('qwantani_sunset_puresky', 0.12),
      slots: [
        g.slot(0.07, 0.33, 1.0, 0.58, print, -2),
        g.slot(1.14, 0.24, 0.6, 0.7, { ...ARCH, shadow: DEEP_SHADOW, ...warm }),
        g.slot(1.82, 0.05, 0.86, 0.5, print, -2),
        g.slot(1.84, 0.6, 0.78, 0.34, print, 2),
        g.slot(2.7, 0.52, 0.64, 0.42, print, 3),
        g.slot(3.4, 0.05, 0.54, 0.4, print, 3),
      ],
      decorations: [
        big('FOREVER\nSTARTS NOW', 0.07, 0.04, 0.88, 160),
        g.text('caption', 'OIA · 21.08.26 · SWIPE →', 0.6, 0.885, 0.44, pill),
        g.text('handwritten', 'even the sun\nshowed up', 1.14, 0.06, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 58, color: '#ffffff', align: 'left', lineHeight: 1.1, shadow: lift }),
        big('8:14PM', 2.74, 0.05, 0.62, 160),
        g.text('caption', 'the exact minute we said it', 2.74, 0.2, 0.38, { ...pill, letterSpacing: 0 }),
        big('SAME TIME\nNEXT YEAR?', 3.06, 0.52, 0.88, 120, 'right'),
        g.sticker('retro-sunset', 3.54, 0.8, 0.18, 0),
        g.sticker('ph-heart', 1.62, 0.18, 0.08, -12, '#FFE6C7'),
        g.sticker('twinkle', 0.86, 0.08, 0.08, 0, '#FFE6C7'),
        g.sticker('twinkle', 3.2, 0.36, 0.07, 0, '#FFE6C7'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [chapelBells, orderOfService, confettiChaos, afterDark, groovyVows, dailyVows, wholeWeekend, admitTwo, goldenHour]
