import { ARCH, blob, DEEP_SHADOW, designed, ELLIPSE, FILMSTRIP, gradient, HEART, POLAROID, PRINT, round, sky, SOFT_SHADOW, solid, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)

const WARM = { filter: 'warm' as const }
const creamPrint = { ...PRINT, borderColor: '#FDF0E6', ...WARM }

const milestone = (g: Grid, text: string, x: number, y: number, w: number, color: string, fill: string) =>
  g.text('caption', text, x, y, w, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color, letterSpacing: 1, pill: { color: fill, padding: 14 } })

const redThread = idea(
  'anniversary',
  ['anniversary/129.jpg', 'anniversary/1012.jpg', 'vacation/77.jpg', 'valentines/815.jpg', 'city-break/164.jpg', 'friends/695.jpg'],
  designed({ id: 'anniversary-red-thread', name: 'Red thread', tags: ['anniversary', 'bold'], slots: 6, slides: 5 }, (g) => ({
    background: gradient(0, [0, '#1B1B3A'], [0.3, '#1B1B3A'], [0.3, '#FDF0E6'], [0.7, '#FDF0E6'], [0.7, '#1B1B3A'], [1, '#1B1B3A']),
    slots: [
      g.slot(0.07, 0.36, 1.0, 0.58, creamPrint, -2),
      g.slot(1.16, 0.05, 0.86, 0.47, creamPrint, 3),
      g.slot(1.86, 0.5, 0.9, 0.45, creamPrint, -2),
      g.slot(2.62, 0.05, 0.86, 0.47, creamPrint, 2),
      g.slot(3.3, 0.5, 0.86, 0.45, creamPrint, -3),
      g.square(4.12, 0.05, 0.82, { ...HEART, shadow: SOFT_SHADOW, ...WARM }),
    ],
    underlay: [g.shape('rect', 0, 0.617, 5, 0.007, '#D7263D')],
    decorations: [
      g.text('headline', '7 Years\nof Us', 0.08, 0.04, 0.8, { fontFamily: 'DM Serif Display', fontSize: 160, color: '#FDF0E6', align: 'left', uppercase: false, lineHeight: 0.98, shadow: null }),
      g.text('handwritten', 'Maya & Sam', 0.08, 0.27, 0.7, { fontFamily: 'Dancing Script', fontSize: 64, fontWeight: 700, color: '#F49E9E', align: 'left' }),
      milestone(g, '2018 · first date (you were late)', 1.2, 0.596, 0.54, '#1B1B3A', '#F6C445'),
      milestone(g, '2021 · the move (so many boxes)', 2.76, 0.596, 0.52, '#FDF0E6', '#D7263D'),
      milestone(g, '2023 · the dog. obviously.', 3.46, 0.43, 0.44, '#1B1B3A', '#F6C445'),
      g.text('handwritten', '& counting', 4.08, 0.75, 0.86, { fontFamily: 'Dancing Script', fontSize: 130, fontWeight: 700, color: '#FDF0E6' }),
      g.sticker('arrow-right', 0.84, 0.25, 0.14, 0, '#F6C445'),
      g.sticker('twinkle', 0.84, 0.06, 0.07, 0, '#F6C445'),
      g.sticker('ph-dog', 3.36, 0.38, 0.09, -8, '#F6C445'),
      g.sticker('heart', 1.84, 0.57, 0.08, -6, '#D7263D'),
    ],
  })),
)

const VINTAGE = { filter: 'vintage' as const }

