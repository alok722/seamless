import { designed, gradient, POLAROID, PRINT, sky, SOFT_SHADOW, solid, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const mono = (over: Record<string, unknown> = {}) => ({ fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700 as const, ...over })

const twelveMonths: Idea = {
  occasion: 'year-recap',
  samples: ['year-recap/1035.jpg', 'year-recap/791.jpg', 'year-recap/401.jpg', 'concert/158.jpg', 'year-recap/639.jpg', 'year-recap/816.jpg', 'friends/390.jpg', 'summer/646.jpg', 'year-recap/590.jpg', 'year-recap/901.jpg', 'friends/596.jpg', 'year-recap/903.jpg'],
  ...designed({ id: 'year-recap-twelve-months', name: 'Twelve months', tags: ['year-recap', 'bold'], slots: 12, slides: 6 }, (g) => {
    const cream = '#FFF3E0'
    const plum = '#5F0F40'
    const film = { frame: 'card' as const, borderColor: cream, cornerRadius: 22, shadow: SOFT_SHADOW, filter: 'film' as const }
    const tone = (x: number) => (x >= 2.6 && x < 4.06 ? plum : cream)
    const stat = (x: number, q: string, n: string, label: string, note: string) => [
      g.text('caption', q, x, 0.035, 0.5, mono({ fontSize: 24, color: tone(x), align: 'left', letterSpacing: 4 })),
      g.text('headline', n, x, 0.07, 0.6, { fontSize: 270, color: tone(x), align: 'left', lineHeight: 0.92, shadow: null }),
      g.text('headline', label, x, 0.27, 0.62, { fontSize: 84, color: tone(x), align: 'left', lineHeight: 1, shadow: null }),
      rotate(g.text('handwritten', note, x, 0.36, 0.62, { fontFamily: 'Permanent Marker', fontSize: 50, color: tone(x) === plum ? '#9A031E' : '#FFC27A', align: 'left' }), -3),
    ]
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
    return {
      background: gradient(0, [0, plum], [0.2417, plum], [0.2417, '#9A031E'], [0.4333, '#9A031E'], [0.4333, '#FB8B24'], [0.6767, '#FB8B24'], [0.6767, '#0F4C5C'], [1, '#0F4C5C']),
      slots: [
        g.slot(0.3, 0.57, 0.62, 0.34, film, -2),
        g.slot(0.78, 0.08, 0.46, 0.34, film, 2),
        g.slot(1.08, 0.53, 0.56, 0.33, film, -2),
        g.slot(1.76, 0.5, 0.48, 0.36, film, 2),
        g.slot(2.3, 0.54, 0.38, 0.32, film, -2),
        g.slot(2.76, 0.1, 0.48, 0.34, film, -2),
        g.slot(3.2, 0.53, 0.46, 0.33, film, 2),
        g.slot(3.76, 0.5, 0.48, 0.36, film, -2),
        g.slot(4.3, 0.53, 0.4, 0.33, film, 2),
        g.slot(4.76, 0.1, 0.48, 0.34, film, -2),
        g.slot(5.1, 0.58, 0.4, 0.3, film, -3),
        g.slot(5.56, 0.6, 0.36, 0.28, film, 3),
      ],
      underlay: [g.shape('rect', 1.06, 0.935, 3.9, 0.003, 'rgba(255,243,224,0.6)')],
      decorations: [
        g.text('headline', '2026,\nIN\nNUMBERS', 0.06, 0.05, 0.7, { fontSize: 190, color: cream, align: 'left', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'SWIPE →', 0.06, 0.9, 0.2, mono({ color: plum, pill: { color: cream, padding: 14 } })),
        ...stat(1.3, 'Q1 · JAN–MAR', '14', 'NEW PLACES', 'said yes to everything'),
        ...stat(2.08, 'Q2 · APR–JUN', '9', 'CONCERTS', 'ears still ringing'),
        ...stat(3.3, 'Q3 · JUL–SEP', '1', 'BIG MOVE', 'boxes. so many boxes.'),
        ...stat(4.16, 'Q4 · OCT–DEC', '99+', '2AM TALKS', 'group chat MVP'),
        ...months.map((m, i) => {
          const x = 1.1 + Math.floor(i / 3) + (i % 3) * 0.3
          return g.text('caption', m, x, 0.945, 0.2, mono({ fontSize: 22, color: tone(x), align: 'left', letterSpacing: 3 }))
        }),
        g.text('headline', '2027,\nYOUR\nMOVE.', 5.3, 0.06, 0.66, { fontSize: 200, color: cream, align: 'left', lineHeight: 0.92, shadow: null }),
        g.sticker('retro-sparkle-burst', 0.84, 0.44, 0.1, 0, cream),
        g.sticker('fl-1f31f', 2.58, 0.4, 0.12, 10),
        g.sticker('arrow-right', 0.2, 0.89, 0.08, 0, cream),
        g.sticker('fl-1f4c5', 5.08, 0.46, 0.12, -8),
        g.sticker('retro-sparkle-burst', 3.62, 0.44, 0.08, 0, plum),
      ],
    }
  }),
}

const annualReport: Idea = {
  occasion: 'year-recap',
  samples: ['year-recap/816.jpg', 'year-recap/1035.jpg', 'photo-dump/691.jpg', 'summer/372.jpg', 'year-recap/590.jpg', 'year-recap/401.jpg'],
  ...designed({ id: 'year-recap-annual-report', name: 'Annual report', tags: ['year-recap', 'editorial'], slots: 6, slides: 5 }, (g) => {
    const ink = '#121212'
    const blue = '#1A73E8'
    const hi = '#F9AB00'
    const pic = { frame: 'card' as const, borderColor: '#ffffff', cornerRadius: 8, shadow: SOFT_SHADOW, filter: 'matte' as const }
    const heights = [0.1, 0.13, 0.12, 0.17, 0.2, 0.18, 0.27, 0.3, 0.26, 0.34, 0.37, 0.42]
    const months = 'JFMAMJJASOND'.split('')
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'DM Serif Display', color: ink, align: 'left' as const, uppercase: false, shadow: null, lineHeight: 1, ...over })
    const note = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontSize: 28, fontWeight: 700, color: ink, align: 'left', pill: { color: hi, padding: 12 } })
    return {
      background: solid('#FFFFFF'),
      slots: [
        g.slot(0.5, 0.53, 0.42, 0.36, pic),
        g.slot(0.78, 0.1, 0.44, 0.32, pic, 2),
        g.slot(1.3, 0.28, 0.4, 0.28, pic, -1),
        g.slot(2.24, 0.12, 0.44, 0.32, pic, 1),
        g.slot(3.26, 0.08, 0.4, 0.3, pic, -1),
        g.slot(4.42, 0.5, 0.5, 0.34, pic, 2),
      ],
      underlay: [
        ...Array.from({ length: 50 }, (_, i) => g.shape('rect', i * 0.1, 0, 0.0015, 1, '#ECEEF1')),
        ...Array.from({ length: 12 }, (_, i) => g.shape('rect', 0, i * 0.08 + 0.04, 5, 0.0012, '#ECEEF1')),
        ...heights.map((h, i) => g.shape('rect', 1.18 + i * 0.25, 0.9 - h, 0.14, h, i === 11 ? hi : blue)),
        g.shape('rect', 1.1, 0.9, 3.0, 0.003, ink),
      ],
      decorations: [
        g.text('headline', 'Annual\nReport', 0.08, 0.07, 0.84, serif({ fontSize: 180 })),
        g.text('headline', '2026', 0.08, 0.34, 0.5, serif({ fontSize: 170, color: blue })),
        g.text('caption', 'Prepared by Sam Patel\nfor no one in particular', 0.09, 0.53, 0.4, { fontSize: 26, color: ink, align: 'left', lineHeight: 1.4 }),
        g.text('caption', 'READ ON →', 0.09, 0.9, 0.24, { fontSize: 26, fontWeight: 700, letterSpacing: 3, color: '#ffffff', pill: { color: blue, padding: 14 } }),
        g.text('headline', 'Key highlights', 1.3, 0.07, 0.66, serif({ fontSize: 80 })),
        g.text('caption', 'FIG. 1 — MONTHLY GOOD-TIMES INDEX', 1.3, 0.17, 0.66, mono({ fontSize: 20, fontWeight: 400, color: blue, align: 'left' })),
        note('Q1: steady. suspiciously.', 1.3, 0.6, 0.5),
        note('Q2: houseplants +7', 2.24, 0.48, 0.42),
        note('Q3: record beach days', 3.26, 0.42, 0.46),
        ...months.map((m, i) => g.text('caption', m, 1.18 + i * 0.25, 0.915, 0.14, mono({ fontSize: 22, fontWeight: 400, color: ink }))),
        g.text('caption', '+214%', 3.92, 0.43, 0.16, mono({ fontSize: 22, color: ink })),
        g.text('headline', 'Outlook:', 4.3, 0.07, 0.66, serif({ fontSize: 140 })),
        g.text('headline', 'optimistic.', 4.3, 0.2, 0.64, serif({ fontSize: 110, pill: { color: hi, padding: 14 } })),
        g.text('caption', 'Q4 outperformed every forecast,\nincluding my own.', 4.3, 0.37, 0.64, { fontSize: 26, color: ink, align: 'left', lineHeight: 1.4 }),
        ...[0, 1, 2, 3, 4].map((s) => g.text('caption', `ANNUAL REPORT 2026 · p. 0${s + 1}`, s + 0.09, 0.955, 0.6, mono({ fontSize: 18, fontWeight: 400, color: '#7A7F87', align: 'left' }))),
        g.sticker('labels-stamp-solid', 4.08, 0.62, 0.24, -10, blue),
        rotate(g.text('caption', 'APPROVED', 4.08, 0.7, 0.24, mono({ fontSize: 22, color: '#ffffff' })), -10),
        g.sticker('fl-1f4c8', 3.74, 0.39, 0.1, 0),
      ],
    }
  }),
}

