import { ARCH, designed, ELLIPSE, gradient, HEART, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })

const WARM = { filter: 'warm' as const }
const LOVE_RED = '#FF1E56'
const BLUSH = '#FFE3EC'
const WINE = '#7A0026'
const whiteCard = { ...round(24), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...WARM }

const beMine = idea(
  'valentines',
  ['anniversary/1012.jpg', 'valentines/429.jpg', 'valentines/815.jpg', 'anniversary/129.jpg'],
  designed({ id: 'valentines-be-mine', name: 'Be mine', tags: ['valentines', 'bold'], slots: 4, slides: 3 }, (g) => ({
    background: gradient(0, [0, LOVE_RED], [0.5, LOVE_RED], [0.5, '#FF8FB1'], [0.79, '#FF8FB1'], [0.79, LOVE_RED], [1, LOVE_RED]),
    slots: [
      g.slot(0.04, 0.26, 1.04, 0.72, { ...HEART, shadow: { color: 'rgba(122,0,38,0.4)', blur: 30, offsetY: 12 }, ...WARM }),
      g.slot(1.14, 0.05, 0.66, 0.46, whiteCard, -4),
      g.slot(1.62, 0.4, 0.86, 0.58, { ...HEART, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(2.3, 0.05, 0.64, 0.46, whiteCard, 4),
    ],
    decorations: [
      g.text('headline', 'BE MINE', 0.06, 0.03, 0.9, { fontFamily: 'Abril Fatface', fontSize: 190, color: BLUSH, align: 'left', lineHeight: 1, shadow: { color: WINE, blur: 0, offsetX: 7, offsetY: 7 } }),
      g.text('handwritten', 'Jamie', 0.08, 0.19, 0.3, { fontFamily: 'Pacifico', fontSize: 50, color: WINE, pill: { color: BLUSH, padding: 14 } }),
      g.text('caption', 'SWIPE FOR\nMORE LOVE →', 0.66, 0.87, 0.34, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: BLUSH, align: 'right', letterSpacing: 3, lineHeight: 1.25 }),
      g.text('handwritten', 'you + me\n+ snacks', 1.84, 0.12, 0.44, { fontFamily: 'Pacifico', fontSize: 50, color: WINE, lineHeight: 1.2 }),
      g.text('headline', 'STILL\nYOU', 2.5, 0.54, 0.46, { fontFamily: 'Abril Fatface', fontSize: 150, color: BLUSH, align: 'left', lineHeight: 0.9, shadow: { color: WINE, blur: 0, offsetX: 6, offsetY: 6 } }),
      g.text('caption', 'xo, always', 2.52, 0.84, 0.44, { fontFamily: 'Pacifico', fontSize: 46, color: BLUSH, align: 'left' }),
      g.sticker('heart-sparkle', 0.9, 0.12, 0.18, 12, BLUSH),
      g.sticker('fl-1f48c', 0.02, 0.62, 0.14, -10),
      g.sticker('retro-cherry', 1.66, 0.42, 0.14, 10),
      g.sticker('fl-1f339', 2.18, 0.3, 0.14, -14),
      g.sticker('heart', 2.84, 0.48, 0.09, 14, BLUSH),
    ],
  })),
)

const FADE = { filter: 'fade' as const }
const INK = '#C1121F'
const lineFrame = { frame: 'line' as const, borderColor: '#2B2B2B', ...FADE }
const reason = (g: Grid, text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: 54, color: INK, align: 'left', lineHeight: 1.1 })

