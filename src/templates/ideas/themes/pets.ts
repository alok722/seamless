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
  ['pets/837.jpg', 'pets/237.jpg', 'pets/169.jpg', 'pets/40.jpg', 'pets/1062.jpg', 'pets/659.jpg'],
  designed({ id: 'pets-good-boy-gazette', name: 'Good boy gazette', tags: ['pets', 'bold'], slots: 6, slides: 4 }, (g) => {
    const navy = '#1A1A2E'
    const mint = '#CBF3F0'
    const v = 'vivid' as const
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', filter: v }
    const pop = { color: '#FFFFFF', stroke: { color: navy, width: 5 }, shadow: { color: navy, blur: 0, offsetX: 10, offsetY: 10 } }
    return {
      background: gradient(0, [0, '#FF9F1C'], [0.35, '#FF9F1C'], [0.35, '#2EC4B6'], [0.65, '#2EC4B6'], [0.65, '#FF9F1C'], [1, '#FF9F1C']),
      slots: [
        g.slot(0.08, 0.4, 0.68, 0.54, { ...blob(4), shadow: SOFT_SHADOW, filter: v }),
        g.square(0.86, 0.33, 0.46, { ...ELLIPSE, filter: v }),
        g.slot(1.7, 0.52, 0.8, 0.4, card, -3),
        g.square(2.08, 0.08, 0.42, { ...HEART, shadow: SOFT_SHADOW, filter: v }),
        g.slot(2.58, 0.56, 0.36, 0.34, card, 4),
        g.slot(2.86, 0.1, 0.5, 0.36, card, 3),
      ],
      underlay: [circle(g, 0.83, 0.306, 0.52, mint), rotate(g.shape('paper', 1.4, 0.07, 0.54, 0.38, mint), 3)],
      decorations: [
        g.text('headline', 'BISCUIT', 0.06, 0.03, 0.88, { fontSize: 270, align: 'left', lineHeight: 1, ...pop }),
        g.text('caption', "world's okayest dog", 0.08, 0.255, 0.7, { fontFamily: 'Permanent Marker', fontSize: 58, color: navy, align: 'left' }),
        g.sticker('scribbles-swoosh-underline', 0.08, 0.17, 0.4, -3, '#FFFFFF'),
        g.text('caption', 'SWIPE →', 0.74, 0.91, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#FFFFFF', pill: { color: navy, padding: 14 } }),
        rotate(g.text('caption', 'OFFICIAL STATS', 1.46, 0.1, 0.44, { fontFamily: 'Anton', fontSize: 58, color: navy, align: 'left' }), 3),
        rotate(g.text('caption', 'naps: 14 a day\nzoomies: daily\ncrimes: many\nregrets: none', 1.46, 0.18, 0.44, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: navy, align: 'left', lineHeight: 1.45 }), 3),
        g.sticker('labels-rosette', 1.36, 0.64, 0.22, -8),
        g.text('caption', 'BEST IN SHOW\n(self-awarded)', 1.06, 0.84, 0.5, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: navy, align: 'left', lineHeight: 1.15 }),
        g.text('caption', 'the face of\npure innocence', 2.52, 0.08, 0.34, { fontFamily: 'Permanent Marker', fontSize: 40, color: navy, align: 'left', lineHeight: 1.1 }),
        g.sticker('scribbles-curved-arrow', 2.5, 0.24, 0.14, 200, navy),
        g.sticker('fl-1f43e', 3.46, 0.08, 0.22, 12),
        g.sticker('fl-1f356', 3.74, 0.3, 0.16, -10),
        g.text('headline', '10/10\nNO NOTES', 3.06, 0.52, 0.88, { fontSize: 200, align: 'left', lineHeight: 0.98, ...pop }),
        g.text('caption', 'BISCUIT · GOOD BOY SINCE 2021', 3.06, 0.88, 0.6, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: navy, padding: 14 } }),
        g.sticker('shine', 0.62, 0.36, 0.14, 0, '#FFFFFF'),
        g.sticker('retro-sparkle-burst', 1.54, 0.46, 0.12, 0, '#FFFFFF'),
        g.sticker('retro-sparkle-burst', 3.86, 0.82, 0.1, 0, navy),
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
        g.slot(0.12, 0.4, 0.46, 0.44, art('warm')),
        g.slot(0.78, 0.13, 0.52, 0.46, art('warm')),
        g.slot(1.66, 0.42, 0.68, 0.44, art('warm')),
        g.slot(2.74, 0.1, 0.5, 0.46, art('noir')),
        g.square(3.46, 0.56, 0.36, { ...ELLIPSE, shadow: DEEP_SHADOW, filter: 'warm' }),
      ],
      underlay: [
        frame(0.12, 0.4, 0.46, 0.44),
        frame(0.78, 0.13, 0.52, 0.46),
        frame(1.66, 0.42, 0.68, 0.44),
        frame(2.74, 0.1, 0.5, 0.46),
        circle(g, 3.43, 0.536, 0.42, gold),
        g.shape('rect', 0, 0.965, 4, 0.004, gilt),
      ],
      decorations: [
        g.text('caption', 'Portrait of\nBiscuit', 0.08, 0.06, 0.66, { fontFamily: 'Playfair Display', fontSize: 120, color: gilt, align: 'left', lineHeight: 1.02 }),
        g.text('caption', 'Oil on couch, 2026', 0.08, 0.27, 0.6, { fontFamily: 'Lora', fontSize: 42, italic: true, color: canvas, align: 'left' }),
        ...plaque('NO. 01 · THE GOOD BOY\nMUSEUM OF THE SOFA', 0.16, 0.88, 0.38),
        g.text('caption', 'enter the gallery →', 0.56, 0.9, 0.4, { fontFamily: 'Lora', fontSize: 32, italic: true, color: gilt, align: 'right' }),
        ...plaque('THE THIEF OF SOCKS (DETAIL)\nMIXED MEDIA, 2025', 1.02, 0.63, 0.5),
        g.sticker('ph-crown-simple', 1.18, 0.78, 0.14, -8, gilt),
        ...plaque('STUDY IN SLEEPING, NO. 3\nBLANKET ON BED, 2026', 1.8, 0.9, 0.42),
        g.shape('rect', 2.06, 0.13, 0.56, 0.16, 'rgba(0,0,0,0)', 0, { stroke: { color: gilt, width: 3 } }),
        g.text('caption', 'PLEASE DO NOT\nFEED THE ART', 2.08, 0.15, 0.52, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: gilt, lineHeight: 1.4, letterSpacing: 2 }),
        g.text('caption', 'The Brooding Period', 2.08, 0.34, 0.6, { fontFamily: 'Lora', fontSize: 40, italic: true, color: canvas, align: 'left' }),
        ...plaque('PORTRAIT IN SHADOW\nCHARCOAL MOOD, 2024', 2.78, 0.62, 0.42),
        g.text('caption', 'Priceless.\nDo not touch.', 3.36, 0.1, 0.6, { fontFamily: 'Playfair Display', fontSize: 92, italic: true, color: gilt, align: 'left', lineHeight: 1.05 }),
        g.text('caption', '(He bites.)', 3.36, 0.38, 0.6, { fontFamily: 'Lora', fontSize: 46, italic: true, color: canvas, align: 'left' }),
        ...plaque('SELF-PORTRAIT, UNPROMPTED', 3.38, 0.88, 0.52),
        g.sticker('labels-rosette', 3.78, 0.5, 0.16, 10),
      ],
    }
  }),
)

