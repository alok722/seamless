import { designed, gradient, POLAROID, PRINT, sky, SOFT_SHADOW, solid, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const mono = (over: Record<string, unknown> = {}) => ({ fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700 as const, ...over })

const twelveMonths = idea(
  'year-recap',
  ['year-recap/1035.jpg', 'year-recap/791.jpg', 'year-recap/401.jpg', 'concert/158.jpg', 'year-recap/639.jpg', 'year-recap/816.jpg', 'friends/390.jpg', 'summer/646.jpg', 'year-recap/590.jpg', 'year-recap/901.jpg', 'friends/596.jpg', 'year-recap/903.jpg'],
  designed({ id: 'year-recap-twelve-months', name: 'Twelve months', tags: ['year-recap', 'bold'], slots: 12, slides: 9 }, (g) => {
    const cream = '#FFF3E0'
    const plum = '#5F0F40'
    const film = { frame: 'card' as const, borderColor: cream, cornerRadius: 22, shadow: SOFT_SHADOW, filter: 'film' as const }
    const q = [2.7, 4.14, 5.9].map((x) => x / 9)
    const tone = (x: number) => (x >= q[1] * 9 && x < q[2] * 9 ? plum : cream)
    const stat = (text: string, x: number, w: number) => g.text('headline', text, x, 0.12, w, { fontSize: 200, color: tone(x), align: 'left', lineHeight: 0.9, shadow: null })
    const W = 0.86
    const months: [number, boolean, number][] = [
      [0.92, true, 2],
      [1.4, false, -2],
      [2.4, false, 2],
      [2.8, true, -2],
      [3.42, false, -2],
      [3.84, true, 2],
      [4.4, false, 2],
      [5.36, false, -2],
      [5.84, true, 2],
      [6.42, false, -2],
      [7.4, false, 2],
    ]
    const centres = [0.88, ...months.map(([x]) => x + W / 2)]
    const names = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
    return {
      background: gradient(0, [0, plum], [q[0], plum], [q[0], '#9A031E'], [q[1], '#9A031E'], [q[1], '#FB8B24'], [q[2], '#FB8B24'], [q[2], '#0F4C5C'], [1, '#0F4C5C']),
      underlay: [g.shape('rect', 0, 0.497, 9, 0.006, 'rgba(255,243,224,0.7)')],
      slots: [
        g.slot(0.06, 0.3, 0.82, 0.63, film, -2),
        ...months.map(([x, up, r]) => g.slot(x, up ? 0.05 : 0.53, W, 0.42, film, r)),
      ],
      decorations: [
        ...centres.map((c, i) => g.text('caption', names[i], c - 0.11, 0.474, 0.22, mono({ fontSize: 40, color: plum, letterSpacing: 4, lineHeight: 1, pill: { color: cream, padding: 12 } }))),
        g.text('headline', '2026,\nIN NUMBERS', 0.06, 0.03, 0.9, { fontSize: 150, color: cream, align: 'left', lineHeight: 1.0, shadow: null }),
        stat('14\nPLACES', 2.06, 0.66),
        stat('1\nBIG MOVE', 5.06, 0.74),
        stat('99+\n2AM TALKS', 7.06, 0.88),
        g.text('headline', '2027,\nYOUR MOVE.', 8.06, 0.06, 0.9, { fontSize: 160, color: cream, align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('arrow-right', 0.8, 0.86, 0.1, 0, cream),
        g.sticker('fl-1f31f', 1.78, 0.36, 0.12, 10),
        g.sticker('retro-sparkle-burst', 4.76, 0.3, 0.1, 0, plum),
        g.sticker('fl-1f4c5', 8.5, 0.66, 0.2, -8),
      ],
    }
  }),
)

const annualReport = idea(
  'year-recap',
  ['year-recap/1035.jpg', 'year-recap/816.jpg', 'summer/372.jpg', 'photo-dump/691.jpg', 'year-recap/590.jpg', 'year-recap/401.jpg'],
  designed({ id: 'year-recap-annual-report', name: 'Annual report', tags: ['year-recap', 'editorial'], slots: 6, slides: 5 }, (g) => {
    const ink = '#121212'
    const blue = '#1A73E8'
    const hi = '#F9AB00'
    const pic = { frame: 'card' as const, borderColor: '#ffffff', cornerRadius: 8, shadow: SOFT_SHADOW, filter: 'matte' as const }
    const heights = [0.1, 0.13, 0.12, 0.17, 0.2, 0.18, 0.27, 0.3, 0.26, 0.34, 0.37, 0.42]
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'DM Serif Display', color: ink, align: 'left' as const, uppercase: false, shadow: null, lineHeight: 1, ...over })
    return {
      background: solid('#FFFFFF'),
      slots: [
        g.slot(0.06, 0.3, 1.0, 0.6, pic, -1),
        g.slot(1.14, 0.05, 0.72, 0.58, pic, 1),
        g.slot(1.92, 0.16, 0.84, 0.5, pic, -1),
        g.slot(2.84, 0.04, 0.84, 0.54, pic, 1),
        g.slot(3.58, 0.38, 0.74, 0.56, pic, -1),
        g.slot(4.4, 0.4, 0.54, 0.52, pic, 2),
      ],
      underlay: [
        ...Array.from({ length: 50 }, (_, i) => g.shape('rect', i * 0.1, 0, 0.0015, 1, '#ECEEF1')),
        ...Array.from({ length: 12 }, (_, i) => g.shape('rect', 0, i * 0.08 + 0.04, 5, 0.0012, '#ECEEF1')),
        ...heights.map((h, i) => g.shape('rect', 1.14 + i * 0.2, 0.955 - h * 0.62, 0.12, h * 0.62, i === 11 ? hi : blue)),
        g.shape('rect', 1.08, 0.955, 2.46, 0.003, ink),
      ],
      decorations: [
        g.text('headline', 'Annual\nReport', 0.08, 0.05, 0.6, serif({ fontSize: 130 })),
        g.text('headline', '2026', 0.56, 0.115, 0.4, serif({ fontSize: 150, color: blue })),
        g.text('caption', 'READ ON →', 0.7, 0.87, 0.24, { fontSize: 26, fontWeight: 700, letterSpacing: 3, color: '#ffffff', pill: { color: blue, padding: 14 } }),
        g.text('caption', 'Q2: houseplants +7', 2.02, 0.635, 0.28, { fontSize: 28, fontWeight: 700, color: ink, align: 'left', pill: { color: hi, padding: 12 } }),
        g.text('headline', 'Outlook:', 4.1, 0.05, 0.84, serif({ fontSize: 140 })),
        g.text('headline', 'optimistic.', 4.1, 0.2, 0.66, serif({ fontSize: 110, pill: { color: hi, padding: 14 } })),
        g.sticker('scraps-paper-clip', 1.7, 0.0, 0.12, 8, ink),
        g.sticker('fl-1f4c8', 3.36, 0.56, 0.11, 0),
        g.sticker('scraps-paper-clip', 4.84, 0.35, 0.12, -6, ink),
        g.sticker('ph-star-four', 3.62, 0.24, 0.08, 0, blue),
      ],
    }
  }),
)

const inPieces = idea(
  'year-recap',
  ['year-recap/1035.jpg', 'city-break/419.jpg', 'year-recap/639.jpg', 'friends/390.jpg', 'year-recap/901.jpg', 'year-recap/401.jpg', 'summer/845.jpg', 'summer/64.jpg'],
  designed({ id: 'year-recap-in-pieces', name: 'In pieces', tags: ['year-recap', 'scrapbook'], slots: 8, slides: 7 }, (g) => {
    const navy = '#3D348B'
    const parchment = '#FAF3DD'
    const vin = { filter: 'vintage' as const }
    const pol = { ...POLAROID, ...vin }
    const print = { ...PRINT, ...vin }
    const P: [number, number, number, number, number, boolean][] = [
      [0.08, 0.34, 1.0, 0.62, -3, true],
      [1.0, 0.04, 0.9, 0.5, 4, false],
      [1.75, 0.48, 0.9, 0.48, -3, true],
      [2.55, 0.04, 0.9, 0.5, 3, true],
      [3.35, 0.48, 0.9, 0.48, 4, false],
      [4.15, 0.04, 0.9, 0.5, -4, true],
      [4.95, 0.48, 0.9, 0.48, 3, false],
      [5.75, 0.04, 0.9, 0.5, -5, true],
    ]
    const note = (text: string, x: number, y: number, rot: number) => rotate(g.text('handwritten', text, x, y, 0.56, { fontSize: 66, fontWeight: 700, color: navy, align: 'left', lineHeight: 1 }), rot)
    return {
      background: texture('kraft', ['#C9A574', '#B48D5C'], 6),
      slots: P.map(([x, y, w, h, r, p]) => g.slot(x, y, w, h, p ? pol : print, r)),
      underlay: [
        rotate(g.shape('paper', 0.08, 0.03, 0.84, 0.28, parchment), -2),
        rotate(g.shape('paper', 6.0, 0.6, 0.92, 0.32, parchment), 2),
      ],
      decorations: [
        ...P.map(([x, y, w, , r], i) => g.tape(x + w / 2, y + 0.005, r + (i % 2 ? 6 : -6))),
        rotate(g.text('headline', '2026', 0.12, 0.04, 0.76, { fontFamily: 'Abril Fatface', fontSize: 200, color: navy, lineHeight: 1, shadow: null }), -2),
        rotate(g.text('handwritten', 'in pieces', 0.3, 0.19, 0.6, { fontSize: 110, fontWeight: 700, color: '#FF6B6B' }), -2),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.22, mono({ fontSize: 24, color: parchment, pill: { color: navy, padding: 12 } })),
        note('03/26 — said yes\nto everything', 1.14, 0.62, -3),
        note('08/26 — said no\nto everything', 3.48, 0.14, 2),
        rotate(g.text('headline', 'thank you,\n2026', 6.06, 0.64, 0.84, { fontFamily: 'Abril Fatface', fontSize: 120, color: navy, uppercase: false, lineHeight: 1.02, shadow: null }), 2),
        g.sticker('stars-trio', 1.98, 0.1, 0.18, 0, '#FFD166'),
        g.sticker('scraps-receipt', 2.8, 0.6, 0.28, 5),
        g.sticker('scraps-ticket-stub', 4.3, 0.64, 0.28, -8),
        g.sticker('heart', 5.24, 0.2, 0.1, -10, '#FF6B6B'),
        g.sticker('scraps-envelope-open', 6.62, 0.38, 0.26, 6),
      ],
    }
  }),
)