const reasons = idea(
  'valentines',
  ['anniversary/1012.jpg', 'friends/390.jpg', 'photo-dump/42.jpg', 'valentines/1027.jpg', 'valentines/815.jpg'],
  designed({ id: 'valentines-reasons', name: 'Reasons', tags: ['valentines', 'editorial'], slots: 5, slides: 4 }, (g) => ({
    background: texture('paper', ['#FAF4EE', '#F1E6DA'], 5),
    slots: [
      g.slot(0.08, 0.33, 0.98, 0.6, lineFrame),
      g.slot(1.16, 0.06, 0.78, 0.44, lineFrame),
      g.slot(1.72, 0.54, 0.8, 0.4, lineFrame),
      g.slot(2.6, 0.08, 0.62, 0.84, { ...ARCH, ...FADE }),
      g.slot(3.3, 0.28, 0.64, 0.42, lineFrame),
    ],
    underlay: [g.shape('rect', 0, 0.955, 4, 0.004, INK)],
    decorations: [
      g.text('headline', 'Reasons\nI Love You', 0.08, 0.05, 0.86, { fontFamily: 'DM Serif Display', fontSize: 140, color: INK, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'start at No. 1 →', 0.56, 0.885, 0.44, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 32, color: INK, align: 'right', pill: { color: '#FAF4EE', padding: 10 } }),
      reason(g, 'No. 1 — your laugh,\nthe loud one', 1.16, 0.6, 0.54),
      reason(g, 'No. 7 — you always\nshare fries', 2.04, 0.08, 0.54),
      reason(g, 'No. 12 — the way\nyou say my name', 3.3, 0.08, 0.66),
      g.text('handwritten', '...and a\nthousand more', 3.3, 0.74, 0.66, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 90, color: INK, align: 'left', lineHeight: 1.02 }),
      g.sticker('heart-outline', 0.86, 0.22, 0.09, 12, INK),
      g.sticker('scribbles-heart', 2.14, 0.3, 0.2, -8, INK),
      g.sticker('heart', 3.82, 0.66, 0.08, 10, INK),
    ],
  })),
)

const VIVID = { filter: 'vivid' as const }
const CHERRY = '#E8365A'
const PLUM = '#3D2C3E'
const galPolaroid = { ...POLAROID, ...VIVID }
const galPrint = { ...PRINT, ...VIVID }
const punCard = (g: Grid, x: number, y: number, w: number, h: number, fill: string, rotation: number, text: string, size: number) => [
  rotate(g.shape('paper', x, y, w, h, fill), rotation),
  rotate(g.text('handwritten', text, x + 0.02, y + h / 2 - (size * 1.05 * text.split('\n').length) / 2700, w - 0.04, { fontFamily: 'Caveat', fontWeight: 700, fontSize: size, color: PLUM, lineHeight: 1.05 }), rotation),
]