const pawPrintDiary = idea(
  ['pets/237.jpg', 'pets/837.jpg', 'pets/169.jpg', 'pets/40.jpg', 'pets/659.jpg', 'pets/1025.jpg', 'photo-dump/103.jpg', 'anniversary/1012.jpg', 'pets/1062.jpg'],
  designed({ id: 'pets-paw-print-diary', name: 'Paw-print diary', tags: ['pets', 'scrapbook'], slots: 9, slides: 5 }, (g) => {
    const red = '#FF6B6B'
    const brown = '#5D4037'
    const teal = '#4ECDC4'
    const f = 'film' as const
    const pol = { ...POLAROID, filter: f }
    const time = (t: string, x: number, y: number, w: number, r = 0) => rotate(g.text('handwritten', t, x, y, w, { fontSize: 46, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.0 }), r)
    const bubble = (t: string, x: number, y: number, size: number, r: number) => [
      g.sticker('bubbles-round', x, y, size, r, '#FFFFFF'),
      rotate(g.text('handwritten', t, x + size * 0.12, y + size * 0.2, size * 0.76, { fontSize: 50, fontWeight: 700, color: brown, lineHeight: 1.0 }), r),
    ]
    return {
      background: texture('paper', ['#FFF6E5', '#F7E7C6'], 9),
      slots: [
        g.slot(0.1, 0.38, 0.56, 0.48, pol, 3),
        g.slot(0.8, 0.42, 0.5, 0.32, pol, -6),
        g.slot(1.42, 0.06, 0.46, 0.32, pol, 4),
        g.square(1.76, 0.55, 0.48, { ...HEART, shadow: SOFT_SHADOW, filter: f }),
        g.slot(2.3, 0.54, 0.4, 0.32, pol, 3),
        g.slot(2.76, 0.08, 0.5, 0.34, pol, -4),
        g.slot(3.34, 0.54, 0.42, 0.32, pol, -4),
        g.slot(3.8, 0.52, 0.5, 0.34, pol, 5),
        g.slot(4.42, 0.5, 0.46, 0.34, pol, 4),
      ],
      underlay: [
        rotate(g.shape('paper', 0.06, 0.05, 0.88, 0.27, '#FFE66D'), -3),
        rotate(g.shape('paper', 2.08, 0.06, 0.54, 0.32, '#FFFFFF'), 2),
      ],
      decorations: [
        rotate(g.text('handwritten', 'A day in the life\nof Biscuit', 0.08, 0.08, 0.84, { fontFamily: 'Pacifico', fontSize: 80, color: red, lineHeight: 1.2 }), -3),
        g.tape(0.38, 0.38, -5),
        g.tape(1.06, 0.42, 8),
        g.tape(1.64, 0.06, -4),
        g.tape(2.5, 0.54, 6),
        g.tape(3.0, 0.08, -7),
        g.tape(3.56, 0.54, 4),
        g.tape(4.06, 0.52, -6),
        g.tape(4.64, 0.5, 5),
        g.text('handwritten', 'swipe for\nthe drama →', 0.68, 0.82, 0.3, { fontSize: 48, fontWeight: 700, color: red, align: 'left', lineHeight: 1.0 }),
        time('7:02 — breakfast\n(round two)', 1.42, 0.4, 0.5, 4),
        ...bubble('was that the\ntreat drawer?', 1.06, 0.74, 0.32, -3),
        rotate(g.text('caption', 'TREATS LOG\n08:00 ........ 1\n11:00 ........ 3\n15:00 ... "just one"\nTOTAL: too many', 2.12, 0.09, 0.48, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.6 }), 2),
        g.sticker('fl-1f43e', 2.5, 0.27, 0.09, 20),
        time('10:15 — on patrol', 2.3, 0.88, 0.5, 3),
        ...bubble('I was\nframed', 3.34, 0.06, 0.3, 4),
        time('15:30 — crime scene', 3.06, 0.38, 0.6, -2),
        time('18:00 — walk?\nWALK?!', 3.82, 0.88, 0.5, 3),
        rotate(g.text('handwritten', 'goodnight,\ngood boy', 4.1, 0.08, 0.84, { fontFamily: 'Pacifico', fontSize: 100, color: red, align: 'left', lineHeight: 1.15 }), -2),
        time('22:00 — lights out', 4.42, 0.88, 0.5, 4),
        g.sticker('fl-1f4a4', 4.76, 0.4, 0.16, 10),
        g.sticker('fl-1f43e', 0.72, 0.62, 0.12, -20),
        g.sticker('fl-1f3be', 2.72, 0.46, 0.13, 12),
        g.sticker('ph-bone', 1.92, 0.4, 0.12, -30, red),
        g.sticker('heart', 2.04, 0.5, 0.08, -12, red),
        g.sticker('washi-dots-blush', 1.24, 0.06, 0.18, 10),
        g.sticker('scribbles-heart', 4.88, 0.62, 0.1, 10, teal),
        g.sticker('fl-1f43e', 3.68, 0.38, 0.1, 25),
      ],
    }
  }),
)

