import { ARCH, designed, ELLIPSE, gradient, HEART, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const faded = <T extends { opacity: number }>(item: T, opacity: number): T => ({ ...item, opacity })

const WARM = { filter: 'warm' as const }
const LOVE_RED = '#FF1E56'
const BLUSH = '#FFE3EC'
const WINE = '#7A0026'
const whiteCard = { ...round(24), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...WARM }

const beMine: Idea = {
  occasion: 'valentines',
  samples: ['valentines/815.jpg', 'valentines/429.jpg', 'anniversary/129.jpg', 'anniversary/1012.jpg', 'food/1080.jpg'],
  ...designed({ id: 'valentines-be-mine', name: 'Be mine', tags: ['valentines', 'bold'], slots: 5, slides: 3 }, (g) => ({
    background: gradient(0, [0, LOVE_RED], [0.5, LOVE_RED], [0.5, '#FF8FB1'], [0.79, '#FF8FB1'], [0.79, LOVE_RED], [1, LOVE_RED]),
    slots: [
      g.slot(0.52, 0.4, 0.96, 0.58, { ...HEART, shadow: { color: 'rgba(122,0,38,0.4)', blur: 30, offsetY: 12 }, ...WARM }),
      g.slot(1.1, 0.08, 0.4, 0.28, whiteCard, -4),
      g.square(1.56, 0.5, 0.34, { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(1.74, 0.06, 0.56, 0.4, { ...HEART, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(2.44, 0.08, 0.46, 0.34, whiteCard, 4),
    ],
    decorations: [
      g.text('headline', 'BE\nMINE', 0.06, 0.03, 0.8, { fontFamily: 'Abril Fatface', fontSize: 290, color: BLUSH, align: 'left', lineHeight: 0.88, shadow: { color: WINE, blur: 0, offsetX: 8, offsetY: 8 } }),
      g.text('handwritten', 'Jamie', 0.08, 0.43, 0.34, { fontFamily: 'Pacifico', fontSize: 56, color: WINE, pill: { color: BLUSH, padding: 18 } }),
      g.text('caption', 'SWIPE FOR\nMORE LOVE →', 0.08, 0.84, 0.4, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: BLUSH, align: 'left', letterSpacing: 3, lineHeight: 1.25 }),
      g.text('handwritten', 'you + me\n+ snacks', 1.5, 0.82, 0.5, { fontFamily: 'Pacifico', fontSize: 50, color: WINE, lineHeight: 1.2 }),
      g.text('caption', 'EST. FEB 14', 1.1, 0.4, 0.4, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: BLUSH, letterSpacing: 5 }),
      g.text('headline', 'STILL\nYOU', 2.4, 0.5, 0.56, { fontFamily: 'Abril Fatface', fontSize: 168, color: BLUSH, align: 'left', lineHeight: 0.9, shadow: { color: WINE, blur: 0, offsetX: 7, offsetY: 7 } }),
      g.text('caption', 'xo, always', 2.42, 0.82, 0.5, { fontFamily: 'Pacifico', fontSize: 50, color: BLUSH, align: 'left' }),
      g.sticker('heart-sparkle', 0.72, 0.28, 0.16, 12, BLUSH),
      g.sticker('fl-1f48c', 0.36, 0.62, 0.16, -10),
      g.sticker('retro-cherry', 2.04, 0.56, 0.2, 10),
      g.sticker('fl-1f339', 2.08, 0.8, 0.16, -14),
      g.sticker('heart', 2.8, 0.88, 0.1, 14, BLUSH),
      g.sticker('twinkle', 1.94, 0.46, 0.07, 0, '#FFFFFF'),
      g.sticker('twinkle', 0.9, 0.06, 0.06, 0, BLUSH),
    ],
  })),
}

const FADE = { filter: 'fade' as const }
const INK = '#C1121F'
const lineFrame = { frame: 'line' as const, borderColor: '#2B2B2B', ...FADE }

const reasons: Idea = {
  occasion: 'valentines',
  samples: ['valentines/815.jpg', 'photo-dump/42.jpg', 'valentines/1027.jpg', 'friends/390.jpg', 'anniversary/1012.jpg', 'valentines/696.jpg'],
  ...designed({ id: 'valentines-reasons', name: 'Reasons', tags: ['valentines', 'editorial'], slots: 6, slides: 4 }, (g) => ({
    background: texture('paper', ['#FAF4EE', '#F1E6DA'], 5),
    slots: [
      g.slot(0.3, 0.44, 0.42, 0.46, { ...ARCH, ...FADE }),
      g.slot(0.82, 0.5, 0.5, 0.36, lineFrame),
      g.slot(1.42, 0.38, 0.5, 0.36, lineFrame),
      g.slot(2.06, 0.36, 0.42, 0.38, lineFrame),
      g.slot(2.74, 0.08, 0.56, 0.36, lineFrame),
      g.slot(3.24, 0.5, 0.5, 0.34, lineFrame),
    ],
    underlay: [g.shape('rect', 0, 0.955, 4, 0.004, INK)],
    decorations: [
      g.text('headline', 'Reasons\nI Love You', 0.08, 0.07, 0.86, { fontFamily: 'DM Serif Display', fontSize: 150, color: INK, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', '(an incomplete list)', 0.08, 0.31, 0.7, { fontFamily: 'Lora', italic: true, fontSize: 46, color: '#2B2B2B', align: 'left' }),
      g.text('caption', 'start at No. 1 →', 0.6, 0.895, 0.38, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 32, color: INK, align: 'right' }),
      g.text('headline', 'No. 1', 1.42, 0.08, 0.5, { fontFamily: 'DM Serif Display', fontSize: 96, color: INK, align: 'left', uppercase: false, shadow: null }),
      g.text('caption', 'your laugh,\nthe loud one', 1.42, 0.18, 0.5, { fontFamily: 'Lora', fontSize: 40, color: '#2B2B2B', align: 'left', lineHeight: 1.25 }),
      g.text('headline', 'No. 7', 2.06, 0.08, 0.5, { fontFamily: 'DM Serif Display', fontSize: 96, color: INK, align: 'left', uppercase: false, shadow: null }),
      g.text('caption', 'you always\nshare fries', 2.06, 0.18, 0.5, { fontFamily: 'Lora', fontSize: 40, color: '#2B2B2B', align: 'left', lineHeight: 1.25 }),
      g.text('headline', 'No. 12', 2.56, 0.5, 0.44, { fontFamily: 'DM Serif Display', fontSize: 96, color: INK, align: 'left', uppercase: false, shadow: null }),
      g.text('caption', 'the way you\nsay my name', 2.56, 0.6, 0.44, { fontFamily: 'Lora', fontSize: 40, color: '#2B2B2B', align: 'left', lineHeight: 1.25 }),
      g.text('handwritten', '...and a\nthousand\nmore', 3.34, 0.07, 0.62, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 116, color: INK, align: 'left', lineHeight: 1.02 }),
      g.text('handwritten', '— yours, Alex', 3.16, 0.88, 0.5, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 52, color: '#7F5539', align: 'left' }),
      g.sticker('labels-seal-starburst', 3.74, 0.76, 0.2, 10, INK),
      g.text('headline', 'XO', 3.74, 0.832, 0.2, { fontFamily: 'DM Serif Display', fontSize: 64, color: '#FAF4EE', uppercase: false, shadow: null }),
      g.sticker('scribbles-heart', 1.84, 0.76, 0.24, -8, INK),
      g.sticker('heart-outline', 0.78, 0.36, 0.08, 12, INK),
    ],
  })),
}

const VIVID = { filter: 'vivid' as const }
const CHERRY = '#E8365A'
const PLUM = '#3D2C3E'
const galPolaroid = { ...POLAROID, ...VIVID }
const galPrint = { ...PRINT, ...VIVID }
const punCard = (g: Grid, x: number, y: number, w: number, h: number, fill: string, rotation: number, text: string, size: number) => [
  rotate(g.shape('paper', x, y, w, h, fill), rotation),
  rotate(g.text('handwritten', text, x + 0.02, y + h / 2 - (size * 1.05 * text.split('\n').length) / 2700, w - 0.04, { fontFamily: 'Caveat', fontWeight: 700, fontSize: size, color: PLUM, lineHeight: 1.05 }), rotation),
]

const galentines: Idea = {
  occasion: 'valentines',
  samples: [
    'friends/390.jpg',
    'food/493.jpg',
    'valentines/815.jpg',
    'friends/695.jpg',
    'photo-dump/823.jpg',
    'friends/596.jpg',
    'food/1080.jpg',
    'friends/469.jpg',
    'valentines/429.jpg',
    'photo-dump/431.jpg',
  ],
  ...designed({ id: 'valentines-galentines', name: "Galentine's", tags: ['valentines', 'scrapbook'], slots: 10, slides: 5 }, (g) => ({
    background: texture('paper', ['#FFF0F5', '#FFE0EC'], 8),
    slots: [
      g.square(0.2, 0.36, 0.6, { ...HEART, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(1.16, 0.08, 0.4, 0.34, galPolaroid, -5),
      g.slot(1.24, 0.6, 0.36, 0.28, galPrint, 4),
      g.slot(1.68, 0.06, 0.56, 0.38, galPolaroid, 4),
      g.square(2.08, 0.52, 0.36, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(2.66, 0.52, 0.56, 0.38, galPolaroid, -4),
      g.square(3.32, 0.08, 0.4, { ...HEART, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(3.32, 0.64, 0.34, 0.26, galPrint, 5),
      g.slot(3.78, 0.08, 0.56, 0.38, galPolaroid, -3),
      g.slot(4.46, 0.1, 0.42, 0.32, galPolaroid, 4),
    ],
    underlay: [
      ...[[0.1, 0.9, 0.08, -10], [1.86, 0.48, 0.07, 12], [2.9, 0.08, 0.09, -8], [3.9, 0.56, 0.08, 10], [4.2, 0.9, 0.07, -6], [1.08, 0.48, 0.06, 6]].map(([x, y, s, r]) => faded(g.sticker('heart', x, y, s, r, '#FF99C8'), 0.6)),
      rotate(g.shape('paper', 0.06, 0.05, 0.88, 0.25, '#FFFFFF'), -3),
    ],
    decorations: [
      rotate(g.text('handwritten', "You're my\nValentine", 0.1, 0.07, 0.8, { fontFamily: 'Pacifico', fontSize: 92, color: CHERRY, lineHeight: 1.2 }), -3),
      rotate(g.sticker('scraps-envelope', 0.76, 0.7, 0.36, 8), 8),
      g.sticker('fl-1f48b', 0.9, 0.76, 0.12, -10),
      g.text('handwritten', 'mail for you →', 0.06, 0.9, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 52, color: PLUM, align: 'left' }),
      g.sticker('washi-hearts-rose', 1.26, 0.04, 0.2, -6),
      ...punCard(g, 1.54, 0.47, 0.42, 0.14, '#A9DEF9', 3, "you're tea-riffic", 50),
      g.sticker('washi-dots-blush', 1.86, 0.03, 0.2, 8),
      ...punCard(g, 2.3, 0.08, 0.5, 0.2, '#E4C1F9', -3, 'we go together like\nfries & ketchup', 46),
      g.sticker('fl-1f35f', 2.62, 0.22, 0.1, 12),
      ...punCard(g, 3.26, 0.47, 0.38, 0.13, '#FF99C8', 4, 'olive you', 58),
      g.sticker('fl-1fad2', 3.58, 0.5, 0.09, -12),
      g.sticker('washi-hearts-rose', 3.96, 0.04, 0.2, 5),
      g.text('handwritten', 'love you lots,\nxoxo', 4.08, 0.5, 0.84, { fontFamily: 'Pacifico', fontSize: 92, color: CHERRY, lineHeight: 1.25 }),
      g.text('handwritten', 'from: your girls', 4.1, 0.75, 0.8, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 56, color: PLUM }),
      g.sticker('retro-cherry', 4.7, 0.82, 0.16, 10),
      g.sticker('hearts-trio', 4.12, 0.84, 0.14, -8, CHERRY),
      g.sticker('bubbles-chat', 2.28, 0.82, 0.2, -6, '#FF99C8'),
      g.text('caption', 'brunch?', 2.3, 0.86, 0.2, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 30, color: PLUM }),
    ],
  })),
}

const COOL = { filter: 'cool' as const }
const Y2K_PINK = '#FF3FA4'
const Y2K_BLUE = '#3D5BFF'
const Y2K_INK = '#14112B'
const win = (g: Grid, x: number, y: number, w: number, h: number, title: string) => [
  g.shape('rect', x + 0.012, y + 0.014, w, h, 'rgba(20,17,43,0.25)', 0, { cornerRadius: 14 }),
  g.shape('rect', x, y, w, h, '#FFFFFF', 0, { cornerRadius: 14, stroke: { color: Y2K_INK, width: 3 } }),
  g.shape('rect', x, y, w, 0.05, Y2K_BLUE, 0, { cornerRadius: 14, stroke: { color: Y2K_INK, width: 3 } }),
  g.text('caption', title, x + 0.02, y + 0.012, w - 0.16, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', align: 'left' }),
  ...[0, 1, 2].map((i) => g.shape('ellipse', x + w - 0.13 + i * 0.04, y + 0.014, 0.024, 0.02, i === 2 ? Y2K_PINK : '#FFFFFF')),
]
const inWin = (g: Grid, x: number, y: number, w: number, h: number, style = {}) => g.slot(x + 0.02, y + 0.065, w - 0.04, h - 0.085, { ...style, ...COOL })
const chrome = { color: '#FFFFFF', stroke: { color: Y2K_INK, width: 6 }, shadow: { color: Y2K_PINK, blur: 0, offsetX: 9, offsetY: 9 } }

const lovesick: Idea = {
  occasion: 'valentines',
  samples: ['valentines/1027.jpg', 'valentines/815.jpg', 'valentines/82.jpg', 'photo-dump/823.jpg', 'anniversary/1012.jpg', 'anniversary/129.jpg', 'new-year/660.jpg'],
  ...designed({ id: 'valentines-lovesick', name: 'Lovesick.exe', tags: ['valentines', 'y2k'], slots: 7, slides: 4 }, (g) => ({
    background: gradient(96, [0, '#E9E4F7'], [0.22, '#B9B3D6'], [0.42, '#F7F5FF'], [0.6, '#9E97C6'], [0.8, '#ECE8FA'], [1, '#C7BFE8']),
    slots: [
      inWin(g, 0.08, 0.5, 0.62, 0.42),
      inWin(g, 1.4, 0.06, 0.52, 0.48),
      g.square(1.06, 0.5, 0.34, { ...ELLIPSE, shadow: { color: Y2K_PINK, blur: 0, offsetY: 10 }, ...COOL }),
      inWin(g, 1.72, 0.6, 0.66, 0.34),
      g.square(2.5, 0.1, 0.42, { ...HEART, shadow: { color: Y2K_BLUE, blur: 0, offsetY: 10 }, ...COOL }),
      inWin(g, 2.64, 0.52, 0.64, 0.38),
      inWin(g, 3.4, 0.48, 0.5, 0.4),
    ],
    underlay: [
      ...win(g, 0.08, 0.5, 0.62, 0.42, 'us_irl.jpg'),
      ...win(g, 0.74, 0.14, 0.6, 0.26, 'lovesick.exe'),
      g.shape('rect', 0.74, 0.9, 0.58, 0.03, '#FFFFFF', 0, { cornerRadius: 8, stroke: { color: Y2K_INK, width: 3 } }),
      g.shape('rect', 0.745, 0.905, 0.48, 0.02, Y2K_PINK, 0, { cornerRadius: 6 }),
      ...win(g, 1.4, 0.06, 0.52, 0.48, 'crush.zip'),
      ...win(g, 1.72, 0.6, 0.66, 0.34, 'date_night.mov'),
      ...win(g, 2.64, 0.52, 0.64, 0.38, 'forever.exe'),
      ...win(g, 3.4, 0.48, 0.5, 0.4, 'save_us.png'),
    ],
    decorations: [
      g.text('headline', 'LOVE\nSICK', 0.08, 0.04, 0.8, { fontSize: 250, align: 'left', lineHeight: 0.9, ...chrome }),
      g.text('caption', 'v14.02 · installing feelings…', 0.08, 0.41, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#E4DBFF', align: 'left', pill: { color: Y2K_INK, padding: 14 } }),
      g.text('caption', "ERROR: can't stop\nthinking about you", 0.77, 0.215, 0.54, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: Y2K_INK, align: 'left', lineHeight: 1.35 }),
      g.text('caption', 'OK', 1.14, 0.32, 0.16, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: Y2K_PINK, padding: 10 } }),
      g.text('caption', 'loading love… 87%  SWIPE →', 0.74, 0.85, 0.6, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: Y2K_INK, align: 'left' }),
      g.text('caption', 'BRB,\nFALLING\nFOR YOU', 2.06, 0.08, 0.46, { fontFamily: 'Montserrat', italic: true, fontWeight: 700, fontSize: 86, color: Y2K_BLUE, align: 'left', lineHeight: 1 }),
      g.text('headline', 'XOXO\n4EVER', 3.08, 0.05, 0.86, { fontSize: 190, align: 'left', lineHeight: 0.92, ...chrome }),
      g.text('caption', 'save changes?', 3.4, 0.33, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: Y2K_INK, align: 'left' }),
      g.text('caption', 'YES', 3.4, 0.38, 0.16, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: Y2K_BLUE, padding: 10 } }),
      g.text('caption', 'ALSO YES', 3.6, 0.38, 0.26, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: Y2K_PINK, padding: 10 } }),
      g.sticker('retro-chrome-sparkle', 0.66, 0.02, 0.16, 10),
      g.sticker('retro-y2k-star', 1.34, 0.86, 0.14, -12),
      g.sticker('retro-chrome-sparkle', 2.38, 0.42, 0.14, -6),
      g.sticker('retro-orb', 3.68, 0.86, 0.14, 0),
      g.sticker('heart', 1.02, 0.78, 0.08, -14, Y2K_PINK),
      g.sticker('retro-y2k-star', 2.92, 0.06, 0.12, 14),
    ],
  })),
}