const galentines = idea(
  'valentines',
  ['friends/596.jpg', 'friends/390.jpg', 'food/493.jpg', 'friends/695.jpg', 'food/1080.jpg', 'valentines/815.jpg', 'photo-dump/823.jpg'],
  designed({ id: 'valentines-galentines', name: "Galentine's", tags: ['valentines', 'scrapbook'], slots: 7, slides: 5 }, (g) => ({
    background: texture('paper', ['#FFF0F5', '#FFE0EC'], 8),
    slots: [
      g.square(0.1, 0.27, 0.86, { ...HEART, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(0.96, 0.05, 0.7, 0.52, galPolaroid, -5),
      g.slot(1.36, 0.58, 0.8, 0.38, galPrint, 4),
      g.slot(2.66, 0.05, 0.74, 0.52, galPolaroid, 4),
      g.square(2.22, 0.48, 0.6, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      g.square(3.56, 0.46, 0.6, { ...HEART, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(4.1, 0.05, 0.66, 0.48, galPolaroid, -4),
    ],
    underlay: [rotate(g.shape('paper', 0.06, 0.04, 0.88, 0.22, '#FFFFFF'), -3)],
    decorations: [
      rotate(g.text('handwritten', "You're my\nValentine", 0.1, 0.05, 0.8, { fontFamily: 'Pacifico', fontSize: 84, color: CHERRY, lineHeight: 1.15 }), -3),
      g.text('handwritten', 'mail for you →', 0.6, 0.9, 0.38, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 52, color: PLUM, align: 'right' }),
      g.sticker('washi-hearts-rose', 1.2, 0.0, 0.2, -6),
      ...punCard(g, 2.12, 0.1, 0.5, 0.2, '#E4C1F9', -3, 'we go together like\nfries & ketchup', 46),
      g.sticker('fl-1f35f', 2.5, 0.24, 0.1, 12),
      g.sticker('washi-dots-blush', 2.92, 0.0, 0.2, 8),
      ...punCard(g, 3.06, 0.66, 0.42, 0.14, '#FF99C8', 4, 'olive you', 58),
      g.sticker('fl-1fad2', 3.4, 0.66, 0.09, -12),
      g.text('handwritten', 'love you lots,\nxoxo', 4.24, 0.58, 0.72, { fontFamily: 'Pacifico', fontSize: 80, color: CHERRY, lineHeight: 1.2 }),
      g.text('handwritten', 'from: your girls', 4.26, 0.82, 0.6, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 56, color: PLUM }),
      g.sticker('retro-cherry', 4.78, 0.82, 0.14, 10),
    ],
  })),
)

const COOL = { filter: 'cool' as const }
const Y2K_PINK = '#FF3FA4'
const Y2K_BLUE = '#3D5BFF'
const Y2K_INK = '#14112B'
const win = (g: Grid, x: number, y: number, w: number, h: number) => [
  g.shape('rect', x + 0.012, y + 0.014, w, h, 'rgba(20,17,43,0.25)', 0, { cornerRadius: 14 }),
  g.shape('rect', x, y, w, h, '#FFFFFF', 0, { cornerRadius: 14, stroke: { color: Y2K_INK, width: 3 } }),
  g.shape('rect', x, y, w, 0.05, Y2K_BLUE, 0, { cornerRadius: 14, stroke: { color: Y2K_INK, width: 3 } }),
  ...[0, 1, 2].map((i) => g.shape('ellipse', x + w - 0.13 + i * 0.04, y + 0.014, 0.024, 0.02, i === 2 ? Y2K_PINK : '#FFFFFF')),
]
const inWin = (g: Grid, x: number, y: number, w: number, h: number, style = {}) => g.slot(x + 0.02, y + 0.065, w - 0.04, h - 0.085, { ...style, ...COOL })
const chrome = { color: '#FFFFFF', stroke: { color: Y2K_INK, width: 6 }, shadow: { color: Y2K_PINK, blur: 0, offsetX: 9, offsetY: 9 } }

const lovesick = idea(
  'valentines',
  ['photo-dump/823.jpg', 'valentines/1027.jpg', 'new-year/660.jpg', 'valentines/815.jpg', 'anniversary/129.jpg'],
  designed({ id: 'valentines-lovesick', name: 'Lovesick.exe', tags: ['valentines', 'y2k'], slots: 5, slides: 4 }, (g) => ({
    background: gradient(96, [0, '#E9E4F7'], [0.22, '#B9B3D6'], [0.42, '#F7F5FF'], [0.6, '#9E97C6'], [0.8, '#ECE8FA'], [1, '#C7BFE8']),
    slots: [
      inWin(g, 0.06, 0.22, 1.02, 0.72),
      inWin(g, 1.12, 0.36, 0.74, 0.6),
      inWin(g, 1.9, 0.05, 0.84, 0.56),
      g.square(2.56, 0.46, 0.62, { ...HEART, shadow: { color: Y2K_BLUE, blur: 0, offsetY: 10 }, ...COOL }),
      inWin(g, 3.3, 0.44, 0.64, 0.5),
    ],
    underlay: [
      ...win(g, 0.06, 0.22, 1.02, 0.72),
      ...win(g, 1.16, 0.06, 0.66, 0.24),
      g.shape('rect', 1.62, 0.235, 0.14, 0.04, Y2K_PINK, 0, { cornerRadius: 8 }),
      ...win(g, 1.12, 0.36, 0.74, 0.6),
      ...win(g, 1.9, 0.05, 0.84, 0.56),
      ...win(g, 3.3, 0.44, 0.64, 0.5),
    ],
    decorations: [
      g.text('headline', 'LOVESICK', 0.06, 0.035, 0.92, { fontSize: 180, align: 'left', lineHeight: 0.92, ...chrome }),
      g.text('caption', 'loading love… 87% · SWIPE →', 0.5, 0.875, 0.5, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: Y2K_INK, padding: 14 } }),
      g.text('caption', "ERROR: can't stop\nthinking about you", 1.19, 0.125, 0.58, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: Y2K_INK, align: 'left', lineHeight: 1.35 }),
      g.text('caption', 'BRB,\nFALLING\nFOR YOU', 2.04, 0.66, 0.46, { fontFamily: 'Montserrat', italic: true, fontWeight: 700, fontSize: 80, color: Y2K_BLUE, align: 'left', lineHeight: 1 }),
      g.text('headline', 'XOXO\n4EVER', 3.24, 0.04, 0.72, { fontSize: 160, align: 'left', lineHeight: 0.92, ...chrome }),
      g.text('caption', 'save changes? ALSO YES', 3.3, 0.335, 0.4, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: Y2K_PINK, padding: 12 } }),
      g.sticker('retro-chrome-sparkle', 0.84, 0.0, 0.15, 10),
      g.sticker('retro-y2k-star', 2.86, 0.12, 0.13, 14),
      g.sticker('heart', 2.44, 0.64, 0.08, -14, Y2K_PINK),
      g.sticker('retro-orb', 3.82, 0.86, 0.13, 0),
    ],
  })),
)

