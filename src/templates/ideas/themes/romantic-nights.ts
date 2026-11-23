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
      g.slot(0.05, 0.38, 0.64, 0.58, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      g.square(0.68, 0.6, 0.44, { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(1.2, 0.63, 0.62, 0.32, { ...POLAROID, ...WARM }, 4),
      g.slot(1.94, 0.36, 0.9, 0.56, goldLine, -2),
      g.slot(2.62, 0.04, 0.48, 0.38, { ...PRINT, ...WARM }, 5),
      g.slot(3.14, 0.06, 0.56, 0.52, { ...ELLIPSE, ...WARM }),
      g.slot(3.62, 0.5, 0.36, 0.42, { ...PRINT, ...WARM }, 6),
    ],
    underlay: [
      ...Array.from({ length: 40 }, (_, i) => g.shape('rect', i * 0.1, 0, 0.1, 0.035, i % 2 ? WINE : CREAM)),
      ...Array.from({ length: 40 }, (_, i) => circle(g, i * 0.1, 0.022, 0.1, i % 2 ? WINE : CREAM)),
      g.shape('rect', 1.16, 0.1, 0.68, 0.5, CREAM, 0, { cornerRadius: 18 }),
      g.shape('rect', 1.185, 0.12, 0.63, 0.46, 'none', 0, { cornerRadius: 12, stroke: { color: BISTRO_GOLD, width: 3 } }),
      g.shape('rect', 0, 0.968, 4, 0.003, BISTRO_GOLD),
      g.shape('rect', 1.4, 0.235, 0.2, 0.003, BISTRO_GOLD),
    ],
    decorations: [
      g.text('headline', 'Table\nfor two', 0.08, 0.08, 0.86, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 180, color: CREAM, align: 'left', uppercase: false, lineHeight: 0.95, shadow: null }),
      g.text('caption', 'réservez →', 0.1, 0.9, 0.27, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 26, color: WINE, pill: { color: BISTRO_GOLD, padding: 14 } }),
      g.sticker('fl-1f56f-fe0f', 0.6, 0.37, 0.12, -6),
      g.text('headline', 'Le Menu', 1.16, 0.13, 0.68, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 110, color: WINE, uppercase: false, lineHeight: 1, shadow: null }),
      g.text('caption', 'nervous small talk\nyour fork, in my pasta\none crème brûlée, two spoons\nthe long walk home\nprix fixe: one kiss', 1.16, 0.26, 0.68, { fontFamily: 'Playfair Display', italic: true, fontSize: 40, color: WINE, lineHeight: 1.55 }),
      g.sticker('heart', 1.47, 0.525, 0.06, 0, BISTRO_GOLD),
      g.text('handwritten', "chef's kiss", 1.98, 0.12, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 110, color: BISTRO_GOLD, align: 'left', lineHeight: 1.1 }),
      g.text('headline', 'Encore?', 3.08, 0.66, 0.54, { fontFamily: 'Playfair Display', italic: true, fontWeight: 400, fontSize: 160, color: CREAM, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('fl-1f339', 2.84, 0.44, 0.13, -24),
      g.sticker('fl-1f377', 3.4, 0.82, 0.13, 10),
    ],
  }),
)

const STAR = '#FFE7A3'
const MOONLIGHT = '#FFF7E8'
const MIDNIGHT = '#0B1030'
const COOL = { filter: 'cool' as const }
const orb = { ...ELLIPSE, shadow: { color: 'rgba(255,231,163,0.45)', blur: 34, offsetY: 0 }, ...COOL }
const STAR_LINE = 'rgba(255,231,163,0.75)'

