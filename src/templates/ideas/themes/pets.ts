import { readingOrder } from '../../../model/geometry'
import { blob, DEEP_SHADOW, designed, ELLIPSE, gradient, HEART, POLAROID, sky, SOFT_SHADOW, texture, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (photos: string[], t: DesignedTemplate): Idea => {
  const slots = t.build(t.slides, 'portrait').slots
  return { occasion: 'pets', ...t, samples: readingOrder(slots.map((r, i) => ({ x: r.x, y: r.y, i }))).map((r) => photos[r.i]) }
}

const goodBoyGazette = idea(
  ['pets/837.jpg', 'pets/169.jpg', 'pets/1062.jpg', 'pets/659.jpg', 'pets/237.jpg'],
  designed({ id: 'pets-good-boy-gazette', name: 'Good boy gazette', tags: ['pets', 'bold'], slots: 5, slides: 4 }, (g) => {
    const navy = '#1A1A2E'
    const mint = '#CBF3F0'
    const v = 'vivid' as const
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', filter: v }
    const pop = { color: '#FFFFFF', stroke: { color: navy, width: 5 }, shadow: { color: navy, blur: 0, offsetX: 10, offsetY: 10 } }
    return {
      background: gradient(0, [0, '#FF9F1C'], [0.35, '#FF9F1C'], [0.35, '#2EC4B6'], [0.65, '#2EC4B6'], [0.65, '#FF9F1C'], [1, '#FF9F1C']),
      slots: [
        g.slot(0.06, 0.33, 1.06, 0.62, { ...blob(4), shadow: SOFT_SHADOW, filter: v }),
        g.slot(1.82, 0.05, 0.84, 0.46, card, -3),
        g.square(1.22, 0.5, 0.58, { ...HEART, shadow: SOFT_SHADOW, filter: v }),
        g.slot(2.5, 0.52, 0.86, 0.42, card, 3),
        g.slot(2.8, 0.05, 0.84, 0.44, card, 2),
      ],
      underlay: [circle(g, 1.17, 0.47, 0.68, mint), rotate(g.shape('paper', 1.18, 0.06, 0.56, 0.27, mint), 3)],
      decorations: [
        g.text('headline', 'BISCUIT', 0.06, 0.03, 0.88, { fontSize: 270, align: 'left', lineHeight: 1, ...pop }),
        g.text('caption', "world's okayest dog", 0.08, 0.255, 0.7, { fontFamily: 'Permanent Marker', fontSize: 58, color: navy, align: 'left' }),
        g.sticker('scribbles-swoosh-underline', 0.08, 0.17, 0.4, -3, '#FFFFFF'),
        g.text('caption', 'SWIPE →', 0.74, 0.91, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#FFFFFF', pill: { color: navy, padding: 14 } }),
        rotate(g.text('caption', 'OFFICIAL STATS\nnaps: 14 a day\nzoomies: daily\ncrimes: many\nregrets: none', 1.24, 0.09, 0.46, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: navy, align: 'left', lineHeight: 1.45 }), 3),
        g.sticker('labels-rosette', 2.06, 0.55, 0.2, -8),
        g.text('caption', 'BEST IN SHOW\n(self-awarded)', 2.04, 0.76, 0.42, { fontFamily: 'Poppins', fontSize: 32, fontWeight: 700, color: navy, align: 'left', lineHeight: 1.15 }),
        g.text('headline', '10/10\nNO NOTES', 3.42, 0.6, 0.56, { fontSize: 140, align: 'left', lineHeight: 0.98, ...pop }),
        g.sticker('fl-1f43e', 3.7, 0.42, 0.16, 12),
        g.sticker('fl-1f356', 1.08, 0.8, 0.14, -10),
        g.sticker('shine', 0.82, 0.25, 0.12, 0, '#FFFFFF'),
        g.sticker('retro-sparkle-burst', 1.72, 0.44, 0.1, 0, '#FFFFFF'),
      ],
    }
  }),
)

const portraitOfAGentleman = idea(
  ['pets/237.jpg', 'pets/1025.jpg', 'pets/1062.jpg', 'pets/837.jpg', 'pets/659.jpg'],
  designed({ id: 'pets-portrait-of-a-gentleman', name: 'Portrait of a gentleman', tags: ['pets', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const gilt = '#D9C5A0'
    const gold = '#B08D57'
    const canvas = '#F3EBDD'
    const art = (filter: 'warm' | 'noir') => ({ frame: 'matte' as const, borderColor: canvas, shadow: DEEP_SHADOW, filter })
    const frame = (x: number, y: number, w: number, h: number) => g.shape('rect', x - 0.035, y - 0.028, w + 0.07, h + 0.056, gold, 0, { stroke: { color: gilt, width: 6 } })
    const plaque = (t: string, x: number, y: number, w: number) => [
      g.shape('rect', x, y, w, 0.075, canvas, 0, { cornerRadius: 4 }),
      g.text('caption', t, x + 0.02, y + 0.012, w - 0.04, { fontFamily: 'Space Mono', fontSize: 19, fontWeight: 700, color: '#1F2A24', lineHeight: 1.35 }),
    ]
    return {
      background: texture('linen', ['#1F2A24', '#2B3A31'], 6),
      slots: [
        g.slot(0.1, 0.33, 1.02, 0.56, art('warm')),
        g.slot(1.28, 0.06, 0.84, 0.5, art('warm')),
        g.slot(2.24, 0.06, 0.64, 0.38, art('warm')),
        g.slot(2.5, 0.52, 0.9, 0.42, art('noir')),
        g.square(3.46, 0.36, 0.5, { ...ELLIPSE, shadow: DEEP_SHADOW, filter: 'warm' }),
      ],
      underlay: [
        frame(0.1, 0.33, 1.02, 0.56),
        frame(1.28, 0.06, 0.84, 0.5),
        frame(2.24, 0.06, 0.64, 0.38),
        frame(2.5, 0.52, 0.9, 0.42),
        circle(g, 3.43, 0.336, 0.56, gold),
        g.shape('rect', 0, 0.965, 4, 0.004, gilt),
      ],
      decorations: [
        g.text('caption', 'Portrait of\nBiscuit', 0.08, 0.05, 0.66, { fontFamily: 'Playfair Display', fontSize: 110, color: gilt, align: 'left', lineHeight: 1.02 }),
        g.text('caption', 'Oil on couch, 2026', 0.08, 0.225, 0.6, { fontFamily: 'Lora', fontSize: 40, italic: true, color: canvas, align: 'left' }),
        g.text('caption', 'enter the gallery →', 0.5, 0.92, 0.44, { fontFamily: 'Lora', fontSize: 32, italic: true, color: gilt, align: 'right' }),
        ...plaque('THE THIEF OF SOCKS (DETAIL)\nMIXED MEDIA, 2025', 1.42, 0.63, 0.5),
        g.shape('rect', 1.42, 0.76, 0.5, 0.1, 'rgba(0,0,0,0)', 0, { stroke: { color: gilt, width: 3 } }),
        g.text('caption', 'PLEASE DO NOT\nFEED THE ART', 1.44, 0.782, 0.46, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: gilt, lineHeight: 1.4, letterSpacing: 2 }),
        g.text('caption', 'Priceless.\nDo not touch.\n(He bites.)', 3.08, 0.06, 0.86, { fontFamily: 'Playfair Display', fontSize: 80, italic: true, color: gilt, align: 'left', lineHeight: 1.05 }),
        g.sticker('ph-crown-simple', 2.14, 0.68, 0.14, -8, gilt),
        g.sticker('labels-rosette', 3.8, 0.66, 0.16, 10),
        g.sticker('ph-paw-print', 1.12, 0.14, 0.09, -14, gilt),
      ],
    }
  }),
)

const pawPrintDiary = idea(
  ['pets/237.jpg', 'pets/837.jpg', 'pets/169.jpg', 'pets/1062.jpg', 'pets/40.jpg', 'pets/659.jpg', 'pets/1025.jpg'],
  designed({ id: 'pets-paw-print-diary', name: 'Paw-print diary', tags: ['pets', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
    const red = '#FF6B6B'
    const brown = '#5D4037'
    const f = 'film' as const
    const pol = { ...POLAROID, filter: f }
    const bubble = (t: string, x: number, y: number, size: number, r: number) => [
      g.sticker('bubbles-round', x, y, size, r, '#FFFFFF'),
      rotate(g.text('handwritten', t, x + size * 0.12, y + size * 0.2, size * 0.76, { fontSize: 50, fontWeight: 700, color: brown, lineHeight: 1.0 }), r),
    ]
    return {
      background: texture('paper', ['#FFF6E5', '#F7E7C6'], 9),
      slots: [
        g.slot(0.07, 0.31, 0.86, 0.62, pol, 3),
        g.slot(0.92, 0.04, 0.62, 0.4, pol, -5),
        g.slot(1.3, 0.48, 0.96, 0.46, pol, -3),
        g.square(2.36, 0.52, 0.56, { ...HEART, shadow: SOFT_SHADOW, filter: f }),
        g.slot(2.5, 0.05, 0.84, 0.44, pol, 4),
        g.slot(3.4, 0.5, 0.9, 0.44, pol, -4),
        g.slot(4.38, 0.32, 0.56, 0.6, pol, 4),
      ],
      underlay: [
        rotate(g.shape('paper', 0.06, 0.04, 0.88, 0.24, '#FFE66D'), -3),
        rotate(g.shape('paper', 1.58, 0.05, 0.44, 0.34, '#FFFFFF'), 2),
      ],
      decorations: [
        rotate(g.text('handwritten', 'A day in the life\nof Biscuit', 0.08, 0.065, 0.84, { fontFamily: 'Pacifico', fontSize: 76, color: red, lineHeight: 1.2 }), -3),
        g.tape(0.5, 0.31, -5),
        g.tape(1.22, 0.04, 8),
        g.tape(1.78, 0.48, -4),
        g.tape(2.92, 0.05, -7),
        g.tape(3.84, 0.5, 4),
        g.tape(4.66, 0.32, 5),
        rotate(g.text('handwritten', 'swipe for the drama →', 0.4, 0.865, 0.5, { fontSize: 46, fontWeight: 700, color: red, align: 'right', lineHeight: 1.0 }), 3),
        rotate(g.text('caption', 'TREATS LOG\n08:00 ...... 1\n11:00 ...... 3\n15:00 . "just one"\nTOTAL: too many', 1.61, 0.085, 0.4, { fontFamily: 'Space Mono', fontSize: 27, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.6 }), 2),
        ...bubble('I was\nframed', 2.08, 0.06, 0.34, 4),
        rotate(g.text('handwritten', '18:00 — walk?\nWALK?!', 3.42, 0.1, 0.5, { fontSize: 64, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.0 }), -3),
        rotate(g.text('handwritten', 'goodnight,\ngood boy', 4.08, 0.06, 0.86, { fontFamily: 'Pacifico', fontSize: 90, color: red, align: 'left', lineHeight: 1.15 }), -2),
        g.sticker('washi-dots-blush', 1.86, 0.02, 0.16, 10),
        g.sticker('fl-1f43e', 1.06, 0.84, 0.13, -20),
        g.sticker('fl-1f3be', 3.0, 0.6, 0.13, 12),
        g.sticker('ph-bone', 2.12, 0.4, 0.11, -30, red),
        g.sticker('fl-1f4a4', 4.8, 0.24, 0.15, 10),
      ],
    }
  }),
)

const zoomies = idea(
  ['pets/659.jpg', 'pets/169.jpg', 'pets/237.jpg', 'pets/1025.jpg', 'pets/837.jpg'],
  designed({ id: 'pets-3am-zoomies', name: '3AM zoomies', tags: ['pets', 'neon'], slots: 5, slides: 4 }, (g) => {
    const lime = '#B6FF3B'
    const pink = '#FF3CAC'
    const blue = '#4CC9F0'
    const dark = '#120428'
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 30, offsetY: 0 }, filter: 'film' as const })
    const streak = (x: number, y: number, w: number, c: string) => g.shape('rect', x, y, w, 0.007, c, 0, { cornerRadius: 4 })
    const oswald = (t: string, x: number, y: number, w: number, size: number, c: string) => g.text('caption', t, x, y, w, { fontFamily: 'Oswald', fontSize: size, fontWeight: 700, color: c, align: 'left', lineHeight: 0.95, shadow: glow(c) })
    const mono = (t: string, x: number, y: number, w: number, c: string, size = 26) => g.text('caption', t, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color: c, align: 'left', lineHeight: 1.5 })
    return {
      background: gradient(90, [0, dark], [0.6, '#24075A'], [1, '#3A0CA3']),
      slots: [
        g.slot(0.06, 0.37, 0.9, 0.57, neon(lime), -2),
        g.slot(0.72, 0.03, 0.7, 0.3, neon(pink), 3),
        g.slot(1.28, 0.46, 0.98, 0.48, neon(blue), 2),
        g.slot(2.38, 0.04, 0.96, 0.48, neon(pink), -2),
        g.slot(3.06, 0.52, 0.88, 0.42, neon(lime), 2),
      ],
      underlay: [
        streak(0.56, 0.338, 1.1, lime),
        streak(0.86, 0.352, 0.6, pink),
        streak(1.3, 0.425, 1.0, blue),
        streak(2.2, 0.545, 1.0, pink),
        streak(2.5, 0.56, 0.6, lime),
        streak(0, 0.965, 4, pink),
      ],
      decorations: [
        oswald('3AM', 0.06, 0.01, 0.6, 240, lime),
        oswald('ZOOMIES', 0.06, 0.19, 0.66, 170, pink),
        g.text('caption', 'FOLLOW THE BLUR →', 0.6, 0.905, 0.36, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: dark, pill: { color: pink, padding: 14 } }),
        mono('SPEED: YES\nDIRECTION: ALL\nREASON: NONE\nWITNESSES: 1 CAT', 1.46, 0.08, 0.52, lime, 30),
        oswald('0–60 IN\n0.4 SEC', 2.32, 0.62, 0.66, 120, blue),
        oswald('BACK TO\nSLEEP.', 3.42, 0.08, 0.54, 120, lime),
        g.sticker('fl-26a1', 0.42, 0.04, 0.14, 12),
        g.sticker('fl-1f4a8', 1.22, 0.36, 0.1, 0),
        g.sticker('fl-1f415', 2.1, 0.3, 0.14, -8),
        g.sticker('ph-lightning', 2.86, 0.84, 0.1, -12, lime),
        g.sticker('twinkle', 3.86, 0.38, 0.07, 0, pink),
      ],
    }
  }),
)