const BW = { filter: 'bw' as const }
const BLACK = '#111111'
const XRED = '#E10600'
const bwCard = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...BW }
const giant = (g: Grid, letter: string, cx: number, color: string) =>
  g.text('headline', letter, cx - 0.45, 0.25, 0.9, { fontSize: 600, color, lineHeight: 1, shadow: null })
const legend = (g: Grid, text: string, cx: number, w: number, fill: string) =>
  g.text('caption', text, cx - w / 2, 0.475, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: fill, padding: 12 } })

const xoxo = idea(
  'valentines',
  ['anniversary/1004.jpg', 'valentines/1027.jpg', 'anniversary/1012.jpg', 'anniversary/336.jpg', 'city-break/234.jpg', 'valentines/365.jpg', 'photo-dump/797.jpg', 'anniversary/129.jpg'],
  designed({ id: 'valentines-xoxo', name: 'XOXO', tags: ['valentines', 'big-type'], slots: 8, slides: 5 }, (g) => ({
    background: texture('plaster', ['#F4F1EC', '#E9E4DC'], 12),
    slots: [
      g.slot(0.06, 0.36, 0.88, 0.6, bwCard, -2),
      g.slot(1.14, 0.04, 0.74, 0.44, bwCard, 3),
      g.slot(1.14, 0.54, 0.74, 0.4, bwCard, -2),
      g.slot(2.14, 0.04, 0.74, 0.44, bwCard, -3),
      g.slot(2.14, 0.54, 0.74, 0.4, bwCard, 2),
      g.slot(3.14, 0.04, 0.74, 0.44, bwCard, 2),
      g.slot(3.14, 0.54, 0.74, 0.4, bwCard, -3),
      g.slot(4.12, 0.4, 0.82, 0.54, bwCard, -2),
    ],
    underlay: [giant(g, 'X', 1, XRED), giant(g, 'O', 2, BLACK), giant(g, 'X', 3, XRED), giant(g, 'O', 4, BLACK)],
    decorations: [
      g.text('headline', 'HUGS &\nKISSES', 0.08, 0.04, 0.7, { fontSize: 150, color: BLACK, align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('handwritten', 'for Jamie, obviously', 0.08, 0.28, 0.66, { fontFamily: 'Permanent Marker', fontSize: 40, color: XRED, align: 'left' }),
      g.text('caption', 'SWIPE →', 0.7, 0.915, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: XRED, padding: 12 } }),
      legend(g, 'X = A KISS', 1, 0.3, BLACK),
      legend(g, 'O = NOT LETTING GO', 4, 0.42, XRED),
      g.text('headline', 'SEALED\nWITH A\nKISS', 4.14, 0.04, 0.5, { fontSize: 116, color: BLACK, align: 'left', lineHeight: 0.95, shadow: null }),
      g.sticker('fl-1f48b', 4.64, 0.06, 0.24, -12),
      g.sticker('scribbles-heart', 0.74, 0.17, 0.16, 10, XRED),
      g.sticker('heart', 2.94, 0.86, 0.09, 12, XRED),
    ],
  })),
)