const stars = idea(
  ['anniversary/1004.jpg', 'hiking/685.jpg', 'party/407.jpg', 'new-year/660.jpg', 'new-year/799.jpg', 'new-year/249.jpg', 'new-year/959.jpg'],
  { id: 'romantic-date-written-in-the-stars', name: 'Written in the stars', tags: ['romantic', 'night-sky'], slots: 7, slides: 5 },
  (g) => {
    const orbs: [number, number, number][] = [
      [0.04, 0.31, 0.8],
      [0.82, 0.04, 0.68],
      [1.46, 0.42, 0.68],
      [2.1, 0.04, 0.68],
      [2.74, 0.42, 0.68],
      [3.4, 0.04, 0.68],
      [4.2, 0.16, 0.68],
    ]
    const centres = orbs.map(([x, y, s]) => [x + s / 2, y + (s * 0.4 * 1080) / 1350] as const)
    const note = { fontFamily: 'Playfair Display', italic: true, fontSize: 42, color: MOONLIGHT, align: 'left' as const, lineHeight: 1.2 }
    return {
      background: gradient(90, [0, '#060924'], [0.55, '#181456'], [0.85, '#3A1F6E'], [1, '#6B2F78']),
      slots: orbs.map(([x, y, s]) => g.square(x, y, s, orb)),
      underlay: [
        ...Array.from({ length: 110 }, (_, i) => faded(circle(g, ((i * 0.618034) % 1) * 4.98, ((i * 0.754877) % 1) * 0.8, 0.004 + (i % 3) * 0.003, MOONLIGHT), 0.35 + (i % 4) * 0.15)),
        ...centres.slice(1).map(([x, y], i) => segment(g, centres[i][0], centres[i][1], x, y, STAR_LINE, 3)),
      ],
      decorations: [
        g.text('headline', 'Written\nin the stars', 0.07, 0.07, 0.9, { fontFamily: 'DM Serif Display', fontSize: 140, color: MOONLIGHT, align: 'left', uppercase: false, lineHeight: 1, shadow: { color: 'rgba(255,231,163,0.35)', blur: 24, offsetX: 0, offsetY: 0 } }),
        g.text('caption', 'follow the stars →', 0.64, 0.9, 0.3, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 24, color: MIDNIGHT, pill: { color: STAR, padding: 14 } }),
        g.text('caption', 'The Big Spoon:\nvisible every night\nyou steal the blanket', 1.04, 0.66, 0.4, note),
        g.text('caption', "Orion's belt:\nhe borrowed it.\nnever gave it back.", 2.2, 0.66, 0.5, note),
        g.text('headline', 'Make a wish.', 4.06, 0.76, 0.88, { fontFamily: 'DM Serif Display', fontSize: 110, color: MOONLIGHT, uppercase: false, lineHeight: 1, shadow: { color: 'rgba(255,231,163,0.35)', blur: 24, offsetX: 0, offsetY: 0 } }),
        g.text('caption', '(I already did)', 4.06, 0.86, 0.88, { fontFamily: 'Playfair Display', italic: true, fontSize: 44, color: STAR }),
        g.sticker('fl-1f319', 4.78, 0.02, 0.16, -12),
        g.sticker('ph-shooting-star', 0.88, 0.62, 0.12, 0, STAR),
        g.sticker('fl-1f52d', 3.5, 0.8, 0.13, -8),
        faded(g.sticker('sparkle', 1.9, 0.12, 0.05, 0, STAR), 0.8),
        faded(g.sticker('sparkle', 2.6, 0.88, 0.05, 0, STAR), 0.8),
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
      g.slot(0.06, 0.44, 0.88, 0.46, noirFrame),
      g.slot(0.74, 0.06, 0.86, 0.34, noirFrame),
      g.square(1.08, 0.58, 0.44, { ...ELLIPSE, ...NOIR }),
      g.slot(1.56, 0.56, 0.56, 0.38, noirFrame),
      g.slot(2.06, 0.05, 0.9, 0.56, noirFrame),
    ],
    underlay: [
      g.shape('rect', 0, 0.025, 3, 0.003, NOIR_GOLD),
      g.shape('rect', 0, 0.036, 3, 0.0015, NOIR_GOLD),
      g.shape('rect', 0, 0.962, 3, 0.0015, NOIR_GOLD),
      g.shape('rect', 0, 0.972, 3, 0.003, NOIR_GOLD),
      ...Array.from({ length: 11 }, (_, i) => {
        const a = ((-165 + i * 15) * Math.PI) / 180
        return segment(g, 1.3, 0.756, 1.3 + (420 * Math.cos(a)) / 1080, 0.756 + (420 * Math.sin(a)) / 1350, 'rgba(212,175,55,0.3)', 2)
      }),
    ],
    decorations: [
      g.text('headline', 'SLOW\nDANCE', 0.07, 0.06, 0.7, { fontFamily: 'Anton', fontSize: 220, color: NOIR_GOLD, align: 'left', lineHeight: 0.9, shadow: null }),
      g.text('handwritten', 'after midnight, with you', 0.07, 0.36, 0.66, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 58, color: NOIR_CREAM, align: 'left' }),
      g.text('caption', 'SIDE B →', 0.07, 0.912, 0.24, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: '#0E0C0A', letterSpacing: 4, pill: { color: NOIR_GOLD, padding: 14 } }),
      g.text('caption', 'the band took requests.\nwe only had one.', 1.08, 0.43, 0.8, { fontFamily: 'Playfair Display', italic: true, fontSize: 52, color: NOIR_CREAM, lineHeight: 1.2 }),
      g.text('headline', 'WALK YOU\nHOME?', 2.22, 0.64, 0.72, { fontFamily: 'Anton', fontSize: 170, color: NOIR_GOLD, align: 'left', lineHeight: 0.92, shadow: null }),
      g.text('handwritten', 'the long way, obviously', 2.22, 0.88, 0.72, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 52, color: NOIR_CREAM, align: 'left' }),
      g.sticker('fl-1f3b7', 1.44, 0.8, 0.13, -12),
      g.sticker('music', 1.64, 0.1, 0.1, 8, NOIR_GOLD),
      g.sticker('sparkle', 2.98, 0.6, 0.06, 0, NOIR_GOLD),
      g.sticker('sparkle', 0.98, 0.43, 0.05, 0, NOIR_GOLD),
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
  ['valentines/815.jpg', 'friends/695.jpg', 'anniversary/129.jpg', 'summer/777.jpg', 'food/674.jpg', 'summer/778.jpg', 'food/493.jpg', 'summer/643.jpg'],
  { id: 'romantic-date-blanket-statement', name: 'Blanket statement', tags: ['romantic', 'scrapbook'], slots: 8, slides: 6 },
  (g) => ({
    background: gradient(90, [0, '#FF8A3D'], [0.4, '#FF6A6A'], [0.72, '#FF4F8B'], [1, '#FF4F8B']),
    slots: [
      g.slot(0.06, 0.3, 0.84, 0.6, picnicPolaroid, -4),
      g.slot(0.96, 0.05, 0.84, 0.46, picnicPolaroid, -4),
      g.slot(1.06, 0.54, 0.74, 0.42, picnicPrint, 3),
      g.slot(2.2, 0.28, 0.6, 0.62, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      g.slot(2.84, 0.54, 0.6, 0.38, picnicPrint, -4),
      g.slot(3.48, 0.34, 0.76, 0.48, picnicPolaroid, 3),
      g.slot(4.3, 0.04, 0.72, 0.44, picnicPolaroid, -5),
      g.slot(4.9, 0.52, 0.86, 0.42, picnicPrint, 3),
    ],
    underlay: [
      faded(circle(g, 2.45, 0.24, 1.1, BUTTER), 0.25),
      circle(g, 2.6, 0.36, 0.8, BUTTER),
      g.shape('rect', 0, 0.72, 6, 0.28, PICNIC_CREAM),
      ...Array.from({ length: 50 }, (_, i) => g.shape('rect', i * 0.12, 0.72, 0.06, 0.28, GINGHAM)),
      ...Array.from({ length: 3 }, (_, k) => g.shape('rect', 0, 0.72 + k * 0.096, 6, 0.048, GINGHAM)),
      rotate(g.shape('paper', 1.82, 0.5, 0.36, 0.3, PICNIC_CREAM), 3),
    ],
    decorations: [
      g.text('headline', 'BLANKET\nSTATEMENT', 0.07, 0.06, 0.9, { fontFamily: 'Abril Fatface', fontSize: 150, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.text('caption', 'pass the strawberries →', 0.06, 0.905, 0.46, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: BUTTER, pill: { color: PLUM, padding: 14 } }),
      g.tape(0.48, 0.285, -6),
      g.tape(1.38, 0.04, 4),
      g.tape(3.86, 0.33, -4),
      g.tape(4.66, 0.03, 5),
      rotate(g.text('handwritten', 'the menu:\n- strawberries\n- cheap rosé\n- your playlist\n- zero bug spray', 1.85, 0.535, 0.3, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 40, color: PLUM, align: 'left', lineHeight: 1.1 }), 3),
      g.text('caption', 'the sun clocked\nout at 7:42', 2.24, 0.08, 0.68, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 58, color: PICNIC_CREAM, align: 'left', lineHeight: 1.15, shadow: { color: PLUM, blur: 0, offsetX: 4, offsetY: 4 } }),
      g.text('headline', 'ants:\nuninvited', 3.24, 0.08, 0.56, { fontFamily: 'Abril Fatface', fontSize: 96, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.text('headline', 'SAME\nSUNSET,\nSUNDAY?', 5.24, 0.08, 0.74, { fontFamily: 'Abril Fatface', fontSize: 130, color: PICNIC_CREAM, align: 'left', lineHeight: 0.95, shadow: picnicShadow }),
      g.sticker('fl-1f9fa', 0.84, 0.73, 0.22, -6),
      g.sticker('fl-1f353', 0.6, 0.9, 0.1, 12),
      g.sticker('fl-1f352', 2.04, 0.86, 0.1, -8),
      g.sticker('fl-1f377', 4.3, 0.84, 0.12, -8),
      g.sticker('fl-1f37e', 5.74, 0.36, 0.24, -14),
      g.sticker('fl-1f9c0', 5.82, 0.84, 0.12, 6),
    ],
  }),
)

const INK = '#2B1745'
const TANGERINE = '#E8431B'
const FILM_TONE = { filter: 'film' as const }
const abroadPrint = { ...PRINT, ...FILM_TONE }
const abroadKeyline = { frame: 'keyline' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, ...FILM_TONE }
const stop = (g: Grid, text: string, x: number, y: number, w: number) =>
  g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 42, color: INK, align: 'left', lineHeight: 1.2 })

