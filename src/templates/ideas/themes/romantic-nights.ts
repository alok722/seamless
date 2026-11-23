import { readingOrder } from '../../../model/geometry'
import { ARCH, designed, ELLIPSE, gradient, POLAROID, PRINT, SOFT_SHADOW, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (photos: string[], meta: Parameters<typeof designed>[0], draw: Parameters<typeof designed>[1]): Idea => {
  const t = designed(meta, draw)
  const order = readingOrder(t.build(meta.slides, 'portrait').slots.map((r, i) => ({ x: r.x, y: r.y, i })))
  return { occasion: 'romantic', samples: order.map((r) => photos[r.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const faded = <T extends { opacity: number }>(item: T, opacity: number): T => ({ ...item, opacity })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const segment = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number) => {
  const dx = (x2 - x1) * 1080
  const dy = (y2 - y1) * 1350
  const w = Math.hypot(dx, dy) / 1080
  const h = 0.012
  return rotate(g.shape('line', (x1 + x2) / 2 - w / 2, (y1 + y2) / 2 - h / 2, w, h, 'none', 0, { stroke: { color, width } }), (Math.atan2(dy, dx) * 180) / Math.PI)
}

const WINE = '#4E0A1B'
const BISTRO_GOLD = '#D9B45A'
const CREAM = '#F7ECDD'
const WARM = { filter: 'warm' as const }
const goldLine = { frame: 'line' as const, borderColor: BISTRO_GOLD, ...WARM }

const bistro = idea(
  ['party/195.jpg', 'valentines/429.jpg', 'food/999.jpg', 'photo-dump/163.jpg', 'food/75.jpg', 'valentines/1027.jpg', 'city-break/234.jpg'],
  { id: 'romantic-date-bistro', name: 'Table for two', tags: ['romantic', 'stationery'], slots: 7, slides: 4 },
  (g) => ({
    background: gradient(90, [0, '#5E1023'], [1, '#360613']),
    slots: [
      g.slot(0.3, 0.43, 0.5, 0.46, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      g.square(0.78, 0.7, 0.3, { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(1.84, 0.07, 0.38, 0.3, { ...POLAROID, ...WARM }, 4),
      g.slot(2.26, 0.32, 0.58, 0.44, goldLine, -2),
      g.slot(2.7, 0.64, 0.36, 0.26, { ...PRINT, ...WARM }, 5),
      g.slot(3.12, 0.08, 0.46, 0.46, { ...ELLIPSE, ...WARM }),
      g.slot(3.58, 0.3, 0.32, 0.3, { ...PRINT, ...WARM }, 6),
    ],
    underlay: [
      ...Array.from({ length: 40 }, (_, i) => g.shape('rect', i * 0.1, 0, 0.1, 0.035, i % 2 ? WINE : CREAM)),
      ...Array.from({ length: 40 }, (_, i) => circle(g, i * 0.1, 0.022, 0.1, i % 2 ? WINE : CREAM)),
      g.shape('rect', 1.12, 0.1, 0.76, 0.84, CREAM, 0, { cornerRadius: 18 }),
      g.shape('rect', 1.145, 0.12, 0.71, 0.8, 'none', 0, { cornerRadius: 12, stroke: { color: BISTRO_GOLD, width: 3 } }),
      g.shape('rect', 0, 0.968, 4, 0.003, BISTRO_GOLD),
      g.shape('rect', 1.4, 0.285, 0.2, 0.003, BISTRO_GOLD),
    ],
    decorations: [
      g.text('headline', 'Table\nfor two', 0.08, 0.1, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 180, color: CREAM, align: 'left', uppercase: false, lineHeight: 0.95, shadow: null }),
      g.text('caption', 'CE SOIR · 20H30 · TABLE 7', 0.08, 0.385, 0.84, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 26, color: BISTRO_GOLD, align: 'left', letterSpacing: 6 }),
      g.text('caption', 'réservez →', 0.08, 0.905, 0.27, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 26, color: WINE, pill: { color: BISTRO_GOLD, padding: 14 } }),
      g.sticker('fl-1f56f-fe0f', 0.08, 0.56, 0.16, -6),
      g.text('headline', 'Le Menu', 1.16, 0.135, 0.68, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 110, color: WINE, uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'POUR DEUX · CE SOIR', 1.16, 0.235, 0.68, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: '#9C7A2E', letterSpacing: 6 }),
      ...[
        ['ENTRÉE', 'nervous small talk'],
        ['PLAT', 'your fork, in my pasta'],
        ['DESSERT', 'one crème brûlée, two spoons'],
        ['DIGESTIF', 'the long walk home'],
      ].flatMap(([label, dish], i) => [
        g.text('caption', label, 1.16, 0.32 + i * 0.12, 0.68, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: '#9C7A2E', letterSpacing: 6 }),
        g.text('caption', dish, 1.16, 0.352 + i * 0.12, 0.68, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, color: WINE }),
      ]),
      g.text('handwritten', 'prix fixe: one kiss', 1.16, 0.8, 0.68, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 54, color: '#A3122F' }),
      g.text('handwritten', "chef's kiss", 2.28, 0.1, 0.68, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 110, color: BISTRO_GOLD, align: 'left', lineHeight: 1.1 }),
      g.text('caption', '(the food. mostly.)', 2.3, 0.225, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 38, color: CREAM, align: 'left' }),
      g.text('caption', 'stayed till they\nstacked the chairs', 2.08, 0.8, 0.6, { fontFamily: 'Lora', italic: true, fontSize: 40, color: CREAM, align: 'left', lineHeight: 1.25 }),
      g.text('headline', 'Encore?', 3.12, 0.63, 0.84, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 180, color: CREAM, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'YOU PICK THE WINE NEXT TIME', 3.14, 0.8, 0.82, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: BISTRO_GOLD, align: 'left', letterSpacing: 4 }),
      g.sticker('fl-1f339', 2.98, 0.44, 0.15, -24),
      g.sticker('fl-1f377', 3.76, 0.66, 0.15, 10),
      g.sticker('heart', 1.47, 0.865, 0.06, 0, BISTRO_GOLD),
      g.sticker('twinkle', 2.9, 0.14, 0.06, 0, BISTRO_GOLD),
    ],
  }),
)

