import { readingOrder } from '../../../model/geometry'
import { ARCH, blob, designed, ELLIPSE, gradient, HEART, keyline, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (photos: string[], t: DesignedTemplate): Idea => {
  const slots = t.build(t.slides, 'portrait').slots
  return { ...t, occasion: 'holidays', samples: readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i }))).map((s) => photos[s.i]) }
}

const candyCane = idea(
  ['holidays/726.jpg', 'holidays/755.jpg', 'holidays/669.jpg', 'holidays/423.jpg', 'holidays/559.jpg', 'holidays/891.jpg', 'holidays/971.jpg'],
  designed({ id: 'holidays-candy-cane', name: 'Candy cane', tags: ['holidays', 'bold'], slots: 7, slides: 5 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const bauble = { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }
    const card = { ...round(28), shadow: SOFT_SHADOW, ...WARM }
    const string = (cx: number, top: number) => g.shape('rect', cx - 0.003, 0, 0.006, top + 0.01, '#FFD166')
    const cap = (cx: number, top: number) => g.shape('rect', cx - 0.035, top - 0.016, 0.07, 0.03, '#FFD166', 0, { cornerRadius: 6 })
    return {
      background: gradient(0, [0, '#E4002B'], [0.32, '#E4002B'], [0.32, '#FF7AB6'], [0.68, '#FF7AB6'], [0.68, '#0F5132'], [1, '#0F5132']),
      slots: [
        g.slot(0.06, 0.27, 0.8, 0.66, card, -2),
        g.square(0.86, 0.06, 0.54, bauble),
        g.slot(1.12, 0.54, 0.98, 0.38, card, 3),
        g.square(1.76, 0.05, 0.6, bauble),
        g.slot(2.44, 0.5, 1.0, 0.42, card, -3),
        g.slot(3.4, 0.06, 0.86, 0.42, card, 3),
        g.slot(4.3, 0.5, 0.64, 0.42, card, -3),
      ],
      underlay: [
        string(1.13, 0.06),
        string(2.06, 0.05),
        g.shape('rect', 0, 0.95, 5, 0.05, '#FFF5E1'),
        ...Array.from({ length: 84 }, (_, i) => g.shape('rect', 0.01 + i * 0.06, 0.95, 0.022, 0.05, '#E4002B', 28)),
      ],
      decorations: [
        cap(1.13, 0.06),
        cap(2.06, 0.05),
        g.text('headline', 'MERRY\nEVERYTHING', 0.07, 0.04, 0.86, { fontFamily: 'Abril Fatface', fontSize: 128, color: '#FFF5E1', lineHeight: 1.0, align: 'left', shadow: { color: 'rgba(90,0,12,0.4)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'SWIPE →', 0.66, 0.86, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#E4002B', pill: { color: '#FFF5E1', padding: 14 } }),
        g.text('caption', 'matching pyjamas:\nmandatory', 1.41, 0.28, 0.34, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: '#FFF5E1', pill: { color: '#0F5132', padding: 16 } }),
        g.text('handwritten', 'the tree leans.\nwe love it.', 2.42, 0.12, 0.62, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#0F5132', align: 'left' }),
        g.text('headline', 'SEE YOU\nIN 2027', 4.36, 0.08, 0.6, { fontFamily: 'Abril Fatface', fontSize: 128, color: '#FFF5E1', lineHeight: 1.0, align: 'left', shadow: { color: 'rgba(0,30,15,0.45)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'love, the Hendersons', 4.36, 0.29, 0.62, { fontFamily: 'Dancing Script', fontSize: 56, fontWeight: 700, color: '#FFD166', align: 'left' }),
        g.sticker('fl-1f381', 4.74, 0.74, 0.22, 8),
        g.sticker('fl-1f384', 2.84, 0.3, 0.17, -6),
        g.sticker('fl-2744-fe0f', 3.62, 0.62, 0.1, 10),
        g.sticker('twinkle', 0.92, 0.62, 0.06, 0, '#FFD166'),
        g.sticker('sparkle', 3.9, 0.78, 0.08, 0, '#FFD166'),
      ],
    }
  }),
)

const silentNight = idea(
  ['holidays/669.jpg', 'holidays/232.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'holidays/423.jpg'],
  designed({ id: 'holidays-silent-night', name: 'Silent night', tags: ['holidays', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const gold = '#E9D8A6'
    return {
      background: texture('bokeh', ['#0B1D3A', '#16295A', '#E9C46A', '#5C7AEA'], 12),
      slots: [
        g.slot(0.07, 0.32, 0.86, 0.62, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
        g.slot(0.9, 0.05, 1.02, 0.48, { ...keyline(gold), shadow: SOFT_SHADOW, ...WARM }),
        g.slot(1.5, 0.56, 0.96, 0.38, { ...keyline(gold), shadow: SOFT_SHADOW, ...WARM }),
        g.slot(2.3, 0.06, 0.96, 0.44, { ...keyline(gold), shadow: SOFT_SHADOW, filter: 'noir' }),
        g.slot(2.98, 0.38, 0.74, 0.52, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      ],
      underlay: [g.shape('rect', 2.5, 0.72, 0.44, 0.003, gold)],
      decorations: [
        g.text('headline', "Season's\nGreetings", 0.08, 0.05, 0.84, { fontFamily: 'DM Serif Display', fontSize: 128, color: gold, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', '2 0 2 6', 0.2, 0.255, 0.6, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#F8F9FA', letterSpacing: 14 }),
        g.text('caption', 'swipe →', 0.72, 0.9, 0.22, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#0B1D3A', pill: { color: gold, padding: 14 } }),
        g.text('handwritten', 'home is wherever\nthe cocoa is', 1.04, 0.6, 0.44, { fontFamily: 'Dancing Script', fontSize: 62, fontWeight: 700, color: '#F8F9FA', align: 'left' }),
        g.text('headline', 'Peace, love\n& leftovers', 3.3, 0.08, 0.66, { fontFamily: 'DM Serif Display', fontSize: 96, color: gold, uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('caption', 'WITH LOVE, THE OKAFORS', 2.95, 0.93, 0.8, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#F8F9FA', letterSpacing: 8 }),
        g.sticker('ph-star-four', 2.67, 0.68, 0.08, 0, gold),
        g.sticker('sparkle', 1.95, 0.07, 0.09, 0, gold),
        g.sticker('twinkle', 2.14, 0.52, 0.05, 0, '#F8F9FA'),
        g.sticker('ph-snowflake', 3.8, 0.34, 0.09, 12, '#5C7AEA'),
        g.sticker('twinkle', 3.84, 0.86, 0.04, 0, gold),
      ],
    }
  }),
)

const adventDoors = idea(
  ['holidays/726.jpg', 'holidays/755.jpg', 'holidays/891.jpg', 'holidays/559.jpg', 'holidays/423.jpg', 'food/999.jpg', 'holidays/232.jpg', 'holidays/730.jpg', 'holidays/669.jpg'],
  designed({ id: 'holidays-advent-doors', name: 'Advent doors', tags: ['holidays', 'scrapbook'], slots: 9, slides: 6 }, (g) => {
    const VINTAGE = { filter: 'vintage' as const }
    const print = { ...PRINT, ...VINTAGE }
    const polaroid = { ...POLAROID, ...VINTAGE }
    const berry = '#C1121F'
    const holly = '#2D6A4F'
    const cream = '#FDF0D5'
    const door = (n: string, x: number, y: number, fill: string) => [
      circle(g, x, y, 0.11, fill),
      g.text('caption', n, x, y + 0.024, 0.11, { fontFamily: 'Space Mono', fontSize: 40, fontWeight: 700, color: cream }),
    ]
    const instant = { frame: 'instant' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...VINTAGE }
    return {
      background: texture('kraft', ['#C89B6D', '#B5834F', '#6B4423'], 5),
      slots: [
        g.slot(0.08, 0.32, 0.84, 0.6, instant, -3),
        g.slot(0.9, 0.06, 0.66, 0.44, polaroid, 5),
        g.slot(1.66, 0.08, 0.66, 0.36, print, -3),
        g.slot(1.22, 0.52, 0.96, 0.4, print, -4),
        g.slot(2.5, 0.06, 0.92, 0.44, print, 3),
        g.slot(2.3, 0.58, 0.62, 0.36, polaroid, 5),
        g.slot(3.3, 0.52, 0.96, 0.4, print, -3),
        g.slot(4.4, 0.06, 0.9, 0.44, polaroid, 4),
        g.slot(5.36, 0.06, 0.58, 0.5, instant, 3),
      ],
      underlay: [
        rotate(g.shape('paper', 0.05, 0.035, 0.9, 0.25, cream), -2),
        rotate(g.shape('paper', 0.86, 0.03, 0.74, 0.5, '#FFC8DD'), 2),
        rotate(g.shape('paper', 2.44, 0.025, 1.04, 0.52, holly), -2),
        rotate(g.shape('paper', 3.24, 0.48, 1.08, 0.49, berry), 2),
        rotate(g.shape('paper', 4.42, 0.54, 0.48, 0.38, '#FFFDF7'), 3),
        rotate(g.shape('paper', 5.1, 0.62, 0.84, 0.3, cream), 2),
      ],
      decorations: [
        rotate(g.text('handwritten', 'Holiday\nHighlights', 0.08, 0.055, 0.84, { fontFamily: 'Pacifico', fontSize: 88, color: berry, lineHeight: 1.1 }), -2),
        ...door('01', 0.03, 0.29, holly),
        g.text('caption', 'SWIPE →', 0.66, 0.9, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cream, pill: { color: berry, padding: 14 } }),
        ...door('07', 1.47, 0.02, berry),
        ...door('12', 2.44, 0.0, berry),
        ...door('18', 4.18, 0.47, holly),
        g.tape(1.24, 0.5, -8),
        g.sticker('washi-plaid-forest', 1.9, -0.01, 0.16, -4),
        g.sticker('fl-1f384', 3.6, 0.12, 0.22, 6),
        rotate(g.text('caption', 'COOKIE AUDIT\n- - - - - - -\nbaked .... 36\neaten .... 37\n- - - - - - -\nNO REGRETS', 4.46, 0.575, 0.4, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#3B2A1A', lineHeight: 1.5 }), 3),
        g.sticker('fl-1f36a', 4.76, 0.8, 0.13, 12),
        g.sticker('washi-gingham-red', 4.76, 0.0, 0.16, 6),
        g.sticker('fl-2603-fe0f', 4.94, 0.7, 0.18, -8),
        rotate(g.text('handwritten', 'Merry\n& bright!', 5.14, 0.66, 0.78, { fontFamily: 'Pacifico', fontSize: 80, color: berry, lineHeight: 1.1 }), 2),
        ...door('24', 5.82, 0.5, berry),
        g.sticker('sparkles', 0.84, 0.56, 0.1, 0),
      ],
    }
  }),
)

const cosyQuarterly = idea(
  ['holidays/726.jpg', 'holidays/755.jpg', 'food/999.jpg', 'holidays/730.jpg', 'holidays/423.jpg'],
  designed({ id: 'holidays-cosy-quarterly', name: 'Cosy quarterly', tags: ['holidays', 'magazine'], slots: 5, slides: 3 }, (g) => {
    const FILM = { filter: 'film' as const }
    const forest = '#14352A'
    const cream = '#F4EBDC'
    const tomato = '#E63B2E'
    const mustard = '#F2B134'
    return {
      background: gradient(0, [0, forest], [0.45, forest], [0.45, cream], [1, cream]),
      slots: [
        g.slot(0.06, 0.3, 0.84, 0.64, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(0.9, 0.06, 0.6, 0.42, { ...keyline(cream), shadow: SOFT_SHADOW, ...FILM }, 3),
        g.slot(1.54, 0.22, 0.62, 0.3, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(1.12, 0.56, 1.12, 0.38, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(2.32, 0.06, 0.62, 0.56, { shadow: SOFT_SHADOW, ...FILM }),
      ],
      underlay: [g.shape('rect', 2.68, 0.84, 0.26, 0.07, '#ffffff'), ...Array.from({ length: 14 }, (_, i) => g.shape('rect', 2.7 + i * 0.016, 0.85, i % 3 ? 0.006 : 0.011, 0.045, '#111111'))],
      decorations: [
        g.text('headline', 'COSY', 0.06, 0.0, 0.84, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 330, color: cream, align: 'left', lineHeight: 0.95, shadow: null }),
        g.text('caption', 'THE WINTER ISSUE · NO. 12 · DEC 2026', 0.08, 0.245, 0.8, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: mustard, letterSpacing: 4, align: 'left' }),
        g.text('caption', '37 WAYS TO WEAR\nONE SWEATER', 0.03, 0.76, 0.4, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: tomato, padding: 16 } }),
        g.text('caption', 'INSIDE →', 0.7, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: forest, letterSpacing: 3, pill: { color: mustard, padding: 12 } }),
        g.sticker('labels-seal-starburst', 0.7, 0.32, 0.18, 12, mustard),
        g.text('headline', 'Hot cocoa\ndiplomacy', 1.54, 0.05, 0.46, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, uppercase: false, fontSize: 80, color: forest, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('headline', 'same blanket,\nnext year.', 2.32, 0.65, 0.64, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, uppercase: false, fontSize: 72, color: forest, align: 'left', lineHeight: 1.05, shadow: null }),
        g.sticker('fl-2615', 2.1, 0.46, 0.14, -8),
        g.sticker('fl-1f9e3', 1.36, 0.4, 0.15, 10),
      ],
    }
  }),
)

const sugarPlum = idea(
  ['holidays/755.jpg', 'holidays/971.jpg', 'food/999.jpg', 'holidays/423.jpg', 'holidays/669.jpg', 'party/56.jpg', 'holidays/559.jpg'],
  designed({ id: 'holidays-sugar-plum', name: 'Sugar plum', tags: ['holidays', 'pastel'], slots: 7, slides: 4 }, (g) => {
    const FADE = { filter: 'fade' as const }
    const plum = '#4A1D5C'
    const mint = '#CFF5E7'
    const soft = { shadow: SOFT_SHADOW, ...FADE }
    return {
      background: gradient(0, [0, '#E9D5FF'], [0.5, '#FFD6E8'], [1, '#CFF5E7']),
      slots: [
        g.slot(0.06, 0.3, 0.86, 0.64, { ...blob(3), ...soft }),
        g.slot(0.86, 0.06, 0.62, 0.4, { ...round(40), ...soft }, 4),
        g.square(1.12, 0.48, 0.56, { ...HEART, ...soft }),
        g.slot(1.62, 0.08, 0.76, 0.42, { ...round(40), ...soft }, -3),
        g.slot(1.8, 0.56, 0.7, 0.38, { ...round(40), ...soft }, 3),
        g.slot(2.62, 0.4, 0.74, 0.54, { ...blob(9), ...soft }),
        g.square(3.42, 0.5, 0.5, { ...ELLIPSE, ...soft }),
      ],
      underlay: [circle(g, 1.04, 0.38, 0.72, 'rgba(255,255,255,0.45)'), circle(g, 3.3, 0.4, 0.74, 'rgba(255,255,255,0.45)')],
      decorations: [
        g.text('headline', 'sugar plum\nseason', 0.07, 0.04, 0.8, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 140, color: plum, align: 'left', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'swipe →', 0.7, 0.9, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: mint, pill: { color: plum, padding: 14 } }),
        g.text('caption', 'cookie dough > sleep', 1.16, 0.9, 0.48, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: mint, pill: { color: plum, padding: 14 } }),
        g.text('handwritten', 'snowed in,\nhappily', 2.46, 0.08, 0.5, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: plum, align: 'left' }),
        g.text('headline', 'sweet\ndreams.', 3.1, 0.06, 0.84, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 140, color: plum, align: 'right', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'same time next year?', 3.42, 0.32, 0.52, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: '#FFD6E8', pill: { color: plum, padding: 16 } }),
        g.sticker('fl-1f36c', 0.8, 0.36, 0.13, -14),
        g.sticker('fl-2615', 1.62, 0.5, 0.12, 8),
        g.sticker('fl-1f36a', 3.3, 0.84, 0.13, -10),
        g.sticker('hearts-trio', 2.46, 0.3, 0.1, -6, plum),
        g.sticker('sparkle', 0.7, 0.04, 0.08, 0, '#ffffff'),
      ],
    }
  }),
)

const tinselTown = idea(
  ['party/195.jpg', 'holidays/423.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'party/407.jpg', 'holidays/726.jpg', 'holidays/971.jpg'],
  designed({ id: 'holidays-tinsel-town', name: 'Tinsel town', tags: ['holidays', 'y2k'], slots: 7, slides: 5 }, (g) => {
    const COOL = { filter: 'cool' as const }
    const blue = '#1F3BFF'
    const pink = '#FF2EA6'
    const win = { frame: 'keyline' as const, borderColor: blue, shadow: { color: 'rgba(31,59,255,0.35)', blur: 0, offsetX: 10, offsetY: 10 }, ...COOL }
    const bar = (x: number, y: number, w: number) => [
      g.shape('rect', x, y - 0.042, w, 0.044, blue),
      ...[0, 1, 2].map((i) => g.shape('rect', x + w - 0.11 + i * 0.034, y - 0.03, 0.02, 0.02, '#ffffff', 0, { cornerRadius: 3 })),
    ]
    const windows: [number, number, number][] = [
      [0.07, 0.24, 0.84],
      [1.3, 0.1, 0.9],
      [1.86, 0.58, 0.84],
      [2.56, 0.12, 1.0],
      [3.3, 0.62, 0.9],
      [4.3, 0.44, 0.62],
    ]
    return {
      background: gradient(0, [0, '#C9CED6'], [0.12, '#F4F6F8'], [0.22, '#9AA3AF'], [0.38, '#E8EBEF'], [0.55, '#B4BBC6'], [0.7, '#F7F8FA'], [0.85, '#A3ABB7'], [1, '#E3E6EA']),
      slots: [
        g.slot(0.07, 0.24, 0.84, 0.7, win),
        g.square(0.78, 0.5, 0.5, { ...ELLIPSE, shadow: SOFT_SHADOW, ...COOL }),
        g.slot(1.3, 0.1, 0.9, 0.42, win),
        g.slot(1.86, 0.58, 0.84, 0.36, win),
        g.slot(2.56, 0.12, 1.0, 0.44, win),
        g.slot(3.3, 0.62, 0.9, 0.32, win),
        g.slot(4.3, 0.44, 0.62, 0.48, win),
      ],
      underlay: [
        ...windows.flatMap(([x, y, w]) => bar(x, y, w)),
        g.shape('rect', 2.76, 0.74, 0.5, 0.045, 'rgba(255,255,255,0.6)', 0, { stroke: { color: blue, width: 4 } }),
        g.shape('rect', 2.77, 0.748, 0.38, 0.03, pink),
      ],
      decorations: [
        g.text('headline', 'TINSEL TOWN', 0.07, 0.03, 0.86, { fontSize: 180, color: blue, lineHeight: 0.92, align: 'left', shadow: { color: pink, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'NEXT ▶', 0.7, 0.9, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: pink, padding: 12 } }),
        g.shape('ellipse', 0.66, 0.66, 0.74, 0.1, 'none', -14, { stroke: { color: pink, width: 8 } }),
        g.text('caption', 'family_photo_FINAL_v9.jpg', 2.575, 0.084, 0.8, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#ffffff', align: 'left' }),
        rotate(g.text('handwritten', 'glitter is a\nlifestyle', 1.34, 0.76, 0.5, { fontFamily: 'Permanent Marker', fontSize: 52, color: pink, align: 'left' }), -5),
        g.text('caption', 'XMAS.EXE  LOADING 80%', 2.76, 0.68, 0.52, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: blue, align: 'left' }),
        g.text('headline', "SEE YA\nIN '27", 4.3, 0.06, 0.66, { fontSize: 180, color: blue, lineHeight: 0.92, align: 'left', shadow: { color: pink, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.sticker('retro-chrome-sparkle', 1.08, 0.02, 0.14, 10),
        g.sticker('retro-y2k-star', 2.14, 0.48, 0.12, -12),
        g.sticker('retro-y2k-star', 3.7, 0.16, 0.14, 14),
        g.sticker('retro-chrome-sparkle', 4.72, 0.3, 0.2, 6),
        g.sticker('retro-y2k-star', 4.12, 0.36, 0.1, -10),
      ],
    }
  }),
)

const receiptOfJoy = idea(
  ['holidays/726.jpg', 'holidays/669.jpg', 'holidays/755.jpg', 'holidays/559.jpg'],
  designed({ id: 'holidays-receipt-of-joy', name: 'Receipt of joy', tags: ['holidays', 'mono'], slots: 4, slides: 3 }, (g) => {
    const BW = { filter: 'bw' as const }
    const ink = '#111111'
    const red = '#E10600'
    const lines = [
      'THE MORALES HOUSE',
      '24.12.2026 ....... 18:04',
      '-------------------------',
      '1x matching pjs ..... 0.00',
      '3x board game feuds . 0.00',
      '1x burnt roast ...... 0.00',
      '12x cookies (shh) ... 0.00',
      '2x naps ............. 0.00',
      '-------------------------',
      'HUGS .......... UNLIMITED',
    ].join('\n')
    return {
      background: texture('paper', ['#F3F1EC', '#E4E0D8'], 21),
      slots: [
        g.slot(0.06, 0.33, 0.82, 0.62, { shadow: SOFT_SHADOW, filter: 'matte' }),
        g.slot(1.52, 0.06, 0.48, 0.5, { ...PRINT, ...BW }, -3),
        g.slot(0.96, 0.64, 0.88, 0.3, { ...PRINT, ...BW }, 2),
        g.slot(1.94, 0.36, 0.98, 0.58, { ...PRINT, ...BW }, 2),
      ],
      underlay: [
        rotate(g.shape('paper', 0.9, 0.04, 0.58, 0.56, '#ffffff'), 1.5),
        ...Array.from({ length: 20 }, (_, i) => rotate(g.shape('rect', 0.98 + i * 0.021, 0.47, i % 4 ? 0.007 : 0.013, 0.05, ink), 1.5)),
      ],
      decorations: [
        g.text('date', 'HOLIDAY\nRECEIPT', 0.07, 0.05, 0.8, { fontSize: 190, color: ink, letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.66, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        rotate(g.text('caption', lines, 0.96, 0.08, 0.5, { fontFamily: 'Space Mono', fontSize: 23, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.5 }), 1.5),
        rotate(g.text('caption', 'TOTAL ... PRICELESS', 0.96, 0.39, 0.5, { fontFamily: 'Space Mono', fontSize: 32, fontWeight: 700, color: red, align: 'left' }), 1.5),
        rotate(g.shape('rect', 1.46, 0.53, 0.4, 0.1, 'none', 0, { stroke: { color: red, width: 6 }, cornerRadius: 10 }), -9),
        rotate(g.text('date', 'PAID IN HUGS', 1.46, 0.542, 0.4, { fontSize: 64, color: red, letterSpacing: 4 }), -9),
        g.text('date', 'SAME TIME\nNEXT YEAR?', 2.08, 0.06, 0.86, { fontSize: 150, color: ink, letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.sticker('heart', 2.84, 0.86, 0.1, 10, red),
        g.sticker('heart', 0.82, 0.28, 0.07, -10, red),
        g.sticker('heart', 1.86, 0.9, 0.06, 12, red),
      ],
    }
  }),
)

const groovyNoel = idea(
  ['party/548.jpg', 'holidays/726.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'holidays/669.jpg', 'food/999.jpg', 'holidays/423.jpg', 'party/407.jpg', 'holidays/891.jpg', 'holidays/971.jpg'],
  designed({ id: 'holidays-groovy-noel', name: 'Groovy noel', tags: ['holidays', 'retro'], slots: 10, slides: 7 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const brown = '#4A2511'
    const orange = '#D9541E'
    const mustard = '#E9A31B'
    const cream = '#F7E7C6'
    const snap = { frame: 'print' as const, borderColor: cream, cornerRadius: 26, shadow: { color: 'rgba(74,37,17,0.35)', blur: 0, offsetX: 8, offsetY: 8 }, ...WARM }
    const ring = (cx: number, cy: number, d: number, fill: string) => circle(g, cx - d / 2, cy - (d * 1080) / 1350 / 2, d, fill)
    return {
      background: gradient(90, [0, cream], [0.7, cream], [0.7, mustard], [0.77, mustard], [0.77, orange], [0.84, orange], [0.84, '#A8341A'], [0.91, '#A8341A'], [0.91, brown], [1, brown]),
      slots: [
        g.slot(0.08, 0.26, 0.8, 0.68, { ...ARCH, shadow: snap.shadow, ...WARM }),
        g.slot(0.92, 0.06, 0.7, 0.44, snap, -3),
        g.slot(1.1, 0.54, 0.8, 0.4, snap, 2),
        g.slot(1.74, 0.08, 0.86, 0.44, snap, 3),
        g.slot(2.1, 0.52, 0.8, 0.42, snap, -3),
        g.square(3.18, 0.38, 0.64, { ...ELLIPSE, shadow: snap.shadow, ...WARM }),
        g.slot(3.86, 0.06, 0.8, 0.44, snap, 2),
        g.slot(4.3, 0.5, 0.86, 0.44, snap, -3),
        g.slot(5.3, 0.06, 0.84, 0.46, snap, 3),
        g.slot(6.3, 0.46, 0.64, 0.48, snap, -2),
      ],
      underlay: [ring(3.5, 0.636, 1.0, brown), ring(3.5, 0.636, 0.82, orange), ring(3.5, 0.636, 0.68, mustard)],
      decorations: [
        g.text('headline', 'HAVE A GROOVY\nLITTLE XMAS', 0.07, 0.04, 0.9, { fontFamily: 'Abril Fatface', fontSize: 118, color: brown, lineHeight: 0.95, align: 'left', shadow: { color: orange, blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('caption', 'swipe, man →', 0.6, 0.88, 0.3, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: cream, pill: { color: brown, padding: 14 } }),
        g.text('handwritten', 'peace on earth,\npass the gravy', 2.62, 0.08, 0.4, { fontFamily: 'Pacifico', fontSize: 44, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('handwritten', "dad's sweater:\nstill undefeated", 5.32, 0.55, 0.64, { fontFamily: 'Pacifico', fontSize: 48, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('headline', 'STAY\nGROOVY', 6.3, 0.05, 0.64, { fontFamily: 'Abril Fatface', fontSize: 150, color: brown, lineHeight: 0.95, align: 'left', shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', "see you in '27, babe", 6.3, 0.3, 0.66, { fontFamily: 'Pacifico', fontSize: 48, color: orange, align: 'left' }),
        g.sticker('retro-smiley-flower', 0.0, 0.78, 0.17, 10),
        g.sticker('retro-daisy', 1.66, 0.42, 0.14, -8),
        g.sticker('retro-flower-power', 3.0, 0.3, 0.15, 12),
        g.sticker('fl-1f384', 4.02, 0.56, 0.14, 6),
        g.sticker('retro-sunburst', 4.86, 0.12, 0.16, 0, mustard),
        g.sticker('retro-disco-ball', 6.76, 0.78, 0.2, -6),
      ],
    }
  }),
)

const hoHoHo = idea(
  ['holidays/726.jpg', 'holidays/755.jpg', 'holidays/423.jpg', 'holidays/559.jpg', 'holidays/669.jpg', 'party/407.jpg'],
  designed({ id: 'holidays-ho-ho-ho', name: 'Ho ho ho', tags: ['holidays', 'big type'], slots: 6, slides: 4 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const red = '#D0021B'
    const snap = { ...PRINT, ...VIVID }
    const big = { fontSize: 500, color: red, lineHeight: 0.9, align: 'left' as const, shadow: { color: 'rgba(60,0,10,0.35)', blur: 0, offsetX: 12, offsetY: 12 }, stroke: { color: '#ffffff', width: 10 } }
    const soft = { color: 'rgba(0,0,0,0.45)', blur: 10, offsetX: 0, offsetY: 3 }
    return {
      background: sky('qwantani_dusk_2_puresky', 0.05, 0),
      slots: [
        g.slot(0.05, 0.39, 0.88, 0.57, snap, 2),
        g.slot(0.62, 0.05, 0.78, 0.33, snap, -4),
        g.slot(1.5, 0.06, 0.84, 0.44, snap, 3),
        g.slot(1.6, 0.58, 0.86, 0.36, snap, -3),
        g.slot(2.56, 0.46, 0.8, 0.48, snap, 3),
        g.slot(3.44, 0.44, 0.5, 0.5, snap, -4),
      ],
      underlay: [g.text('headline', 'HO', 0.06, 0.03, 0.5, big), g.text('headline', 'HO', 1.08, 0.55, 0.5, big), g.text('headline', 'HO', 2.44, 0.04, 0.5, big)],
      decorations: [
        g.text('handwritten', 'said Dad,\n400 times', 1.06, 0.4, 0.42, { fontFamily: 'Caveat', fontSize: 60, fontWeight: 700, color: '#ffffff', align: 'left', shadow: soft }),
        g.text('caption', 'SWIPE →', 0.7, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 14 } }),
        g.text('caption', 'elf on the shelf: missing', 1.64, 0.475, 0.52, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: red, pill: { color: '#ffffff', padding: 14 } }),
        g.text('headline', 'NOW WE\nNAP.', 3.08, 0.05, 0.86, { fontSize: 220, color: red, lineHeight: 0.9, align: 'left', shadow: { color: 'rgba(60,0,10,0.35)', blur: 0, offsetX: 8, offsetY: 8 }, stroke: { color: '#ffffff', width: 6 } }),
        g.sticker('fl-1f6f7', 3.62, 0.24, 0.2, -8),
        g.sticker('fl-2744-fe0f', 1.4, 0.04, 0.1, 12),
        g.sticker('fl-1f381', 3.3, 0.82, 0.14, 8),
        g.sticker('fl-2744-fe0f', 2.94, 0.36, 0.08, -10),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [candyCane, silentNight, adventDoors, cosyQuarterly, sugarPlum, tinselTown, receiptOfJoy, groovyNoel, hoHoHo]