const abroad = idea(
  ['city-break/234.jpg', 'city-break/545.jpg', 'city-break/419.jpg', 'city-break/164.jpg', 'vacation/947.jpg', 'vacation/397.jpg', 'city-break/257.jpg', 'new-year/249.jpg', 'vacation/364.jpg'],
  { id: 'romantic-date-us-abroad', name: 'Us, abroad', tags: ['romantic', 'editorial'], slots: 9, slides: 7 },
  (g) => ({
    background: gradient(0, [0, '#E2D3F5'], [0.5, '#F4D5E6'], [1, '#FFD6B5']),
    slots: [
      g.slot(0.07, 0.38, 0.64, 0.58, { ...ARCH, shadow: SOFT_SHADOW, ...FILM_TONE }),
      g.slot(0.76, 0.05, 0.94, 0.46, abroadPrint, 2),
      g.slot(1.5, 0.54, 0.72, 0.42, abroadKeyline),
      g.slot(2.26, 0.05, 0.7, 0.46, abroadPrint, -3),
      g.slot(2.76, 0.42, 0.58, 0.54, { ...ARCH, shadow: SOFT_SHADOW, ...FILM_TONE }),
      g.slot(3.46, 0.05, 0.9, 0.48, abroadKeyline),
      g.slot(3.42, 0.58, 0.6, 0.38, abroadPrint, 4),
      g.slot(4.56, 0.5, 0.92, 0.44, abroadKeyline),
      g.slot(5.54, 0.05, 0.9, 0.56, abroadPrint, -3),
    ],
    underlay: Array.from({ length: 154 }, (_, i) => {
      const t = 0.04 + i * 0.045
      return faded(circle(g, t, 0.56 + 0.07 * Math.sin(t * 2.1), 0.012, TANGERINE), 0.7)
    }),
    decorations: [
      g.text('headline', 'us,\nabroad.', 0.07, 0.05, 0.9, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 200, color: INK, align: 'left', uppercase: false, lineHeight: 0.92, shadow: null }),
      g.text('caption', 'next stop →', 0.72, 0.9, 0.22, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, color: '#FFFFFF', pill: { color: TANGERINE, padding: 14 } }),
      g.sticker('ph-airplane-tilt', 0.76, 0.56, 0.1, 10, INK),
      stop(g, 'Lisbon —\nfor tram 28 and one\ntoo many pastéis', 1.06, 0.56, 0.42),
      stop(g, 'Santorini —\nfor the sunset you made\nme reshoot 40 times', 2.26, 0.6, 0.48),
      stop(g, 'Next? —\nyou pick the city,\nI pack the snacks', 4.44, 0.08, 0.5),
      g.text('headline', 'home is\nthe seat\nnext to you', 6.08, 0.64, 0.86, { fontFamily: 'Lora', italic: true, fontWeight: 700, fontSize: 120, color: INK, align: 'left', uppercase: false, lineHeight: 1, shadow: null }),
      g.sticker('suitcase', 6.7, 0.8, 0.2, 8),
      g.sticker('map-pin', 2.5, 0.52, 0.08, 0, TANGERINE),
      g.sticker('map-pin', 4.4, 0.36, 0.08, 0, TANGERINE),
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
      g.slot(0.06, 0.58, 0.88, 0.37, popKeyline, -2),
      g.slot(0.8, 0.05, 0.62, 0.35, { ...popKeyline, borderColor: '#FFFFFF' }),
      g.slot(1.58, 0.08, 0.9, 0.56, whiteCard, 2),
      g.slot(2.54, 0.54, 0.64, 0.4, { ...PRINT, ...VIVID }, 4),
      g.square(2.54, 0.04, 0.54, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      g.slot(3.34, 0.42, 0.6, 0.52, { ...POLAROID, ...VIVID }, 5),
    ],
    underlay: [
      ...Array.from({ length: 80 }, (_, i) => {
        const x = ((i * 0.618034) % 1) * 4
        const y = ((i * 0.754877) % 1) * 0.92
        return segment(g, x, y, x - 0.015, y + 0.05, 'rgba(255,255,255,0.3)', 3)
      }),
      g.shape('rect', 1.55, 0, 0.9, 1, CHERRY),
      g.shape('rect', 0.7, 0.42, 0.6, 0.14, POPCORN, 0, { cornerRadius: 10 }),
      circle(g, 0.675, 0.47, 0.05, '#2440F6'),
      circle(g, 1.275, 0.47, 0.05, '#2440F6'),
      ...Array.from({ length: 8 }, (_, i) => circle(g, 1.135, 0.432 + i * 0.016, 0.01, COBALT_NAVY)),
    ],
    decorations: [
      g.text('headline', 'RAIN\nCHECK', 0.07, 0.05, 0.9, { fontFamily: 'Anton', fontSize: 290, color: POPCORN, align: 'left', lineHeight: 0.88, shadow: popShadow }),
      g.text('caption', 'plans: cancelled.\ndate: upgraded.', 0.07, 0.455, 0.6, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 36, color: '#FFFFFF', align: 'left', lineHeight: 1.25 }),
      g.sticker('heart', 0.88, 0.445, 0.09, -10, CHERRY),
      g.text('caption', 'now showing →', 0.1, 0.9, 0.27, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 26, color: COBALT_NAVY, pill: { color: POPCORN, padding: 14 } }),
      g.sticker('fl-2614', 0.48, 0.47, 0.12, -10),
      g.sticker('fl-1f37f', 1.06, 0.62, 0.3, 8),
      g.text('caption', 'spoiler:\nwe held hands\nat the scary part', 1.62, 0.7, 0.6, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 42, color: '#FFFFFF', align: 'left', lineHeight: 1.2 }),
      g.sticker('fl-1f3ac', 2.3, 0.68, 0.16, -8),
      g.text('headline', 'ROLL\nCREDITS', 3.22, 0.06, 0.76, { fontFamily: 'Anton', fontSize: 190, color: POPCORN, align: 'left', lineHeight: 0.88, shadow: popShadow }),
      g.text('caption', 'starring: you & me\ndirected by: the weather', 3.22, 0.32, 0.76, { fontFamily: 'Poppins', fontWeight: 700, fontSize: 30, color: '#FFFFFF', align: 'left', lineHeight: 1.3 }),
      g.sticker('fl-1f327-fe0f', 3.78, 0.1, 0.16, 6),
    ],
  }),
)

export const IDEAS: Idea[] = [bistro, stars, jazz, picnic, abroad, rainCheck]