const STAR = '#FFE7A3'
const MOONLIGHT = '#FFF7E8'
const MIDNIGHT = '#0B1030'
const COOL = { filter: 'cool' as const }
const orb = { ...ELLIPSE, shadow: { color: 'rgba(255,231,163,0.45)', blur: 34, offsetY: 0 }, ...COOL }
const STAR_LINE = 'rgba(255,231,163,0.75)'

const starNodes: [number, number][][] = [
  [[0.62, 0.668], [1.27, 0.34], [1.52, 0.2], [1.8, 0.3], [1.74, 0.632], [1.42, 0.6], [1.27, 0.34]],
  [[1.74, 0.632], [2.12, 0.42], [2.33, 0.624], [2.5, 0.42], [2.71, 0.62], [2.9, 0.4], [3.36, 0.676], [3.62, 0.56], [3.74, 0.5], [3.86, 0.44], [3.75, 0.184]],
  [[3.86, 0.44], [4.16, 0.36], [4.5, 0.58]],
]
const starDots: [number, number, number][] = [
  [1.52, 0.2, 0.07],
  [1.8, 0.3, 0.06],
  [1.42, 0.6, 0.05],
  [2.12, 0.42, 0.06],
  [2.5, 0.42, 0.05],
  [2.9, 0.4, 0.07],
  [3.62, 0.56, 0.06],
  [3.74, 0.5, 0.07],
  [3.86, 0.44, 0.06],
  [4.16, 0.36, 0.06],
]