const MATTE = { filter: 'matte' as const }
const RASPBERRY = '#9C1550'
const candyCard = { ...round(48), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...MATTE }
const candy = (g: Grid, x: number, y: number, size: number, rotation: number, tint: string, text: string) => {
  const font = size * 190
  const lines = text.split('\n').length
  return [
    g.sticker('heart', x, y, size, rotation, tint),
    rotate(g.text('caption', text, x + size * 0.15, y + size * 0.8 * 0.46 - (font * lines) / 2700, size * 0.7, { fontFamily: 'Poppins', fontWeight: 700, fontSize: font, color: RASPBERRY, lineHeight: 1, uppercase: true }), rotation),
  ]
}

const candyHearts = idea(
  'valentines',
  ['anniversary/1012.jpg', 'valentines/1027.jpg', 'valentines/82.jpg', 'valentines/429.jpg', 'food/493.jpg', 'valentines/365.jpg'],
  designed({ id: 'valentines-candy-hearts', name: 'Candy hearts', tags: ['valentines', 'pastel'], slots: 6, slides: 4 }, (g) => ({
    background: texture('mesh', ['#FFE5EE', '#E8DBFF', '#D6F5EC', '#FFF4C9'], 4),
    slots: [
      g.slot(0.06, 0.24, 1.0, 0.68, candyCard, -2),
      g.slot(1.14, 0.05, 0.74, 0.5, candyCard, 2),
      g.slot(1.62, 0.54, 0.82, 0.42, candyCard, -2),
      g.square(2.06, 0.04, 0.6, { ...ELLIPSE, shadow: SOFT_SHADOW, ...MATTE }),
      g.slot(2.62, 0.5, 0.76, 0.44, candyCard, 3),
      g.slot(3.42, 0.4, 0.54, 0.5, candyCard, 2),
    ],
    decorations: [
      g.text('headline', 'sweet talk', 0.08, 0.035, 0.9, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 150, color: RASPBERRY, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'more sugar →', 0.66, 0.9, 0.3, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: '#E8DBFF', pill: { color: '#5B2A6E', padding: 14 } }),
      ...candy(g, 0.88, 0.0, 0.28, -10, '#FFB8CC', 'BE\nMINE'),
      ...candy(g, 1.18, 0.6, 0.34, 8, '#E2D2FF', 'UR\nCUTE'),
      ...candy(g, 2.7, 0.06, 0.32, -8, '#BFF0DE', 'HUG\nME'),
      g.text('headline', "you're the\nsweetest", 3.12, 0.06, 0.84, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 110, color: RASPBERRY, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('fl-1f36c', 1.92, 0.3, 0.12, 14),
      g.sticker('fl-1f36d', 3.8, 0.26, 0.13, -10),
      g.sticker('sparkle', 0.94, 0.84, 0.09, 0, '#FFFFFF'),
    ],
  })),
)