const mostWanted = idea(
  ['pets/837.jpg', 'pets/1062.jpg', 'pets/169.jpg', 'pets/40.jpg', 'pets/237.jpg', 'pets/659.jpg'],
  designed({ id: 'pets-most-wanted', name: 'Most wanted', tags: ['pets', 'stationery'], slots: 6, slides: 5 }, (g) => {
    const ink = '#2B1D14'
    const red = '#C0392B'
    const paper = '#F6E9CB'
    const pr = { frame: 'print' as const, borderColor: '#FFFDF5', shadow: SOFT_SHADOW, filter: 'vintage' as const }
    const string = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = (x2 - x1) * 1080
      const dy = (y2 - y1) * 1350
      const len = Math.hypot(dx, dy) / 1080
      return g.shape('rect', (x1 + x2) / 2 - len / 2, (y1 + y2) / 2 - 0.002, len, 0.004, red, (Math.atan2(dy, dx) * 180) / Math.PI)
    }
    const pins: [number, number][] = [[1.24, 0.075], [2.32, 0.09], [3.1, 0.065], [4.06, 0.5]]
    return {
      background: texture('plaster', ['#E9D5AC', '#D6BC88'], 4),
      slots: [
        g.slot(0.1, 0.29, 0.76, 0.6, pr),
        g.slot(0.86, 0.05, 0.76, 0.42, pr, 3),
        g.slot(1.3, 0.5, 0.96, 0.44, pr, -2),
        g.slot(2.62, 0.04, 0.96, 0.46, pr, -3),
        g.slot(2.4, 0.56, 0.9, 0.38, pr, 3),
        g.slot(3.52, 0.46, 1.04, 0.49, pr, -2),
      ],
      underlay: [g.shape('paper', 0.05, 0.03, 0.86, 0.94, paper), rotate(g.shape('rect', 2.04, 0.07, 0.52, 0.27, '#FFFDF5'), 2)],
      decorations: [
        g.text('caption', 'WANTED', 0.06, 0.05, 0.84, { fontFamily: 'Abril Fatface', fontSize: 190, color: ink, lineHeight: 1 }),
        g.text('caption', 'for crimes against the sofa', 0.06, 0.215, 0.84, { fontFamily: 'Lora', fontSize: 42, italic: true, color: ink }),
        rotate(g.shape('torn-strip', 0.5, 0.9, 0.56, 0.075, red), -4),
        rotate(g.text('caption', 'CASE FILE #0042 →', 0.52, 0.916, 0.52, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#FFFFFF' }), -4),
        ...pins.slice(1).map(([x, y], i) => string(pins[i][0], pins[i][1], x, y)),
        ...pins.map(([x, y]) => g.sticker('scraps-pushpin', x - 0.035, y - 0.04, 0.07, 0)),
        rotate(g.text('caption', "SUSPECT NOTES:\n- extremely fluffy\n- armed with puppy eyes\n- motive: snacks\n- alibi: 'was napping'", 2.08, 0.115, 0.46, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.55 }), 2),
        g.text('caption', 'CASE\nCLOSED', 4.08, 0.06, 0.86, { fontFamily: 'Abril Fatface', fontSize: 170, color: ink, align: 'left', lineHeight: 1 }),
        g.text('caption', 'verdict: too cute to convict', 4.08, 0.33, 0.86, { fontFamily: 'Permanent Marker', fontSize: 42, color: red, align: 'left', lineHeight: 1.1 }),
        g.sticker('fl-1f9e6', 1.12, 0.84, 0.12, -14),
        g.sticker('fl-1f96a', 3.66, 0.3, 0.12, 10),
      ],
    }
  }),
)