const BW = { filter: 'bw' as const }
const BLACK = '#111111'
const XRED = '#E10600'
const bwCard = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...BW }
const giant = (g: Grid, letter: string, cx: number, color: string) =>
  g.text('headline', letter, cx - 0.45, 0.25, 0.9, { fontSize: 600, color, lineHeight: 1, shadow: null })

const xoxo: Idea = {
  occasion: 'valentines',
  samples: ['valentines/1027.jpg', 'anniversary/336.jpg', 'valentines/365.jpg', 'anniversary/1004.jpg', 'anniversary/129.jpg', 'anniversary/1012.jpg', 'city-break/234.jpg', 'photo-dump/797.jpg'],
  ...designed({ id: 'valentines-xoxo', name: 'XOXO', tags: ['valentines', 'big-type'], slots: 8, slides: 5 }, (g) => ({
    background: texture('plaster', ['#F4F1EC', '#E9E4DC'], 12),
    slots: [
      g.slot(0.08, 0.5, 0.44, 0.42, bwCard, -2),
      g.slot(1.2, 0.08, 0.4, 0.34, bwCard, 3),
      g.slot(1.12, 0.62, 0.46, 0.3, bwCard, -2),
      g.slot(2.3, 0.08, 0.36, 0.3, bwCard, -3),
      g.slot(2.16, 0.6, 0.44, 0.32, bwCard, 2),
      g.slot(3.2, 0.1, 0.42, 0.36, bwCard, -2),
      g.slot(3.14, 0.62, 0.44, 0.3, bwCard, 3),
      g.slot(4.46, 0.5, 0.46, 0.4, bwCard, -2),
    ],
    underlay: [giant(g, 'X', 1, XRED), giant(g, 'O', 2, BLACK), giant(g, 'X', 3, XRED), giant(g, 'O', 4, BLACK)],
    decorations: [
      g.text('headline', 'HUGS &\nKISSES', 0.08, 0.06, 0.62, { fontSize: 160, color: BLACK, align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('handwritten', 'for Jamie, obviously', 0.08, 0.36, 0.62, { fontFamily: 'Permanent Marker', fontSize: 44, color: XRED, align: 'left' }),
      g.text('caption', 'SWIPE →', 0.08, 0.935, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: XRED, padding: 12 } }),
      g.text('caption', 'X = A KISS', 0.84, 0.72, 0.32, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: BLACK, padding: 12 } }),
      g.text('caption', 'O = A HUG', 1.84, 0.72, 0.32, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: XRED, padding: 12 } }),
      g.text('caption', 'X = ANOTHER KISS', 2.8, 0.72, 0.4, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: BLACK, padding: 12 } }),
      g.text('caption', 'O = NOT LETTING GO', 3.78, 0.72, 0.44, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: XRED, padding: 12 } }),
      g.text('headline', 'SEALED\nWITH A\nKISS', 4.38, 0.06, 0.56, { fontSize: 126, color: BLACK, align: 'left', lineHeight: 0.95, shadow: null }),
      g.text('handwritten', 'xo, Alex', 4.08, 0.9, 0.4, { fontFamily: 'Permanent Marker', fontSize: 48, color: XRED, align: 'left' }),
      g.sticker('fl-1f48b', 4.1, 0.08, 0.24, -12),
      g.sticker('scribbles-heart', 0.56, 0.7, 0.16, 10, XRED),
    ],
  })),
}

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