const VINTAGE = { filter: 'vintage' as const }
const RECEIPT_RED = '#B00020'
const stripes = (n: number, a: string, b: string) => gradient(0, ...Array.from({ length: n }, (_, i): [number, string][] => [[i / n, i % 2 ? b : a], [(i + 1) / n, i % 2 ? b : a]]).flat())
const bars = (g: Grid, x: number, y: number, w: number, h: number, rotation: number) =>
  [0, 0.02, 0.034, 0.06, 0.08, 0.09, 0.115, 0.14, 0.152, 0.178, 0.196, 0.222, 0.244, 0.258, 0.284, 0.31, 0.322, 0.35, 0.37, 0.394]
    .filter((dx) => dx < w)
    .map((dx, i) => rotate(g.shape('rect', x + dx, y, i % 3 === 0 ? 0.01 : 0.005, h, '#111111'), rotation))

const loveReceipt = idea(
  'valentines',
  ['anniversary/1012.jpg', 'anniversary/129.jpg', 'photo-dump/42.jpg', 'valentines/365.jpg'],
  designed({ id: 'valentines-love-receipt', name: 'Love receipt', tags: ['valentines', 'receipt'], slots: 4, slides: 3 }, (g) => ({
    background: stripes(30, '#FFB3C7', '#FFE6EE'),
    slots: [
      g.slot(0.3, 0.34, 0.82, 0.62, { ...POLAROID, ...VINTAGE }, 5),
      g.slot(1.22, 0.05, 0.74, 0.56, { ...POLAROID, ...VINTAGE }, -3),
      g.slot(1.78, 0.6, 0.66, 0.36, { ...PRINT, ...VINTAGE }, 3),
      g.slot(2.14, 0.05, 0.8, 0.46, { ...PRINT, ...VINTAGE }, -3),
    ],
    underlay: [
      rotate(g.shape('paper', 0.05, 0.03, 0.6, 0.5, '#FFFFFF'), -2),
      rotate(g.shape('rect', 2.5, 0.56, 0.46, 0.38, '#D7092F', 0, { cornerRadius: 18 }), 2),
    ],
    decorations: [
      rotate(g.text('date', 'LOVE MART', 0.09, 0.06, 0.52, { fontSize: 130, color: '#111111', letterSpacing: 4, lineHeight: 1 }), -2),
      rotate(g.text('caption', 'OPEN 24/7 · TABLE FOR 2 · 14.02', 0.09, 0.165, 0.52, { fontFamily: 'Space Mono', fontSize: 18, fontWeight: 700, color: '#111111' }), -2),
      rotate(g.text('caption', '1x forehead kiss ....... 0.00\n2x shared fries ........ 0.00\n1x your hoodie ...... STOLEN\n- - - - - - - - - - - - - - -\nTOTAL ............ PRICELESS', 0.1, 0.21, 0.5, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#111111', align: 'left', lineHeight: 1.5 }), -2),
      ...bars(g, 0.1, 0.37, 0.2, 0.06, -2),
      g.text('caption', 'SWIPE →', 0.74, 0.9, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: RECEIPT_RED, padding: 12 } }),
      g.text('handwritten', 'all free,\nall mine', 1.2, 0.76, 0.32, { fontFamily: 'Permanent Marker', fontSize: 40, color: '#FFFFFF', lineHeight: 1.15, pill: { color: RECEIPT_RED, padding: 16 } }),
      rotate(g.text('date', 'NO RETURNS.\nNO REFUNDS.\nJUST US.', 2.53, 0.66, 0.4, { fontSize: 84, color: '#FFF1F4', letterSpacing: 3, lineHeight: 0.98, align: 'left' }), 2),
      g.sticker('labels-price-tag', 1.02, 0.02, 0.2, -14),
      g.sticker('fl-1f48b', 1.97, 0.36, 0.12, -12),
      g.sticker('heart', 2.88, 0.5, 0.09, 12, RECEIPT_RED),
      g.sticker('retro-cherry', 0.06, 0.8, 0.14, 8),
    ],
  })),
)