const inPieces: Idea = {
  occasion: 'year-recap',
  samples: ['year-recap/1035.jpg', 'year-recap/401.jpg', 'friends/390.jpg', 'summer/64.jpg', 'year-recap/639.jpg', 'food/493.jpg', 'year-recap/590.jpg', 'summer/845.jpg', 'city-break/419.jpg', 'year-recap/901.jpg', 'friends/695.jpg', 'new-year/660.jpg'],
  ...designed({ id: 'year-recap-in-pieces', name: 'In pieces', tags: ['year-recap', 'scrapbook'], slots: 12, slides: 7 }, (g) => {
    const navy = '#3D348B'
    const parchment = '#FAF3DD'
    const vin = { filter: 'vintage' as const }
    const pol = { ...POLAROID, ...vin }
    const print = { ...PRINT, ...vin }
    const P: [number, number, number, number, number, boolean][] = [
      [0.2, 0.46, 0.56, 0.44, -3, true],
      [0.82, 0.56, 0.38, 0.32, 5, true],
      [1.3, 0.18, 0.36, 0.28, 3, false],
      [1.8, 0.08, 0.4, 0.34, -4, true],
      [2.26, 0.56, 0.4, 0.3, -3, false],
      [2.8, 0.56, 0.4, 0.32, 6, true],
      [3.3, 0.5, 0.38, 0.32, 4, false],
      [3.8, 0.1, 0.4, 0.32, -5, true],
      [4.3, 0.12, 0.36, 0.3, 3, false],
      [4.8, 0.56, 0.4, 0.32, 4, true],
      [5.3, 0.5, 0.36, 0.3, -4, false],
      [5.8, 0.08, 0.4, 0.34, -6, true],
    ]
    const note = (text: string, x: number, y: number, rot: number) => rotate(g.text('handwritten', text, x, y, 0.5, { fontSize: 54, fontWeight: 700, color: navy, align: 'left', lineHeight: 1 }), rot)
    return {
      background: texture('kraft', ['#C9A574', '#B48D5C'], 6),
      slots: P.map(([x, y, w, h, r, p]) => g.slot(x, y, w, h, p ? pol : print, r)),
      underlay: [
        rotate(g.shape('paper', 0.08, 0.05, 0.84, 0.36, parchment), -2),
        rotate(g.shape('paper', 6.12, 0.5, 0.8, 0.4, parchment), 2),
      ],
      decorations: [
        ...P.map(([x, y, w, , r], i) => g.tape(x + w / 2, y + 0.005, r + (i % 2 ? 6 : -6))),
        ...P.map(([x, y, , h, r], i) => rotate(g.text('caption', `${String(i + 1).padStart(2, '0')}/26`, x + 0.03, y + h - 0.05, 0.16, mono({ fontSize: 22, color: parchment, pill: { color: navy, padding: 8 } })), r)),
        rotate(g.text('headline', '2026', 0.12, 0.07, 0.76, { fontFamily: 'Abril Fatface', fontSize: 230, color: navy, lineHeight: 1, shadow: null }), -2),
        rotate(g.text('handwritten', 'in pieces', 0.2, 0.26, 0.6, { fontSize: 120, fontWeight: 700, color: '#FF6B6B' }), -2),
        g.text('caption', 'SWIPE →', 0.56, 0.935, 0.22, mono({ fontSize: 24, color: parchment, pill: { color: navy, padding: 12 } })),
        note('03/26 — said yes\nto everything', 1.12, 0.5, -3),
        note('08/26 — said no\nto everything', 3.24, 0.86, 2),
        note('11/26 — learned\nto make bread', 5.2, 0.86, -2),
        g.sticker('scraps-envelope', 1.24, 0.7, 0.3, -6),
        g.sticker('scraps-receipt', 3.32, 0.06, 0.3, 5),
        g.sticker('scraps-ticket-stub', 4.3, 0.6, 0.3, -8),
        g.sticker('scraps-sticky-yellow', 5.32, 0.1, 0.26, 4),
        rotate(g.text('handwritten', 'best\nyear yet?', 5.35, 0.17, 0.2, { fontSize: 50, fontWeight: 700, color: navy, lineHeight: 1 }), 4),
        g.sticker('stars-trio', 2.4, 0.18, 0.18, 0, '#FFD166'),
        g.sticker('heart', 4.74, 0.44, 0.08, -10, '#FF6B6B'),
        g.sticker('heart', 0.86, 0.42, 0.07, 12, '#FF6B6B'),
        rotate(g.text('headline', 'thank you,\n2026', 6.16, 0.55, 0.74, { fontFamily: 'Abril Fatface', fontSize: 130, color: navy, uppercase: false, lineHeight: 1.02, shadow: null }), 2),
        rotate(g.text('handwritten', 'see you on the other side', 6.18, 0.78, 0.72, { fontSize: 54, fontWeight: 700, color: '#FF6B6B' }), 2),
        g.sticker('scraps-envelope-open', 6.36, 0.08, 0.4, 6),
        g.sticker('labels-postmark', 6.66, 0.06, 0.2, -10, navy),
      ],
    }
  }),
}