const candyHearts: Idea = {
  occasion: 'valentines',
  samples: ['valentines/429.jpg', 'valentines/1027.jpg', 'valentines/365.jpg', 'anniversary/1012.jpg', 'valentines/82.jpg', 'food/493.jpg'],
  ...designed({ id: 'valentines-candy-hearts', name: 'Candy hearts', tags: ['valentines', 'pastel'], slots: 6, slides: 4 }, (g) => ({
    background: texture('mesh', ['#FFE5EE', '#E8DBFF', '#D6F5EC', '#FFF4C9'], 4),
    slots: [
      g.slot(0.1, 0.46, 0.56, 0.44, candyCard, -2),
      g.square(1.16, 0.08, 0.42, { ...ELLIPSE, shadow: SOFT_SHADOW, ...MATTE }),
      g.slot(1.62, 0.5, 0.66, 0.38, candyCard, -2),
      g.slot(2.44, 0.08, 0.48, 0.42, candyCard, 3),
      g.slot(2.78, 0.6, 0.54, 0.32, candyCard, -3),
      g.slot(3.42, 0.42, 0.5, 0.36, candyCard, 2),
    ],
    decorations: [
      g.text('headline', 'sweet\ntalk', 0.08, 0.04, 0.86, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 200, color: RASPBERRY, align: 'left', uppercase: false, lineHeight: 0.92, shadow: null }),
      g.text('handwritten', 'a box of candy hearts for Jamie', 0.08, 0.35, 0.86, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 54, color: '#5B2A6E', align: 'left' }),
      ...candy(g, 0.6, 0.56, 0.44, -10, '#FFB8CC', 'BE\nMINE'),
      g.text('caption', 'more sugar →', 0.1, 0.925, 0.32, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: '#E8DBFF', pill: { color: '#5B2A6E', padding: 14 } }),
      ...candy(g, 1.1, 0.58, 0.32, 8, '#BFF0DE', 'TEXT\nME'),
      ...candy(g, 1.98, 0.06, 0.4, -6, '#E2D2FF', 'UR\nCUTE'),
      ...candy(g, 2.4, 0.56, 0.32, 10, '#FFF0A8', 'SO\nFINE'),
      g.text('headline', "you're the\nsweetest", 3.08, 0.07, 0.86, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 118, color: RASPBERRY, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      ...candy(g, 3.08, 0.68, 0.3, -8, '#FFB8CC', 'HUG\nME'),
      g.text('caption', 'JAMIE + ALEX · 14.02', 3.4, 0.86, 0.52, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 24, color: '#FFE5EE', letterSpacing: 2, pill: { color: RASPBERRY, padding: 14 } }),
      g.sticker('fl-1f36c', 1.62, 0.3, 0.12, 14),
      g.sticker('fl-1f36d', 3.84, 0.22, 0.14, -10),
      g.sticker('sparkle', 0.76, 0.06, 0.1, 0, '#FFFFFF'),
      g.sticker('sparkle', 2.2, 0.44, 0.07, 0, '#FFFFFF'),
    ],
  })),
}