const stars = idea(
  ['anniversary/1004.jpg', 'hiking/685.jpg', 'new-year/828.jpg', 'party/407.jpg', 'new-year/660.jpg', 'new-year/799.jpg', 'new-year/249.jpg', 'new-year/959.jpg'],
  { id: 'romantic-date-written-in-the-stars', name: 'Written in the stars', tags: ['romantic', 'night-sky'], slots: 8, slides: 5 },
  (g) => {
    const twinkle = (x: number, y: number, s: number) => g.sticker('twinkle', x - s / 2, y - s * 0.4, s, 0, STAR)
    return {
      background: gradient(90, [0, '#060924'], [0.55, '#181456'], [0.85, '#3A1F6E'], [1, '#6B2F78']),
      slots: [
        g.square(0.36, 0.46, 0.52, orb),
        g.square(1.12, 0.22, 0.3, orb),
        g.square(1.6, 0.52, 0.28, orb),
        g.square(2.2, 0.52, 0.26, orb),
        g.square(2.56, 0.5, 0.3, orb),
        g.square(3.14, 0.5, 0.44, orb),
        g.square(3.62, 0.08, 0.26, orb),
        g.square(4.3, 0.42, 0.4, orb),
      ],
      underlay: [
        ...Array.from({ length: 110 }, (_, i) => faded(circle(g, ((i * 0.618034) % 1) * 4.98, ((i * 0.754877) % 1) * 0.8, 0.004 + (i % 3) * 0.003, MOONLIGHT), 0.35 + (i % 4) * 0.15)),
        ...starNodes.flatMap((path) => path.slice(1).map(([x, y], i) => segment(g, path[i][0], path[i][1], x, y, STAR_LINE, 3))),
      ],
      decorations: [
        g.text('headline', 'Written\nin the stars', 0.07, 0.07, 0.9, { fontFamily: 'DM Serif Display', fontSize: 140, color: MOONLIGHT, align: 'left', uppercase: false, lineHeight: 1, shadow: { color: 'rgba(255,231,163,0.35)', blur: 24, offsetX: 0, offsetY: 0 } }),
        g.text('caption', '34.05° N · 11:47 PM · CLEAR', 0.07, 0.31, 0.88, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 24, color: STAR, align: 'left', letterSpacing: 2 }),
        g.text('caption', 'follow the stars →', 0.07, 0.9, 0.4, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 24, color: MIDNIGHT, pill: { color: STAR, padding: 14 } }),
        ...starDots.map(([x, y, s]) => twinkle(x, y, s)),
        g.text('caption', 'THE BIG SPOON', 1.1, 0.78, 0.8, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 28, color: STAR, align: 'left', letterSpacing: 4 }),
        g.text('caption', 'visible every night you\nsteal the blanket', 1.1, 0.83, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 40, color: MOONLIGHT, align: 'left', lineHeight: 1.2 }),
        g.text('caption', 'CASSI-OUR-PEIA', 2.1, 0.1, 0.8, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 28, color: STAR, align: 'left', letterSpacing: 4 }),
        g.text('caption', 'five stars.\nwould stargaze again.', 2.1, 0.15, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, color: MOONLIGHT, align: 'left', lineHeight: 1.2 }),
        g.text('caption', "ORION'S BELT", 3.08, 0.1, 0.5, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 28, color: STAR, align: 'left', letterSpacing: 4 }),
        g.text('caption', 'he borrowed it.\nnever gave it back.', 3.08, 0.15, 0.52, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, color: MOONLIGHT, align: 'left', lineHeight: 1.2 }),
        g.text('headline', 'Make a wish.', 4.06, 0.76, 0.88, { fontFamily: 'DM Serif Display', fontSize: 110, color: MOONLIGHT, uppercase: false, lineHeight: 1, shadow: { color: 'rgba(255,231,163,0.35)', blur: 24, offsetX: 0, offsetY: 0 } }),
        g.text('caption', '(I already did)', 4.06, 0.86, 0.88, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, color: STAR }),
        g.sticker('fl-1f319', 4.66, 0.07, 0.22, -12),
        g.sticker('ph-shooting-star', 0.76, 0.34, 0.14, 0, STAR),
        g.sticker('fl-1f52d', 3.08, 0.84, 0.13, -8),
        faded(g.sticker('sparkle', 0.18, 0.66, 0.06, 0, STAR), 0.8),
        faded(g.sticker('sparkle', 4.18, 0.16, 0.05, 0, STAR), 0.8),
        faded(g.sticker('sparkle', 2.86, 0.84, 0.05, 0, STAR), 0.8),
      ],
    }
  },
)

