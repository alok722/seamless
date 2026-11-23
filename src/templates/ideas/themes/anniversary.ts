import { ARCH, blob, DEEP_SHADOW, designed, ELLIPSE, FILMSTRIP, gradient, HEART, POLAROID, PRINT, round, sky, SOFT_SHADOW, solid, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const WARM = { filter: 'warm' as const }
const creamPrint = { ...PRINT, borderColor: '#FDF0E6', ...WARM }

const redThread: Idea = {
  occasion: 'anniversary',
  samples: ['anniversary/1012.jpg', 'valentines/815.jpg', 'city-break/164.jpg', 'anniversary/129.jpg', 'vacation/77.jpg', 'friends/695.jpg'],
  ...designed({ id: 'anniversary-red-thread', name: 'Red thread', tags: ['anniversary', 'bold'], slots: 6, slides: 5 }, (g) => ({
    background: gradient(0, [0, '#1B1B3A'], [0.3, '#1B1B3A'], [0.3, '#FDF0E6'], [0.7, '#FDF0E6'], [0.7, '#1B1B3A'], [1, '#1B1B3A']),
    slots: [
      g.square(0.18, 0.5, 0.5, { ...HEART, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(0.78, 0.08, 0.62, 0.38, creamPrint, -3),
      g.slot(1.66, 0.66, 0.68, 0.3, creamPrint, 2),
      g.slot(2.72, 0.08, 0.56, 0.4, creamPrint, 3),
      g.slot(3.56, 0.1, 0.38, 0.36, creamPrint, -2),
      g.slot(3.62, 0.66, 0.7, 0.28, creamPrint, -2),
    ],
    underlay: [g.shape('rect', 0, 0.617, 4.5, 0.007, '#D7263D')],
    decorations: [
      g.text('headline', '7 Years\nof Us', 0.08, 0.06, 0.72, { fontFamily: 'DM Serif Display', fontSize: 196, color: '#FDF0E6', align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
      g.text('handwritten', 'Maya & Sam', 0.08, 0.37, 0.7, { fontFamily: 'Dancing Script', fontSize: 84, fontWeight: 700, color: '#F49E9E', align: 'left' }),
      g.text('caption', 'SWIPE →', 0.76, 0.92, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#1B1B3A', letterSpacing: 3, pill: { color: '#F6C445', padding: 14 } }),
      g.text('headline', 'The story\nso far', 1.56, 0.12, 0.42, { fontFamily: 'DM Serif Display', fontSize: 104, color: '#1B1B3A', align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', '2018', 1.08, 0.594, 0.16, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#1B1B3A', pill: { color: '#F6C445', padding: 12 } }),
      g.text('caption', 'first date\n(you were late)', 1.06, 0.67, 0.42, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#FDF0E6', align: 'left', lineHeight: 1.3 }),
      g.text('caption', '2021', 2.48, 0.594, 0.16, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#FDF0E6', pill: { color: '#D7263D', padding: 12 } }),
      g.text('caption', 'the move\n(so many boxes)', 2.46, 0.67, 0.44, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#1B1B3A', align: 'left', lineHeight: 1.3 }),
      g.text('caption', '2023', 3.08, 0.594, 0.16, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#FDF0E6', pill: { color: '#D7263D', padding: 12 } }),
      g.text('caption', 'the dog.\nobviously.', 3.06, 0.67, 0.4, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#1B1B3A', align: 'left', lineHeight: 1.3 }),
      g.text('handwritten', '& counting', 4.08, 0.14, 0.84, { fontFamily: 'Dancing Script', fontSize: 150, fontWeight: 700, color: '#FDF0E6' }),
      g.text('caption', 'EST. 2018', 4.3, 0.33, 0.4, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: '#F6C445', letterSpacing: 10 }),
      g.sticker('heart', 4.44, 0.565, 0.14, -6, '#D7263D'),
      g.text('caption', 'chapter 8, loading…', 4.38, 0.84, 0.56, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#F49E9E', align: 'right' }),
      g.sticker('twinkle', 0.86, 0.5, 0.08, 0, '#F6C445'),
      g.sticker('twinkle', 4.8, 0.08, 0.07, 0, '#F6C445'),
      g.text('handwritten', 'every chapter,\nstill you', 2.06, 0.2, 0.6, { fontFamily: 'Dancing Script', fontSize: 76, fontWeight: 700, color: '#D7263D', align: 'left', lineHeight: 1.1 }),
      g.sticker('heart-outline', 2.5, 0.36, 0.08, 10, '#D7263D'),
      g.sticker('ph-dog', 3.38, 0.72, 0.09, 8, '#D7263D'),
    ],
  })),
}

const VINTAGE = { filter: 'vintage' as const }

const loveLetters: Idea = {
  occasion: 'anniversary',
  samples: ['anniversary/1012.jpg', 'valentines/365.jpg', 'anniversary/1004.jpg', 'anniversary/336.jpg', 'anniversary/129.jpg'],
  ...designed({ id: 'anniversary-love-letters', name: 'Love letters', tags: ['anniversary', 'editorial'], slots: 5, slides: 4 }, (g) => ({
    background: texture('linen', ['#F5EFE0', '#E9DFCB'], 14),
    underlay: [g.shape('rect', 0.08, 0.36, 3.84, 0.002, '#C8B6A6')],
    slots: [
      g.slot(0.14, 0.4, 0.62, 0.48, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...VINTAGE }, -1),
      g.slot(1.28, 0.08, 0.52, 0.56, { frame: 'line', borderColor: '#5A3E36', ...VINTAGE }),
      g.slot(1.88, 0.3, 0.86, 0.46, { frame: 'film', filter: 'bw' }, 1),
      g.slot(2.8, 0.08, 0.38, 0.3, { frame: 'stamp', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...VINTAGE }, 5),
      g.slot(3.3, 0.1, 0.52, 0.42, { frame: 'line', borderColor: '#5A3E36', ...VINTAGE }, -2),
    ],
    decorations: [
      g.text('headline', 'Dear you,', 0.08, 0.07, 0.86, { fontFamily: 'Playfair Display', italic: true, fontSize: 170, color: '#5A3E36', align: 'left', uppercase: false, shadow: null }),
      g.text('caption', "it's been 9 years and\nI'd still pick you.", 0.08, 0.255, 0.8, { fontFamily: 'Space Mono', fontSize: 32, color: '#2E2E2E', align: 'left', lineHeight: 1.45 }),
      rotate(g.sticker('scraps-envelope', 0.74, 0.56, 0.4, -6), -6),
      g.sticker('labels-seal-wax', 0.9, 0.64, 0.13, 8, '#A44A3F'),
      g.text('caption', 'turn over →', 0.7, 0.93, 0.28, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#A44A3F', align: 'right' }),
      g.text('handwritten', 'our first flat, 2017', 1.26, 0.67, 0.56, { fontFamily: 'Caveat', fontSize: 56, color: '#5A3E36', align: 'left' }),
      g.text('handwritten', 'P.S. you still steal\nthe blankets', 2.06, 0.07, 0.66, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: '#A44A3F', align: 'left', lineHeight: 1.05 }),
      g.sticker('scribbles-underline', 2.06, 0.075, 0.3, 0, '#A44A3F'),
      g.text('caption', 'FIG. 2 — SUNDAY, NO PLANS', 2.1, 0.8, 0.64, { fontFamily: 'Space Mono', fontSize: 24, color: '#5A3E36', align: 'left', letterSpacing: 2 }),
      g.text('headline', 'Yours, always.', 3.06, 0.6, 0.88, { fontFamily: 'Playfair Display', italic: true, fontSize: 112, color: '#5A3E36', uppercase: false, shadow: null }),
      g.text('caption', '12 · 06 · 2026', 3.2, 0.73, 0.6, { fontFamily: 'Space Mono', fontSize: 30, color: '#2E2E2E', letterSpacing: 6 }),
      g.sticker('ph-feather', 3.72, 0.8, 0.14, -20, '#A44A3F'),
      g.sticker('heart', 3.2, 0.83, 0.05, -10, '#A44A3F'),
      g.sticker('heart', 3.27, 0.87, 0.035, 12, '#A44A3F'),
    ],
  })),
}

const FILM_LOOK = { filter: 'film' as const }
const kraftPolaroid = { ...POLAROID, ...FILM_LOOK }
const kraftPrint = { ...PRINT, ...FILM_LOOK }

const littleMuseum: Idea = {
  occasion: 'anniversary',
  samples: [
    'anniversary/1012.jpg',
    'valentines/815.jpg',
    'food/1060.jpg',
    'valentines/365.jpg',
    'anniversary/129.jpg',
    'anniversary/336.jpg',
    'valentines/429.jpg',
    'friends/596.jpg',
    'vacation/947.jpg',
    'city-break/419.jpg',
  ],
  ...designed({ id: 'anniversary-little-museum', name: 'Our little museum', tags: ['anniversary', 'scrapbook'], slots: 10, slides: 5 }, (g) => ({
    background: texture('kraft', ['#C9A47A', '#B88E63', '#8A6A48'], 21),
    slots: [
      g.slot(0.16, 0.35, 0.64, 0.46, kraftPolaroid, 3),
      g.square(1.1, 0.1, 0.44, { ...HEART, shadow: SOFT_SHADOW, ...FILM_LOOK }),
      g.slot(1.12, 0.53, 0.36, 0.27, kraftPrint, -4),
      g.slot(1.7, 0.07, 0.56, 0.4, kraftPolaroid, 4),
      g.slot(2.34, 0.1, 0.42, 0.36, { frame: 'negative', ...FILM_LOOK }, 2),
      g.slot(2.04, 0.56, 0.66, 0.26, { ...FILMSTRIP, ...FILM_LOOK }, -3),
      g.square(3.3, 0.08, 0.44, { ...HEART, shadow: SOFT_SHADOW, ...FILM_LOOK }),
      g.slot(3.28, 0.6, 0.36, 0.27, kraftPrint, 5),
      g.slot(3.74, 0.55, 0.56, 0.38, kraftPolaroid, -5),
      g.slot(4.44, 0.42, 0.42, 0.31, kraftPrint, 4),
    ],
    underlay: [
      rotate(g.shape('paper', 0.06, 0.05, 0.88, 0.25, '#FFF3E2'), -2),
      rotate(g.shape('paper', 2.82, 0.5, 0.38, 0.42, '#FFFFFF'), 4),
    ],
    decorations: [
      rotate(g.text('headline', 'Us, a\nCollection', 0.1, 0.075, 0.8, { fontFamily: 'Abril Fatface', fontSize: 124, color: '#E4483A', uppercase: false, lineHeight: 1, shadow: null }), -2),
      g.tape(0.48, 0.355, -4),
      rotate(g.shape('rect', 0.72, 0.86, 0.54, 0.075, '#6A4C93', 0, { cornerRadius: 10 }), -4),
      rotate(g.text('caption', 'ADMIT TWO · 2019', 0.74, 0.872, 0.5, { fontFamily: 'Poppins', fontSize: 32, fontWeight: 700, color: '#FFF3E2', letterSpacing: 3 }), -4),
      g.sticker('scribbles-curved-arrow', 0.8, 0.68, 0.13, -30, '#6A4C93'),
      g.text('handwritten', 'exhibit B:\nyour terrible jokes', 1.52, 0.62, 0.46, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: '#3E2A5C', align: 'left', lineHeight: 1.05 }),
      g.tape(1.98, 0.075, 6),
      rotate(g.text('caption', 'TABLE FOR 2\n- - - - - - -\n1x pizza,\nshared, unfairly\n- - - - - - -\nTOTAL: worth it', 2.86, 0.54, 0.32, { fontFamily: 'Space Mono', fontSize: 25, fontWeight: 700, color: '#2E2E2E', lineHeight: 1.5 }), 4),
      g.sticker('scraps-paper-clip', 2.92, 0.47, 0.1, -8, '#6A4C93'),
      g.text('handwritten', 'exhibit C: sunday pancakes', 3.08, 0.44, 0.84, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: '#3E2A5C' }),
      g.tape(4.02, 0.545, -3),
      g.text('headline', 'to be\ncontinued...', 4.08, 0.08, 0.84, { fontFamily: 'Abril Fatface', fontSize: 132, color: '#4B2F73', uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('hearts-trio', 4.62, 0.76, 0.2, 8, '#E4483A'),
      g.text('handwritten', 'Maya & Sam, est. 2019', 4.34, 0.9, 0.62, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: '#3E2A5C', align: 'right' }),
      g.sticker('fl-1f48c', 0.08, 0.82, 0.14, -10),
      g.sticker('washi-hearts-rose', 2.38, 0.05, 0.22, -6),
      g.sticker('fl-1f355', 3.02, 0.84, 0.1, 12),
    ],
  })),
}

const goldenCard = { ...round(28), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: DEEP_SHADOW, ...WARM }
const goldenShadow = { color: 'rgba(74,26,10,0.45)', blur: 18, offsetX: 0, offsetY: 6 }

const goldenHour: Idea = {
  occasion: 'anniversary',
  samples: ['friends/695.jpg', 'valentines/815.jpg', 'summer/777.jpg', 'anniversary/129.jpg', 'summer/778.jpg'],
  ...designed({ id: 'anniversary-golden-hour', name: 'Golden hour', tags: ['anniversary', 'sky'], slots: 5, slides: 3 }, (g) => ({
    background: sky('qwantani_sunset_puresky', 0.08),
    slots: [
      g.slot(0.12, 0.55, 0.5, 0.4, { ...ARCH, shadow: DEEP_SHADOW, ...WARM }),
      g.slot(0.72, 0.5, 0.62, 0.34, goldenCard, 3),
      g.slot(1.62, 0.08, 0.68, 0.38, goldenCard, -2),
      g.slot(1.38, 0.56, 0.42, 0.34, goldenCard, -3),
      g.square(2.52, 0.08, 0.4, { ...ELLIPSE, shadow: DEEP_SHADOW, ...WARM }),
    ],
    decorations: [
      g.text('date', 'STILL MY\nFAVOURITE\nVIEW', 0.08, 0.05, 0.86, { fontSize: 200, color: '#FFFFFF', align: 'left', letterSpacing: 2, lineHeight: 0.9, shadow: goldenShadow }),
      g.text('handwritten', '5 years · Maya & Sam', 0.08, 0.46, 0.84, { fontFamily: 'Caveat', fontSize: 64, fontWeight: 700, color: '#FFFFFF', align: 'left', shadow: goldenShadow }),
      g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#7A2E12', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 14 } }),
      g.text('handwritten', 'the sky did that.\nwe just showed up.', 1.06, 0.12, 0.56, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: goldenShadow }),
      g.text('date', 'SAME SKY,\nYEAR SIX?', 2.08, 0.54, 0.86, { fontSize: 180, color: '#FFFFFF', align: 'right', letterSpacing: 2, lineHeight: 0.92, shadow: goldenShadow }),
      g.text('caption', '12 JUNE · 7:42 PM · BIG SUR', 2.3, 0.86, 0.64, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#7A2E12', letterSpacing: 3, align: 'right', pill: { color: '#FFE7C2', padding: 14 } }),
      g.sticker('ph-sun-horizon', 1.84, 0.62, 0.16, 0, '#FFFFFF'),
      g.sticker('twinkle', 0.68, 0.42, 0.07, 0, '#FFFFFF'),
      g.sticker('twinkle', 2.16, 0.12, 0.06, 0, '#FFFFFF'),
      g.sticker('heart', 2.86, 0.4, 0.08, 12, '#FF6B4A'),
    ],
  })),
}

const MAG = { filter: 'vivid' as const }
const magCard = { frame: 'keyline' as const, borderColor: '#FFF8EE', shadow: SOFT_SHADOW, ...MAG }
const barcode = (g: Grid, x: number, y: number) => [
  g.shape('rect', x, y, 0.3, 0.1, '#FFF8EE'),
  ...[0, 0.018, 0.03, 0.052, 0.07, 0.078, 0.1, 0.122, 0.134, 0.156, 0.17, 0.192, 0.21, 0.222, 0.244].map((dx, i) => g.shape('rect', x + 0.025 + dx, y + 0.012, i % 3 === 0 ? 0.009 : 0.005, 0.06, '#111111')),
]

const yearsIssue: Idea = {
  occasion: 'anniversary',
  samples: ['anniversary/129.jpg', 'city-break/234.jpg', 'anniversary/1012.jpg', 'valentines/815.jpg', 'vacation/947.jpg', 'city-break/419.jpg'],
  ...designed({ id: 'anniversary-years-issue', name: 'The years issue', tags: ['anniversary', 'magazine'], slots: 6, slides: 4 }, (g) => ({
    background: solid('#1F3BD1'),
    slots: [
      g.slot(0.06, 0.25, 0.88, 0.62, { frame: 'none', ...MAG }),
      g.slot(1.64, 0.08, 0.52, 0.5, magCard, 2),
      g.slot(1.08, 0.6, 0.42, 0.32, magCard, -3),
      g.slot(2.26, 0.08, 0.64, 0.44, magCard),
      g.slot(2.68, 0.62, 0.64, 0.32, magCard, -2),
      g.slot(3.4, 0.38, 0.52, 0.34, magCard, 3),
    ],
    underlay: [g.shape('rect', 0.97, 0, 0.62, 1, '#FF5FA8'), g.shape('rect', 3.06, 0.06, 0.012, 0.88, '#FF5FA8')],
    decorations: [
      g.text('headline', 'AMOUR', 0.04, 0.02, 0.92, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 270, color: '#FFF8EE', letterSpacing: -4, lineHeight: 0.86, shadow: null }),
      g.text('caption', 'VOL. 10 · JUNE 2026 · THE ANNIVERSARY ISSUE', 0.06, 0.215, 0.88, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFF8EE', letterSpacing: 2 }),
      g.text('caption', 'EXCLUSIVE', 0.1, 0.29, 0.26, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#111111', letterSpacing: 3, pill: { color: '#FF5FA8', padding: 12 } }),
      g.text('headline', 'How they still\nlike each other', 0.1, 0.7, 0.62, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 60, color: '#FFF8EE', align: 'left', uppercase: false, lineHeight: 1.05, shadow: { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 } }),
      g.text('caption', 'INSIDE →', 0.74, 0.91, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#111111', pill: { color: '#FFF8EE', padding: 14 } }),
      rotate(g.text('caption', 'THE FEATURE', 0.785, 0.748, 0.5, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#111111', letterSpacing: 8 }), -90),
      g.text('headline', '10 things\nwe know\nnow', 1.1, 0.07, 0.52, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 96, color: '#111111', align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', '01  tea before talking\n02  IKEA is a test\n03  window seat: hers', 1.1, 0.36, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#111111', align: 'left', lineHeight: 1.6 }),
      g.text('caption', 'Q. BEST DAY SO FAR?', 2.1, 0.6, 0.52, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FF5FA8', align: 'left', letterSpacing: 2 }),
      g.text('headline', 'A. Honestly,\nthe boring ones.', 2.1, 0.65, 0.56, { fontFamily: 'Playfair Display', italic: true, fontSize: 58, color: '#FFF8EE', align: 'left', uppercase: false, lineHeight: 1.1, shadow: null }),
      g.text('headline', 'NEXT ISSUE:\nYEAR 11', 3.12, 0.07, 0.82, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 118, color: '#FFF8EE', align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('caption', 'on stands forever', 3.12, 0.28, 0.6, { fontFamily: 'Playfair Display', italic: true, fontSize: 48, color: '#FF5FA8', align: 'left' }),
      ...barcode(g, 3.62, 0.82),
      g.text('caption', '$ PRICELESS', 3.62, 0.77, 0.3, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFF8EE' }),
      g.sticker('labels-seal-starburst', 0.7, 0.24, 0.22, 12, '#FF5FA8'),
      g.text('headline', '10\nYRS', 0.7, 0.297, 0.22, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 46, color: '#111111', lineHeight: 0.9, shadow: null }),
      g.sticker('sparkle', 2.86, 0.5, 0.08, 0, '#FF5FA8'),
    ],
  })),
}

const MATTE = { filter: 'matte' as const }
const groovyCard = { ...round(36), frame: 'keyline' as const, borderColor: '#FFF1D6', shadow: SOFT_SHADOW, ...MATTE }
const groovyArch = { ...ARCH, shadow: SOFT_SHADOW, ...MATTE }
const BROWN = '#5B2A1E'

const groovySince: Idea = {
  occasion: 'anniversary',
  samples: [
    'road-trip/1013.jpg',
    'anniversary/129.jpg',
    'anniversary/1012.jpg',
    'road-trip/551.jpg',
    'summer/64.jpg',
    'road-trip/655.jpg',
    'summer/646.jpg',
    'road-trip/757.jpg',
    'valentines/815.jpg',
    'road-trip/563.jpg',
  ],
  ...designed({ id: 'anniversary-groovy-since', name: 'Groovy since', tags: ['anniversary', 'retro'], slots: 10, slides: 6 }, (g) => ({
    background: gradient(90, [0, '#FFF1D6'], [0.72, '#FFF1D6'], [0.72, '#F4A259'], [0.79, '#F4A259'], [0.79, '#E76F2A'], [0.86, '#E76F2A'], [0.86, '#B5452A'], [0.93, '#B5452A'], [0.93, BROWN], [1, BROWN]),
    slots: [
      g.slot(0.14, 0.42, 0.52, 0.48, groovyArch),
      g.slot(0.76, 0.1, 0.48, 0.34, groovyCard, 4),
      g.slot(1.34, 0.5, 0.4, 0.38, groovyArch),
      g.slot(1.8, 0.08, 0.5, 0.36, groovyCard, -3),
      g.square(2.36, 0.5, 0.36, { ...ELLIPSE, shadow: SOFT_SHADOW, ...MATTE }),
      g.slot(2.82, 0.5, 0.5, 0.36, groovyCard, 4),
      g.slot(3.36, 0.08, 0.44, 0.4, groovyArch),
      g.slot(3.78, 0.54, 0.52, 0.34, groovyCard, -4),
      g.slot(4.74, 0.08, 0.52, 0.36, groovyCard, 3),
      g.slot(5.36, 0.1, 0.38, 0.3, groovyCard, -3),
    ],
    underlay: [g.sticker('retro-sunburst', 0.02, 0.3, 0.76, 0, '#F4A259')],
    decorations: [
      g.text('handwritten', "Groovy\nsince '16", 0.08, 0.04, 0.86, { fontFamily: 'Pacifico', fontSize: 150, color: BROWN, align: 'left', lineHeight: 1.12, shadow: { color: '#F4A259', blur: 0, offsetX: 6, offsetY: 6 } }),
      g.text('caption', 'MAYA + SAM · 10 YEARS', 0.08, 0.92, 0.6, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#FFF1D6', letterSpacing: 4, align: 'left' }),
      g.text('caption', 'keep on swipin’ →', 0.68, 0.64, 0.3, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#FFF1D6', pill: { color: BROWN, padding: 14 } }),
      g.text('handwritten', 'one van,\nzero maps', 1.3, 0.14, 0.48, { fontFamily: 'Caveat', fontSize: 76, fontWeight: 700, color: '#B5452A', align: 'left', lineHeight: 1 }),
      g.text('handwritten', 'peace,\nlove\n& you', 2.34, 0.08, 0.62, { fontFamily: 'Pacifico', fontSize: 104, color: '#E76F2A', align: 'left', lineHeight: 1.15, shadow: { color: BROWN, blur: 0, offsetX: 5, offsetY: 5 } }),
      g.text('handwritten', 'still dancing\nin the kitchen', 3.34, 0.52, 0.44, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: BROWN, align: 'left', lineHeight: 1 }),
      g.text('caption', 'TEN\nYEARS\nFAR OUT', 4.08, 0.1, 0.62, { fontFamily: 'Poppins', fontSize: 92, fontWeight: 700, color: BROWN, align: 'left', lineHeight: 1 }),
      g.text('handwritten', "keep on\nlovin'", 5.08, 0.44, 0.84, { fontFamily: 'Pacifico', fontSize: 128, color: BROWN, lineHeight: 1.12, shadow: { color: '#F4A259', blur: 0, offsetX: 6, offsetY: 6 } }),
      g.text('caption', '2016 — FOREVER', 5.3, 0.82, 0.44, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: BROWN, letterSpacing: 4, pill: { color: '#FFF1D6', padding: 14 } }),
      g.sticker('retro-daisy', 0.62, 0.36, 0.16, -10),
      g.sticker('retro-flower-power', 2.24, 0.42, 0.14, 8),
      g.sticker('retro-rainbow', 4.3, 0.5, 0.26, -6),
      g.sticker('retro-smiley-flower', 3.02, 0.12, 0.16, 10),
      g.sticker('retro-cassette', 4.82, 0.5, 0.18, 8),
      g.sticker('retro-daisy', 5.76, 0.32, 0.12, 14),
    ],
  })),
}

const COOL = { filter: 'cool' as const }
const PINK_NEON = '#FF2E9A'
const CYAN_NEON = '#4DF3FF'
const neonFrame = (color: string) => ({ frame: 'keyline' as const, borderColor: color, shadow: { color, blur: 36, offsetY: 0 }, ...COOL })
const glow = (color: string) => ({ color, blur: 34, offsetX: 0, offsetY: 0 })

const stillIntoYou: Idea = {
  occasion: 'anniversary',
  samples: ['city-break/545.jpg', 'photo-dump/797.jpg', 'city-break/257.jpg', 'anniversary/336.jpg', 'city-break/690.jpg', 'anniversary/1004.jpg'],
  ...designed({ id: 'anniversary-still-into-you', name: 'Still into you', tags: ['anniversary', 'neon'], slots: 6, slides: 4 }, (g) => ({
    background: texture('bokeh', ['#0B0520', '#1E0A3C', PINK_NEON, '#7B5CFF'], 9),
    slots: [
      g.slot(0.6, 0.6, 0.66, 0.32, neonFrame(PINK_NEON), -3),
      g.slot(1.3, 0.3, 0.46, 0.46, neonFrame(CYAN_NEON), 2),
      g.slot(1.86, 0.08, 0.48, 0.32, neonFrame(PINK_NEON), -3),
      g.square(2.06, 0.5, 0.36, { mask: { kind: 'ellipse' }, shadow: { color: CYAN_NEON, blur: 40, offsetY: 0 }, ...COOL }),
      g.slot(2.58, 0.56, 0.66, 0.34, neonFrame(CYAN_NEON), 3),
      g.slot(3.42, 0.42, 0.5, 0.34, neonFrame(PINK_NEON), -2),
    ],
    decorations: [
      g.text('headline', 'STILL\nINTO\nYOU', 0.08, 0.04, 0.84, { fontSize: 210, color: '#FFE3F6', align: 'left', lineHeight: 0.95, shadow: glow(PINK_NEON) }),
      g.text('handwritten', 'after all these years', 0.08, 0.5, 0.84, { fontFamily: 'Pacifico', fontSize: 58, color: '#D9FCFF', align: 'left', shadow: glow(CYAN_NEON) }),
      g.text('caption', 'SWIPE →', 0.08, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0520', pill: { color: CYAN_NEON, padding: 14 } }),
      g.text('caption', 'TABLE FOR TWO · 11:52 PM', 1.1, 0.1, 0.56, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0520', align: 'left', pill: { color: PINK_NEON, padding: 14 } }),
      g.text('handwritten', 'the last train home', 1.24, 0.82, 0.6, { fontFamily: 'Pacifico', fontSize: 50, color: '#D9FCFF', shadow: glow(CYAN_NEON) }),
      g.text('headline', 'OPEN 24/7\nFOR YOU', 2.4, 0.08, 0.56, { fontSize: 104, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: CYAN_NEON, width: 4 }, shadow: glow(CYAN_NEON) }),
      g.text('headline', 'SAME TIME\nNEXT YEAR?', 3.08, 0.08, 0.86, { fontSize: 140, color: '#FFE3F6', align: 'left', lineHeight: 0.98, shadow: glow(PINK_NEON) }),
      g.text('caption', 'MAYA + SAM · YEAR 7', 3.3, 0.86, 0.6, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#D9FCFF', letterSpacing: 3, shadow: glow(CYAN_NEON) }),
      g.sticker('heart-outline', 1.72, 0.72, 0.18, -10, PINK_NEON),
      g.sticker('heart-outline', 3.72, 0.3, 0.12, 12, CYAN_NEON),
      g.sticker('sparkle', 0.86, 0.44, 0.08, 0, CYAN_NEON),
      g.sticker('sparkle', 2.86, 0.44, 0.07, 0, PINK_NEON),
      g.sticker('fl-1f319', 0.78, 0.06, 0.12, -10),
    ],
  })),
}

const VIVID = { filter: 'vivid' as const }
const NAVY = '#14213D'
const AIR_RED = '#E63946'
const AIR_BLUE = '#2F6FED'
const airmail = (g: Grid, y: number, slides: number) =>
  Array.from({ length: Math.round(slides / 0.09) }, (_, i) => g.shape('rect', i * 0.09, y, 0.06, 0.022, i % 2 ? AIR_BLUE : AIR_RED))
const flightPath = (g: Grid, y: number, slides: number) => Array.from({ length: Math.round(slides / 0.05) }, (_, i) => g.shape('rect', i * 0.05 + 0.01, y, 0.025, 0.004, '#9AA6BF'))
const stub = (g: Grid, x: number, y: number, code: string, note: string) => [
  g.shape('rect', x + 0.008, y + 0.012, 0.72, 0.32, 'rgba(20,33,61,0.14)', 0, { cornerRadius: 22 }),
  g.shape('rect', x, y, 0.72, 0.32, '#FFFFFF', 0, { cornerRadius: 22 }),
  ...Array.from({ length: 9 }, (_, i) => g.shape('rect', x + 0.495, y + 0.02 + i * 0.032, 0.003, 0.018, '#C9CFDC')),
  g.text('date', code, x + 0.5, y + 0.05, 0.22, { fontSize: 66, color: NAVY, letterSpacing: 2, lineHeight: 0.95 }),
  g.text('caption', note, x + 0.5, y + 0.23, 0.22, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: AIR_RED, letterSpacing: 1 }),
]
const inStub = (g: Grid, x: number, y: number) => g.slot(x + 0.025, y + 0.03, 0.45, 0.26, { cornerRadius: 14, ...VIVID })
const postcard = { ...PRINT, ...VIVID }

const boardingPass: Idea = {
  occasion: 'anniversary',
  samples: [
    'city-break/419.jpg',
    'city-break/164.jpg',
    'vacation/947.jpg',
    'food/1060.jpg',
    'city-break/376.jpg',
    'vacation/364.jpg',
    'anniversary/129.jpg',
    'city-break/234.jpg',
    'vacation/397.jpg',
    'city-break/629.jpg',
    'vacation/77.jpg',
    'anniversary/1012.jpg',
  ],
  ...designed({ id: 'anniversary-boarding-pass', name: 'Boarding pass', tags: ['anniversary', 'ticket'], slots: 12, slides: 7 }, (g) => ({
    background: texture('paper', ['#F7F3EA', '#EFE7D6'], 31),
    slots: [
      g.slot(0.12, 0.5, 0.52, 0.36, { cornerRadius: 16, ...VIVID }),
      inStub(g, 0.86, 0.08),
      g.slot(1.2, 0.56, 0.42, 0.32, { ...POLAROID, ...VIVID }, -4),
      inStub(g, 1.78, 0.56),
      g.slot(2.3, 0.1, 0.4, 0.32, postcard, 3),
      inStub(g, 2.8, 0.1),
      g.slot(3.3, 0.56, 0.42, 0.32, { ...POLAROID, ...VIVID }, 5),
      inStub(g, 3.84, 0.56),
      g.slot(4.3, 0.1, 0.4, 0.32, postcard, -3),
      inStub(g, 4.82, 0.1),
      g.slot(5.28, 0.56, 0.42, 0.32, { ...POLAROID, ...VIVID }, 4),
      inStub(g, 5.86, 0.56),
    ],
    underlay: [
      ...airmail(g, 0.012, 7),
      ...airmail(g, 0.966, 7),
      ...flightPath(g, 0.47, 7),
      g.shape('rect', 0.088, 0.468, 0.84, 0.44, 'rgba(20,33,61,0.14)', 0, { cornerRadius: 26 }),
      g.shape('rect', 0.08, 0.455, 0.84, 0.44, '#FFFFFF', 0, { cornerRadius: 26 }),
      ...Array.from({ length: 12 }, (_, i) => g.shape('rect', 0.675, 0.475 + i * 0.034, 0.003, 0.018, '#C9CFDC')),
      ...stub(g, 0.86, 0.08, 'LIS\nCDG', "MAY '17"),
      ...stub(g, 1.78, 0.56, 'CDG\nATH', "AUG '18"),
      ...stub(g, 2.8, 0.1, 'ATH\nFCO', "JUN '20"),
      ...stub(g, 3.84, 0.56, 'FCO\nJFK', "OCT '22"),
      ...stub(g, 4.82, 0.1, 'JFK\nLIS', "APR '24"),
      ...stub(g, 5.86, 0.56, 'LIS\nHOME', "JUN '26"),
    ],
    decorations: [
      g.text('headline', 'NOW\nBOARDING', 0.08, 0.06, 0.86, { fontSize: 168, color: NAVY, align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('caption', 'FLIGHT MS-10 · MAYA + SAM → FOREVER', 0.08, 0.38, 0.86, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: AIR_RED, align: 'left', letterSpacing: 1 }),
      g.text('caption', 'GATE', 0.7, 0.5, 0.2, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#6B7591' }),
      g.text('date', '10', 0.7, 0.53, 0.2, { fontSize: 110, color: NAVY }),
      g.text('caption', 'SEAT', 0.7, 0.66, 0.2, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#6B7591' }),
      g.text('date', '2A+2B', 0.7, 0.69, 0.2, { fontSize: 64, color: NAVY }),
      g.text('caption', 'BOARD →', 0.7, 0.81, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: AIR_RED, padding: 12 } }),
      g.sticker('fl-2708-fe0f', 0.86, 0.4, 0.16, 20),
      g.text('handwritten', 'you slept the whole flight', 1.06, 0.44, 0.7, { fontFamily: 'Permanent Marker', fontSize: 38, color: AIR_RED }),
      g.text('handwritten', 'lost luggage,\nfound pizza', 2.22, 0.48, 0.5, { fontFamily: 'Permanent Marker', fontSize: 40, color: AIR_BLUE, lineHeight: 1.1 }),
      g.text('handwritten', 'rain. kiss. repeat.', 3.12, 0.44, 0.6, { fontFamily: 'Permanent Marker', fontSize: 40, color: AIR_RED }),
      g.text('handwritten', 'jet lag & joy', 4.22, 0.48, 0.5, { fontFamily: 'Permanent Marker', fontSize: 40, color: AIR_BLUE }),
      g.sticker('labels-postmark', 1.6, 0.1, 0.2, -12, AIR_BLUE),
      g.sticker('labels-airmail-label', 3.0, 0.62, 0.22, 6),
      g.sticker('scraps-stamp', 5.62, 0.1, 0.18, 8),
      g.sticker('labels-postmark', 4.6, 0.62, 0.24, 10, AIR_RED),
      g.text('headline', 'NEXT STOP:\nYEAR 11', 6.08, 0.08, 0.86, { fontSize: 140, color: NAVY, align: 'left', lineHeight: 0.98, shadow: null }),
      g.text('caption', 'THANK YOU FOR FLYING WITH ME', 6.08, 0.33, 0.86, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: AIR_RED, align: 'left', letterSpacing: 1 }),
      g.sticker('ph-airplane-tilt', 6.66, 0.42, 0.16, 0, NAVY),
    ],
  })),
}

const FADE = { filter: 'fade' as const }
const PLUM = '#4A2C5A'
const softCard = { ...round(40), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...FADE }

const softFocus: Idea = {
  occasion: 'anniversary',
  samples: ['valentines/696.jpg', 'valentines/365.jpg', 'valentines/82.jpg', 'anniversary/1012.jpg', 'summer/64.jpg', 'anniversary/129.jpg', 'valentines/429.jpg', 'photo-dump/691.jpg'],
  ...designed({ id: 'anniversary-soft-focus', name: 'Soft focus', tags: ['anniversary', 'pastel'], slots: 8, slides: 5 }, (g) => ({
    background: texture('watercolor', ['#FFF6F0', '#FFD1DC', '#D9C8FF', '#C8F0E4'], 17),
    slots: [
      g.slot(0.1, 0.44, 0.52, 0.46, { ...blob(3), shadow: SOFT_SHADOW, ...FADE }),
      g.slot(0.68, 0.5, 0.62, 0.34, softCard, 3),
      g.slot(1.4, 0.08, 0.42, 0.42, { ...ARCH, shadow: SOFT_SHADOW, ...FADE }),
      g.slot(1.86, 0.08, 0.48, 0.3, softCard, -3),
      g.slot(2.4, 0.48, 0.48, 0.42, { ...blob(11), shadow: SOFT_SHADOW, ...FADE }),
      g.slot(2.88, 0.1, 0.46, 0.32, softCard, 3),
      g.square(3.38, 0.5, 0.42, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FADE }),
      g.slot(3.86, 0.6, 0.5, 0.3, softCard, -3),
    ],
    underlay: [circle(g, 0.36, 0.38, 0.5, '#FFE1C7'), circle(g, 2.6, 0.4, 0.34, '#D9C8FF'), circle(g, 4.48, 0.62, 0.46, '#C8F0E4')],
    decorations: [
      g.text('headline', 'Softer\nevery year', 0.08, 0.06, 0.86, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 150, color: PLUM, align: 'left', uppercase: false, lineHeight: 1.02, shadow: null }),
      g.text('handwritten', 'four years of you', 0.08, 0.32, 0.84, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#A8325E', align: 'left' }),
      g.text('caption', 'swipe softly →', 0.66, 0.9, 0.3, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#C8F0E4', pill: { color: PLUM, padding: 14 } }),
      g.text('handwritten', 'lazy sundays,\nforever', 1.36, 0.58, 0.56, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#A8325E', lineHeight: 1.05 }),
      g.text('headline', 'the quiet\nstuff', 2.36, 0.08, 0.48, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 96, color: PLUM, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'YEAR FOUR · 2026', 2.06, 0.92, 0.4, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#FFD1DC', letterSpacing: 3, pill: { color: PLUM, padding: 12 } }),
      g.text('handwritten', 'the little things,\nthe big love', 3.38, 0.14, 0.58, { fontFamily: 'Dancing Script', fontSize: 64, fontWeight: 700, color: '#A8325E', lineHeight: 1.05 }),
      g.text('headline', 'softer\nstill', 4.08, 0.1, 0.84, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 170, color: PLUM, uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'MAYA & SAM · EST. 2022', 4.28, 0.44, 0.5, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#D9C8FF', letterSpacing: 2, pill: { color: PLUM, padding: 14 } }),
      g.sticker('fl-1f490', 4.46, 0.66, 0.3, 8),
      g.sticker('stars-trio', 0.7, 0.3, 0.14, 0, '#FFFFFF'),
      g.sticker('heart', 1.92, 0.46, 0.08, -12, '#F49AB8'),
      g.sticker('ph-cloud', 3.04, 0.82, 0.14, 0, '#FFFFFF'),
      g.sticker('twinkle', 4.86, 0.06, 0.08, 0, '#FFFFFF'),
    ],
  })),
}

export const IDEAS: Idea[] = [redThread, loveLetters, littleMuseum, goldenHour, yearsIssue, groovySince, stillIntoYou, boardingPass, softFocus]