const loveLetters = idea(
  'anniversary',
  ['anniversary/129.jpg', 'anniversary/1012.jpg', 'anniversary/336.jpg', 'valentines/365.jpg', 'anniversary/1004.jpg'],
  designed({ id: 'anniversary-love-letters', name: 'Love letters', tags: ['anniversary', 'editorial'], slots: 5, slides: 4 }, (g) => ({
    background: texture('linen', ['#F5EFE0', '#E9DFCB'], 14),
    underlay: [g.shape('rect', 0.08, 0.305, 3.84, 0.002, '#C8B6A6')],
    slots: [
      g.slot(0.08, 0.33, 0.96, 0.59, { frame: 'matte', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...VINTAGE }, -1),
      g.slot(1.12, 0.05, 0.62, 0.66, { frame: 'line', borderColor: '#5A3E36', ...VINTAGE }),
      g.slot(1.82, 0.27, 1.0, 0.56, { frame: 'film', filter: 'bw' }, 1),
      g.slot(2.7, 0.6, 0.46, 0.34, { frame: 'stamp', borderColor: '#FFFDF7', shadow: SOFT_SHADOW, ...VINTAGE }, 5),
      g.slot(3.3, 0.05, 0.64, 0.52, { frame: 'line', borderColor: '#5A3E36', ...VINTAGE }, -2),
    ],
    decorations: [
      g.text('headline', 'Dear you,', 0.08, 0.04, 0.86, { fontFamily: 'Playfair Display', italic: true, fontSize: 170, color: '#5A3E36', align: 'left', uppercase: false, shadow: null }),
      g.text('caption', "it's been 9 years and\nI'd still pick you.", 0.08, 0.2, 0.8, { fontFamily: 'Space Mono', fontSize: 32, color: '#2E2E2E', align: 'left', lineHeight: 1.45 }),
      rotate(g.sticker('scraps-envelope', 0.8, 0.66, 0.32, -6), -6),
      g.sticker('labels-seal-wax', 0.94, 0.73, 0.1, 8, '#A44A3F'),
      g.text('caption', 'turn over →', 0.68, 0.935, 0.28, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#A44A3F', align: 'right' }),
      g.text('handwritten', 'P.S. you still steal\nthe blankets', 1.84, 0.06, 0.66, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: '#A44A3F', align: 'left', lineHeight: 1.05 }),
      g.sticker('scribbles-underline', 1.84, 0.065, 0.3, 0, '#A44A3F'),
      g.text('headline', 'Yours, always.', 3.16, 0.62, 0.78, { fontFamily: 'Playfair Display', italic: true, fontSize: 100, color: '#5A3E36', uppercase: false, shadow: null }),
      g.text('caption', '12 · 06 · 2026', 3.26, 0.74, 0.6, { fontFamily: 'Space Mono', fontSize: 30, color: '#2E2E2E', letterSpacing: 6 }),
      g.sticker('ph-feather', 3.72, 0.8, 0.14, -20, '#A44A3F'),
    ],
  })),
)

const FILM_LOOK = { filter: 'film' as const }
const kraftPolaroid = { ...POLAROID, ...FILM_LOOK }
const kraftPrint = { ...PRINT, ...FILM_LOOK }