const NOIR_GOLD = '#D4AF37'
const NOIR_CREAM = '#F3E9D2'
const NOIR = { filter: 'noir' as const }
const noirFrame = { frame: 'line' as const, borderColor: NOIR_GOLD, ...NOIR }

const jazz = idea(
  ['anniversary/1004.jpg', 'concert/1082.jpg', 'concert/39.jpg', 'concert/453.jpg', 'party/351.jpg'],
  { id: 'romantic-date-slow-dance', name: 'Slow dance', tags: ['romantic', 'noir'], slots: 5, slides: 3 },
  (g) => ({
    background: gradient(90, [0, '#0E0C0A'], [1, '#1E1810']),
    slots: [
      g.slot(0.36, 0.53, 0.56, 0.38, noirFrame),
      g.slot(0.74, 0.1, 0.72, 0.26, noirFrame),
      g.square(1.1, 0.62, 0.3, { ...ELLIPSE, ...NOIR }),
      g.slot(1.62, 0.58, 0.54, 0.34, noirFrame),
      g.slot(2.3, 0.08, 0.62, 0.44, noirFrame),
    ],
    underlay: [
      g.shape('rect', 0, 0.025, 3, 0.003, NOIR_GOLD),
      g.shape('rect', 0, 0.036, 3, 0.0015, NOIR_GOLD),
      g.shape('rect', 0, 0.962, 3, 0.0015, NOIR_GOLD),
      g.shape('rect', 0, 0.972, 3, 0.003, NOIR_GOLD),
      ...Array.from({ length: 11 }, (_, i) => {
        const a = ((-165 + i * 15) * Math.PI) / 180
        return segment(g, 1.5, 0.62, 1.5 + (420 * Math.cos(a)) / 1080, 0.62 + (420 * Math.sin(a)) / 1350, 'rgba(212,175,55,0.3)', 2)
      }),
    ],
    decorations: [
      g.text('headline', 'SLOW\nDANCE', 0.07, 0.07, 0.7, { fontFamily: 'Anton', fontSize: 270, color: NOIR_GOLD, align: 'left', lineHeight: 0.9, shadow: null }),
      g.text('handwritten', 'after midnight, with you', 0.07, 0.43, 0.8, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 58, color: NOIR_CREAM, align: 'left' }),
      g.text('caption', 'SIDE B →', 0.07, 0.86, 0.24, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: '#0E0C0A', letterSpacing: 4, pill: { color: NOIR_GOLD, padding: 14 } }),
      g.text('caption', 'TABLE 7 · 11:58 PM', 1.1, 0.4, 0.8, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: NOIR_GOLD, letterSpacing: 6 }),
      g.text('caption', 'the band took requests.\nwe only had one.', 1.1, 0.44, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: NOIR_CREAM, lineHeight: 1.2 }),
      g.text('headline', 'WALK YOU\nHOME?', 2.24, 0.6, 0.72, { fontFamily: 'Anton', fontSize: 170, color: NOIR_GOLD, align: 'left', lineHeight: 0.92, shadow: null }),
      g.text('handwritten', 'the long way, obviously', 2.24, 0.85, 0.72, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 52, color: NOIR_CREAM, align: 'left' }),
      g.sticker('fl-1f3b7', 1.42, 0.74, 0.15, -12),
      g.sticker('music', 1.6, 0.16, 0.1, 8, NOIR_GOLD),
      g.sticker('sparkle', 2.88, 0.56, 0.06, 0, NOIR_GOLD),
      g.sticker('sparkle', 0.86, 0.46, 0.05, 0, NOIR_GOLD),
    ],
  }),
)

const PLUM = '#5A0B3B'
const BUTTER = '#FFE07A'
const PICNIC_CREAM = '#FFF6E6'
const GINGHAM = 'rgba(232,38,79,0.42)'
const picnicShadow = { color: PLUM, blur: 0, offsetX: 6, offsetY: 6 }
const picnicPolaroid = { ...POLAROID, ...WARM }
const picnicPrint = { ...PRINT, ...WARM }