const rewound = idea(
  'year-recap',
  ['year-recap/903.jpg', 'concert/158.jpg', 'friends/390.jpg', 'year-recap/590.jpg', 'summer/643.jpg', 'friends/596.jpg'],
  designed({ id: 'year-recap-rewound', name: 'Rewound', tags: ['year-recap', 'big-type'], slots: 6, slides: 5 }, (g) => {
    const ink = '#14002E'
    const viv = { frame: 'card' as const, borderColor: '#ffffff', cornerRadius: 26, shadow: { color: 'rgba(20,0,46,0.35)', blur: 0, offsetX: 12, offsetY: 12 }, filter: 'vivid' as const }
    const big = (over: Record<string, unknown>) => ({ fontFamily: 'Oswald', fontWeight: 700 as const, color: '#ffffff', align: 'left' as const, lineHeight: 0.9, shadow: null, ...over })
    const rank = (n: string, x: number, y: number) => g.text('headline', n, x, y, 0.3, big({ fontSize: 240, stroke: { color: ink, width: 6 }, shadow: { color: ink, blur: 0, offsetX: 8, offsetY: 8 } }))
    return {
      background: gradient(0, [0, '#FF4D00'], [0.5, '#FF0080'], [1, '#7A00FF']),
      slots: [
        g.slot(0.06, 0.43, 1.02, 0.53, viv, -2),
        g.slot(1.16, 0.16, 0.8, 0.52, viv, 2),
        g.slot(1.94, 0.5, 0.84, 0.46, viv, -3),
        g.slot(2.62, 0.08, 0.8, 0.5, viv, 3),
        g.slot(3.36, 0.5, 0.84, 0.44, viv, -2),
        g.slot(4.1, 0.06, 0.86, 0.54, viv, 2),
      ],
      decorations: [
        g.text('headline', '2026', 0.05, 0.0, 0.92, big({ fontSize: 360, color: 'rgba(0,0,0,0)', stroke: { color: '#ffffff', width: 5 } })),
        g.text('headline', 'THE YEAR,\nREWOUND', 0.06, 0.24, 0.9, big({ fontSize: 120, color: ink })),
        g.text('caption', 'SWIPE →', 0.74, 0.91, 0.2, mono({ color: '#ffffff', pill: { color: ink, padding: 14 } })),
        g.text('headline', 'TOP 5 MOMENTS', 1.3, 0.035, 0.66, big({ fontSize: 80 })),
        rank('1', 1.09, 0.07),
        rank('2', 1.87, 0.8),
        rank('3', 2.55, 0.0),
        rank('4', 3.29, 0.8),
        rank('5', 4.03, 0.0),
        g.text('headline', '48,210\nMINUTES LAUGHING', 1.16, 0.74, 0.66, big({ fontSize: 76, color: ink, lineHeight: 0.95 })),
        g.text('headline', 'SEE YOU\nIN 2027', 4.3, 0.68, 0.66, big({ fontSize: 150 })),
        g.sticker('arrow-loop', 0.8, 0.27, 0.14, -10, '#ffffff'),
        g.sticker('ph-music-notes', 2.18, 0.2, 0.12, 12, '#ffffff'),
        g.sticker('ph-play-circle', 2.92, 0.7, 0.14, 0, ink),
        g.sticker('retro-sparkle-burst', 3.84, 0.2, 0.12, 0, '#ffffff'),
      ],
    }
  }),
)