const littleMuseum = idea(
  'anniversary',
  ['anniversary/129.jpg', 'valentines/815.jpg', 'anniversary/1012.jpg', 'friends/596.jpg', 'valentines/429.jpg', 'food/1060.jpg', 'valentines/365.jpg', 'vacation/947.jpg'],
  designed({ id: 'anniversary-little-museum', name: 'Our little museum', tags: ['anniversary', 'scrapbook'], slots: 8, slides: 5 }, (g) => ({
    background: texture('kraft', ['#C9A47A', '#B88E63', '#8A6A48'], 21),
    slots: [
      g.slot(0.08, 0.34, 0.9, 0.6, kraftPolaroid, 3),
      g.square(0.94, 0.04, 0.6, { ...HEART, shadow: SOFT_SHADOW, ...FILM_LOOK }),
      g.slot(1.62, 0.05, 0.78, 0.56, kraftPolaroid, 4),
      g.slot(1.1, 0.64, 0.98, 0.3, { ...FILMSTRIP, ...FILM_LOOK }, -3),
      g.slot(2.14, 0.62, 0.58, 0.32, kraftPrint, 4),
      g.slot(2.5, 0.06, 0.66, 0.46, { frame: 'negative', ...FILM_LOOK }, 2),
      g.square(3.26, 0.04, 0.62, { ...HEART, shadow: SOFT_SHADOW, ...FILM_LOOK }),
      g.slot(3.7, 0.46, 0.8, 0.5, kraftPolaroid, -4),
    ],
    underlay: [
      rotate(g.shape('paper', 0.06, 0.05, 0.84, 0.25, '#FFF3E2'), -2),
      rotate(g.shape('paper', 2.8, 0.54, 0.4, 0.4, '#FFFFFF'), 4),
    ],
    decorations: [
      rotate(g.text('headline', 'Us, a\nCollection', 0.08, 0.075, 0.8, { fontFamily: 'Abril Fatface', fontSize: 124, color: '#E4483A', uppercase: false, lineHeight: 1, shadow: null }), -2),
      g.tape(0.5, 0.335, -4),
      g.text('handwritten', 'exhibit B:\nyour terrible jokes', 1.08, 0.53, 0.5, { fontFamily: 'Caveat', fontSize: 54, fontWeight: 700, color: '#3E2A5C', align: 'left', lineHeight: 1.0 }),
      g.tape(2.0, 0.055, 6),
      rotate(g.text('caption', 'TABLE FOR 2\n- - - - - - -\n1x pizza,\nshared, unfairly\n- - - - - - -\nTOTAL: worth it', 2.84, 0.58, 0.32, { fontFamily: 'Space Mono', fontSize: 25, fontWeight: 700, color: '#2E2E2E', lineHeight: 1.5 }), 4),
      g.sticker('scraps-paper-clip', 2.9, 0.51, 0.1, -8, '#6A4C93'),
      g.text('handwritten', 'exhibit C:\nsunday pancakes', 3.24, 0.57, 0.44, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: '#3E2A5C', align: 'left', lineHeight: 1.0 }),
      g.tape(4.1, 0.445, -3),
      g.text('headline', 'to be\ncontinued...', 4.12, 0.06, 0.84, { fontFamily: 'Abril Fatface', fontSize: 124, color: '#4B2F73', uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('hearts-trio', 4.66, 0.5, 0.2, 8, '#E4483A'),
      g.text('handwritten', 'Maya & Sam, est. 2019', 4.36, 0.9, 0.6, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: '#3E2A5C', align: 'right' }),
      g.sticker('fl-1f48c', 0.02, 0.84, 0.13, -10),
      g.sticker('washi-hearts-rose', 2.68, 0.02, 0.22, -6),
      g.sticker('fl-1f355', 3.02, 0.86, 0.1, 12),
    ],
  })),
)

const goldenCard = { ...round(28), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: DEEP_SHADOW, ...WARM }
const goldenShadow = { color: 'rgba(74,26,10,0.45)', blur: 18, offsetX: 0, offsetY: 6 }

const goldenHour = idea(
  'anniversary',
  ['anniversary/129.jpg', 'friends/695.jpg', 'summer/778.jpg', 'valentines/815.jpg'],
  designed({ id: 'anniversary-golden-hour', name: 'Golden hour', tags: ['anniversary', 'sky'], slots: 4, slides: 3 }, (g) => ({
    background: sky('qwantani_sunset_puresky', 0.08),
    slots: [
      g.slot(0.07, 0.36, 1.0, 0.58, goldenCard, -2),
      g.slot(1.16, 0.05, 0.86, 0.5, goldenCard, 3),
      g.slot(1.72, 0.44, 0.62, 0.52, { ...ARCH, shadow: DEEP_SHADOW, ...WARM }),
      g.square(2.38, 0.05, 0.56, { ...ELLIPSE, shadow: DEEP_SHADOW, ...WARM }),
    ],
    decorations: [
      g.text('date', 'STILL MY\nFAVOURITE VIEW', 0.08, 0.04, 0.88, { fontSize: 166, color: '#FFFFFF', align: 'left', letterSpacing: 2, lineHeight: 0.9, shadow: goldenShadow }),
      g.text('handwritten', '5 years · Maya & Sam', 0.08, 0.27, 0.84, { fontFamily: 'Caveat', fontSize: 60, fontWeight: 700, color: '#FFFFFF', align: 'left', shadow: goldenShadow }),
      g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#7A2E12', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 14 } }),
      g.text('handwritten', 'the sky did that.\nwe just showed up.', 1.1, 0.6, 0.56, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: goldenShadow }),
      g.text('date', 'SAME SKY,\nYEAR SIX?', 2.08, 0.54, 0.86, { fontSize: 160, color: '#FFFFFF', align: 'right', letterSpacing: 2, lineHeight: 0.92, shadow: goldenShadow }),
      g.text('caption', '12 JUNE · 7:42 PM · BIG SUR', 2.4, 0.84, 0.54, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#7A2E12', letterSpacing: 2, align: 'center', pill: { color: '#FFE7C2', padding: 14 } }),
      g.sticker('ph-sun-horizon', 1.22, 0.78, 0.16, 0, '#FFFFFF'),
      g.sticker('twinkle', 0.9, 0.06, 0.07, 0, '#FFFFFF'),
      g.sticker('heart', 2.82, 0.42, 0.08, 12, '#FF6B4A'),
    ],
  })),
)