const rewound: Idea = {
  occasion: 'year-recap',
  samples: ['year-recap/590.jpg', 'friends/390.jpg', 'concert/158.jpg', 'summer/64.jpg', 'summer/643.jpg', 'photo-dump/691.jpg', 'friends/596.jpg', 'year-recap/903.jpg'],
  ...designed({ id: 'year-recap-rewound', name: 'Rewound', tags: ['year-recap', 'big-type'], slots: 8, slides: 5 }, (g) => {
    const ink = '#14002E'
    const viv = { frame: 'card' as const, borderColor: '#ffffff', cornerRadius: 26, shadow: { color: 'rgba(20,0,46,0.35)', blur: 0, offsetX: 12, offsetY: 12 }, filter: 'vivid' as const }
    const big = (over: Record<string, unknown>) => ({ fontFamily: 'Oswald', fontWeight: 700 as const, color: '#ffffff', align: 'left' as const, lineHeight: 0.9, shadow: null, ...over })
    const rank = (n: string, x: number, y: number, label: string, ly: number) => [
      g.text('headline', n, x - 0.07, y - 0.1, 0.3, big({ fontSize: 240, color: '#ffffff', stroke: { color: ink, width: 6 }, shadow: { color: ink, blur: 0, offsetX: 8, offsetY: 8 } })),
      g.text('caption', label, x, ly, 0.5, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'left', uppercase: true, letterSpacing: 4 }),
    ]
    return {
      background: gradient(0, [0, '#FF4D00'], [0.5, '#FF0080'], [1, '#7A00FF']),
      slots: [
        g.slot(0.36, 0.62, 0.86, 0.32, viv, -2),
        g.slot(1.3, 0.22, 0.5, 0.38, viv, 2),
        g.slot(1.9, 0.58, 0.4, 0.3, viv, -3),
        g.slot(2.34, 0.14, 0.4, 0.34, viv, 3),
        g.slot(2.8, 0.5, 0.44, 0.34, viv, -2),
        g.slot(3.4, 0.1, 0.44, 0.34, viv, 2),
        g.slot(3.84, 0.56, 0.46, 0.32, viv, -3),
        g.slot(4.4, 0.42, 0.5, 0.34, viv, 2),
      ],
      decorations: [
        g.text('headline', '2026', 0.05, 0.01, 0.92, big({ fontSize: 440, color: 'rgba(0,0,0,0)', stroke: { color: '#ffffff', width: 5 } })),
        g.text('headline', 'THE YEAR,\nREWOUND', 0.06, 0.34, 0.9, big({ fontSize: 160, color: ink })),
        g.text('caption', 'press ▶\nto relive it', 0.07, 0.68, 0.28, { fontFamily: 'Inter', fontSize: 34, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.2 }),
        g.text('caption', 'SWIPE →', 0.07, 0.86, 0.2, mono({ color: '#ffffff', pill: { color: ink, padding: 14 } })),
        g.text('headline', 'TOP 5 MOMENTS', 1.3, 0.05, 0.68, big({ fontSize: 90 })),
        ...rank('1', 1.3, 0.22, 'the trip', 0.62),
        ...rank('2', 1.9, 0.58, 'the concert', 0.91),
        ...rank('3', 2.34, 0.14, 'the haircut', 0.5),
        ...rank('4', 2.8, 0.5, 'the beach day', 0.86),
        ...rank('5', 3.4, 0.1, 'a quiet sunday', 0.46),
        g.text('headline', '48,210', 3.3, 0.53, 0.5, big({ fontSize: 150, color: ink })),
        g.text('caption', 'MINUTES SPENT\nLAUGHING', 3.32, 0.66, 0.46, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'left', letterSpacing: 4, lineHeight: 1.2 }),
        g.text('headline', 'SEE YOU\nIN 2027', 4.36, 0.06, 0.62, big({ fontSize: 160 })),
        g.text('caption', 'press ▶ to play again', 4.4, 0.82, 0.54, { fontFamily: 'Inter', fontSize: 32, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: ink, padding: 14 } }),
        g.sticker('arrow-loop', 0.76, 0.5, 0.14, -10, '#ffffff'),
        g.sticker('ph-music-notes', 2.0, 0.3, 0.1, 12, '#ffffff'),
        g.sticker('retro-sparkle-burst', 4.84, 0.3, 0.12, 0, '#ffffff'),
        g.sticker('ph-play-circle', 3.8, 0.3, 0.12, 0, ink),
      ],
    }
  }),
}