const holoCard = idea(
  ['pets/1025.jpg', 'pets/40.jpg', 'pets/237.jpg', 'pets/659.jpg', 'pets/1062.jpg'],
  designed({ id: 'pets-holo-card', name: 'Holo card', tags: ['pets', 'y2k'], slots: 5, slides: 3 }, (g) => {
    const purple = '#2D0B59'
    const lemon = '#FFF27A'
    const cardFill = '#FFF8E1'
    const v = 'vivid' as const
    const card = (x: number, y: number, w: number, h: number) => [
      g.shape('rect', x + 0.018, y + 0.014, w, h, purple, 0, { cornerRadius: 30 }),
      g.shape('rect', x, y, w, h, cardFill, 0, { stroke: { color: purple, width: 6 }, cornerRadius: 30 }),
    ]
    const mono = (t: string, x: number, y: number, w: number, size = 22, align: 'left' | 'right' | 'center' = 'left') => g.text('caption', t, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color: purple, align, lineHeight: 1.45 })
    const chrome = { color: lemon, stroke: { color: purple, width: 6 }, shadow: { color: '#FF7AD9', blur: 0, offsetX: 8, offsetY: 8 } }
    return {
      background: texture('mesh', ['#7B5CFF', '#FF7AD9', '#5CE1E6'], 12),
      slots: [
        g.slot(0.08, 0.215, 1.04, 0.58, { cornerRadius: 14, filter: v }),
        g.slot(1.29, 0.08, 0.62, 0.33, { cornerRadius: 14, filter: v }),
        g.square(1.24, 0.6, 0.46, { ...ELLIPSE, filter: v }),
        g.square(1.8, 0.52, 0.56, { ...HEART, shadow: SOFT_SHADOW, filter: v }),
        g.slot(2.45, 0.07, 0.48, 0.48, { cornerRadius: 14, filter: v }),
      ],
      underlay: [...card(0.05, 0.19, 1.1, 0.77), ...card(1.26, 0.05, 0.68, 0.5), circle(g, 1.215, 0.58, 0.51, '#E9E4FF'), ...card(2.42, 0.04, 0.54, 0.54)],
      decorations: [
        g.text('headline', 'BISCUIT', 0.06, 0.025, 0.6, { fontSize: 170, align: 'left', lineHeight: 1, ...chrome }),
        mono('PUPPY EYES ....... 100\nNAP ATTACK ........ 80\nSOCK THEFT ........ 60', 0.1, 0.815, 0.5, 24),
        g.text('caption', 'NEXT >>', 0.84, 0.86, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: purple, pill: { color: lemon, padding: 12 } }),
        mono('CAT FOUND · RARE\nABILITY: judges you\nsilently, forever', 1.3, 0.42, 0.6, 22),
        g.text('caption', 'GOTTA\nPET EM\nALL', 2.06, 0.06, 0.34, { fontFamily: 'Anton', fontSize: 110, align: 'left', lineHeight: 0.98, ...chrome }),
        g.text('caption', 'TRADES? ABSOLUTELY NOT.', 2.42, 0.62, 0.54, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: purple, padding: 12 } }),
        g.sticker('retro-chrome-sparkle', 0.66, 0.03, 0.14, 10),
        g.sticker('retro-y2k-star', 1.06, 0.12, 0.12, -10),
        g.sticker('fl-1f48e', 2.8, 0.72, 0.12, 10),
        g.sticker('fl-26a1', 2.12, 0.36, 0.11, 14),
        g.sticker('retro-chrome-sparkle', 2.5, 0.8, 0.12, -8),
      ],
    }
  }),
)