const FILM_LOOK = { filter: 'film' as const }
const MAG_WINE = '#5C0A2E'
const BUTTER = '#FFD23F'
const MAG_CREAM = '#FFF4E6'
const TOMATO = '#E8402C'
const magCard = { frame: 'keyline' as const, borderColor: MAG_CREAM, shadow: SOFT_SHADOW, ...FILM_LOOK }
const coverShadow = { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 }
const magBarcode = (g: Grid, x: number, y: number) => [g.shape('rect', x, y, 0.3, 0.1, MAG_CREAM), ...bars(g, x + 0.03, y + 0.015, 0.25, 0.07, 0)]
const section = (g: Grid, text: string, x: number, y: number, w: number, fontSize: number) => g.text('caption', text, x, y, w, { fontFamily: 'Oswald', fontWeight: 700, fontSize, color: MAG_WINE, align: 'left', lineHeight: 0.98 })

const loveIssue = idea(
  'valentines',
  ['valentines/1027.jpg', 'city-break/257.jpg', 'valentines/815.jpg', 'photo-dump/42.jpg', 'food/999.jpg', 'food/835.jpg', 'anniversary/129.jpg', 'anniversary/1012.jpg'],
  designed({ id: 'valentines-love-issue', name: 'The love issue', tags: ['valentines', 'magazine'], slots: 8, slides: 6 }, (g) => {
    const white = { ...magCard, borderColor: '#FFFFFF' }
    return {
      background: gradient(0, [0, MAG_WINE], [1, '#3E0620']),
      slots: [
        g.slot(0.06, 0.2, 0.88, 0.7, { frame: 'none', ...FILM_LOOK }),
        g.slot(1.1, 0.06, 0.72, 0.56, magCard, -2),
        g.slot(1.62, 0.58, 0.84, 0.38, magCard, 2),
        g.slot(2.4, 0.05, 0.86, 0.5, white, 2),
        g.slot(3.34, 0.3, 0.56, 0.62, white, -2),
        g.slot(3.96, 0.48, 0.62, 0.44, white, 3),
        g.slot(4.36, 0.04, 0.8, 0.46, magCard, 3),
        g.slot(5.12, 0.4, 0.84, 0.54, magCard, -2),
      ],
      underlay: [g.shape('rect', 0.97, 0, 0.73, 1, TOMATO), g.shape('rect', 2.3, 0, 2.3, 1, MAG_CREAM)],
      decorations: [
        g.text('headline', 'CRUSH', 0.03, 0.01, 0.94, { fontFamily: 'Abril Fatface', fontSize: 228, color: BUTTER, lineHeight: 0.86, shadow: null }),
        g.text('caption', 'WHY WE STILL\nHOLD HANDS', 0.1, 0.7, 0.7, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 72, color: MAG_CREAM, align: 'left', lineHeight: 1, shadow: coverShadow }),
        g.text('caption', 'READ →', 0.76, 0.915, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: MAG_WINE, pill: { color: BUTTER, padding: 12 } }),
        section(g, 'THE FIRST\nDATE', 2.54, 0.66, 0.5, 92),
        section(g, 'HIS COOKING,\nRATED: 9.5/10', 3.34, 0.06, 0.62, 80),
        g.text('headline', 'NEXT MONTH:\nSTILL YOU', 5.2, 0.07, 0.74, { fontFamily: 'Abril Fatface', fontSize: 96, color: BUTTER, align: 'right', lineHeight: 1, shadow: null }),
        ...magBarcode(g, 5.62, 0.25),
        g.sticker('fl-1f339', 1.88, 0.12, 0.18, -12),
        g.sticker('ph-star', 3.94, 0.3, 0.1, 0, TOMATO),
        g.sticker('fl-1f48c', 4.66, 0.62, 0.22, 10),
        g.sticker('fl-1f48b', 5.26, 0.25, 0.12, -10),
      ],
    }
  }),
)