const MAG = { filter: 'vivid' as const }
const magCard = { frame: 'keyline' as const, borderColor: '#FFF8EE', shadow: SOFT_SHADOW, ...MAG }
const barcode = (g: Grid, x: number, y: number) => [
  g.shape('rect', x, y, 0.3, 0.1, '#FFF8EE'),
  ...[0, 0.018, 0.03, 0.052, 0.07, 0.078, 0.1, 0.122, 0.134, 0.156, 0.17, 0.192, 0.21, 0.222, 0.244].map((dx, i) => g.shape('rect', x + 0.025 + dx, y + 0.012, i % 3 === 0 ? 0.009 : 0.005, 0.06, '#111111')),
]

const yearsIssue = idea(
  'anniversary',
  ['anniversary/1012.jpg', 'anniversary/129.jpg', 'city-break/234.jpg', 'city-break/419.jpg', 'valentines/815.jpg'],
  designed({ id: 'anniversary-years-issue', name: 'The years issue', tags: ['anniversary', 'magazine'], slots: 5, slides: 4 }, (g) => ({
    background: solid('#1F3BD1'),
    slots: [
      g.slot(0.06, 0.22, 0.88, 0.72, { frame: 'none', ...MAG }),
      g.slot(1.06, 0.44, 0.74, 0.5, magCard, -3),
      g.slot(1.74, 0.05, 0.96, 0.48, magCard, 2),
      g.slot(2.56, 0.5, 0.8, 0.44, magCard, -2),
      g.slot(3.36, 0.3, 0.6, 0.48, magCard, 3),
    ],
    underlay: [g.shape('rect', 0.97, 0, 0.62, 1, '#FF5FA8'), g.shape('rect', 3.06, 0.06, 0.012, 0.88, '#FF5FA8')],
    decorations: [
      g.text('headline', 'AMOUR', 0.04, 0.02, 0.92, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 250, color: '#FFF8EE', letterSpacing: -4, lineHeight: 0.86, shadow: null }),
      g.text('headline', 'How they still\nlike each other', 0.1, 0.76, 0.66, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 60, color: '#FFF8EE', align: 'left', uppercase: false, lineHeight: 1.05, shadow: { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 } }),
      g.text('headline', '10 things\nwe know now', 1.06, 0.06, 0.6, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 80, color: '#111111', align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', '01  tea before talking\n02  IKEA is a test\n03  window seat: hers', 1.08, 0.24, 0.56, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#111111', align: 'left', lineHeight: 1.6 }),
      g.text('headline', 'Q. Best day so far?\nA. Honestly,\nthe boring ones.', 2.04, 0.62, 0.5, { fontFamily: 'Playfair Display', italic: true, fontSize: 50, color: '#FFF8EE', align: 'left', uppercase: false, lineHeight: 1.15, shadow: null }),
      g.text('headline', 'NEXT ISSUE:\nYEAR 11', 3.12, 0.06, 0.84, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 112, color: '#FFF8EE', align: 'left', lineHeight: 0.95, shadow: null }),
      ...barcode(g, 3.62, 0.84),
      g.sticker('arrow-right', 0.8, 0.88, 0.12, 0, '#FF5FA8'),
      g.sticker('heart', 0.8, 0.24, 0.1, 12, '#FF5FA8'),
      g.sticker('sparkle', 2.62, 0.47, 0.08, 0, '#FF5FA8'),
    ],
  })),
)

