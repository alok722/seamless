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
  ['holidays/726.jpg', 'holidays/755.jpg', 'holidays/669.jpg', 'holidays/423.jpg', 'holidays/891.jpg', 'holidays/971.jpg', 'holidays/559.jpg'],
  designed({ id: 'holidays-candy-cane', name: 'Candy cane', tags: ['holidays', 'bold'], slots: 7, slides: 5 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const bauble = { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }
    const card = { ...round(28), shadow: SOFT_SHADOW, ...WARM }
    const string = (cx: number, top: number) => g.shape('rect', cx - 0.003, 0, 0.006, top + 0.01, '#FFD166')
    const cap = (cx: number, top: number) => g.shape('rect', cx - 0.035, top - 0.016, 0.07, 0.03, '#FFD166', 0, { cornerRadius: 6 })
    return {
      background: gradient(0, [0, '#E4002B'], [0.32, '#E4002B'], [0.32, '#FF7AB6'], [0.68, '#FF7AB6'], [0.68, '#0F5132'], [1, '#0F5132']),
      slots: [
        g.slot(0.1, 0.38, 0.54, 0.46, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
        g.square(0.77, 0.36, 0.46, bauble),
        g.slot(1.3, 0.46, 0.44, 0.36, card, 3),
        g.square(1.78, 0.07, 0.44, bauble),
        g.slot(2.3, 0.1, 0.42, 0.32, card, -4),
        g.square(2.76, 0.46, 0.48, bauble),
        g.slot(3.66, 0.1, 0.62, 0.36, card, -3),
      ],
      underlay: [
        string(1.0, 0.36),
        string(2.0, 0.07),
        string(3.0, 0.46),
        g.shape('rect', 0, 0.885, 5, 0.05, '#FFF5E1'),
        ...Array.from({ length: 84 }, (_, i) => g.shape('rect', 0.01 + i * 0.06, 0.885, 0.022, 0.05, '#E4002B', 28)),
      ],
      decorations: [
        cap(1.0, 0.36),
        cap(2.0, 0.07),
        cap(3.0, 0.46),
        g.text('headline', 'MERRY\nEVERYTHING', 0.07, 0.05, 0.86, { fontFamily: 'Abril Fatface', fontSize: 138, color: '#FFF5E1', lineHeight: 1.0, align: 'left', shadow: { color: 'rgba(90,0,12,0.4)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'from the Hendersons', 0.07, 0.265, 0.62, { fontFamily: 'Dancing Script', fontSize: 66, fontWeight: 700, color: '#FFD166', align: 'left' }),
        g.text('caption', 'SWIPE →', 0.7, 0.79, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: '#E4002B', pill: { color: '#FFF5E1', padding: 14 } }),
        g.text('caption', 'matching pyjamas:\nmandatory', 1.27, 0.25, 0.5, { fontFamily: 'Poppins', fontSize: 36, fontWeight: 700, color: '#FFF5E1', pill: { color: '#0F5132', padding: 18 } }),
        g.text('handwritten', 'the tree leans.\nwe love it.', 2.06, 0.52, 0.66, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#0F5132', align: 'left' }),
        g.text('handwritten', 'hot cocoa,\ncold toes', 3.46, 0.56, 0.5, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#FFF5E1', align: 'left' }),
        g.text('headline', 'SEE YOU\nIN 2027', 4.08, 0.5, 0.86, { fontFamily: 'Abril Fatface', fontSize: 140, color: '#FFF5E1', lineHeight: 1.0, align: 'left', shadow: { color: 'rgba(0,30,15,0.45)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'love, the Hendersons', 4.08, 0.73, 0.7, { fontFamily: 'Dancing Script', fontSize: 60, fontWeight: 700, color: '#FFD166', align: 'left' }),
        g.sticker('fl-1f381', 4.56, 0.12, 0.3, 8),
        rotate(g.shape('rect', 4.3, 0.3, 0.24, 0.075, '#FFD166', 0, { cornerRadius: 10 }), -10),
        rotate(g.text('caption', 'TO: YOU', 4.3, 0.317, 0.24, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: '#0F5132' }), -10),
        g.sticker('fl-1f384', 3.12, 0.06, 0.2, -6),
        g.sticker('fl-2744-fe0f', 1.62, 0.84, 0.08, 10),
        g.sticker('fl-2744-fe0f', 0.82, 0.04, 0.07, -12),
        g.sticker('twinkle', 2.62, 0.2, 0.07, 0, '#FFF5E1'),
        g.sticker('twinkle', 0.66, 0.36, 0.06, 0, '#FFD166'),
        g.sticker('twinkle', 4.88, 0.46, 0.07, 0, '#FFD166'),
        g.sticker('sparkle', 3.92, 0.54, 0.08, 0, '#FFD166'),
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
        g.slot(0.31, 0.47, 0.38, 0.4, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
        g.slot(0.76, 0.28, 0.88, 0.42, { ...keyline(gold), shadow: SOFT_SHADOW, ...WARM }),
        g.slot(1.8, 0.08, 0.6, 0.44, { ...keyline(gold), shadow: SOFT_SHADOW, ...WARM }),
        g.slot(2.5, 0.56, 0.42, 0.34, { ...keyline(gold), shadow: SOFT_SHADOW, filter: 'noir' }),
        g.slot(3.3, 0.5, 0.42, 0.38, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
      ],
      underlay: [g.shape('rect', 2.56, 0.445, 0.88, 0.003, gold)],
      decorations: [
        g.text('headline', "Season's\nGreetings", 0.08, 0.08, 0.84, { fontFamily: 'DM Serif Display', fontSize: 140, color: gold, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', '2 0 2 6', 0.2, 0.36, 0.6, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#F8F9FA', letterSpacing: 14 }),
        g.text('caption', 'swipe →', 0.74, 0.9, 0.22, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#0B1D3A', pill: { color: gold, padding: 14 } }),
        g.text('handwritten', 'home is wherever\nthe cocoa is', 1.06, 0.76, 0.66, { fontFamily: 'Dancing Script', fontSize: 70, fontWeight: 700, color: '#F8F9FA', align: 'left' }),
        g.text('caption', 'NO. 03 — FIRST SNOW', 1.82, 0.56, 0.56, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: gold, letterSpacing: 6, align: 'left' }),
        g.text('caption', 'the quiet hours', 2.46, 0.2, 0.46, { fontFamily: 'Dancing Script', fontSize: 56, fontWeight: 700, color: '#F8F9FA', align: 'left' }),
        g.text('headline', 'Peace, love\n& leftovers', 3.08, 0.1, 0.84, { fontFamily: 'DM Serif Display', fontSize: 104, color: gold, uppercase: false, lineHeight: 1.05, shadow: null }),
        g.text('caption', 'WITH LOVE, THE OKAFORS', 3.1, 0.91, 0.8, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: '#F8F9FA', letterSpacing: 8 }),
        g.sticker('ph-star-four', 2.96, 0.415, 0.08, 0, gold),
        g.sticker('sparkle', 1.66, 0.12, 0.1, 0, gold),
        g.sticker('twinkle', 0.14, 0.52, 0.05, 0, '#F8F9FA'),
        g.sticker('twinkle', 0.86, 0.8, 0.04, 0, '#F8F9FA'),
        g.sticker('twinkle', 2.12, 0.62, 0.05, 0, gold),
        g.sticker('ph-snowflake', 3.78, 0.6, 0.09, 12, '#5C7AEA'),
        g.sticker('twinkle', 3.84, 0.42, 0.04, 0, '#F8F9FA'),
      ],
    }
  }),
)

const adventDoors = idea(
  [
    'holidays/726.jpg',
    'holidays/755.jpg',
    'holidays/423.jpg',
    'holidays/971.jpg',
    'food/999.jpg',
    'holidays/891.jpg',
    'holidays/669.jpg',
    'party/195.jpg',
    'party/407.jpg',
    'holidays/232.jpg',
    'holidays/730.jpg',
    'holidays/559.jpg',
  ],
  designed({ id: 'holidays-advent-doors', name: 'Advent doors', tags: ['holidays', 'scrapbook'], slots: 12, slides: 6 }, (g) => {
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
    const scrap = (text: string, x: number, y: number, w: number, rot: number) => [
      rotate(g.shape('paper', x, y, w, 0.085, cream), rot),
      rotate(g.text('handwritten', text, x, y + 0.012, w, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: berry }), rot),
    ]
    return {
      background: texture('kraft', ['#C89B6D', '#B5834F', '#6B4423'], 5),
      slots: [
        g.slot(0.14, 0.34, 0.62, 0.5, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...VINTAGE }, -3),
        g.slot(0.8, 0.52, 0.42, 0.36, polaroid, 7),
        g.slot(1.3, 0.08, 0.46, 0.32, print, -4),
        g.square(1.42, 0.6, 0.3, print, 5),
        g.slot(2.12, 0.5, 0.5, 0.4, print, -3),
        g.slot(2.16, 0.08, 0.3, 0.2, print, 6),
        g.slot(2.68, 0.06, 0.5, 0.36, polaroid, -6),
        g.slot(3.2, 0.08, 0.5, 0.36, print, 3),
        g.slot(3.78, 0.52, 0.42, 0.36, polaroid, -6),
        g.slot(4.2, 0.56, 0.46, 0.34, print, -4),
        g.slot(4.72, 0.06, 0.46, 0.34, polaroid, 5),
        g.slot(5.28, 0.5, 0.58, 0.42, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...VINTAGE }, 3),
      ],
      underlay: [
        rotate(g.shape('paper', 1.2, 0.05, 0.58, 0.4, '#FFC8DD'), 5),
        rotate(g.shape('paper', 2.04, 0.46, 0.64, 0.5, holly), -6),
        rotate(g.shape('paper', 3.1, 0.04, 0.66, 0.46, berry), 4),
        rotate(g.shape('paper', 5.2, 0.46, 0.72, 0.5, '#FFC8DD'), -4),
        rotate(g.shape('paper', 0.06, 0.05, 0.88, 0.25, cream), -3),
        rotate(g.shape('rect', 1.62, 0.36, 0.9, 0.004, '#6B4423'), 4),
        rotate(g.shape('paper', 4.26, 0.07, 0.4, 0.42, '#FFFDF7'), 3),
        rotate(g.shape('paper', 5.18, 0.1, 0.76, 0.3, cream), 2),
      ],
      decorations: [
        rotate(g.text('handwritten', 'Holiday\nHighlights', 0.08, 0.07, 0.84, { fontFamily: 'Pacifico', fontSize: 92, color: berry, lineHeight: 1.1 }), -3),
        ...door('01', 0.05, 0.31, holly),
        g.text('caption', 'SWIPE →', 0.52, 0.9, 0.24, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cream, pill: { color: berry, padding: 14 } }),
        g.tape(1.0, 0.52, -8),
        ...door('07', 1.7, 0.03, berry),
        ...scrap('door 07: snow day', 1.24, 0.46, 0.52, -2),
        g.sticker('labels-tag-scalloped', 1.9, 0.33, 0.18, 10, cream),
        rotate(g.text('caption', 'TO: US', 1.92, 0.395, 0.16, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: berry }), 10),
        ...door('12', 2.04, 0.44, holly),
        g.sticker('washi-plaid-forest', 2.85, -0.02, 0.18, -4),
        ...door('18', 3.12, 0.02, berry),
        ...scrap('door 18: cookie chaos', 3.1, 0.6, 0.62, -3),
        g.tape(4.0, 0.52, 6),
        rotate(g.text('caption', 'COOKIE AUDIT\n- - - - - - -\nbaked .... 36\neaten .... 37\n- - - - - - -\nNO REGRETS', 4.28, 0.11, 0.38, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#3B2A1A', lineHeight: 1.5 }), 3),
        g.sticker('fl-1f36a', 4.5, 0.4, 0.14, 12),
        g.sticker('washi-gingham-red', 4.86, 0.0, 0.18, 6),
        rotate(g.text('handwritten', 'Merry\n& bright!', 5.2, 0.12, 0.72, { fontFamily: 'Pacifico', fontSize: 88, color: berry, lineHeight: 1.1 }), 2),
        ...door('24', 5.8, 0.46, berry),
        g.sticker('fl-2603-fe0f', 5.06, 0.76, 0.18, -8),
        g.sticker('fl-1f384', 3.82, 0.2, 0.2, 6),
        g.sticker('sparkles', 0.82, 0.3, 0.12, 0),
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
        g.slot(0.08, 0.3, 0.76, 0.6, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(0.9, 0.36, 0.48, 0.36, { ...keyline(cream), shadow: SOFT_SHADOW, ...FILM }),
        g.slot(1.46, 0.34, 0.4, 0.28, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(1.56, 0.68, 0.76, 0.26, { shadow: SOFT_SHADOW, ...FILM }),
        g.slot(2.44, 0.06, 0.5, 0.46, { shadow: SOFT_SHADOW, ...FILM }),
      ],
      underlay: [g.shape('rect', 2.68, 0.84, 0.26, 0.07, '#ffffff'), ...Array.from({ length: 14 }, (_, i) => g.shape('rect', 2.7 + i * 0.016, 0.85, i % 3 ? 0.006 : 0.011, 0.045, '#111111'))],
      decorations: [
        g.text('headline', 'COSY', 0.06, 0.0, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 330, color: cream, lineHeight: 0.95, shadow: null }),
        g.text('caption', 'THE WINTER ISSUE · NO. 12 · DEC 2026', 0.08, 0.245, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: mustard, letterSpacing: 4 }),
        g.text('caption', '37 WAYS TO WEAR\nONE SWEATER', 0.04, 0.66, 0.5, { fontFamily: 'Montserrat', fontSize: 34, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: tomato, padding: 16 } }),
        g.text('caption', "EXCLUSIVE: GRAN'S\nCOOKIE TIN, OPENED", 0.04, 0.8, 0.56, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: forest, align: 'left', pill: { color: cream, padding: 14 } }),
        g.sticker('labels-seal-starburst', 0.68, 0.3, 0.24, 12, mustard),
        rotate(g.text('caption', '100%\nCOSY', 0.68, 0.37, 0.24, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: forest, lineHeight: 1.05 }), 12),
        g.text('caption', 'INSIDE →', 0.7, 0.93, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: forest, letterSpacing: 3, pill: { color: mustard, padding: 12 } }),
        g.text('caption', 'FEATURE · P. 24', 1.46, 0.06, 0.5, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: tomato, letterSpacing: 5, align: 'left' }),
        g.text('headline', 'Hot cocoa\ndiplomacy', 1.46, 0.1, 0.52, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, uppercase: false, fontSize: 92, color: forest, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'who gets the last marshmallow?', 1.46, 0.265, 0.5, { fontFamily: 'Montserrat', fontSize: 26, color: '#3A3A3A', align: 'left' }),
        g.text('caption', '"we have rules,\nnone of them work"', 1.9, 0.38, 0.4, { fontFamily: 'Playfair Display', italic: true, fontSize: 36, color: tomato, align: 'left' }),
        g.text('headline', 'COSY', 2.08, 0.05, 0.34, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 104, color: tomato, align: 'left', shadow: null }),
        g.text('caption', 'BACK ISSUE', 2.09, 0.14, 0.34, { fontFamily: 'Montserrat', fontSize: 20, fontWeight: 700, color: forest, letterSpacing: 4, align: 'left' }),
        g.text('headline', 'same blanket,\nnext year.', 2.42, 0.56, 0.56, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, uppercase: false, fontSize: 74, color: forest, align: 'left', lineHeight: 1.05, shadow: null }),
        g.text('caption', '£0.00 · ISSUE 12', 2.68, 0.92, 0.26, { fontFamily: 'Space Mono', fontSize: 18, fontWeight: 700, color: forest }),
        g.sticker('fl-2615', 2.1, 0.62, 0.16, -8),
        g.sticker('fl-1f9e3', 1.24, 0.08, 0.18, 10),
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
        g.slot(0.38, 0.44, 0.56, 0.44, { ...blob(3), ...soft }),
        g.slot(0.8, 0.08, 0.44, 0.32, { ...round(40), ...soft }, 4),
        g.square(1.28, 0.42, 0.4, { ...HEART, ...soft }),
        g.slot(1.72, 0.1, 0.62, 0.34, { ...round(40), ...soft }, -3),
        g.slot(2.12, 0.54, 0.42, 0.34, { ...round(40), ...soft }, 3),
        g.slot(2.72, 0.5, 0.56, 0.42, { ...blob(9), ...soft }),
        g.square(3.52, 0.58, 0.36, { ...ELLIPSE, ...soft }),
      ],
      underlay: [
        circle(g, 1.1, 0.3, 0.72, 'rgba(255,255,255,0.45)'),
        circle(g, 2.58, 0.04, 0.5, 'rgba(255,255,255,0.45)'),
        circle(g, 3.34, 0.5, 0.74, 'rgba(255,255,255,0.45)'),
      ],
      decorations: [
        g.text('headline', 'sugar\nplum\nseason', 0.07, 0.04, 0.6, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 150, color: plum, align: 'left', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'the Nakamuras · winter 2026', 0.07, 0.4, 0.5, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: plum, align: 'left' }),
        g.text('caption', 'swipe →', 0.07, 0.86, 0.22, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: mint, pill: { color: plum, padding: 14 } }),
        g.text('caption', 'cookie dough > sleep', 1.24, 0.86, 0.48, { fontFamily: 'Poppins', fontSize: 32, fontWeight: 700, color: mint, pill: { color: plum, padding: 16 } }),
        g.text('handwritten', 'snowed in,\nhappily', 2.42, 0.14, 0.52, { fontFamily: 'Dancing Script', fontSize: 76, fontWeight: 700, color: plum, align: 'left' }),
        g.text('headline', 'sweet\ndreams.', 3.1, 0.06, 0.84, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 150, color: plum, align: 'right', lineHeight: 0.92, shadow: null }),
        g.text('caption', 'same time next year?', 3.4, 0.36, 0.52, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: '#FFD6E8', pill: { color: plum, padding: 16 } }),
        g.sticker('fl-1f36c', 0.78, 0.4, 0.14, -14),
        g.sticker('fl-2615', 1.76, 0.5, 0.14, 8),
        g.sticker('fl-1f36a', 3.2, 0.82, 0.14, -10),
        g.sticker('hearts-trio', 2.6, 0.38, 0.12, -6, plum),
        g.sticker('sparkle', 0.62, 0.06, 0.08, 0, '#ffffff'),
        g.sticker('sparkle', 2.36, 0.48, 0.07, 0, '#ffffff'),
        g.sticker('stars-trio', 1.6, 0.06, 0.1, 0, plum),
        g.sticker('twinkle', 3.9, 0.52, 0.07, 0, plum),
      ],
    }
  }),
)