const zoomies = idea(
  ['pets/659.jpg', 'pets/169.jpg', 'pets/237.jpg', 'pets/1025.jpg', 'pets/837.jpg', 'pets/40.jpg'],
  designed({ id: 'pets-3am-zoomies', name: '3AM zoomies', tags: ['pets', 'neon'], slots: 6, slides: 4 }, (g) => {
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
        g.slot(0.08, 0.5, 0.54, 0.4, neon(lime), -3),
        g.slot(0.72, 0.52, 0.58, 0.34, neon(pink), 4),
        g.slot(1.06, 0.08, 0.44, 0.34, neon(pink), 4),
        g.slot(1.68, 0.1, 0.62, 0.34, neon(blue), -3),
        g.slot(2.76, 0.52, 0.54, 0.36, neon(lime), -3),
        g.slot(3.42, 0.08, 0.48, 0.34, neon(blue), 3),
      ],
      underlay: [
        streak(0.5, 0.455, 1.3, lime),
        streak(0.86, 0.475, 0.7, pink),
        streak(1.4, 0.48, 1.0, blue),
        streak(2.3, 0.465, 1.1, pink),
        streak(2.6, 0.485, 0.7, lime),
        streak(2.9, 0.47, 0.5, blue),
        streak(0, 0.965, 4, pink),
      ],
      decorations: [
        oswald('3AM', 0.06, 0.02, 0.8, 320, lime),
        oswald('ZOOMIES', 0.06, 0.25, 0.9, 190, pink),
        g.text('caption', 'LIVE FROM THE HALLWAY', 0.06, 0.435, 0.44, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: dark, pill: { color: lime, padding: 14 } }),
        g.text('caption', 'FOLLOW THE BLUR →', 0.6, 0.915, 0.36, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: dark, pill: { color: pink, padding: 14 } }),
        mono('SPEED: YES\nDIRECTION: ALL\nREASON: NONE\nWITNESSES: 1 CAT', 1.38, 0.58, 0.6, lime, 32),
        g.text('caption', 'who let me\nout of bed', 2.36, 0.1, 0.6, { fontFamily: 'Permanent Marker', fontSize: 64, color: pink, align: 'left', lineHeight: 1.1, shadow: glow(pink) }),
        oswald('0–60 IN\n0.4 SEC', 2.06, 0.54, 0.66, 140, blue),
        g.text('caption', 'the cat: unimpressed', 3.44, 0.445, 0.44, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: dark, padding: 10 } }),
        oswald('BACK TO\nSLEEP.', 3.36, 0.54, 0.6, 140, lime),
        mono('see you tomorrow, 3:01am', 3.36, 0.83, 0.6, pink, 28),
        g.sticker('fl-26a1', 0.66, 0.3, 0.16, 12),
        g.sticker('fl-1f4a8', 1.54, 0.43, 0.11, 0),
        g.sticker('fl-1f415', 2.86, 0.32, 0.16, -8),
        g.sticker('ph-lightning', 2.04, 0.86, 0.1, -12, lime),
        g.sticker('twinkle', 1.9, 0.86, 0.06, 0, pink),
        g.sticker('twinkle', 3.9, 0.44, 0.07, 0, lime),
      ],
    }
  }),
)