const cloudNine = idea(
  'year-recap',
  ['summer/646.jpg', 'summer/777.jpg', 'year-recap/401.jpg', 'friends/390.jpg', 'summer/64.jpg'],
  designed({ id: 'year-recap-cloud-nine', name: 'Cloud nine', tags: ['year-recap', 'pastel'], slots: 5, slides: 4 }, (g) => {
    const navy = '#22265C'
    const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
    const card = { frame: 'keyline' as const, borderColor: '#ffffff', cornerRadius: 30, ...fade }
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'Playfair Display', italic: true, fontWeight: 700 as const, color: navy, align: 'left' as const, uppercase: false, lineHeight: 1, shadow: null, ...over })
    const tag = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 3, color: '#FFE3EE', align: 'left', lineHeight: 1.6, pill: { color: navy, padding: 18 } })
    return {
      background: sky('qwantani_dusk_2_puresky'),
      slots: [
        g.slot(0.06, 0.3, 1.0, 0.62, card, -2),
        g.slot(1.14, 0.28, 0.56, 0.66, { mask: { kind: 'arch' }, ...fade }),
        g.slot(1.78, 0.06, 0.86, 0.5, card, 2),
        g.square(2.62, 0.46, 0.62, { mask: { kind: 'ellipse' }, ...fade }),
        g.slot(3.3, 0.06, 0.64, 0.5, card, -2),
      ],
      decorations: [
        g.text('headline', 'it was a\ngood year.', 0.07, 0.04, 0.9, serif({ fontSize: 120 })),
        tag('swipe →', 0.72, 0.89, 0.2),
        g.text('headline', 'the soft\nparts', 1.2, 0.05, 0.56, serif({ fontSize: 100 })),
        g.text('headline', 'the loud\nparts', 2.06, 0.64, 0.56, serif({ fontSize: 100 })),
        tag('12 sunsets\n3 new friends\n1 big yes', 3.34, 0.6, 0.27),
        g.text('headline', "here's to\nmore of this.", 3.3, 0.76, 0.66, serif({ fontSize: 84 })),
        g.sticker('cloud', 1.6, 0.2, 0.22, 0),
        g.sticker('cloud', 3.1, 0.3, 0.2, 0),
        g.sticker('twinkle', 0.94, 0.24, 0.07, 0, '#ffffff'),
        g.sticker('heart', 3.84, 0.52, 0.08, 10, '#FF8FB1'),
        g.sticker('sparkle', 2.56, 0.04, 0.07, 0, '#ffffff'),
      ],
    }
  }),
)