const MATTE = { filter: 'matte' as const }
const groovyCard = { ...round(36), frame: 'keyline' as const, borderColor: '#FFF1D6', shadow: SOFT_SHADOW, ...MATTE }
const groovyArch = { ...ARCH, shadow: SOFT_SHADOW, ...MATTE }
const BROWN = '#5B2A1E'

const groovySince = idea(
  'anniversary',
  ['road-trip/655.jpg', 'road-trip/1013.jpg', 'summer/646.jpg', 'anniversary/129.jpg', 'road-trip/757.jpg', 'anniversary/1012.jpg', 'road-trip/551.jpg', 'summer/64.jpg'],
  designed({ id: 'anniversary-groovy-since', name: 'Groovy since', tags: ['anniversary', 'retro'], slots: 8, slides: 6 }, (g) => ({
    background: gradient(90, [0, '#FFF1D6'], [0.72, '#FFF1D6'], [0.72, '#F4A259'], [0.79, '#F4A259'], [0.79, '#E76F2A'], [0.86, '#E76F2A'], [0.86, '#B5452A'], [0.93, '#B5452A'], [0.93, BROWN], [1, BROWN]),
    slots: [
      g.slot(0.08, 0.2, 0.84, 0.75, groovyArch),
      g.slot(1.06, 0.05, 0.84, 0.5, groovyCard, 4),
      g.slot(1.66, 0.53, 0.66, 0.43, groovyArch),
      g.slot(2.72, 0.05, 0.86, 0.54, groovyCard, -3),
      g.square(2.34, 0.42, 0.5, { ...ELLIPSE, shadow: SOFT_SHADOW, ...MATTE }),
      g.slot(3.58, 0.34, 0.66, 0.6, groovyArch),
      g.slot(4.28, 0.05, 0.9, 0.58, groovyCard, 3),
      g.slot(5.3, 0.48, 0.6, 0.46, groovyCard, -3),
    ],
    underlay: [g.sticker('retro-sunburst', -0.08, 0.16, 1.08, 0, '#F4A259')],
    decorations: [
      g.text('handwritten', "Groovy since '16", 0.07, 0.04, 0.9, { fontFamily: 'Pacifico', fontSize: 112, color: BROWN, align: 'left', lineHeight: 1.12, shadow: { color: '#F4A259', blur: 0, offsetX: 6, offsetY: 6 } }),
      g.text('caption', 'keep on swipin’ →', 0.76, 0.88, 0.3, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#FFF1D6', pill: { color: BROWN, padding: 14 } }),
      g.text('handwritten', 'one van,\nzero maps', 1.08, 0.6, 0.48, { fontFamily: 'Caveat', fontSize: 70, fontWeight: 700, color: '#B5452A', align: 'left', lineHeight: 1 }),
      g.text('handwritten', 'peace,\nlove\n& you', 2.28, 0.05, 0.46, { fontFamily: 'Pacifico', fontSize: 90, color: '#E76F2A', align: 'left', lineHeight: 1.15, shadow: { color: BROWN, blur: 0, offsetX: 5, offsetY: 5 } }),
      g.text('handwritten', 'still dancing\nin the kitchen', 3.0, 0.62, 0.52, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: BROWN, align: 'left', lineHeight: 1 }),
      g.text('handwritten', "keep on\nlovin'", 5.2, 0.08, 0.76, { fontFamily: 'Pacifico', fontSize: 112, color: BROWN, lineHeight: 1.12, shadow: { color: '#F4A259', blur: 0, offsetX: 6, offsetY: 6 } }),
      g.sticker('retro-daisy', 0.8, 0.26, 0.16, -10),
      g.sticker('retro-flower-power', 2.12, 0.86, 0.14, 8),
      g.sticker('retro-rainbow', 4.36, 0.68, 0.24, -6),
      g.sticker('retro-smiley-flower', 3.44, 0.06, 0.15, 10),
      g.sticker('retro-cassette', 4.82, 0.7, 0.18, 8),
    ],
  })),
)