const mostWanted = idea(
  ['pets/837.jpg', 'pets/1062.jpg', 'pets/169.jpg', 'pets/40.jpg', 'pets/237.jpg', 'pets/659.jpg', 'pets/1025.jpg'],
  designed({ id: 'pets-most-wanted', name: 'Most wanted', tags: ['pets', 'stationery'], slots: 7, slides: 5 }, (g) => {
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
    const pins: [number, number][] = [[1.3, 0.47], [2.0, 0.1], [2.53, 0.56], [3.03, 0.5], [4.01, 0.12]]
    const tag = (t: string, x: number, y: number, w: number, r: number) => [
      rotate(g.shape('rect', x, y, w, 0.05, paper, 0, { cornerRadius: 4 }), r),
      rotate(g.text('caption', t, x, y + 0.012, w, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: ink }), r),
    ]
    const marker = (t: string, x: number, y: number, w: number, c: string, size: number) => g.text('caption', t, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color: c, align: 'left', lineHeight: 1.1 })
    return {
      background: texture('plaster', ['#E9D5AC', '#D6BC88'], 4),
      slots: [
        g.slot(0.2, 0.31, 0.56, 0.4, pr),
        g.slot(1.08, 0.48, 0.44, 0.34, pr, -3),
        g.slot(1.7, 0.1, 0.6, 0.36, pr, 3),
        g.slot(2.36, 0.56, 0.34, 0.3, pr, 4),
        g.slot(2.76, 0.5, 0.54, 0.36, pr, -3),
        g.slot(3.72, 0.12, 0.58, 0.36, pr, -3),
        g.slot(4.42, 0.1, 0.48, 0.34, pr, 3),
      ],
      underlay: [g.shape('paper', 0.05, 0.03, 0.86, 0.94, paper), rotate(g.shape('rect', 2.38, 0.1, 0.56, 0.2, '#FFFDF5'), 2)],
      decorations: [
        g.text('caption', 'WANTED', 0.06, 0.05, 0.84, { fontFamily: 'Abril Fatface', fontSize: 190, color: ink, lineHeight: 1 }),
        g.text('caption', 'for crimes against the sofa', 0.06, 0.225, 0.84, { fontFamily: 'Lora', fontSize: 42, italic: true, color: ink }),
        g.text('caption', 'BISCUIT', 0.06, 0.73, 0.84, { fontFamily: 'Abril Fatface', fontSize: 120, color: red, lineHeight: 1 }),
        g.text('caption', 'REWARD: ONE (1) TREAT', 0.22, 0.83, 0.52, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: paper, pill: { color: ink, padding: 14 } }),
        rotate(g.shape('torn-strip', 0.66, 0.9, 0.8, 0.075, red), -4),
        rotate(g.text('caption', 'CASE FILE #0042 →', 0.7, 0.916, 0.72, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#FFFFFF' }), -4),
        g.text('caption', 'EVIDENCE', 1.06, 0.06, 0.62, { fontFamily: 'Abril Fatface', fontSize: 120, color: ink, align: 'left' }),
        g.text('caption', 'CASE #0042 · DO NOT LICK', 1.06, 0.18, 0.62, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: red, align: 'left', letterSpacing: 2 }),
        ...pins.slice(1).map(([x, y], i) => string(pins[i][0], pins[i][1], x, y)),
        ...pins.map(([x, y]) => g.sticker('scraps-pushpin', x - 0.035, y - 0.04, 0.07, 0)),
        ...tag('EXHIBIT A — the blanket fort', 1.08, 0.85, 0.46, -3),
        ...tag('EXHIBIT B — sniffing for crumbs', 1.72, 0.48, 0.56, 3),
        rotate(g.text('caption', 'SUSPECT NOTES:\n- extremely fluffy\n- armed with puppy eyes\n- refuses to talk', 2.42, 0.13, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.55 }), 2),
        ...tag('EXHIBIT C — accomplice?', 2.32, 0.88, 0.42, 4),
        ...tag('EXHIBIT D — looks guilty', 2.84, 0.88, 0.42, -3),
        marker('MOTIVE:\nsnacks', 3.36, 0.14, 0.34, red, 58),
        marker("ALIBI:\n'was napping'\n(unverified)", 3.36, 0.58, 0.6, ink, 50),
        ...tag('EXHIBIT E — the lookout', 3.78, 0.5, 0.46, -3),
        rotate(g.text('caption', 'GUILTY', 4.36, 0.37, 0.3, { fontFamily: 'Permanent Marker', fontSize: 54, color: '#FFFFFF', pill: { color: red, padding: 12 } }), -12),
        g.text('caption', 'CASE\nCLOSED', 4.08, 0.54, 0.86, { fontFamily: 'Abril Fatface', fontSize: 170, color: ink, align: 'left', lineHeight: 1 }),
        marker('verdict: too cute to convict', 4.08, 0.84, 0.86, red, 42),
        g.sticker('fl-1f9e6', 1.62, 0.6, 0.12, -14),
        g.sticker('fl-1f96a', 3.4, 0.36, 0.12, 10),
        g.sticker('ph-paw-print', 0.12, 0.88, 0.1, -20, ink),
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
        g.slot(0.15, 0.38, 0.52, 0.32, { cornerRadius: 14, filter: v }),
        g.slot(0.85, 0.12, 0.5, 0.26, { cornerRadius: 14, filter: v }),
        g.square(1.48, 0.1, 0.44, { ...ELLIPSE, filter: v }),
        g.slot(1.75, 0.52, 0.5, 0.24, { cornerRadius: 14, filter: v }),
        g.square(2.42, 0.05, 0.46, { ...HEART, shadow: SOFT_SHADOW, filter: v }),
      ],
      underlay: [...card(0.1, 0.3, 0.62, 0.64), ...card(0.8, 0.06, 0.6, 0.56), circle(g, 1.455, 0.082, 0.49, '#E9E4FF'), ...card(1.7, 0.46, 0.6, 0.48)],
      decorations: [
        g.text('headline', 'BISCUIT', 0.06, 0.03, 0.88, { fontSize: 200, align: 'left', lineHeight: 1, ...chrome }),
        g.text('caption', 'HOLO · 1 OF 1 · HP 999', 0.08, 0.215, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: purple, padding: 14 } }),
        mono('BISCUIT', 0.15, 0.32, 0.3, 28),
        mono('HP 999', 0.42, 0.32, 0.25, 28, 'right'),
        mono('TYPE: FLUFF · WEAK TO: VACUUM', 0.15, 0.715, 0.52, 19),
        mono('PUPPY EYES ....... 100\nNAP ATTACK ........ 80\nSOCK THEFT ........ 60', 0.15, 0.76, 0.52, 24),
        mono('LEGENDARY · NO. 001/001', 0.15, 0.885, 0.52, 18, 'center'),
        mono('CAT FOUND', 0.85, 0.075, 0.3, 24),
        mono('RARE', 1.15, 0.075, 0.2, 24, 'right'),
        mono('ABILITY: judges you\nsilently, forever\nHP: unknowable', 0.85, 0.41, 0.5, 22),
        g.text('caption', 'MINT\nCONDITION', 1.06, 0.66, 0.6, { fontFamily: 'Anton', fontSize: 96, align: 'left', lineHeight: 1, ...chrome }),
        mono('ZOOMIES', 1.75, 0.475, 0.3, 24),
        mono('EVOLVED FORM', 1.95, 0.475, 0.3, 18, 'right'),
        mono('HOWL ............ 120\nSIT (MAYBE) ....... 10', 1.75, 0.79, 0.5, 22),
        g.text('caption', 'GOTTA\nPET EM\nALL', 2.36, 0.44, 0.6, { fontFamily: 'Anton', fontSize: 140, align: 'left', lineHeight: 0.98, ...chrome }),
        g.text('caption', 'TRADES? ABSOLUTELY NOT.', 2.36, 0.88, 0.58, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: purple, padding: 12 } }),
        g.text('caption', 'NEXT >>', 0.76, 0.93, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: purple, pill: { color: lemon, padding: 12 } }),
        g.sticker('retro-chrome-sparkle', 0.62, 0.22, 0.14, 10),
        g.sticker('retro-y2k-star', 1.36, 0.5, 0.12, -10),
        g.sticker('fl-1f48e', 2.84, 0.38, 0.12, 10),
        g.sticker('fl-26a1', 0.56, 0.62, 0.11, 14),
        g.sticker('retro-chrome-sparkle', 2.86, 0.76, 0.12, -8),
        g.sticker('star-outline', 1.92, 0.36, 0.08, 10, '#FFFFFF'),
      ],
    }
  }),
)