const picnic = idea(
  ['valentines/815.jpg', 'food/1080.jpg', 'anniversary/129.jpg', 'friends/695.jpg', 'summer/777.jpg', 'food/674.jpg', 'summer/778.jpg', 'food/493.jpg', 'valentines/82.jpg', 'summer/643.jpg'],
  { id: 'romantic-date-blanket-statement', name: 'Blanket statement', tags: ['romantic', 'scrapbook'], slots: 10, slides: 6 },
  (g) => ({
    background: gradient(90, [0, '#FF8A3D'], [0.4, '#FF6A6A'], [0.72, '#FF4F8B'], [1, '#FF4F8B']),
    slots: [
      g.slot(0.2, 0.36, 0.58, 0.44, picnicPolaroid, -4),
      g.slot(1.12, 0.1, 0.44, 0.34, picnicPolaroid, -5),
      g.slot(1.1, 0.52, 0.48, 0.34, picnicPrint, 3),
      g.slot(1.72, 0.08, 0.52, 0.34, picnicPolaroid, 4),
      g.slot(2.14, 0.42, 0.42, 0.44, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(2.78, 0.6, 0.4, 0.28, picnicPrint, -4),
      g.slot(3.42, 0.4, 0.46, 0.36, picnicPolaroid, 3),
      g.slot(3.82, 0.06, 0.38, 0.28, picnicPrint, -5),
      g.slot(4.3, 0.36, 0.5, 0.4, picnicPolaroid, -3),
      g.slot(4.78, 0.66, 0.42, 0.28, picnicPrint, 5),
    ],
    underlay: [
      faded(circle(g, 2.45, 0.24, 1.1, BUTTER), 0.25),
      circle(g, 2.6, 0.36, 0.8, BUTTER),
      g.shape('rect', 0, 0.72, 6, 0.28, PICNIC_CREAM),
      ...Array.from({ length: 50 }, (_, i) => g.shape('rect', i * 0.12, 0.72, 0.06, 0.28, GINGHAM)),
      ...Array.from({ length: 3 }, (_, k) => g.shape('rect', 0, 0.72 + k * 0.096, 6, 0.048, GINGHAM)),
      rotate(g.shape('paper', 1.62, 0.48, 0.34, 0.28, PICNIC_CREAM), 3),
    ],
    decorations: [
      g.text('headline', 'BLANKET\nSTATEMENT', 0.07, 0.06, 0.9, { fontFamily: 'Abril Fatface', fontSize: 150, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.text('handwritten', 'golden hour, party of two', 0.07, 0.285, 0.9, { fontFamily: 'Pacifico', fontSize: 44, color: PLUM, align: 'left' }),
      g.text('caption', 'pass the strawberries →', 0.06, 0.905, 0.46, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: BUTTER, pill: { color: PLUM, padding: 14 } }),
      g.tape(0.49, 0.355, -6),
      g.tape(1.34, 0.095, 4),
      g.tape(1.98, 0.07, -3),
      g.tape(3.65, 0.39, -4),
      g.tape(4.55, 0.355, 5),
      rotate(g.text('handwritten', 'the menu:\n- strawberries\n- cheap rosé\n- your playlist\n- zero bug spray', 1.65, 0.535, 0.3, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 40, color: PLUM, align: 'left', lineHeight: 1.1 }), 3),
      g.text('caption', 'the sun clocked\nout at 7:42', 2.3, 0.1, 0.68, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 58, color: PICNIC_CREAM, align: 'left', lineHeight: 1.15, shadow: { color: PLUM, blur: 0, offsetX: 4, offsetY: 4 } }),
      g.text('headline', 'ants:\nuninvited', 3.24, 0.08, 0.56, { fontFamily: 'Abril Fatface', fontSize: 96, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.text('handwritten', 'stayed for the\nstars anyway', 4.26, 0.08, 0.72, { fontFamily: 'Pacifico', fontSize: 62, color: PICNIC_CREAM, align: 'left', lineHeight: 1.25, shadow: { color: PLUM, blur: 0, offsetX: 3, offsetY: 3 } }),
      g.text('headline', 'SAME\nSUNSET,\nSUNDAY?', 5.22, 0.08, 0.74, { fontFamily: 'Abril Fatface', fontSize: 130, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.text('handwritten', 'bring the good blanket', 5.22, 0.38, 0.74, { fontFamily: 'Pacifico', fontSize: 44, color: PLUM, align: 'left' }),
      g.sticker('fl-1f9fa', 0.88, 0.73, 0.22, -6),
      g.sticker('fl-1f353', 0.66, 0.86, 0.1, 12),
      g.sticker('fl-1f352', 2.38, 0.88, 0.1, -8),
      g.sticker('fl-1f950', 3.3, 0.84, 0.13, 10),
      g.sticker('fl-1f377', 4.12, 0.8, 0.12, -8),
      g.sticker('fl-1f37e', 5.56, 0.5, 0.26, -14),
      g.sticker('fl-1f377', 5.24, 0.56, 0.17, -12),
      g.sticker('fl-1f377', 5.38, 0.58, 0.17, 14),
      g.sticker('fl-1f9c0', 5.14, 0.84, 0.12, 6),
      g.sticker('fl-1f353', 5.82, 0.82, 0.11, -10),
      g.sticker('heart', 4.92, 0.22, 0.07, 12, BUTTER),
      g.sticker('twinkle', 4.86, 0.08, 0.06, 0, PICNIC_CREAM),
      g.sticker('twinkle', 4.98, 0.32, 0.05, 0, PICNIC_CREAM),
      g.sticker('scribbles-curved-arrow', 0.5, 0.82, 0.1, -30, PLUM),
    ],
  }),
)

const INK = '#2B1745'
const TANGERINE = '#E8431B'
const FILM_TONE = { filter: 'film' as const }
const abroadPrint = { ...PRINT, ...FILM_TONE }
const abroadKeyline = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...FILM_TONE }
const cityStop = (g: Grid, x: number, y: number, city: string, why: string, where: string, size = 150) => [
  g.text('date', city, x, y, 0.72, { fontSize: size, color: INK, align: 'left', letterSpacing: 4, lineHeight: 1 }),
  g.text('caption', why, x, y + (size + 4) / 1350, 0.72, { fontFamily: 'Lora', italic: true, fontSize: 38, color: INK, align: 'left', lineHeight: 1.2 }),
  g.text('caption', where, x, y + (size + 112) / 1350, 0.72, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 22, color: TANGERINE, align: 'left', letterSpacing: 1 }),
]

const abroad = idea(
  ['city-break/234.jpg', 'photo-dump/163.jpg', 'city-break/545.jpg', 'anniversary/336.jpg', 'city-break/419.jpg', 'city-break/164.jpg', 'vacation/947.jpg', 'vacation/397.jpg', 'city-break/257.jpg', 'vacation/77.jpg', 'new-year/249.jpg', 'vacation/364.jpg'],
  { id: 'romantic-date-us-abroad', name: 'Us, abroad', tags: ['romantic', 'editorial'], slots: 12, slides: 7 },
  (g) => ({
    background: gradient(0, [0, '#E2D3F5'], [0.5, '#F4D5E6'], [1, '#FFD6B5']),
    slots: [
      g.slot(0.3, 0.42, 0.48, 0.46, { ...ARCH, shadow: SOFT_SHADOW, ...FILM_TONE }),
      g.slot(0.8, 0.64, 0.42, 0.28, abroadPrint, -4),
      g.slot(1.3, 0.08, 0.86, 0.36, abroadPrint, 2),
      g.square(1.74, 0.72, 0.24, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FILM_TONE }),
      g.slot(2.22, 0.5, 0.52, 0.4, abroadKeyline),
      g.slot(2.76, 0.66, 0.4, 0.28, abroadPrint, 5),
      g.slot(3.2, 0.1, 0.5, 0.48, { ...ARCH, shadow: SOFT_SHADOW, ...FILM_TONE }),
      g.slot(3.8, 0.08, 0.4, 0.3, abroadPrint, -4),
      g.slot(4.2, 0.46, 0.6, 0.42, abroadKeyline),
      g.slot(4.82, 0.64, 0.38, 0.28, abroadPrint, 4),
      g.slot(5.2, 0.1, 0.56, 0.42, abroadKeyline),
      g.slot(5.8, 0.08, 0.4, 0.28, abroadPrint, -5),
    ],
    underlay: Array.from({ length: 154 }, (_, i) => {
      const t = 0.04 + i * 0.045
      return faded(circle(g, t, 0.56 + 0.07 * Math.sin(t * 2.1), 0.012, TANGERINE), 0.7)
    }),
    decorations: [
      g.text('headline', 'us,\nabroad.', 0.07, 0.05, 0.9, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 200, color: INK, align: 'left', uppercase: false, lineHeight: 0.92, shadow: null }),
      g.text('caption', '7 CITIES · 1 SUITCASE · 0 REGRETS', 0.07, 0.34, 0.9, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 22, color: TANGERINE, align: 'left', letterSpacing: 3 }),
      g.text('caption', 'next stop →', 0.07, 0.9, 0.22, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: '#FFFFFF', pill: { color: TANGERINE, padding: 14 } }),
      g.sticker('ph-airplane-tilt', 0.84, 0.43, 0.1, 10, INK),
      ...cityStop(g, 1.28, 0.48, 'PRAGUE', 'for the bridge at 6 a.m.,\nbefore everyone else', '50.08° N · 14.42° E'),
      ...cityStop(g, 2.22, 0.1, 'LISBON', 'for tram 28 and one\ntoo many pastéis', '38.72° N · 9.14° W'),
      ...cityStop(g, 3.2, 0.62, 'SANTORINI', 'for the sunset you made\nme reshoot 40 times', '36.39° N · 25.46° E', 140),
      ...cityStop(g, 4.24, 0.08, 'MILAN', 'for getting lost\non purpose', '45.46° N · 9.19° E'),
      ...cityStop(g, 5.24, 0.58, 'NEXT?', 'you pick the city,\nI pack the snacks', '??.??° N · ??.??° E'),
      g.text('headline', 'home is\nthe seat\nnext to you', 6.08, 0.42, 0.86, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 120, color: INK, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'WINDOW OR AISLE? YOURS.', 6.08, 0.72, 0.86, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: TANGERINE, align: 'left', letterSpacing: 4 }),
      ...Array.from({ length: 7 }, (_, i) => g.text('caption', `0${i + 1} / 07`, i + 0.76, 0.03, 0.2, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 24, color: INK, align: 'right' })),
      g.sticker('suitcase', 6.66, 0.78, 0.2, 8),
      g.sticker('map-pin', 2.66, 0.4, 0.08, 0, TANGERINE),
      g.sticker('map-pin', 4.58, 0.36, 0.08, 0, TANGERINE),
      g.sticker('fl-1f950', 0.08, 0.56, 0.14, -10),
    ],
  }),
)