const VINTAGE = { filter: 'vintage' as const }
const RECEIPT_RED = '#B00020'
const stripes = (n: number, a: string, b: string) => gradient(0, ...Array.from({ length: n }, (_, i): [number, string][] => [[i / n, i % 2 ? b : a], [(i + 1) / n, i % 2 ? b : a]]).flat())
const bars = (g: Grid, x: number, y: number, w: number, h: number, rotation: number) =>
  [0, 0.02, 0.034, 0.06, 0.08, 0.09, 0.115, 0.14, 0.152, 0.178, 0.196, 0.222, 0.244, 0.258, 0.284, 0.31, 0.322, 0.35, 0.37, 0.394]
    .filter((dx) => dx < w)
    .map((dx, i) => rotate(g.shape('rect', x + dx, y, i % 3 === 0 ? 0.01 : 0.005, h, '#111111'), rotation))

const loveReceipt: Idea = {
  occasion: 'valentines',
  samples: ['anniversary/129.jpg', 'valentines/365.jpg', 'food/999.jpg', 'anniversary/1012.jpg', 'photo-dump/42.jpg'],
  ...designed({ id: 'valentines-love-receipt', name: 'Love receipt', tags: ['valentines', 'receipt'], slots: 5, slides: 3 }, (g) => ({
    background: stripes(30, '#FFB3C7', '#FFE6EE'),
    slots: [
      g.slot(0.24, 0.25, 0.52, 0.3, { ...VINTAGE }, -2),
      g.slot(0.8, 0.08, 0.5, 0.38, { ...POLAROID, ...VINTAGE }, 6),
      g.slot(1.34, 0.5, 0.44, 0.34, { ...PRINT, ...VINTAGE }, -3),
      g.slot(1.76, 0.08, 0.54, 0.4, { ...POLAROID, ...VINTAGE }, 4),
      g.slot(2.42, 0.08, 0.46, 0.36, { ...PRINT, ...VINTAGE }, -3),
    ],
    underlay: [
      rotate(g.shape('paper', 0.14, 0.03, 0.72, 0.94, '#FFFFFF'), -2),
      rotate(g.shape('rect', 2.08, 0.52, 0.82, 0.42, '#D7092F', 0, { cornerRadius: 18 }), 2),
    ],
    decorations: [
      rotate(g.text('date', 'LOVE MART', 0.18, 0.06, 0.64, { fontSize: 190, color: '#111111', letterSpacing: 4, lineHeight: 1 }), -2),
      rotate(g.text('caption', 'OPEN 24/7 · TABLE FOR 2 · 14.02', 0.18, 0.205, 0.64, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#111111' }), -2),
      rotate(g.text('caption', '1x forehead kiss ....... 0.00\n2x shared fries ........ 0.00\n1x your hoodie ...... STOLEN\n- - - - - - - - - - - - - - -\nTOTAL ............ PRICELESS', 0.19, 0.585, 0.62, { fontFamily: 'Space Mono', fontSize: 27, fontWeight: 700, color: '#111111', align: 'left', lineHeight: 1.55 }), -2),
      ...bars(g, 0.3, 0.83, 0.4, 0.06, -2),
      rotate(g.text('caption', 'THANK YOU, COME AGAIN', 0.18, 0.905, 0.64, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: RECEIPT_RED, letterSpacing: 2 }), -2),
      g.text('caption', 'SWIPE →', 0.8, 0.6, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: RECEIPT_RED, padding: 12 } }),
      g.sticker('labels-price-tag', 1.4, 0.08, 0.22, -14),
      g.text('handwritten', 'all free,\nall mine', 1.34, 0.28, 0.38, { fontFamily: 'Permanent Marker', fontSize: 40, color: '#FFFFFF', lineHeight: 1.15, pill: { color: RECEIPT_RED, padding: 16 } }),
      g.text('caption', 'ITEM 02 · slow dances', 1.3, 0.9, 0.52, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: '#111111', padding: 12 } }),
      rotate(g.text('date', 'NO RETURNS.\nNO REFUNDS.\nJUST US.', 2.14, 0.55, 0.72, { fontSize: 118, color: '#FFF1F4', letterSpacing: 3, lineHeight: 0.98, align: 'left' }), 2),
      rotate(g.text('caption', 'CASHIER: ALEX · RECEIPT #0214', 2.14, 0.86, 0.72, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#FFF1F4', align: 'left' }), 2),
      g.sticker('fl-1f48b', 2.04, 0.36, 0.14, -12),
      g.sticker('heart', 2.84, 0.46, 0.1, 12, RECEIPT_RED),
      g.sticker('retro-cherry', 1.84, 0.62, 0.14, 8),
    ],
  })),
}