const COOL = { filter: 'cool' as const }
const PINK_NEON = '#FF2E9A'
const CYAN_NEON = '#4DF3FF'
const neonFrame = (color: string) => ({ frame: 'keyline' as const, borderColor: color, shadow: { color, blur: 36, offsetY: 0 }, ...COOL })
const glow = (color: string) => ({ color, blur: 34, offsetX: 0, offsetY: 0 })

const stillIntoYou = idea(
  'anniversary',
  ['anniversary/1004.jpg', 'photo-dump/797.jpg', 'city-break/545.jpg', 'anniversary/336.jpg', 'city-break/690.jpg', 'city-break/257.jpg'],
  designed({ id: 'anniversary-still-into-you', name: 'Still into you', tags: ['anniversary', 'neon'], slots: 6, slides: 4 }, (g) => ({
    background: texture('bokeh', ['#0B0520', '#1E0A3C', PINK_NEON, '#7B5CFF'], 9),
    slots: [
      g.slot(0.08, 0.38, 0.98, 0.54, neonFrame(PINK_NEON), -2),
      g.slot(1.2, 0.06, 0.6, 0.62, neonFrame(CYAN_NEON), 2),
      g.slot(1.88, 0.5, 0.82, 0.42, neonFrame(PINK_NEON), -3),
      g.square(2.44, 0.06, 0.54, { mask: { kind: 'ellipse' }, shadow: { color: CYAN_NEON, blur: 40, offsetY: 0 }, ...COOL }),
      g.slot(2.8, 0.54, 0.56, 0.4, neonFrame(CYAN_NEON), 3),
      g.slot(3.42, 0.34, 0.52, 0.48, neonFrame(PINK_NEON), -2),
    ],
    decorations: [
      g.text('headline', 'STILL INTO\nYOU', 0.08, 0.03, 0.88, { fontSize: 170, color: '#FFE3F6', align: 'left', lineHeight: 0.95, shadow: glow(PINK_NEON) }),
      g.text('handwritten', 'after all these years', 0.08, 0.275, 0.84, { fontFamily: 'Pacifico', fontSize: 54, color: '#D9FCFF', align: 'left', shadow: glow(CYAN_NEON) }),
      g.text('caption', 'SWIPE →', 0.78, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0520', pill: { color: CYAN_NEON, padding: 14 } }),
      g.text('handwritten', 'the last train home', 1.1, 0.76, 0.66, { fontFamily: 'Pacifico', fontSize: 46, color: '#D9FCFF', align: 'left', shadow: glow(CYAN_NEON) }),
      g.text('headline', 'OPEN 24/7\nFOR YOU', 1.98, 0.08, 0.6, { fontSize: 104, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: CYAN_NEON, width: 4 }, shadow: glow(CYAN_NEON) }),
      g.text('headline', 'SAME TIME\nNEXT YEAR?', 3.08, 0.05, 0.86, { fontSize: 124, color: '#FFE3F6', align: 'left', lineHeight: 0.98, shadow: glow(PINK_NEON) }),
      g.sticker('heart-outline', 1.7, 0.4, 0.16, -10, PINK_NEON),
      g.sticker('heart-outline', 3.8, 0.8, 0.12, 12, CYAN_NEON),
      g.sticker('sparkle', 0.9, 0.06, 0.08, 0, CYAN_NEON),
      g.sticker('fl-1f319', 2.18, 0.3, 0.12, -10),
    ],
  })),
)