const SKY_FILTER = { filter: 'warm' as const }
const skyShadow = { color: 'rgba(60,20,80,0.45)', blur: 16, offsetX: 0, offsetY: 5 }
const skyLift = { color: 'rgba(60,20,80,0.35)', blur: 26, offsetY: 10 }
const skyCard = { ...round(26), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: skyLift, ...SKY_FILTER }
const skyPolaroid = { ...POLAROID, shadow: skyLift, ...SKY_FILTER }
const skyType = (fontSize: number) => ({ fontFamily: 'Playfair Display', italic: true, fontWeight: 700 as const, fontSize, color: '#FFFFFF', align: 'left' as const, uppercase: false, lineHeight: 1, shadow: skyShadow })
const skyHand = (fontSize: number) => ({ fontFamily: 'Dancing Script', fontWeight: 700 as const, fontSize, color: '#FFFFFF', align: 'left' as const, lineHeight: 1.05, shadow: skyShadow })

const cloudNine = idea(
  'valentines',
  ['valentines/815.jpg', 'anniversary/129.jpg', 'friends/695.jpg', 'anniversary/1012.jpg', 'vacation/77.jpg', 'summer/777.jpg', 'city-break/234.jpg', 'vacation/947.jpg', 'friends/390.jpg'],
  designed({ id: 'valentines-cloud-nine', name: 'Cloud nine', tags: ['valentines', 'sky'], slots: 9, slides: 7 }, (g) => ({
    background: sky('rosendal_park_sunset_puresky', 0),
    underlay: [g.shape('rect', 0, 0, 7, 1, 'rgba(255,96,160,0.16)')],
    slots: [
      g.slot(0.06, 0.27, 1.0, 0.66, skyPolaroid, -3),
      g.slot(1.16, 0.05, 0.8, 0.5, skyCard, 3),
      g.slot(1.7, 0.52, 0.84, 0.44, skyPolaroid, -3),
      g.slot(2.66, 0.05, 0.7, 0.56, { ...HEART, shadow: skyLift, ...SKY_FILTER }),
      g.slot(3.3, 0.46, 0.84, 0.48, skyCard, 2),
      g.square(4.5, 0.04, 0.66, { ...ELLIPSE, shadow: skyLift, ...SKY_FILTER }),
      g.slot(4.24, 0.6, 0.8, 0.36, skyPolaroid, -3),
      g.slot(5.3, 0.06, 0.84, 0.52, skyCard, 3),
      g.slot(6.14, 0.46, 0.8, 0.48, skyPolaroid, -2),
    ],
    decorations: [
      g.text('headline', 'on cloud nine', 0.08, 0.04, 0.9, skyType(130)),
      g.text('handwritten', 'with you, always', 0.08, 0.15, 0.8, skyHand(64)),
      g.text('caption', 'FLOAT ON →', 0.72, 0.91, 0.26, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#6B2C7A', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 12 } }),
      g.text('headline', "sky's the\nlimit", 2.06, 0.06, 0.58, skyType(108)),
      g.text('handwritten', 'floating since\nthe first kiss', 3.44, 0.08, 0.56, skyHand(66)),
      g.text('headline', 'forever\nyours', 6.2, 0.06, 0.5, skyType(150)),
      g.sticker('cloud', 2.58, 0.66, 0.32, 0),
      g.sticker('cloud', 5.32, 0.62, 0.44, 0),
      g.sticker('fl-1f388', 6.7, 0.05, 0.24, 8),
      g.sticker('fl-1f496', 6.02, 0.34, 0.12, -10),
      g.sticker('sparkle', 0.9, 0.17, 0.07, 0, '#FFFFFF'),
    ],
  })),
)

export const IDEAS: Idea[] = [beMine, reasons, galentines, lovesick, xoxo, candyHearts, loveReceipt, loveIssue, cloudNine]