const gotchaDay = idea(
  ['pets/237.jpg', 'anniversary/1012.jpg', 'pets/169.jpg', 'pets/659.jpg', 'pets/40.jpg', 'pets/1025.jpg', 'photo-dump/103.jpg', 'pets/837.jpg', 'pets/1062.jpg'],
  designed({ id: 'pets-gotcha-day', name: 'Gotcha day', tags: ['pets', 'pastel'], slots: 9, slides: 5 }, (g) => {
    const plum = '#4A2545'
    const pink = '#FFC8DD'
    const m = 'matte' as const
    const soft = (style: object) => ({ ...style, shadow: SOFT_SHADOW, filter: m })
    const chip = (t: string, x: number, y: number, w: number) => g.text('caption', t, x, y, w, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: pink, letterSpacing: 2, pill: { color: plum, padding: 12 } })
    const story = (t: string, x: number, y: number, w: number) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontSize: 60, fontWeight: 700, color: plum, align: 'left', lineHeight: 1.05 })
    return {
      background: texture('watercolor', ['#FFF7F3', '#FDE2E4', '#E3D7FF'], 7),
      slots: [
        g.slot(0.12, 0.4, 0.56, 0.52, soft({ mask: { kind: 'arch' } })),
        g.slot(0.84, 0.3, 0.48, 0.34, soft(blob(11))),
        g.slot(1.08, 0.68, 0.4, 0.26, soft({ cornerRadius: 40 })),
        g.slot(1.66, 0.5, 0.64, 0.42, soft({ mask: { kind: 'arch' } })),
        g.slot(2.08, 0.08, 0.52, 0.36, soft({ cornerRadius: 40 })),
        g.slot(2.74, 0.08, 0.54, 0.38, soft(blob(23))),
        g.square(3.32, 0.54, 0.4, soft(ELLIPSE)),
        g.slot(3.78, 0.52, 0.52, 0.38, soft({ cornerRadius: 40 })),
        g.square(4.44, 0.4, 0.44, soft(HEART)),
      ],
      underlay: [
        circle(g, 0.02, 0.44, 0.76, '#FFD6C9'),
        circle(g, 1.3, 0.02, 0.62, '#CDEFE3'),
        circle(g, 2.36, 0.48, 0.74, '#E3D7FF'),
        circle(g, 3.46, 0.02, 0.56, '#FFF1B8'),
        circle(g, 4.3, 0.3, 0.72, '#FFC8DD'),
      ],
      decorations: [
        g.text('caption', 'Happy\nGotcha Day', 0.06, 0.04, 0.88, { fontFamily: 'DM Serif Display', fontSize: 150, color: plum, lineHeight: 0.98 }),
        chip('3 YEARS HOME · 14.03.2023', 0.2, 0.31, 0.6),
        g.text('handwritten', 'our story →', 0.71, 0.88, 0.27, { fontFamily: 'Dancing Script', fontSize: 52, fontWeight: 700, color: plum, align: 'left' }),
        chip('DAY ONE', 1.42, 0.08, 0.24),
        story('tiny, terrified,\nimmediately ours', 1.42, 0.15, 0.56),
        chip('YEAR ONE', 2.36, 0.52, 0.26),
        story("learned 'sit'\n(sometimes)", 2.36, 0.59, 0.4),
        chip('YEAR TWO', 3.36, 0.08, 0.26),
        story('stole a whole\nbaguette. no regrets', 3.36, 0.15, 0.6),
        g.text('caption', 'Forever\nyour human', 4.08, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 124, color: plum, align: 'left', lineHeight: 1 }),
        chip('YEAR THREE · RUNS THE HOUSE', 4.4, 0.84, 0.54),
        g.sticker('heart-sparkle', 0.7, 0.4, 0.12, 10, '#F27BA5'),
        g.sticker('fl-1f43e', 1.62, 0.36, 0.12, -12),
        g.sticker('fl-1f9f8', 2.62, 0.82, 0.14, 8),
        g.sticker('fl-1f956', 3.86, 0.34, 0.14, -20),
        g.sticker('fl-1f382', 4.12, 0.36, 0.18, -6),
        g.sticker('hearts-trio', 4.8, 0.3, 0.12, 10, '#F27BA5'),
        g.sticker('fl-1f380', 0.5, 0.36, 0.1, -10),
      ],
    }
  }),
)