const gotchaDay = idea(
  ['pets/237.jpg', 'anniversary/1012.jpg', 'pets/169.jpg', 'pets/659.jpg', 'pets/40.jpg', 'pets/1025.jpg', 'pets/837.jpg', 'pets/1062.jpg'],
  designed({ id: 'pets-gotcha-day', name: 'Gotcha day', tags: ['pets', 'pastel'], slots: 8, slides: 5 }, (g) => {
    const plum = '#4A2545'
    const pink = '#FFC8DD'
    const m = 'matte' as const
    const soft = (style: object) => ({ ...style, shadow: SOFT_SHADOW, filter: m })
    const story = (t: string, x: number, y: number, w: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontSize: 50, fontWeight: 700, color: plum, align: 'left', lineHeight: 1.05, pill: { color: pink, padding: 14 } })
    return {
      background: texture('watercolor', ['#FFF7F3', '#FDE2E4', '#E3D7FF'], 7),
      slots: [
        g.slot(0.08, 0.28, 0.84, 0.68, soft({ mask: { kind: 'arch' } })),
        g.slot(0.76, 0.03, 0.62, 0.38, soft(blob(11))),
        g.slot(1.24, 0.42, 0.92, 0.54, soft({ mask: { kind: 'arch' } })),
        g.slot(1.5, 0.05, 0.6, 0.3, soft({ cornerRadius: 40 })),
        g.slot(2.3, 0.05, 0.9, 0.42, soft({ cornerRadius: 40 })),
        g.square(2.36, 0.58, 0.48, soft(ELLIPSE)),
        g.slot(3.06, 0.5, 1.04, 0.46, soft({ cornerRadius: 40 })),
        g.square(4.4, 0.32, 0.54, soft(HEART)),
      ],
      underlay: [
        circle(g, 0.0, 0.26, 0.92, '#FFD6C9'),
        circle(g, 1.36, 0.0, 0.72, '#CDEFE3'),
        circle(g, 2.3, 0.52, 0.6, '#E3D7FF'),
        circle(g, 4.3, 0.26, 0.72, '#FFC8DD'),
      ],
      decorations: [
        g.text('caption', 'Happy\nGotcha Day', 0.06, 0.04, 0.68, { fontFamily: 'DM Serif Display', fontSize: 140, color: plum, align: 'left', lineHeight: 0.98 }),
        g.sticker('arrow-right', 0.8, 0.86, 0.13, 0, plum),
        story('Day one: tiny, terrified,\nimmediately ours', 1.5, 0.33, 0.48),
        story("Year one: learned 'sit'\n(sometimes)", 2.3, 0.48, 0.44),
        story('Year two: stole a whole\nbaguette. no regrets', 3.36, 0.08, 0.44),
        g.text('caption', 'Forever\nyour human', 4.08, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 124, color: plum, align: 'left', lineHeight: 1 }),
        story('Year three: runs the house', 4.4, 0.8, 0.5),
        g.sticker('heart-sparkle', 0.72, 0.4, 0.12, 10, '#F27BA5'),
        g.sticker('fl-1f43e', 1.06, 0.82, 0.12, -12),
        g.sticker('fl-1f9f8', 2.86, 0.8, 0.14, 8),
        g.sticker('fl-1f956', 3.88, 0.24, 0.14, -20),
        g.sticker('fl-1f382', 4.72, 0.26, 0.16, -6),
      ],
    }
  }),
)