const FILM_LOOK = { filter: 'film' as const }
const MAG_WINE = '#5C0A2E'
const BUTTER = '#FFD23F'
const MAG_CREAM = '#FFF4E6'
const TOMATO = '#E8402C'
const magCard = { frame: 'keyline' as const, borderColor: MAG_CREAM, shadow: SOFT_SHADOW, ...FILM_LOOK }
const coverShadow = { color: 'rgba(0,0,0,0.55)', blur: 16, offsetX: 0, offsetY: 4 }
const magBarcode = (g: Grid, x: number, y: number) => [g.shape('rect', x, y, 0.3, 0.1, MAG_CREAM), ...bars(g, x + 0.03, y + 0.015, 0.25, 0.07, 0)]

const loveIssue: Idea = {
  occasion: 'valentines',
  samples: [
    'valentines/815.jpg',
    'valentines/365.jpg',
    'valentines/1027.jpg',
    'food/999.jpg',
    'photo-dump/42.jpg',
    'food/835.jpg',
    'city-break/257.jpg',
    'anniversary/1012.jpg',
    'anniversary/129.jpg',
    'food/1080.jpg',
  ],
  ...designed({ id: 'valentines-love-issue', name: 'The love issue', tags: ['valentines', 'magazine'], slots: 10, slides: 6 }, (g) => ({
    background: gradient(0, [0, MAG_WINE], [1, '#3E0620']),
    slots: [
      g.slot(0.06, 0.22, 0.88, 0.68, { frame: 'none', ...FILM_LOOK }),
      g.slot(1.1, 0.44, 0.5, 0.4, magCard, -2),
      g.slot(1.76, 0.08, 0.5, 0.44, magCard, 2),
      g.slot(2.36, 0.3, 0.56, 0.3, { ...magCard, borderColor: '#FFFFFF' }),
      g.slot(2.66, 0.66, 0.66, 0.28, { ...magCard, borderColor: '#FFFFFF' }, -2),
      g.slot(3.08, 0.28, 0.4, 0.3, { ...magCard, borderColor: '#FFFFFF' }, -2),
      g.slot(3.52, 0.3, 0.42, 0.3, { ...magCard, borderColor: '#FFFFFF' }, 3),
      g.slot(3.9, 0.6, 0.5, 0.32, { ...magCard, borderColor: '#FFFFFF' }, -3),
      g.slot(4.7, 0.1, 0.56, 0.4, magCard, 3),
      g.slot(5.36, 0.56, 0.5, 0.36, magCard, -2),
    ],
    underlay: [g.shape('rect', 0.97, 0, 0.73, 1, TOMATO), g.shape('rect', 2.3, 0, 2.3, 1, MAG_CREAM)],
    decorations: [
      g.text('headline', 'CRUSH', 0.03, 0.01, 0.94, { fontFamily: 'Abril Fatface', fontSize: 228, color: BUTTER, lineHeight: 0.86, shadow: null }),
      g.text('caption', 'WHY WE STILL\nHOLD HANDS', 0.1, 0.68, 0.7, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 76, color: MAG_CREAM, align: 'left', lineHeight: 1, shadow: coverShadow }),
      g.sticker('labels-seal-starburst', 0.68, 0.24, 0.24, 10, TOMATO),
      g.text('caption', 'ALL\nABOUT\nJAMIE', 0.68, 0.3, 0.24, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 32, color: MAG_CREAM, lineHeight: 1 }),
      g.text('caption', 'FEB 2026 · THE LOVE ISSUE', 0.06, 0.925, 0.6, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: BUTTER, align: 'left', letterSpacing: 1 }),
      g.text('caption', 'READ →', 0.76, 0.915, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: MAG_WINE, pill: { color: BUTTER, padding: 12 } }),
      g.text('caption', 'CONTENTS', 1.06, 0.06, 0.6, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 84, color: MAG_WINE, align: 'left', letterSpacing: 4 }),
      g.text('caption', 'p.02  the first date\np.04  his cooking, rated\np.06  the love letters\np.08  what comes next', 1.06, 0.18, 0.62, { fontFamily: 'Space Mono', fontSize: 25, fontWeight: 700, color: MAG_WINE, align: 'left', lineHeight: 1.6 }),
      g.text('caption', 'THE FIRST\nDATE', 2.36, 0.07, 0.6, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 92, color: MAG_WINE, align: 'left', lineHeight: 0.98 }),
      g.text('caption', 'p.02', 2.06, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: BUTTER, align: 'left' }),
      g.sticker('fl-1f339', 2.04, 0.62, 0.2, -12),
      g.text('caption', 'HIS COOKING,\nRATED', 3.08, 0.07, 0.86, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 84, color: MAG_WINE, align: 'left', lineHeight: 0.98 }),
      g.text('headline', '9.5/10', 3.36, 0.64, 0.5, { fontFamily: 'Abril Fatface', fontSize: 130, color: TOMATO, align: 'left', shadow: null }),
      ...[0, 1, 2, 3, 4].map((i) => g.sticker('ph-star', 3.38 + i * 0.09, 0.81, 0.08, 0, TOMATO)),
      g.text('caption', 'THE LOVE\nLETTERS', 4.08, 0.07, 0.5, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 84, color: MAG_WINE, align: 'left', lineHeight: 0.98 }),
      g.text('caption', '“you’re my favourite\nnotification”', 4.08, 0.27, 0.5, { fontFamily: 'Playfair Display', italic: true, fontSize: 40, color: MAG_WINE, align: 'left', lineHeight: 1.2 }),
      g.sticker('fl-1f48c', 4.18, 0.4, 0.26, 10),
      g.text('headline', 'NEXT MONTH:\nSTILL YOU', 5.08, 0.07, 0.86, { fontFamily: 'Abril Fatface', fontSize: 104, color: BUTTER, align: 'right', lineHeight: 1, shadow: null }),
      ...magBarcode(g, 5.04, 0.84),
      g.text('caption', '$ ONE KISS', 5.04, 0.78, 0.3, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: BUTTER, align: 'left' }),
    ],
  })),
}