const cloudNine: Idea = {
  occasion: 'year-recap',
  samples: ['summer/646.jpg', 'year-recap/401.jpg', 'summer/777.jpg', 'year-recap/791.jpg', 'friends/390.jpg', 'summer/64.jpg'],
  ...designed({ id: 'year-recap-cloud-nine', name: 'Cloud nine', tags: ['year-recap', 'pastel'], slots: 6, slides: 4 }, (g) => {
    const navy = '#22265C'
    const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
    const frame = { frame: 'keyline' as const, borderColor: '#ffffff' }
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'Playfair Display', italic: true, fontWeight: 700 as const, color: navy, align: 'left' as const, uppercase: false, lineHeight: 1, shadow: null, ...over })
    const tag = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 3, color: '#FFE3EE', align: 'left', pill: { color: navy, padding: 14 } })
    return {
      background: sky('qwantani_dusk_2_puresky'),
      slots: [
        g.slot(0.42, 0.44, 0.5, 0.5, { ...frame, mask: { kind: 'arch' }, ...fade }),
        g.square(0.86, 0.06, 0.3, { mask: { kind: 'ellipse' }, ...fade }),
        g.slot(1.22, 0.4, 0.44, 0.5, { ...frame, mask: { kind: 'arch' }, ...fade }),
        g.slot(1.76, 0.58, 0.48, 0.34, { ...frame, cornerRadius: 30, ...fade }, 2),
        g.slot(2.78, 0.08, 0.44, 0.36, { ...frame, cornerRadius: 30, ...fade }, -2),
        g.square(3.4, 0.1, 0.4, { mask: { kind: 'ellipse' }, ...fade }),
      ],
      decorations: [
        g.text('headline', 'it was a\ngood year.', 0.07, 0.07, 0.86, serif({ fontSize: 160 })),
        g.text('caption', 'A LOOK BACK AT 2026', 0.08, 0.34, 0.6, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 8, color: navy, align: 'left' }),
        tag('swipe →', 0.07, 0.86, 0.2),
        g.text('headline', 'the soft\nparts', 1.3, 0.08, 0.6, serif({ fontSize: 110 })),
        tag('slow mornings', 1.3, 0.28, 0.32),
        g.text('headline', 'the loud\nparts', 2.1, 0.08, 0.6, serif({ fontSize: 110 })),
        tag('12 sunsets', 2.3, 0.56, 0.26),
        tag('3 new friends', 2.3, 0.64, 0.32),
        tag('1 big yes', 2.3, 0.72, 0.24),
        g.text('headline', "here's to\nmore of this.", 3.12, 0.56, 0.84, serif({ fontSize: 120 })),
        g.text('caption', '2026 → 2027', 3.14, 0.82, 0.3, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 6, color: navy, align: 'left' }),
        g.sticker('cloud', 1.66, 0.3, 0.24, 0),
        g.sticker('cloud', 3.0, 0.82, 0.2, 0),
        g.sticker('twinkle', 0.76, 0.4, 0.07, 0, '#ffffff'),
        g.sticker('twinkle', 2.62, 0.46, 0.06, 0, '#ffffff'),
        g.sticker('heart', 3.78, 0.42, 0.07, 10, '#FF8FB1'),
        g.sticker('sparkle', 1.62, 0.88, 0.06, 0, '#ffffff'),
      ],
    }
  }),
}