const coverDog = idea(
  ['pets/837.jpg', 'pets/237.jpg', 'pets/1025.jpg', 'pets/40.jpg', 'pets/169.jpg', 'pets/1062.jpg', 'pets/659.jpg'],
  designed({ id: 'pets-cover-dog', name: 'Cover dog', tags: ['pets', 'magazine'], slots: 7, slides: 6 }, (g) => {
    const ink = '#111111'
    const red = '#FF2A2A'
    const bw = { filter: 'bw' as const }
    const inter = (t: string, x: number, y: number, w: number, c = ink, size = 22, extra = {}) => g.text('caption', t, x, y, w, { fontFamily: 'Inter', fontSize: size, fontWeight: 700, color: c, align: 'left', letterSpacing: 3, lineHeight: 1.5, ...extra })
    const bars = [0, 2, 3, 6, 8, 9, 12, 13, 15, 18, 19, 21, 24, 26, 27, 30].map((b, i) => g.shape('rect', 5.71 + b * 0.0068, 0.845, i % 3 ? 0.0045 : 0.009, 0.06, ink))
    return {
      background: { kind: 'solid', color: '#F2F0EB' },
      slots: [
        g.slot(0.06, 0.27, 0.88, 0.68, bw),
        g.slot(1.44, 0.34, 1.04, 0.6, bw),
        g.slot(2.58, 0.04, 0.88, 0.5, bw),
        g.slot(3.04, 0.58, 0.44, 0.38, bw),
        g.slot(3.52, 0.44, 1.0, 0.52, bw),
        g.slot(4.62, 0.04, 0.9, 0.5, bw),
        g.slot(5.56, 0.06, 0.38, 0.44, bw),
      ],
      underlay: [g.shape('rect', 1.06, 0.28, 0.34, 0.005, red), g.shape('rect', 5.7, 0.835, 0.24, 0.08, '#FFFFFF')],
      decorations: [
        g.text('caption', 'WOOF', 0.04, 0.01, 0.92, { fontFamily: 'Playfair Display', fontSize: 280, fontWeight: 700, color: ink, lineHeight: 0.86 }),
        inter('VOL. 03 · NOV 2026 · THE GOOD BOY ISSUE', 0.06, 0.226, 0.88, ink, 18, { align: 'center' }),
        g.shape('rect', 0.84, 0.55, 0.56, 0.06, red),
        inter('STORY ON P.2 →', 0.88, 0.565, 0.5, '#FFFFFF', 22),
        g.text('caption', 'THE INTERVIEW\nQ. Favourite food?\nA. Yours.\nQ. Hobbies?\nA. Napping, competitively.\nQ. Biggest fear?\nA. The vacuum.', 1.06, 0.06, 0.4, { fontFamily: 'Inter', fontSize: 27, color: ink, align: 'left', lineHeight: 1.45 }),
        g.text('caption', '“I contain\nmultitudes\n(of treats).”', 2.06, 0.06, 0.5, { fontFamily: 'Playfair Display', fontSize: 70, italic: true, color: red, align: 'left', lineHeight: 1.08 }),
        g.text('caption', 'Next month:\nThe bath\nincident.', 5.08, 0.56, 0.6, { fontFamily: 'Playfair Display', fontSize: 96, italic: true, color: ink, align: 'left', lineHeight: 1.02 }),
        g.sticker('ph-crown-simple', 1.14, 0.72, 0.13, -10, red),
        g.sticker('ph-paw-print', 4.12, 0.18, 0.13, -14, red),
        g.sticker('fl-1f43e', 5.62, 0.6, 0.12, 12),
        ...bars,
      ],
    }
  }),
)