const tearOff = idea(
  'year-recap',
  ['new-year/828.jpg', 'summer/643.jpg', 'city-break/164.jpg', 'holidays/559.jpg'],
  designed({ id: 'year-recap-tear-off', name: 'Tear-off', tags: ['year-recap', 'stationery'], slots: 4, slides: 3 }, (g) => {
    const ink = '#1A1A2E'
    const red = '#FF4F5A'
    const warm = { filter: 'warm' as const }
    const pages: [number, number, number, number, string][] = [
      [0.07, 0.19, 0.98, 0.76, 'JANUARY'],
      [1.3, 0.04, 0.9, 0.56, 'JULY'],
      [2.26, 0.3, 0.68, 0.66, 'DECEMBER'],
    ]
    const inside = ([x, y, w, h]: (typeof pages)[number]) => g.slot(x + 0.025, y + 0.09, w - 0.05, h - 0.11, warm)
    return {
      background: gradient(90, [0, '#2E5BFF'], [1, '#1838C9']),
      slots: [inside(pages[0]), inside(pages[1]), g.slot(1.1, 0.64, 0.7, 0.3, { ...PRINT, shadow: SOFT_SHADOW, ...warm }, -4), inside(pages[2])],
      underlay: pages.flatMap(([x, y, w, h]) => [
        g.shape('rect', x + 0.014, y + 0.014, w, h, 'rgba(10,20,80,0.35)', 0, { cornerRadius: 12 }),
        g.shape('rect', x, y, w, h, '#FFFDF8', 0, { cornerRadius: 12 }),
        g.shape('rect', x, y, w, 0.075, red, 0, { cornerRadius: 12 }),
      ]),
      decorations: [
        ...pages.flatMap(([x, y, w, , month]) => [
          g.text('caption', month, x, y + 0.018, w, { fontFamily: 'Montserrat', fontSize: 38, fontWeight: 700, letterSpacing: 10, color: '#ffffff' }),
          ...Array.from({ length: 6 }, (_, i) => circle(g, x + 0.05 + i * ((w - 0.12) / 5), y - 0.012, 0.026, ink)),
        ]),
        g.text('headline', '365 days.', 0.07, 0.03, 0.9, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 150, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 1, shadow: { color: ink, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'TEAR OFF →', 0.72, 0.905, 0.26, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: ink, pill: { color: '#FFD84D', padding: 14 } }),
        g.text('headline', 'see you\nin 2027.', 2.3, 0.04, 0.66, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 120, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.95, shadow: { color: ink, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('fl-1f4cc', 1.4, 0.61, 0.1, 0),
        g.sticker('fl-1f4c6', 1.92, 0.7, 0.2, -8),
        g.sticker('sparkle', 0.88, 0.05, 0.08, 0, '#FFD84D'),
        g.sticker('fl-1f389', 2.8, 0.17, 0.14, 10),
      ],
    }
  }),
)

const topSeven = idea(
  'year-recap',
  ['summer/845.jpg', 'year-recap/903.jpg', 'year-recap/901.jpg', 'new-year/799.jpg', 'year-recap/639.jpg', 'new-year/828.jpg', 'concert/452.jpg'],
  designed({ id: 'year-recap-top-seven', name: 'Top seven', tags: ['year-recap', 'neon'], slots: 7, slides: 4 }, (g) => {
    const lime = '#C6FF00'
    const violet = '#9D4DFF'
    const glow = (color: string) => ({ color, blur: 30, offsetX: 0, offsetY: 0 })
    const cool = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: glow(violet), filter: 'cool' as const }
    const P: [number, number, number, number, number][] = [
      [0.07, 0.24, 0.98, 0.66, -1],
      [1.12, 0.07, 0.62, 0.46, 2],
      [1.5, 0.56, 0.66, 0.38, -2],
      [1.88, 0.08, 0.6, 0.44, 2],
      [2.3, 0.54, 0.66, 0.4, -2],
      [2.6, 0.07, 0.62, 0.44, 2],
    ]
    const rank = (n: string, x: number, y: number) => g.text('headline', n, x, y, 0.16, { fontFamily: 'Anton', fontSize: 180, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: lime, width: 4 }, shadow: glow(lime) })
    return {
      background: gradient(0, [0, '#07070D'], [1, '#160F2E']),
      slots: [...P.map(([x, y, w, h, r]) => g.slot(x, y, w, h, cool, r)), g.slot(3.3, 0.22, 0.64, 0.5, { ...cool, borderColor: lime, shadow: glow(lime) })],
      underlay: [0.93, 0.952, 0.974].map((y, i) => g.shape('rect', 0, y, 4, 0.003 + i * 0.001, violet)),
      decorations: [
        g.text('headline', 'TOP 7 OF 2026', 0.07, 0.04, 0.9, { fontFamily: 'Bebas Neue', fontSize: 170, color: '#ffffff', align: 'left', lineHeight: 0.9, shadow: glow(violet) }),
        g.text('caption', 'COUNTDOWN →', 0.66, 0.85, 0.3, mono({ fontSize: 26, color: '#07070D', pill: { color: lime, padding: 14 } })),
        ...P.map(([x, y], i) => rank(String(7 - i), x - 0.04, y - 0.06)),
        g.text('headline', 'AND #1?', 3.34, 0.05, 0.62, { fontFamily: 'Bebas Neue', fontSize: 150, color: lime, align: 'left', shadow: glow(lime) }),
        g.text('headline', 'ALL OF IT.', 3.32, 0.76, 0.66, { fontFamily: 'Bebas Neue', fontSize: 170, color: '#ffffff', align: 'left', shadow: glow(violet) }),
        g.sticker('retro-y2k-star', 0.92, 0.12, 0.1, 10),
        g.sticker('ph-star-four', 3.02, 0.6, 0.1, 0, lime),
        g.sticker('twinkle', 1.3, 0.66, 0.07, 0, violet),
        g.sticker('ph-lightning', 3.84, 0.06, 0.1, 12, violet),
      ],
    }
  }),
)