const tearOff: Idea = {
  occasion: 'year-recap',
  samples: ['new-year/828.jpg', 'year-recap/1035.jpg', 'summer/643.jpg', 'city-break/164.jpg', 'holidays/559.jpg'],
  ...designed({ id: 'year-recap-tear-off', name: 'Tear-off', tags: ['year-recap', 'stationery'], slots: 5, slides: 3 }, (g) => {
    const ink = '#1A1A2E'
    const red = '#FF4F5A'
    const warm = { filter: 'warm' as const }
    const pages: [number, number, number, number, string, string][] = [
      [0.1, 0.48, 0.46, 0.46, 'JANUARY', 'the fresh start'],
      [0.7, 0.12, 0.5, 0.46, 'APRIL', 'said yes to the trip'],
      [1.34, 0.5, 0.4, 0.44, 'JULY', 'peak summer'],
      [1.8, 0.1, 0.46, 0.46, 'OCTOBER', 'new city, who dis'],
      [2.36, 0.5, 0.4, 0.42, 'DECEMBER', 'home, finally'],
    ]
    return {
      background: gradient(90, [0, '#2E5BFF'], [1, '#1838C9']),
      slots: pages.map(([x, y, w, h]) => g.slot(x + 0.03, y + 0.1, w - 0.06, h - 0.19, warm)),
      underlay: pages.flatMap(([x, y, w, h]) => [
        g.shape('rect', x + 0.014, y + 0.014, w, h, 'rgba(10,20,80,0.35)', 0, { cornerRadius: 12 }),
        g.shape('rect', x, y, w, h, '#FFFDF8', 0, { cornerRadius: 12 }),
        g.shape('rect', x, y, w, 0.075, red, 0, { cornerRadius: 12 }),
      ]),
      decorations: [
        ...pages.flatMap(([x, y, w, h, month, note]) => [
          g.text('caption', month, x, y + 0.018, w, { fontFamily: 'Montserrat', fontSize: 38, fontWeight: 700, letterSpacing: 10, color: '#ffffff' }),
          ...Array.from({ length: 6 }, (_, i) => circle(g, x + 0.05 + i * ((w - 0.12) / 5), y - 0.012, 0.026, ink)),
          g.text('handwritten', note, x + 0.03, y + h - 0.083, w - 0.06, { fontSize: 50, fontWeight: 700, color: ink }),
        ]),
        g.text('headline', '365\ndays.', 0.07, 0.03, 0.6, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 200, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.92, shadow: { color: ink, blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', '2026, PAGE BY PAGE', 0.08, 0.4, 0.5, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 6, color: '#ffffff', align: 'left' }),
        g.text('caption', 'TEAR OFF →', 0.66, 0.9, 0.26, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: ink, pill: { color: '#FFD84D', padding: 14 } }),
        g.text('headline', 'see you\nin 2027.', 2.32, 0.06, 0.64, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 130, color: '#ffffff', align: 'left', uppercase: false, lineHeight: 0.95, shadow: { color: ink, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', '0 pages skipped', 2.34, 0.33, 0.5, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: '#FFD84D', align: 'left' }),
        g.sticker('fl-1f4cc', 1.1, 0.1, 0.1, 0),
        g.sticker('fl-1f4cc', 2.2, 0.08, 0.1, 0),
        g.sticker('fl-1f4c6', 1.4, 0.24, 0.2, -8),
        g.sticker('sparkle', 0.62, 0.36, 0.08, 0, '#FFD84D'),
        g.sticker('fl-1f389', 2.8, 0.36, 0.14, 10),
      ],
    }
  }),
}

const topSeven: Idea = {
  occasion: 'year-recap',
  samples: ['year-recap/903.jpg', 'year-recap/901.jpg', 'summer/845.jpg', 'concert/452.jpg', 'new-year/799.jpg', 'year-recap/639.jpg', 'new-year/828.jpg'],
  ...designed({ id: 'year-recap-top-seven', name: 'Top seven', tags: ['year-recap', 'neon'], slots: 7, slides: 4 }, (g) => {
    const lime = '#C6FF00'
    const violet = '#9D4DFF'
    const glow = (color: string) => ({ color, blur: 30, offsetX: 0, offsetY: 0 })
    const cool = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: glow(violet), filter: 'cool' as const }
    const rank = (n: string, x: number, y: number, caption: string) => [
      g.text('headline', n, x, y, 0.22, { fontFamily: 'Anton', fontSize: 180, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: lime, width: 4 }, shadow: glow(lime) }),
      g.text('caption', caption, x + 0.2, y + 0.05, 0.28, mono({ fontSize: 24, color: '#ffffff', align: 'left', lineHeight: 1.25 })),
    ]
    return {
      background: gradient(0, [0, '#07070D'], [1, '#160F2E']),
      slots: [
        g.slot(0.08, 0.48, 0.5, 0.38, cool, -1),
        g.slot(0.8, 0.08, 0.42, 0.3, cool, 2),
        g.slot(1.36, 0.54, 0.4, 0.32, cool, -2),
        g.slot(1.8, 0.1, 0.44, 0.32, cool, 2),
        g.slot(2.36, 0.54, 0.4, 0.32, cool, -2),
        g.slot(2.8, 0.1, 0.44, 0.34, cool, 2),
        g.slot(3.34, 0.24, 0.6, 0.46, { ...cool, borderColor: lime, shadow: glow(lime) }),
      ],
      underlay: [0.93, 0.952, 0.974].map((y, i) => g.shape('rect', 0, y, 4, 0.003 + i * 0.001, violet)),
      decorations: [
        g.text('headline', 'TOP 7\nOF 2026', 0.07, 0.05, 0.86, { fontFamily: 'Bebas Neue', fontSize: 240, color: '#ffffff', align: 'left', lineHeight: 0.88, shadow: glow(violet) }),
        g.text('caption', 'COUNTDOWN →', 0.62, 0.86, 0.3, mono({ fontSize: 26, color: '#07070D', pill: { color: lime, padding: 14 } })),
        ...rank('07', 0.6, 0.5, 'first swim\nof the year'),
        ...rank('06', 0.84, 0.4, 'the road\ntrip'),
        ...rank('05', 1.36, 0.38, 'that one\nconcert'),
        ...rank('04', 1.86, 0.46, 'new city\nlights'),
        ...rank('03', 2.36, 0.38, 'the big\nferris wheel'),
        ...rank('02', 2.86, 0.48, 'friday\nfireworks'),
        g.text('headline', 'AND #1?', 3.34, 0.06, 0.62, { fontFamily: 'Bebas Neue', fontSize: 150, color: lime, align: 'left', shadow: glow(lime) }),
        g.text('headline', 'ALL OF IT.', 3.32, 0.74, 0.66, { fontFamily: 'Bebas Neue', fontSize: 170, color: '#ffffff', align: 'left', shadow: glow(violet) }),
        g.sticker('retro-y2k-star', 0.62, 0.36, 0.1, 10),
        g.sticker('ph-star-four', 2.62, 0.16, 0.1, 0, lime),
        g.sticker('twinkle', 1.62, 0.12, 0.07, 0, violet),
        g.sticker('ph-lightning', 3.84, 0.06, 0.1, 12, violet),
      ],
    }
  }),
}

const mainCharacter: Idea = {
  occasion: 'year-recap',
  samples: ['photo-dump/823.jpg', 'city-break/342.jpg', 'summer/64.jpg', 'friends/596.jpg', 'friends/469.jpg', 'year-recap/590.jpg', 'year-recap/816.jpg'],
  ...designed({ id: 'year-recap-main-character', name: 'Main character', tags: ['year-recap', 'magazine'], slots: 7, slides: 5 }, (g) => {
    const yellow = '#FFD400'
    const noir = { ...PRINT, filter: 'noir' as const }
    const serif = (over: Record<string, unknown>) => ({ fontFamily: 'DM Serif Display', color: '#ffffff', align: 'left' as const, uppercase: false, lineHeight: 1, shadow: null, ...over })
    const pill = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#111111', align: 'left', pill: { color: yellow, padding: 12 } })
    const twist = (n: string, text: string, y: number) => [
      g.text('headline', n, 1.3, y, 0.14, serif({ fontSize: 76, color: yellow })),
      g.text('caption', text, 1.44, y + 0.02, 0.36, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.15 }),
    ]
    const review = (quote: string, by: string, y: number) => [
      g.text('caption', quote, 3.3, y, 0.48, serif({ fontSize: 58, lineHeight: 1.05 })),
      g.text('caption', by, 3.31, y + 0.1, 0.48, mono({ fontSize: 22, color: yellow, align: 'left', letterSpacing: 2 })),
    ]
    return {
      background: gradient(90, [0, '#0E0E0E'], [1, '#1C1C1C']),
      slots: [
        g.slot(0, 0, 1.2, 1, { filter: 'noir' }),
        g.slot(1.28, 0.58, 0.42, 0.34, noir, -2),
        g.slot(1.84, 0.12, 0.44, 0.38, noir, 2),
        g.slot(2.36, 0.1, 0.36, 0.34, noir, -2),
        g.slot(2.3, 0.6, 0.4, 0.3, noir, 3),
        g.slot(2.8, 0.56, 0.44, 0.34, noir, -3),
        g.slot(3.8, 0.08, 0.44, 0.34, noir, 3),
      ],
      underlay: [g.shape('rect', 1.2, 0, 0.012, 1, yellow)],
      decorations: [
        g.text('caption', 'THE 2026 ISSUE', 0.07, 0.04, 0.5, mono({ fontSize: 26, color: yellow, align: 'left', letterSpacing: 6 })),
        g.text('headline', 'MAIN\nCHARACTER', 0.06, 0.08, 0.9, serif({ fontSize: 170, lineHeight: 0.95, uppercase: true, shadow: { color: 'rgba(0,0,0,0.6)', blur: 20, offsetX: 0, offsetY: 4 } })),
        pill('PLOT TWIST: I moved', 0.07, 0.62, 0.42),
        pill('EXCLUSIVE: the glow-up', 0.07, 0.7, 0.48),
        g.text('caption', 'SWIPE →', 0.07, 0.9, 0.2, mono({ color: '#111111', pill: { color: '#ffffff', padding: 14 } })),
        g.text('headline', 'Plot twists', 1.3, 0.06, 0.54, serif({ fontSize: 96 })),
        ...twist('01', 'Quit the job', 0.2),
        ...twist('02', 'Got the bangs', 0.31),
        ...twist('03', "Said 'I love you'\nfirst", 0.42),
        g.text('headline', 'Supporting\ncast', 2.78, 0.08, 0.5, serif({ fontSize: 96, lineHeight: 0.95 })),
        pill('MAYA as the best friend', 2.36, 0.47, 0.44),
        pill('LEO as the plus-one', 2.8, 0.92, 0.4),
        ...review('“A triumph.”', '— MY MOM', 0.12),
        ...review('“Chaotic, in a good way.”', '— THE GROUP CHAT', 0.36),
        ...review('“I was there.”', '— THE DOG', 0.68),
        g.text('caption', 'DIRECTED BY  ME\nSTARRING  ME\nCATERING  COFFEE\nSPECIAL THANKS  EVERYONE', 4.3, 0.12, 0.64, mono({ fontSize: 26, color: '#ffffff', lineHeight: 1.9, letterSpacing: 3 })),
        g.text('headline', 'Renewed for\nanother season.', 4.3, 0.6, 0.66, serif({ fontSize: 88, color: yellow, align: 'center', lineHeight: 1.05 })),
        g.text('caption', '2027 · COMING SOON', 4.3, 0.84, 0.64, mono({ fontSize: 24, color: '#ffffff', letterSpacing: 6 })),
        g.sticker('ph-film-slate', 4.56, 0.44, 0.14, -8, yellow),
        g.sticker('retro-sparkle-burst', 0.62, 0.6, 0.1, 0, yellow),
      ],
    }
  }),
}