const walkies = idea(
  ['pets/169.jpg', 'photo-dump/103.jpg', 'pets/659.jpg', 'hiking/287.jpg', 'anniversary/1012.jpg', 'pets/1025.jpg', 'pets/1062.jpg'],
  designed({ id: 'pets-walkies', name: 'Walkies', tags: ['pets', 'big-type'], slots: 7, slides: 7 }, (g) => {
    const navy = '#12355B'
    const orange = '#FF6B35'
    const pol = { ...POLAROID, filter: 'fade' as const }
    const letters = 'WALKIES'.split('').map((c, i) => g.text('headline', c, i + 0.02, i % 2 ? 0.52 : 0.03, 0.42, { fontSize: 600, color: '#FFFFFF', lineHeight: 1, shadow: { color: 'rgba(18,53,91,0.35)', blur: 30, offsetX: 0, offsetY: 10 } }))
    const walk = [1, 2, 3, 4, 5, 6].map((k) => g.slot(k - 0.54, k % 2 ? 0.03 : 0.5, 1.08, 0.47, pol, k % 2 ? -2 : 2))
    const time = (t: string, k: number) => g.text('caption', t, k + 0.56, 0.2, 0.42, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: navy, pill: { color: '#FFFFFF', padding: 10 } })
    return {
      background: sky('qwantani_mid_morning_puresky', 0.12, 0),
      slots: [g.slot(0.05, 0.5, 0.9, 0.47, pol, -2), ...walk],
      underlay: [...letters, g.shape('rect', 0, 0.975, 7, 0.008, orange)],
      decorations: [
        g.text('caption', 'A WALK IN 7 PARTS →', 0.56, 0.9, 0.4, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: orange, padding: 12 } }),
        time('08:04 · already pulling', 1),
        time('08:15 · smelled everything', 3),
        time('08:47 · refused to go home', 5),
        g.text('caption', 'same time\ntomorrow?', 6.58, 0.58, 0.4, { fontFamily: 'Permanent Marker', fontSize: 70, color: navy, align: 'left', lineHeight: 1.05 }),
        g.sticker('fl-1f3be', 1.72, 0.3, 0.12, 15),
        g.sticker('fl-1f415', 3.7, 0.29, 0.16, -6),
        g.sticker('ph-tree', 5.72, 0.29, 0.14, 0, '#2F8F46'),
        g.sticker('sun', 6.66, 0.06, 0.22, 0, '#FFD23F'),
        g.sticker('fl-1f43e', 2.7, 0.68, 0.1, -20),
        g.sticker('fl-1f43e', 4.7, 0.68, 0.1, 20),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [goodBoyGazette, portraitOfAGentleman, pawPrintDiary, zoomies, mostWanted, holoCard, gotchaDay, coverDog, walkies]