const mainCharacter = idea(
  'year-recap',
  ['photo-dump/823.jpg', 'city-break/342.jpg', 'summer/64.jpg', 'friends/469.jpg', 'friends/596.jpg'],
  designed({ id: 'year-recap-main-character', name: 'Main character', tags: ['year-recap', 'magazine'], slots: 5, slides: 5 }, (g) => {
    const yellow = '#FFD400'
    const noir = { ...PRINT, filter: 'noir' as const }
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'DM Serif Display', color: '#ffffff', align: 'left' as const, uppercase: false, lineHeight: 1, shadow: null, ...over })
    return {
      background: gradient(90, [0, '#0E0E0E'], [1, '#1C1C1C']),
      slots: [
        g.slot(0, 0, 1.2, 1, { filter: 'noir' }),
        g.slot(1.28, 0.34, 0.82, 0.6, noir, -2),
        g.slot(2.2, 0.05, 0.86, 0.52, noir, 2),
        g.slot(2.96, 0.6, 0.8, 0.36, noir, -3),
        g.slot(3.86, 0.08, 0.8, 0.52, noir, 3),
      ],
      underlay: [g.shape('rect', 1.2, 0, 0.012, 1, yellow)],
      decorations: [
        g.text('headline', 'MAIN\nCHARACTER', 0.06, 0.06, 0.9, serif({ fontSize: 170, lineHeight: 0.95, uppercase: true, shadow: { color: 'rgba(0,0,0,0.6)', blur: 20, offsetX: 0, offsetY: 4 } })),
        g.text('caption', 'SWIPE →', 0.07, 0.9, 0.2, mono({ color: '#111111', pill: { color: yellow, padding: 14 } })),
        g.text('headline', 'Plot twists', 1.3, 0.05, 0.6, serif({ fontSize: 96, color: yellow })),
        g.text('caption', "01 · Quit the job\n02 · Got the bangs\n03 · Said 'I love you' first", 1.31, 0.15, 0.66, { fontFamily: 'Inter', fontSize: 34, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.45 }),
        g.text('caption', '“A triumph.” — my mom\n“Chaotic, in a good way.”\n— the group chat\n“I was there.” — the dog', 3.16, 0.07, 0.68, serif({ fontSize: 46, lineHeight: 1.2 })),
        g.text('headline', 'Renewed for\nanother season.', 4.08, 0.68, 0.86, serif({ fontSize: 88, color: yellow, align: 'center', lineHeight: 1.05 })),
        g.sticker('fl-1f37f', 2.0, 0.24, 0.13, -8),
        g.sticker('retro-sparkle-burst', 2.88, 0.5, 0.1, 0, yellow),
        g.sticker('ph-film-slate', 4.56, 0.53, 0.13, -8, yellow),
      ],
    }
  }),
)