const farOutYear: Idea = {
  occasion: 'year-recap',
  samples: ['summer/777.jpg', 'year-recap/401.jpg', 'summer/778.jpg', 'year-recap/174.jpg', 'summer/824.jpg'],
  ...designed({ id: 'year-recap-what-a-year', name: 'What a year', tags: ['year-recap', 'retro'], slots: 5, slides: 3 }, (g) => {
    const brown = '#6B2A0E'
    const cream = '#FFF1D6'
    const warm = { filter: 'warm' as const, shadow: SOFT_SHADOW, frame: 'keyline' as const, borderColor: cream }
    const arcs: [number, string][] = [[2.6, '#E85D1F'], [2.2, '#F4A300'], [1.8, '#F28AA0'], [1.4, '#2E7D6B'], [1.0, cream]]
    return {
      background: texture('paper', [cream, '#F4DFB6'], 9),
      slots: [
        g.slot(0.07, 0.5, 0.38, 0.44, { ...warm, mask: { kind: 'arch' } }, -2),
        g.square(0.82, 0.1, 0.34, { ...warm, mask: { kind: 'ellipse' } }),
        g.slot(1.3, 0.38, 0.4, 0.54, { ...warm, mask: { kind: 'arch' } }),
        g.slot(1.82, 0.62, 0.4, 0.3, { ...warm, cornerRadius: 30 }, 4),
        g.square(2.42, 0.08, 0.36, { ...warm, mask: { kind: 'ellipse' } }),
      ],
      underlay: arcs.map(([s, c]) => circle(g, 1.5 - s / 2, 1.02 - (s * 0.8) / 2, s, c)),
      decorations: [
        rotate(g.text('headline', 'what a\nyear, man', 0.06, 0.06, 0.9, { fontFamily: 'Pacifico', fontSize: 120, color: brown, align: 'left', uppercase: false, lineHeight: 1.1, shadow: { color: '#F4A300', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', '2026 · A GROOVY RECAP', 0.08, 0.4, 0.6, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 6, color: brown, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.62, 0.92, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, letterSpacing: 4, color: cream, pill: { color: brown, padding: 12 } }),
        g.text('handwritten', 'peace, love\n& 12 months', 1.24, 0.08, 0.5, { fontFamily: 'Pacifico', fontSize: 48, color: cream, lineHeight: 1.25, pill: { color: brown, padding: 16 } }),
        rotate(g.text('headline', 'same time\nnext year?', 2.24, 0.52, 0.72, { fontFamily: 'Pacifico', fontSize: 100, color: brown, align: 'left', uppercase: false, lineHeight: 1.1, shadow: { color: '#F4A300', blur: 0, offsetX: 5, offsetY: 5 } }), -4),
        g.text('caption', 'KEEP IT GROOVY, 2027', 2.3, 0.84, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, letterSpacing: 5, color: brown, align: 'left' }),
        g.sticker('retro-daisy', 0.4, 0.82, 0.16, 12),
        g.sticker('retro-smiley-flower', 1.18, 0.34, 0.14, -10),
        g.sticker('retro-flower-stack', 2.08, 0.3, 0.2, 6),
        g.sticker('retro-sunset', 2.76, 0.36, 0.18, -6),
        g.sticker('retro-daisy', 1.74, 0.5, 0.1, -14),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [twelveMonths, annualReport, inPieces, rewound, cloudNine, tearOff, topSeven, mainCharacter, farOutYear]