const coverDog = idea(
  ['pets/837.jpg', 'pets/237.jpg', 'pets/1025.jpg', 'pets/40.jpg', 'pets/169.jpg', 'pets/1062.jpg', 'pets/659.jpg', 'anniversary/1012.jpg', 'photo-dump/691.jpg'],
  designed({ id: 'pets-cover-dog', name: 'Cover dog', tags: ['pets', 'magazine'], slots: 9, slides: 6 }, (g) => {
    const ink = '#111111'
    const red = '#FF2A2A'
    const bw = { filter: 'bw' as const }
    const inter = (t: string, x: number, y: number, w: number, c = ink, size = 22, extra = {}) => g.text('caption', t, x, y, w, { fontFamily: 'Inter', fontSize: size, fontWeight: 700, color: c, align: 'left', letterSpacing: 3, lineHeight: 1.5, ...extra })
    const bars = [0, 2, 3, 6, 8, 9, 12, 13, 15, 18, 19, 21, 24, 26, 27, 30].map((b, i) => g.shape('rect', 5.71 + b * 0.0068, 0.845, i % 3 ? 0.0045 : 0.009, 0.06, ink))
    return {
      background: { kind: 'solid', color: '#F2F0EB' },
      slots: [
        g.slot(0.06, 0.26, 0.88, 0.69, bw),
        g.slot(1.08, 0.66, 0.48, 0.28, bw),
        g.slot(1.68, 0.08, 0.64, 0.42, bw),
        g.slot(2.08, 0.58, 0.44, 0.34, bw),
        g.slot(2.66, 0.54, 0.64, 0.38, bw),
        g.slot(3.36, 0.1, 0.3, 0.34, bw),
        g.slot(3.72, 0.08, 0.58, 0.38, bw),
        g.slot(4.4, 0.1, 0.54, 0.32, bw),
        g.slot(4.7, 0.52, 0.6, 0.38, bw),
      ],
      underlay: [g.shape('rect', 1.06, 0.245, 0.5, 0.005, red), g.shape('rect', 5.7, 0.835, 0.24, 0.08, '#FFFFFF')],
      decorations: [
        g.text('caption', 'WOOF', 0.04, 0.01, 0.92, { fontFamily: 'Playfair Display', fontSize: 280, fontWeight: 700, color: ink, lineHeight: 0.86 }),
        inter('VOL. 03 · NOV 2026 · THE GOOD BOY ISSUE', 0.06, 0.226, 0.88, ink, 18, { align: 'center' }),
        g.text('caption', 'COVER STAR: BISCUIT', 0.1, 0.3, 0.46, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#FFFFFF', letterSpacing: 2, pill: { color: red, padding: 14 } }),
        g.text('caption', "EXCLUSIVE: 'I DID NOT EAT THE SOCK'", 0.1, 0.86, 0.64, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#FFFFFF', letterSpacing: 1, pill: { color: ink, padding: 14 } }),
        g.shape('rect', 0.84, 0.55, 0.56, 0.06, red),
        inter('STORY ON P.2 →', 0.88, 0.565, 0.5, '#FFFFFF', 22),
        g.text('caption', 'The\nInterview', 1.06, 0.06, 0.6, { fontFamily: 'Playfair Display', fontSize: 92, italic: true, color: ink, align: 'left', lineHeight: 0.98 }),
        g.text('caption', 'Q. Favourite food?\nA. Yours.\nQ. Hobbies?\nA. Napping, competitively.\nQ. Biggest fear?\nA. The vacuum.', 1.06, 0.27, 0.6, { fontFamily: 'Inter', fontSize: 27, color: ink, align: 'left', lineHeight: 1.45 }),
        g.text('caption', '“I contain\nmultitudes\n(of treats).”', 2.38, 0.1, 0.6, { fontFamily: 'Playfair Display', fontSize: 70, italic: true, color: red, align: 'left', lineHeight: 1.08 }),
        inter('— BISCUIT, 4, ON FAME', 2.38, 0.37, 0.6),
        g.text('caption', 'Style\nfile', 3.36, 0.5, 0.6, { fontFamily: 'Playfair Display', fontSize: 120, fontWeight: 700, color: ink, align: 'left', lineHeight: 0.92 }),
        inter("LOOK 01 — blanket, as cape\nLOOK 02 — the 'innocent' face", 3.36, 0.74, 0.6, ink, 20, { letterSpacing: 1 }),
        g.text('caption', '10/10', 4.06, 0.5, 0.6, { fontFamily: 'Playfair Display', fontSize: 180, fontWeight: 700, color: red, align: 'left', lineHeight: 1 }),
        inter('CRITICS AGREE. SO DOES MUM.', 4.06, 0.68, 0.56, ink, 20),
        inter('NEXT MONTH', 5.36, 0.08, 0.5, red, 24),
        g.text('caption', 'The bath\nincident.', 5.36, 0.13, 0.6, { fontFamily: 'Playfair Display', fontSize: 110, italic: true, color: ink, align: 'left', lineHeight: 1.02 }),
        g.text('caption', 'fin.', 5.36, 0.44, 0.56, { fontFamily: 'Playfair Display', fontSize: 170, fontWeight: 700, color: red, align: 'left', lineHeight: 1 }),
        inter('WOOF · FREE FOR GOOD BOYS', 5.36, 0.93, 0.58, ink, 16),
        g.sticker('ph-paw-print', 5.4, 0.72, 0.12, -14, red),
        ...bars,
      ],
    }
  }),
)

const walkies = idea(
  ['pets/169.jpg', 'photo-dump/103.jpg', 'pets/659.jpg', 'hiking/287.jpg', 'anniversary/1012.jpg', 'pets/1025.jpg', 'pets/1062.jpg', 'pets/237.jpg', 'pets/837.jpg'],
  designed({ id: 'pets-walkies', name: 'Walkies', tags: ['pets', 'big-type'], slots: 9, slides: 7 }, (g) => {
    const navy = '#12355B'
    const orange = '#FF6B35'
    const pol = { ...POLAROID, filter: 'fade' as const }
    const letters = 'WALKIES'.split('').map((c, i) => g.text('headline', c, i + 0.04, 0.0, 0.92, { fontSize: 760, color: '#FFFFFF', lineHeight: 1, shadow: { color: 'rgba(18,53,91,0.35)', blur: 30, offsetX: 0, offsetY: 10 } }))
    const times = ['08:00 · leash located', '08:04 · already pulling', '08:15 · smelled everything', '08:30 · met a friend', '08:47 · refused to go home', '09:00 · nap earned']
    const bridges = [1, 2, 3, 4, 5, 6].map((k) => g.slot(k - 0.26, k % 2 ? 0.5 : 0.6, 0.52, 0.3, pol, k % 2 ? -4 : 4))
    const captions = times.map((t, n) => {
      const k = n + 1
      return g.text('caption', t, k - 0.26, k % 2 ? 0.835 : 0.535, 0.52, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: navy, pill: { color: '#FFFFFF', padding: 10 } })
    })
    return {
      background: sky('qwantani_mid_morning_puresky', 0.12, 0),
      slots: [g.slot(0.08, 0.54, 0.56, 0.36, pol, -3), ...bridges, g.slot(2.3, 0.56, 0.4, 0.3, pol, 3), g.slot(4.3, 0.54, 0.4, 0.3, pol, -3)],
      underlay: [...letters, g.shape('rect', 0, 0.955, 7, 0.008, orange)],
      decorations: [
        g.text('caption', "BISCUIT'S DAILY · 8AM", 0.06, 0.47, 0.44, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: navy, padding: 12 } }),
        g.text('caption', 'A WALK IN 7 PARTS →', 0.56, 0.9, 0.4, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: orange, padding: 12 } }),
        ...captions,
        g.text('caption', 'same time\ntomorrow?', 6.32, 0.54, 0.64, { fontFamily: 'Permanent Marker', fontSize: 74, color: navy, align: 'left', lineHeight: 1.05 }),
        g.text('caption', '10,482 STEPS · 37 SNIFFS', 6.32, 0.78, 0.6, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#FFFFFF', pill: { color: orange, padding: 12 } }),
        ...[0.45, 1.5, 2.48, 3.5, 4.5, 5.5, 6.45].map((x, i) => g.sticker('fl-1f43e', x, 0.905, 0.07, i % 2 ? 20 : -20)),
        g.sticker('fl-1f3be', 1.42, 0.62, 0.12, 15),
        g.sticker('fl-1f415', 3.4, 0.66, 0.16, -6),
        g.sticker('ph-tree', 5.42, 0.62, 0.14, 0, '#2F8F46'),
        g.sticker('sun', 6.66, 0.03, 0.2, 0, '#FFD23F'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [goodBoyGazette, portraitOfAGentleman, pawPrintDiary, zoomies, mostWanted, holoCard, gotchaDay, coverDog, walkies]