const SKY_FILTER = { filter: 'warm' as const }
const skyShadow = { color: 'rgba(60,20,80,0.45)', blur: 16, offsetX: 0, offsetY: 5 }
const skyCard = { ...round(26), frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: { color: 'rgba(60,20,80,0.35)', blur: 26, offsetY: 10 }, ...SKY_FILTER }
const skyPolaroid = { ...POLAROID, shadow: { color: 'rgba(60,20,80,0.35)', blur: 26, offsetY: 10 }, ...SKY_FILTER }

const cloudNine: Idea = {
  occasion: 'valentines',
  samples: [
    'friends/695.jpg',
    'summer/778.jpg',
    'summer/777.jpg',
    'city-break/234.jpg',
    'friends/390.jpg',
    'valentines/815.jpg',
    'anniversary/129.jpg',
    'anniversary/1012.jpg',
    'vacation/77.jpg',
    'vacation/947.jpg',
    'valentines/696.jpg',
  ],
  ...designed({ id: 'valentines-cloud-nine', name: 'Cloud nine', tags: ['valentines', 'sky'], slots: 11, slides: 7 }, (g) => ({
    background: sky('rosendal_park_sunset_puresky', 0),
    underlay: [g.shape('rect', 0, 0, 7, 1, 'rgba(255,96,160,0.16)')],
    slots: [
      g.slot(0.16, 0.5, 0.5, 0.42, skyPolaroid, -3),
      g.slot(0.74, 0.56, 0.52, 0.34, skyCard, 4),
      g.slot(1.3, 0.1, 0.42, 0.36, skyCard, -3),
      g.slot(1.78, 0.1, 0.5, 0.34, skyPolaroid, 3),
      g.slot(2.36, 0.52, 0.42, 0.38, { ...HEART, shadow: { color: 'rgba(60,20,80,0.35)', blur: 26, offsetY: 10 }, ...SKY_FILTER }),
      g.slot(2.82, 0.58, 0.5, 0.32, skyCard, -3),
      g.square(3.36, 0.08, 0.42, { ...ELLIPSE, shadow: { color: 'rgba(60,20,80,0.35)', blur: 26, offsetY: 10 }, ...SKY_FILTER }),
      g.slot(3.84, 0.12, 0.5, 0.34, skyPolaroid, 3),
      g.slot(4.4, 0.52, 0.42, 0.38, skyCard, 2),
      g.slot(4.86, 0.56, 0.5, 0.34, skyPolaroid, -3),
      g.slot(5.4, 0.1, 0.46, 0.38, skyCard, 3),
    ],
    decorations: [
      g.text('headline', 'on cloud\nnine', 0.08, 0.06, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 170, color: '#FFFFFF', align: 'left', uppercase: false, lineHeight: 1, shadow: skyShadow }),
      g.text('handwritten', 'with you, always', 0.08, 0.34, 0.8, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 72, color: '#FFFFFF', align: 'left', shadow: skyShadow }),
      g.text('caption', 'FLOAT ON →', 0.7, 0.93, 0.26, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#6B2C7A', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 12 } }),
      g.text('handwritten', 'head over heels\n(and clouds)', 1.26, 0.6, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 64, color: '#FFFFFF', lineHeight: 1.05, shadow: skyShadow }),
      g.text('headline', "sky's the\nlimit", 2.32, 0.08, 0.64, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 108, color: '#FFFFFF', align: 'left', uppercase: false, lineHeight: 1, shadow: skyShadow }),
      g.text('caption', '14 FEB · 6:12 PM', 3.36, 0.5, 0.42, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#6B2C7A', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 12 } }),
      g.text('handwritten', 'floating since\nthe first kiss', 4.42, 0.1, 0.56, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 66, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: skyShadow }),
      g.text('headline', 'forever\nyours', 6.08, 0.1, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 700, fontSize: 170, color: '#FFFFFF', align: 'left', uppercase: false, lineHeight: 1, shadow: skyShadow }),
      g.text('caption', 'JAMIE + ALEX', 6.3, 0.86, 0.46, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: '#6B2C7A', letterSpacing: 5, pill: { color: '#FFFFFF', padding: 14 } }),
      g.sticker('cloud', 5.72, 0.56, 0.5, 0),
      g.sticker('cloud', 3.0, 0.3, 0.3, 0),
      g.sticker('fl-1f388', 6.56, 0.46, 0.28, 8),
      g.sticker('fl-1f496', 6.2, 0.52, 0.14, -10),
      g.sticker('heart', 1.98, 0.5, 0.08, 10, '#FFFFFF'),
      g.sticker('sparkle', 0.78, 0.44, 0.07, 0, '#FFFFFF'),
      g.sticker('sparkle', 4.72, 0.4, 0.08, 0, '#FFFFFF'),
      g.sticker('twinkle', 3.9, 0.56, 0.06, 0, '#FFFFFF'),
    ],
  })),
}

export const IDEAS: Idea[] = [beMine, reasons, galentines, lovesick, xoxo, candyHearts, loveReceipt, loveIssue, cloudNine]