const farOutYear = idea(
  'year-recap',
  ['summer/777.jpg', 'summer/778.jpg', 'year-recap/174.jpg', 'year-recap/401.jpg'],
  designed({ id: 'year-recap-what-a-year', name: 'What a year', tags: ['year-recap', 'retro'], slots: 4, slides: 3 }, (g) => {
    const brown = '#6B2A0E'
    const cream = '#FFF1D6'
    const warm = { filter: 'warm' as const, shadow: SOFT_SHADOW }
    const card = { ...warm, frame: 'keyline' as const, borderColor: cream, cornerRadius: 36 }
    const arcs: [number, string][] = [[2.6, '#E85D1F'], [2.2, '#F4A300'], [1.8, '#F28AA0'], [1.4, '#2E7D6B'], [1.0, cream]]
    return {
      background: texture('paper', [cream, '#F4DFB6'], 9),
      slots: [
        g.slot(0.06, 0.3, 1.0, 0.62, card, -2),
        g.slot(1.18, 0.3, 0.62, 0.66, { ...warm, mask: { kind: 'arch' } }),
        g.slot(1.82, 0.5, 0.66, 0.44, card, 4),
        g.square(2.36, 0.05, 0.6, { ...warm, mask: { kind: 'ellipse' } }),
      ],
      underlay: arcs.map(([s, c]) => circle(g, 1.5 - s / 2, 1.02 - (s * 0.8) / 2, s, c)),
      decorations: [
        rotate(g.text('headline', 'what a\nyear, man', 0.06, 0.03, 0.9, { fontFamily: 'Pacifico', fontSize: 104, color: brown, align: 'left', uppercase: false, lineHeight: 1.1, shadow: { color: '#F4A300', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: cream, pill: { color: brown, padding: 12 } }),
        g.text('handwritten', 'peace, love\n& 12 months', 1.24, 0.06, 0.46, { fontFamily: 'Pacifico', fontSize: 48, color: cream, lineHeight: 1.25, pill: { color: brown, padding: 16 } }),
        rotate(g.text('headline', 'same time\nnext year?', 2.5, 0.6, 0.48, { fontFamily: 'Pacifico', fontSize: 82, color: brown, align: 'left', uppercase: false, lineHeight: 1.1, shadow: { color: '#F4A300', blur: 0, offsetX: 5, offsetY: 5 } }), -4),
        g.text('caption', 'KEEP IT GROOVY, 2027', 2.52, 0.86, 0.4, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, letterSpacing: 3, color: cream, pill: { color: brown, padding: 12 } }),
        g.sticker('retro-daisy', 0.9, 0.22, 0.14, 12),
        g.sticker('retro-smiley-flower', 1.66, 0.26, 0.12, -10),
        g.sticker('retro-sunset', 1.98, 0.08, 0.18, -6),
        g.sticker('retro-daisy', 1.76, 0.84, 0.1, -14),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [twelveMonths, annualReport, inPieces, rewound, cloudNine, tearOff, topSeven, mainCharacter, farOutYear]