const VIVID = { filter: 'vivid' as const }
const NAVY = '#14213D'
const AIR_RED = '#E63946'
const AIR_BLUE = '#2F6FED'
const airmail = (g: Grid, y: number, slides: number) =>
  Array.from({ length: Math.round(slides / 0.09) }, (_, i) => g.shape('rect', i * 0.09, y, 0.06, 0.022, i % 2 ? AIR_BLUE : AIR_RED))
const flightPath = (g: Grid, y: number, slides: number) => Array.from({ length: Math.round(slides / 0.05) }, (_, i) => g.shape('rect', i * 0.05 + 0.01, y, 0.025, 0.004, '#9AA6BF'))
const postcard = { ...PRINT, ...VIVID }
const stamped = { ...POLAROID, ...VIVID }

const boardingPass = idea(
  'anniversary',
  ['vacation/364.jpg', 'city-break/419.jpg', 'anniversary/129.jpg', 'city-break/234.jpg', 'city-break/164.jpg', 'vacation/947.jpg', 'vacation/397.jpg', 'city-break/629.jpg', 'anniversary/1012.jpg'],
  designed({ id: 'anniversary-boarding-pass', name: 'Boarding pass', tags: ['anniversary', 'ticket'], slots: 9, slides: 7 }, (g) => ({
    background: texture('paper', ['#F7F3EA', '#EFE7D6'], 31),
    slots: [
      g.slot(0.09, 0.37, 0.9, 0.56, { cornerRadius: 16, ...VIVID }),
      g.slot(1.36, 0.05, 0.9, 0.43, postcard, 3),
      g.slot(2.0, 0.52, 0.9, 0.43, stamped, -4),
      g.slot(2.64, 0.05, 0.9, 0.43, postcard, -3),
      g.slot(3.28, 0.52, 0.9, 0.43, stamped, 5),
      g.slot(3.92, 0.05, 0.9, 0.43, postcard, 2),
      g.slot(4.56, 0.52, 0.9, 0.43, stamped, -3),
      g.slot(5.2, 0.05, 0.86, 0.43, postcard, 3),
      g.slot(5.86, 0.52, 0.86, 0.43, stamped, 4),
    ],
    underlay: [
      ...airmail(g, 0.012, 7),
      ...airmail(g, 0.966, 7),
      ...flightPath(g, 0.497, 7),
      g.shape('rect', 0.068, 0.362, 1.24, 0.6, 'rgba(20,33,61,0.14)', 0, { cornerRadius: 26 }),
      g.shape('rect', 0.06, 0.35, 1.24, 0.6, '#FFFFFF', 0, { cornerRadius: 26 }),
      ...Array.from({ length: 16 }, (_, i) => g.shape('rect', 1.02, 0.37 + i * 0.035, 0.003, 0.018, '#C9CFDC')),
    ],
    decorations: [
      g.text('headline', 'NOW\nBOARDING', 0.08, 0.05, 0.86, { fontSize: 168, color: NAVY, align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('caption', 'MS-10\nMAYA\n+ SAM\n\nGATE 10\nSEAT\n2A+2B\n\nBOARD →', 1.06, 0.4, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: NAVY, align: 'left', lineHeight: 1.45 }),
      g.text('handwritten', 'lost luggage,\nfound pizza', 2.28, 0.12, 0.36, { fontFamily: 'Permanent Marker', fontSize: 40, color: AIR_BLUE, lineHeight: 1.1 }),
      g.text('handwritten', 'rain. kiss.\nrepeat.', 2.92, 0.64, 0.36, { fontFamily: 'Permanent Marker', fontSize: 40, color: AIR_RED, lineHeight: 1.1 }),
      g.sticker('fl-2708-fe0f', 0.74, 0.12, 0.16, 20),
      g.sticker('labels-postmark', 3.56, 0.1, 0.2, -12, AIR_BLUE),
      g.sticker('labels-airmail-label', 4.2, 0.62, 0.2, 6),
      g.sticker('labels-postmark', 4.84, 0.12, 0.2, 10, AIR_RED),
      g.text('headline', 'NEXT STOP:\nYEAR 11', 6.1, 0.06, 0.86, { fontSize: 140, color: NAVY, align: 'left', lineHeight: 0.98, shadow: null }),
      g.text('caption', 'THANK YOU FOR\nFLYING WITH ME', 6.1, 0.3, 0.86, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: AIR_RED, align: 'left', letterSpacing: 1, lineHeight: 1.3 }),
      g.sticker('ph-airplane-tilt', 6.74, 0.72, 0.16, 0, NAVY),
    ],
  })),
)