const tinselTown = idea(
  ['party/195.jpg', 'holidays/755.jpg', 'holidays/423.jpg', 'holidays/559.jpg', 'holidays/891.jpg', 'party/407.jpg', 'holidays/726.jpg', 'holidays/971.jpg'],
  designed({ id: 'holidays-tinsel-town', name: 'Tinsel town', tags: ['holidays', 'y2k'], slots: 8, slides: 5 }, (g) => {
    const COOL = { filter: 'cool' as const }
    const blue = '#1F3BFF'
    const pink = '#FF2EA6'
    const win = { frame: 'keyline' as const, borderColor: blue, shadow: { color: 'rgba(31,59,255,0.35)', blur: 0, offsetX: 10, offsetY: 10 }, ...COOL }
    const bar = (x: number, y: number, w: number) => [g.shape('rect', x, y - 0.042, w, 0.044, blue)]
    const title = (x: number, y: number, w: number, label: string) => [
      g.text('caption', label, x + 0.015, y - 0.036, w - 0.15, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#ffffff', align: 'left' }),
      g.text('caption', '— ▢ ✕', x + w - 0.14, y - 0.036, 0.13, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#ffffff', align: 'right' }),
    ]
    return {
      background: gradient(0, [0, '#C9CED6'], [0.12, '#F4F6F8'], [0.22, '#9AA3AF'], [0.38, '#E8EBEF'], [0.55, '#B4BBC6'], [0.7, '#F7F8FA'], [0.85, '#A3ABB7'], [1, '#E3E6EA']),
      slots: [
        g.slot(0.1, 0.48, 0.62, 0.4, win),
        g.slot(0.82, 0.14, 0.46, 0.32, win),
        g.square(1.3, 0.5, 0.38, { ...ELLIPSE, shadow: SOFT_SHADOW, ...COOL }),
        g.slot(1.78, 0.6, 0.52, 0.3, win),
        g.slot(2.36, 0.46, 0.4, 0.28, win),
        g.slot(2.6, 0.1, 0.7, 0.3, win),
        g.slot(3.36, 0.5, 0.4, 0.34, win),
        g.slot(3.84, 0.58, 0.46, 0.3, win),
      ],
      underlay: [
        ...bar(0.1, 0.48, 0.62),
        ...bar(0.82, 0.14, 0.46),
        ...bar(1.78, 0.6, 0.52),
        ...bar(2.36, 0.46, 0.4),
        ...bar(2.6, 0.1, 0.7),
        ...bar(3.36, 0.5, 0.4),
        ...bar(3.84, 0.58, 0.46),
        g.shape('rect', 2.36, 0.88, 0.56, 0.045, 'rgba(255,255,255,0.6)', 0, { stroke: { color: blue, width: 4 } }),
        g.shape('rect', 2.37, 0.888, 0.43, 0.03, pink),
      ],
      decorations: [
        g.text('headline', 'TINSEL\nTOWN', 0.07, 0.04, 0.86, { fontSize: 230, color: blue, lineHeight: 0.92, align: 'left', shadow: { color: pink, blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', 'EST. 12.25.26 · THE RIVERA CREW', 0.07, 0.37, 0.7, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'left', pill: { color: blue, padding: 12 } }),
        ...title(0.1, 0.48, 0.62, 'home_for_xmas.jpg'),
        ...title(0.82, 0.14, 0.46, 'cocoa.png'),
        ...title(1.78, 0.6, 0.52, 'snow_day.mov'),
        ...title(2.36, 0.46, 0.4, 'gifts.zip'),
        ...title(2.6, 0.1, 0.7, 'family_photo_FINAL_v9.jpg'),
        ...title(3.36, 0.5, 0.4, 'nap.exe'),
        ...title(3.84, 0.58, 0.46, 'tree.gif'),
        g.text('caption', 'NEXT ▶', 0.76, 0.91, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: pink, padding: 12 } }),
        rotate(g.text('handwritten', 'glitter is a\nlifestyle', 1.3, 0.3, 0.5, { fontFamily: 'Permanent Marker', fontSize: 56, color: pink, align: 'left' }), -5),
        g.text('caption', 'XMAS.EXE  LOADING 80%', 2.36, 0.82, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: blue, align: 'left' }),
        rotate(g.text('handwritten', 'unwrap mode: ON', 3.3, 0.36, 0.6, { fontFamily: 'Permanent Marker', fontSize: 48, color: pink, align: 'left' }), 4),
        g.text('headline', "SEE YA\nIN '27", 4.08, 0.06, 0.86, { fontSize: 200, color: blue, lineHeight: 0.92, align: 'left', shadow: { color: pink, blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', 'LOGGED OFF · 12.26.26', 4.36, 0.92, 0.56, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: blue, align: 'left' }),
        g.sticker('retro-chrome-sparkle', 1.3, 0.02, 0.14, 10),
        g.sticker('retro-y2k-star', 1.72, 0.08, 0.14, -12),
        g.shape('ellipse', 1.18, 0.61, 0.62, 0.09, 'none', -14, { stroke: { color: pink, width: 8 } }),
        g.sticker('retro-chrome-sparkle', 2.08, 0.4, 0.12, -8),
        g.sticker('retro-y2k-star', 3.08, 0.66, 0.12, 14),
        g.sticker('retro-chrome-sparkle', 4.44, 0.5, 0.28, 6),
        g.sticker('retro-y2k-star', 4.7, 0.76, 0.12, -10),
      ],
    }
  }),
)

const receiptOfJoy = idea(
  ['holidays/726.jpg', 'holidays/891.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'holidays/669.jpg'],
  designed({ id: 'holidays-receipt-of-joy', name: 'Receipt of joy', tags: ['holidays', 'mono'], slots: 5, slides: 3 }, (g) => {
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
        g.slot(0.07, 0.42, 0.46, 0.46, { shadow: SOFT_SHADOW, filter: 'matte' }),
        g.slot(0.74, 0.62, 0.52, 0.22, { shadow: SOFT_SHADOW, ...BW }, 1.5),
        g.slot(1.46, 0.08, 0.46, 0.4, { ...PRINT, ...BW }, -3),
        g.slot(1.74, 0.62, 0.56, 0.3, { ...PRINT, ...BW }, 2),
        g.slot(2.42, 0.48, 0.48, 0.36, { ...PRINT, ...BW }, 3),
      ],
      underlay: [
        rotate(g.shape('paper', 0.62, 0.04, 0.76, 0.92, '#ffffff'), 1.5),
        ...Array.from({ length: 22 }, (_, i) => rotate(g.shape('rect', 0.76 + i * 0.022, 0.87, i % 4 ? 0.007 : 0.013, 0.05, ink), 1.5)),
      ],
      decorations: [
        g.text('date', 'HOLIDAY\nRECEIPT', 0.07, 0.05, 0.56, { fontSize: 190, color: ink, letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('caption', 'NO RETURNS. NO REFUNDS.', 0.07, 0.33, 0.56, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: red, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.07, 0.92, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        rotate(g.text('caption', lines, 0.7, 0.1, 0.62, { fontFamily: 'Space Mono', fontSize: 25, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.55 }), 1.5),
        rotate(g.text('caption', 'TOTAL ... PRICELESS', 0.7, 0.47, 0.62, { fontFamily: 'Space Mono', fontSize: 38, fontWeight: 700, color: red, align: 'left' }), 1.5),
        rotate(g.text('caption', 'THANK YOU, COME AGAIN', 0.7, 0.93, 0.62, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: ink }), 1.5),
        rotate(g.shape('rect', 1.5, 0.56, 0.4, 0.1, 'none', 0, { stroke: { color: red, width: 6 }, cornerRadius: 10 }), -9),
        rotate(g.text('date', 'PAID IN HUGS', 1.5, 0.572, 0.4, { fontSize: 64, color: red, letterSpacing: 4 }), -9),
        g.text('date', 'SAME TIME\nNEXT YEAR?', 2.08, 0.06, 0.86, { fontSize: 170, color: ink, letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('caption', 'customer copy · keep forever', 2.08, 0.36, 0.7, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: red, align: 'left' }),
        g.sticker('heart', 2.82, 0.86, 0.1, 10, red),
        g.sticker('heart', 0.5, 0.36, 0.06, -10, red),
      ],
    }
  }),
)

const groovyNoel = idea(
  ['party/548.jpg', 'holidays/726.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'holidays/669.jpg', 'holidays/423.jpg', 'food/999.jpg', 'party/407.jpg', 'holidays/891.jpg', 'holidays/971.jpg', 'party/195.jpg'],
  designed({ id: 'holidays-groovy-noel', name: 'Groovy noel', tags: ['holidays', 'retro'], slots: 11, slides: 7 }, (g) => {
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
        g.slot(0.62, 0.36, 0.56, 0.5, { ...ARCH, shadow: snap.shadow, ...WARM }),
        g.slot(1.28, 0.06, 0.5, 0.36, snap, -3),
        g.square(1.3, 0.5, 0.3, snap, 4),
        g.slot(1.7, 0.42, 0.62, 0.34, snap, 2),
        g.slot(2.38, 0.06, 0.4, 0.34, snap, 4),
        g.slot(2.9, 0.06, 0.5, 0.36, snap, -3),
        g.square(3.28, 0.46, 0.44, { ...ELLIPSE, shadow: snap.shadow, ...WARM }),
        g.slot(3.8, 0.5, 0.5, 0.34, snap, -3),
        g.slot(4.62, 0.08, 0.62, 0.38, snap, 2),
        g.square(5.34, 0.5, 0.32, snap, -4),
        g.slot(5.74, 0.42, 0.56, 0.36, snap, 3),
      ],
      underlay: [ring(3.5, 0.636, 1.0, brown), ring(3.5, 0.636, 0.82, orange), ring(3.5, 0.636, 0.64, mustard)],
      decorations: [
        g.text('headline', 'HAVE A\nGROOVY\nLITTLE\nXMAS', 0.07, 0.04, 0.7, { fontFamily: 'Abril Fatface', fontSize: 140, color: brown, lineHeight: 0.95, align: 'left', shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'THE KOWALSKIS · 2026', 0.07, 0.48, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: brown, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'swipe, man →', 0.07, 0.56, 0.3, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: cream, pill: { color: brown, padding: 14 } }),
        g.text('handwritten', 'tinsel, but\nmake it shag', 2.36, 0.44, 0.6, { fontFamily: 'Pacifico', fontSize: 52, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('handwritten', "dad's sweater:\nstill undefeated", 4.34, 0.5, 0.64, { fontFamily: 'Pacifico', fontSize: 50, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('handwritten', 'peace on earth,\npass the gravy', 5.3, 0.1, 0.66, { fontFamily: 'Pacifico', fontSize: 50, color: orange, align: 'left', lineHeight: 1.25 }),
        g.text('headline', 'STAY\nGROOVY', 6.34, 0.06, 0.62, { fontFamily: 'Abril Fatface', fontSize: 150, color: brown, lineHeight: 0.95, align: 'left', shadow: { color: orange, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', "see you in '27, babe", 6.34, 0.36, 0.64, { fontFamily: 'Pacifico', fontSize: 54, color: orange, align: 'left' }),
        g.sticker('retro-smiley-flower', 0.4, 0.66, 0.2, 10),
        g.sticker('retro-daisy', 2.0, 0.08, 0.16, -8),
        g.sticker('retro-flower-power', 3.04, 0.42, 0.16, 12),
        g.sticker('retro-disco-ball', 6.5, 0.48, 0.32, -6),
        g.sticker('retro-daisy', 4.2, 0.14, 0.14, 8),
        g.sticker('retro-smiley', 6.08, 0.24, 0.14, -12),
        g.sticker('retro-sunburst', 5.06, 0.42, 0.14, 0, mustard),
        g.sticker('fl-1f384', 2.92, 0.5, 0.14, 6),
      ],
    }
  }),
)

const hoHoHo = idea(
  ['holidays/726.jpg', 'holidays/755.jpg', 'holidays/559.jpg', 'holidays/669.jpg', 'holidays/423.jpg', 'party/407.jpg'],
  designed({ id: 'holidays-ho-ho-ho', name: 'Ho ho ho', tags: ['holidays', 'big type'], slots: 6, slides: 4 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const red = '#D0021B'
    const snap = { ...PRINT, ...VIVID }
    const big = { fontSize: 640, color: red, lineHeight: 0.9, align: 'left' as const, shadow: { color: 'rgba(60,0,10,0.35)', blur: 0, offsetX: 12, offsetY: 12 }, stroke: { color: '#ffffff', width: 10 } }
    return {
      background: sky('qwantani_dusk_2_puresky', 0.05, 0),
      slots: [
        g.slot(0.42, 0.52, 0.48, 0.36, snap, 3),
        g.slot(0.82, 0.1, 0.46, 0.32, snap, -4),
        g.slot(1.72, 0.6, 0.58, 0.3, snap, 3),
        g.slot(2.36, 0.62, 0.36, 0.28, snap, -3),
        g.slot(2.78, 0.12, 0.52, 0.32, snap, 4),
        g.square(3.5, 0.1, 0.4, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      ],
      underlay: [g.text('headline', 'HO', 0.04, 0.04, 0.9, big), g.text('headline', 'HO', 1.08, 0.36, 0.9, big), g.text('headline', 'HO', 2.1, 0.08, 0.9, big)],
      decorations: [
        g.text('handwritten', 'said Dad,\n400 times', 0.06, 0.54, 0.34, { fontFamily: 'Caveat', fontSize: 66, fontWeight: 700, color: '#ffffff', align: 'left', shadow: { color: 'rgba(0,0,0,0.45)', blur: 10, offsetX: 0, offsetY: 3 } }),
        g.text('caption', 'SWIPE →', 0.06, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 14 } }),
        g.text('caption', 'elf on the shelf: missing', 1.3, 0.16, 0.52, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: red, pill: { color: '#ffffff', padding: 14 } }),
        g.text('caption', 'ugly sweater champion', 2.36, 0.92, 0.5, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: red, pill: { color: '#ffffff', padding: 14 } }),
        g.text('headline', 'NOW WE\nNAP.', 3.08, 0.5, 0.86, { fontSize: 230, color: red, lineHeight: 0.9, align: 'left', shadow: { color: 'rgba(60,0,10,0.35)', blur: 0, offsetX: 8, offsetY: 8 }, stroke: { color: '#ffffff', width: 6 } }),
        g.text('handwritten', 'love, the Garcias', 3.1, 0.88, 0.8, { fontFamily: 'Caveat', fontSize: 60, fontWeight: 700, color: '#ffffff', align: 'left', shadow: { color: 'rgba(0,0,0,0.45)', blur: 10, offsetX: 0, offsetY: 3 } }),
        g.sticker('fl-1f6f7', 3.12, 0.3, 0.2, -8),
        g.sticker('fl-2744-fe0f', 1.86, 0.08, 0.1, 12),
        g.sticker('fl-1f381', 0.86, 0.86, 0.14, 8),
        g.sticker('fl-2744-fe0f', 2.96, 0.5, 0.08, -10),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [candyCane, silentNight, adventDoors, cosyQuarterly, sugarPlum, tinselTown, receiptOfJoy, groovyNoel, hoHoHo]