const COBALT_NAVY = '#0A1660'
const POPCORN = '#FFD84D'
const CHERRY = '#FF2D55'
const VIVID = { filter: 'vivid' as const }
const popKeyline = { frame: 'keyline' as const, borderColor: POPCORN, shadow: SOFT_SHADOW, ...VIVID }
const whiteCard = { frame: 'card' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...VIVID }
const popShadow = { color: CHERRY, blur: 0, offsetX: 10, offsetY: 10 }

const rainCheck = idea(
  ['photo-dump/797.jpg', 'new-year/579.jpg', 'road-trip/1013.jpg', 'photo-dump/691.jpg', 'holidays/755.jpg', 'valentines/1027.jpg'],
  { id: 'romantic-date-rain-check', name: 'Rain check', tags: ['romantic', 'bold'], slots: 6, slides: 4 },
  (g) => ({
    background: gradient(90, [0, '#2643FF'], [1, '#1428C2']),
    slots: [
      g.slot(0.36, 0.62, 0.56, 0.32, popKeyline, -2),
      g.slot(1.1, 0.06, 0.4, 0.34, { ...popKeyline, borderColor: '#FFFFFF' }),
      g.slot(2.1, 0.08, 0.52, 0.42, whiteCard, 2),
      g.slot(2.72, 0.6, 0.42, 0.3, { ...PRINT, ...VIVID }, 4),
      g.square(3.12, 0.08, 0.3, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(3.5, 0.1, 0.42, 0.34, { ...POLAROID, ...VIVID }, 5),
    ],
    underlay: [
      ...Array.from({ length: 80 }, (_, i) => {
        const x = ((i * 0.618034) % 1) * 4
        const y = ((i * 0.754877) % 1) * 0.92
        return segment(g, x, y, x - 0.015, y + 0.05, 'rgba(255,255,255,0.3)', 3)
      }),
      g.shape('rect', 1.55, 0, 0.9, 1, CHERRY),
      g.shape('rect', 0.7, 0.44, 0.6, 0.14, POPCORN, 0, { cornerRadius: 10 }),
      circle(g, 0.675, 0.49, 0.05, '#2440F6'),
      circle(g, 1.275, 0.49, 0.05, '#2440F6'),
      ...Array.from({ length: 8 }, (_, i) => circle(g, 1.135, 0.452 + i * 0.016, 0.01, COBALT_NAVY)),
    ],
    decorations: [
      g.text('headline', 'RAIN\nCHECK', 0.07, 0.05, 0.9, { fontFamily: 'Anton', fontSize: 290, color: POPCORN, align: 'left', lineHeight: 0.88, shadow: popShadow }),
      g.text('caption', 'plans: cancelled.\ndate: upgraded.', 0.07, 0.455, 0.6, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 36, color: '#FFFFFF', align: 'left', lineHeight: 1.25 }),
      g.text('headline', 'ADMIT TWO', 0.75, 0.455, 0.38, { fontFamily: 'Anton', fontSize: 58, color: COBALT_NAVY, align: 'left', lineHeight: 1, shadow: null }),
      g.text('caption', 'No. 0214 · 7:40 PM', 0.75, 0.52, 0.38, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 22, color: COBALT_NAVY, align: 'left' }),
      g.sticker('heart', 1.165, 0.475, 0.08, -10, CHERRY),
      g.text('caption', 'now showing →', 0.07, 0.88, 0.27, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: COBALT_NAVY, pill: { color: POPCORN, padding: 14 } }),
      g.sticker('fl-2614', 0.08, 0.63, 0.2, -10),
      g.text('headline', 'ROW F,\nSEATS 7 & 8', 1.08, 0.62, 0.46, { fontFamily: 'Anton', fontSize: 88, color: POPCORN, align: 'left', lineHeight: 1, shadow: null }),
      g.text('caption', 'armrest: shared', 1.08, 0.8, 0.34, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 28, color: '#FFFFFF', pill: { color: COBALT_NAVY, padding: 14 } }),
      g.sticker('fl-1f3ac', 1.66, 0.12, 0.18, -8),
      g.sticker('fl-1f37f', 1.62, 0.56, 0.34, 8),
      g.text('headline', 'SPOILER:', 2.08, 0.54, 0.6, { fontFamily: 'Anton', fontSize: 72, color: POPCORN, align: 'left', lineHeight: 1, shadow: null }),
      g.text('caption', 'we held hands\nat the scary part', 2.08, 0.61, 0.6, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 42, color: '#FFFFFF', align: 'left', lineHeight: 1.2 }),
      g.sticker('fl-1f327-fe0f', 2.7, 0.14, 0.18, 6),
      g.text('headline', 'ROLL\nCREDITS', 3.18, 0.46, 0.8, { fontFamily: 'Anton', fontSize: 190, color: POPCORN, align: 'left', lineHeight: 0.88, shadow: popShadow }),
      g.text('caption', 'starring: you & me\ndirected by: the weather', 3.18, 0.74, 0.76, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 30, color: '#FFFFFF', align: 'left', lineHeight: 1.3 }),
      g.sticker('fl-1f37f', 3.74, 0.82, 0.16, 10),
    ],
  }),
)

export const IDEAS: Idea[] = [bistro, stars, jazz, picnic, abroad, rainCheck]