const FADE = { filter: 'fade' as const }
const PLUM = '#4A2C5A'
const softCard = { ...round(40), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...FADE }

const softFocus = idea(
  'anniversary',
  ['anniversary/1012.jpg', 'valentines/696.jpg', 'summer/64.jpg', 'valentines/365.jpg', 'valentines/429.jpg', 'anniversary/129.jpg'],
  designed({ id: 'anniversary-soft-focus', name: 'Soft focus', tags: ['anniversary', 'pastel'], slots: 6, slides: 5 }, (g) => ({
    background: texture('watercolor', ['#FFF6F0', '#FFD1DC', '#D9C8FF', '#C8F0E4'], 17),
    slots: [
      g.slot(0.06, 0.38, 0.98, 0.58, { ...blob(3), shadow: SOFT_SHADOW, ...FADE }),
      g.slot(1.12, 0.05, 0.66, 0.58, { ...ARCH, shadow: SOFT_SHADOW, ...FADE }),
      g.slot(1.8, 0.48, 0.8, 0.46, softCard, 3),
      g.slot(2.78, 0.05, 0.84, 0.46, softCard, -3),
      g.square(3.0, 0.5, 0.56, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FADE }),
      g.slot(3.62, 0.4, 0.8, 0.54, { ...blob(11), shadow: SOFT_SHADOW, ...FADE }),
    ],
    underlay: [circle(g, 0.5, 0.26, 0.5, '#FFE1C7'), circle(g, 2.2, 0.26, 0.4, '#D9C8FF'), circle(g, 4.4, 0.55, 0.5, '#C8F0E4')],
    decorations: [
      g.text('headline', 'Softer\nevery year', 0.08, 0.05, 0.86, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 150, color: PLUM, align: 'left', uppercase: false, lineHeight: 1.02, shadow: null }),
      g.text('handwritten', 'four years of you', 0.08, 0.29, 0.84, { fontFamily: 'Dancing Script', fontSize: 62, fontWeight: 700, color: '#A8325E', align: 'left' }),
      g.text('caption', 'swipe softly →', 0.78, 0.9, 0.3, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#C8F0E4', pill: { color: PLUM, padding: 14 } }),
      g.text('handwritten', 'lazy sundays,\nforever', 1.1, 0.68, 0.66, { fontFamily: 'Dancing Script', fontSize: 68, fontWeight: 700, color: '#A8325E', lineHeight: 1.05 }),
      g.text('headline', 'the quiet\nstuff', 2.06, 0.08, 0.64, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 96, color: PLUM, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('headline', 'softer\nstill', 4.08, 0.06, 0.84, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 160, color: PLUM, uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('fl-1f490', 4.52, 0.62, 0.3, 8),
      g.sticker('stars-trio', 0.82, 0.24, 0.14, 0, '#FFFFFF'),
      g.sticker('heart', 1.76, 0.4, 0.08, -12, '#F49AB8'),
      g.sticker('ph-cloud', 2.62, 0.84, 0.14, 0, '#FFFFFF'),
      g.sticker('twinkle', 4.86, 0.06, 0.08, 0, '#FFFFFF'),
    ],
  })),
)

export const IDEAS: Idea[] = [redThread, loveLetters, littleMuseum, goldenHour, yearsIssue, groovySince, stillIntoYou, boardingPass, softFocus]
