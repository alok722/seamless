import { blob, designed, ELLIPSE, gradient, HEART, POLAROID, sky, SOFT_SHADOW, texture, torn, type Grid } from '../../designed/dsl'
import { readingOrder } from '../../../model/geometry'
import type { DesignedTemplate } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (photos: string[], t: DesignedTemplate): Idea => {
  const slots = t.build(t.slides, 'portrait').slots
  return { occasion: 'food', ...t, samples: readingOrder(slots.map((r, i) => ({ x: r.x, y: r.y, i }))).map((r) => photos[r.i]) }
}
const rule = (g: Grid, x: number, y: number, w: number, color: string) => g.shape('rect', x, y, w, 0.0022, color)

const brunchClub = idea(
  ['food/488.jpg', 'food/493.jpg', 'photo-dump/431.jpg', 'food/1080.jpg', 'food/999.jpg', 'food/835.jpg'],
  designed({ id: 'food-brunch-club', name: 'Brunch club', tags: ['food', 'bold'], slots: 6, slides: 4 }, (g) => {
    const plate = { ...ELLIPSE, shadow: SOFT_SHADOW, filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#FFF8EE', filter: 'vivid' as const }
    const ring = (x: number, y: number, s: number, fill = '#FFF8EE') => circle(g, x - 0.03, y - 0.024, s + 0.06, fill)
    return {
      background: gradient(0, [0, '#E63946'], [0.325, '#E63946'], [0.325, '#FFE8A3'], [0.675, '#FFE8A3'], [0.675, '#2A9D8F'], [0.9, '#2A9D8F'], [0.9, '#E63946'], [1, '#E63946']),
      slots: [
        g.square(0.08, 0.31, 0.84, plate),
        g.square(0.8, 0.03, 0.56, plate),
        g.slot(1.42, 0.05, 0.84, 0.42, card, -2),
        g.square(1.72, 0.5, 0.6, plate),
        g.slot(2.24, 0.42, 0.84, 0.52, card, 3),
        g.square(2.98, 0.04, 0.66, plate),
      ],
      underlay: [
        ring(0.08, 0.31, 0.84),
        ring(0.8, 0.03, 0.56),
        ring(1.72, 0.5, 0.6, '#1D1D1D'),
        ring(2.98, 0.04, 0.66),
        rotate(g.shape('rect', 1.06, 0.58, 0.54, 0.3, '#FFF8EE', 0, { cornerRadius: 18 }), -2),
      ],
      decorations: [
        g.text('headline', 'BRUNCH\nCLUB', 0.07, 0.03, 0.66, { fontSize: 180, color: '#FFE8A3', align: 'left', lineHeight: 0.95, shadow: { color: '#1D1D1D', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#1D1D1D', pill: { color: '#FFE8A3', padding: 14 } }),
        rotate(g.text('caption', "TODAY'S MENU", 1.1, 0.605, 0.46, { fontFamily: 'Anton', fontSize: 60, color: '#E63946', align: 'left' }), -2),
        rotate(g.text('caption', 'EGGS ........... YES\nPANCAKES .. ALSO YES\nMIMOSAS . OBVIOUSLY', 1.1, 0.69, 0.46, { fontFamily: 'Space Mono', fontSize: 29, fontWeight: 700, color: '#1D1D1D', align: 'left', lineHeight: 1.8 }), -2),
        g.sticker('labels-seal-starburst', 2.36, 0.07, 0.28, 8, '#E63946'),
        rotate(g.text('date', "CHEF'S\nKISS", 2.38, 0.141, 0.24, { fontSize: 56, color: '#FFF8EE', letterSpacing: 2, lineHeight: 0.95 }), 8),
        g.text('headline', 'SAME TABLE\nNEXT SUNDAY', 3.16, 0.62, 0.8, { fontSize: 140, color: '#FFE8A3', align: 'left', lineHeight: 0.98, shadow: { color: '#1D1D1D', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.sticker('fl-1f95e', 1.26, 0.46, 0.17, -8),
        g.sticker('fl-2615', 0.78, 0.76, 0.15, 10),
        g.sticker('fl-1f951', 2.7, 0.33, 0.13, 12),
        g.sticker('fl-1f950', 3.66, 0.4, 0.16, -10),
      ],
    }
  }),
)

const sundaySlowly = idea(
  ['food/493.jpg', 'food/488.jpg', 'food/1080.jpg', 'food/999.jpg', 'photo-dump/431.jpg', 'food/835.jpg'],
  designed({ id: 'food-sunday-slowly', name: 'Sunday, slowly', tags: ['food', 'editorial'], slots: 6, slides: 5 }, (g) => {
    const matte = { frame: 'matte' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, filter: 'warm' as const }
    const plain = { shadow: SOFT_SHADOW, filter: 'warm' as const }
    const ink = '#3B2F2F'
    const paprika = '#C8553D'
    const note = (t: string, x: number, y: number, w = 0.52) => g.text('caption', t, x, y, w, { fontFamily: 'Lora', fontSize: 38, italic: true, color: ink, align: 'left', lineHeight: 1.35 })
    return {
      background: texture('marble', ['#F7F3EC', '#EFE8DC', '#CFC4B2'], 4),
      slots: [
        g.slot(0.06, 0.32, 0.9, 0.62, matte, -1),
        g.slot(0.74, 0.04, 0.7, 0.38, plain, 2),
        g.slot(1.14, 0.46, 1.0, 0.48, matte, -1),
        g.slot(2.58, 0.06, 0.82, 0.52, plain),
        g.slot(3.12, 0.48, 1.04, 0.46, matte, 1),
        g.slot(4.3, 0.4, 0.64, 0.54, plain, -1),
      ],
      underlay: [g.shape('rect', 2.52, 0.03, 0.94, 0.58, '#A3B18A'), rule(g, 0.08, 0.29, 0.6, ink), rule(g, 4.08, 0.27, 0.84, ink)],
      decorations: [
        g.text('caption', 'Sunday,\nslowly.', 0.08, 0.05, 0.64, { fontFamily: 'Playfair Display', fontSize: 150, italic: true, color: ink, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'continue reading →', 0.6, 0.905, 0.34, { fontFamily: 'Lora', fontSize: 30, italic: true, color: paprika, align: 'center', pill: { color: '#F7F3EC', padding: 12 } }),
        note('Shakshuka. Notes of smoke,\nand regret for not\nordering two.', 1.5, 0.12, 0.52),
        g.text('caption', 'The coffee: strong.\nThe company: stronger.', 2.2, 0.66, 0.6, { fontFamily: 'Playfair Display', fontSize: 54, italic: true, color: paprika, align: 'left', lineHeight: 1.15 }),
        g.text('caption', 'The bill was\nworth it.', 4.08, 0.06, 0.86, { fontFamily: 'Playfair Display', fontSize: 110, italic: true, color: paprika, align: 'left', lineHeight: 1.0 }),
        note('Next issue: pancakes, obviously.', 4.08, 0.29, 0.84),
        g.sticker('ph-coffee', 2.24, 0.82, 0.11, 0, paprika),
        g.sticker('flower', 3.62, 0.2, 0.1, -8, '#A3B18A'),
        g.sticker('ph-fork-knife', 4.1, 0.38, 0.1, 0, ink),
      ],
    }
  }),
)

const brunchReceipts = idea(
  ['food/999.jpg', 'food/1080.jpg', 'food/835.jpg', 'photo-dump/431.jpg', 'food/488.jpg', 'photo-dump/882.jpg', 'valentines/429.jpg'],
  designed({ id: 'food-brunch-receipts', name: 'Brunch receipts', tags: ['food', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
    const film = 'film' as const
    const pol = { ...POLAROID, filter: film }
    const rip = (seed: number) => ({ ...torn(seed), filter: film })
    const ketchup = '#FF3C38'
    const ink = '#2E282A'
    const mono = { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700 as const, color: ink, align: 'left' as const, lineHeight: 1.45 }
    return {
      background: texture('terrazzo', ['#FFF7E6', '#FBE7C6', '#FF8C42'], 11),
      slots: [
        g.slot(0.05, 0.41, 0.92, 0.55, pol, 3),
        g.slot(0.8, 0.04, 0.58, 0.38, pol, -5),
        g.slot(1.12, 0.5, 0.86, 0.46, rip(3), -3),
        g.slot(1.56, 0.05, 0.76, 0.4, pol, 3),
        g.slot(2.4, 0.5, 0.9, 0.46, rip(8), 2),
        g.slot(3.5, 0.05, 0.84, 0.44, pol, -4),
        g.slot(3.36, 0.54, 0.66, 0.42, rip(14), -3),
      ],
      underlay: [
        rotate(g.shape('paper', 0.06, 0.03, 0.66, 0.34, '#FFFFFF'), -3),
        rotate(g.shape('paper', 4.12, 0.56, 0.82, 0.38, '#FFD93D'), 3),
      ],
      decorations: [
        rotate(g.text('caption', 'Brunch\nReceipts', 0.1, 0.05, 0.6, { fontFamily: 'Abril Fatface', fontSize: 120, color: ketchup, align: 'left', lineHeight: 0.98 }), -3),
        rotate(g.text('caption', '1x HANGOVER CURE ... 12.00\n2x PANCAKES ....... 18.00\n1x MIMOSA (OR 3) ... 9.00\nTOTAL ......... WORTH IT', 0.1, 0.235, 0.6, { ...mono, fontSize: 24, lineHeight: 1.4 }), -3),
        g.tape(0.5, 0.405, -6),
        g.tape(1.1, 0.04, 8),
        g.tape(1.94, 0.045, -4),
        g.tape(3.92, 0.045, 6),
        g.sticker('scraps-sticky-yellow', 0.7, 0.73, 0.25, 5),
        rotate(g.text('handwritten', "there's\ndessert →", 0.725, 0.785, 0.2, { fontSize: 46, color: ink, lineHeight: 1.0 }), 5),
        g.sticker('bubbles-round', 2.38, 0.05, 0.38, -4, '#FFFFFF'),
        rotate(g.text('handwritten', 'is this\noat milk?', 2.42, 0.115, 0.3, { fontSize: 54, color: ink, lineHeight: 1.0 }), -4),
        g.text('handwritten', 'the waffle was\nthe main character', 3.04, 0.1, 0.44, { fontSize: 58, color: ink, align: 'left', lineHeight: 1.05 }),
        g.sticker('scribbles-wavy-underline', 3.04, 0.11, 0.3, 0, ketchup),
        rotate(g.text('caption', 'full &\nhappy', 4.2, 0.6, 0.7, { fontFamily: 'Abril Fatface', fontSize: 150, color: ketchup, align: 'left', lineHeight: 0.95 }), 3),
        g.sticker('fl-1f95e', 4.5, 0.12, 0.26, -8),
        g.sticker('fl-1f9c7', 2.12, 0.42, 0.14, -10),
        g.sticker('retro-cherry', 3.2, 0.46, 0.12, -12),
      ],
    }
  }),
)

const nightMarket = idea(
  ['food/686.jpg', 'city-break/342.jpg', 'photo-dump/797.jpg', 'food/999.jpg', 'food/1060.jpg', 'food/488.jpg'],
  designed({ id: 'food-night-market', name: 'Night market', tags: ['food', 'neon'], slots: 6, slides: 5 }, (g) => {
    const pink = '#FF2BD6'
    const cyan = '#00F0FF'
    const yellow = '#FFE600'
    const glow = (c: string) => ({ color: c, blur: 26, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 28, offsetY: 0 }, filter: 'cool' as const })
    const box = (x: number, y: number, w: number, h: number, c: string) => g.shape('rect', x, y, w, h, 'rgba(0,0,0,0)', 0, { stroke: { color: c, width: 5 }, cornerRadius: 22 })
    const mono = (t: string, x: number, y: number, w: number, c: string, fontSize = 26) => g.text('caption', t, x, y, w, { fontFamily: 'Space Mono', fontSize, fontWeight: 700, color: c, align: 'left', letterSpacing: 2, lineHeight: 1.5 })
    return {
      background: gradient(90, [0, '#0B0221'], [0.7, '#1E0638'], [1, '#2A0845']),
      slots: [
        g.slot(0.06, 0.35, 0.9, 0.6, neon(pink), -2),
        g.slot(0.66, 0.04, 0.7, 0.36, neon(cyan), 3),
        g.slot(1.26, 0.48, 0.98, 0.46, neon(yellow), 2),
        g.slot(2.36, 0.05, 0.96, 0.46, neon(pink), -2),
        g.slot(3.36, 0.46, 0.98, 0.48, neon(cyan), 2),
        g.slot(4.4, 0.33, 0.54, 0.6, neon(yellow), -2),
      ],
      underlay: [g.shape('rect', 0, 0.972, 5, 0.006, pink), box(2.3, 0.6, 0.64, 0.16, cyan)],
      decorations: [
        g.text('date', 'NIGHT\nMARKET', 0.08, 0.04, 0.56, { fontSize: 210, color: cyan, align: 'left', lineHeight: 0.88, letterSpacing: 4, shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.72, 0.905, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#0B0221', pill: { color: yellow, padding: 14 } }),
        g.text('handwritten', 'ate everything,\nregret nothing', 1.44, 0.07, 0.56, { fontFamily: 'Pacifico', fontSize: 60, color: yellow, align: 'left', lineHeight: 1.25, shadow: glow(yellow) }),
        mono('STALL 07 · MANGO STICKY RICE\nQUEUE: 25 MIN\nWORTH IT: YES', 2.34, 0.627, 0.58, '#FFFFFF', 30),
        g.text('handwritten', 'spice level:\nsend milk', 3.4, 0.07, 0.56, { fontFamily: 'Pacifico', fontSize: 56, color: yellow, align: 'left', lineHeight: 1.3, shadow: glow(yellow) }),
        ...[0, 1, 2].map((i) => g.sticker('fl-1f336-fe0f', 3.7 + i * 0.09, 0.07, 0.1, -10 + i * 8)),
        g.text('date', 'TOO FULL\nTO WALK', 4.08, 0.06, 0.86, { fontSize: 170, color: pink, align: 'left', lineHeight: 0.9, letterSpacing: 3, shadow: glow(pink) }),
        g.sticker('fl-1f35c', 4.76, 0.25, 0.2, 8),
        g.sticker('fl-1f95f', 1.04, 0.8, 0.14, -12),
        g.sticker('twinkle', 0.56, 0.1, 0.08, 0, yellow),
      ],
    }
  }),
)

const marketHaul = idea(
  ['food/75.jpg', 'food/1080.jpg', 'food/674.jpg', 'summer/517.jpg', 'valentines/429.jpg', 'summer/824.jpg', 'food/292.jpg'],
  designed({ id: 'food-market-haul', name: 'Market haul', tags: ['food', 'retro'], slots: 7, slides: 6 }, (g) => {
    const brown = '#3D1F0E'
    const orange = '#E4572E'
    const mustard = '#F2A900'
    const avocado = '#7A8C2E'
    const v = 'vintage' as const
    const arch = { mask: { kind: 'arch' as const }, shadow: SOFT_SHADOW, filter: v }
    const rnd = { cornerRadius: 28, shadow: SOFT_SHADOW, filter: v }
    const oval = { ...ELLIPSE, shadow: SOFT_SHADOW, filter: v }
    const script = (t: string, x: number, y: number, w: number, c = orange, size = 66) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontSize: size, fontWeight: 700, color: c, align: 'left', lineHeight: 1.05 })
    return {
      background: gradient(90, [0, '#FFF1D6'], [0.8, '#FFF1D6'], [0.8, mustard], [0.85, mustard], [0.85, orange], [0.9, orange], [0.9, brown], [1, brown]),
      slots: [
        g.slot(0.06, 0.28, 0.74, 0.68, arch),
        g.slot(0.88, 0.05, 0.84, 0.42, rnd, 3),
        g.slot(1.26, 0.52, 1.0, 0.42, rnd, -2),
        g.slot(2.36, 0.05, 0.84, 0.6, arch),
        g.square(3.26, 0.44, 0.66, oval),
        g.slot(3.9, 0.05, 0.9, 0.44, rnd, -3),
        g.slot(4.5, 0.52, 1.0, 0.42, rnd, 2),
      ],
      underlay: [circle(g, 0.02, 0.265, 0.82, mustard), circle(g, 2.3, 0.02, 0.96, avocado), circle(g, 5.52, 0.5, 0.44, orange)],
      decorations: [
        g.text('caption', 'Market\nHaul', 0.08, 0.04, 0.6, { fontFamily: 'DM Serif Display', fontSize: 160, color: brown, align: 'left', lineHeight: 0.9 }),
        g.text('caption', 'SWIPE →', 0.8, 0.72, 0.18, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: brown, pill: { color: mustard, padding: 14 } }),
        g.sticker('retro-sunburst', 1.76, 0.06, 0.34, 0, orange),
        g.text('date', 'FRESH\nAS\nHECK', 1.84, 0.158, 0.18, { fontSize: 36, color: '#FFF1D6', lineHeight: 0.95, letterSpacing: 1 }),
        script('picked at 8am,\neaten by 9', 2.6, 0.655, 0.36, '#FFF1D6', 56),
        g.text('caption', 'STRAWBERRIES ...... $4\nPEACHES ............... $6\nGRAPES .................. $5\nNOT SHARING .. PRICELESS', 3.24, 0.07, 0.62, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.6 }),
        g.text('caption', 'See you next\nSaturday', 5.08, 0.12, 0.86, { fontFamily: 'DM Serif Display', fontSize: 124, color: brown, align: 'left', lineHeight: 0.95 }),
        g.sticker('fl-1f34b', 0.7, 0.62, 0.13, 12),
        g.sticker('fl-1f353', 1.14, 0.44, 0.12, -8),
        g.sticker('fl-1f351', 4.12, 0.44, 0.13, -10),
        g.sticker('retro-daisy', 3.1, 0.6, 0.12, 0),
        g.sticker('ph-basket', 5.66, 0.57, 0.16, -6, brown),
      ],
    }
  }),
)

const sugarRush = idea(
  ['food/999.jpg', 'food/1080.jpg', 'food/835.jpg', 'valentines/429.jpg', 'food/493.jpg'],
  designed({ id: 'food-sugar-rush', name: 'Sugar rush', tags: ['food', 'y2k'], slots: 5, slides: 3 }, (g) => {
    const ink = '#1B1036'
    const pink = '#FF5FB8'
    const f = 'fade' as const
    const win = (x: number, y: number, w: number, h: number, bar = pink) => [
      g.shape('rect', x + 0.015, y + 0.012, w, h, ink, 0, { cornerRadius: 16 }),
      g.shape('rect', x, y, w, h, '#FFFFFF', 0, { stroke: { color: ink, width: 4 }, cornerRadius: 16 }),
      g.shape('rect', x, y, w, 0.045, bar, 0, { stroke: { color: ink, width: 4 }, cornerRadius: 16 }),
      ...[0, 1, 2].map((i) => circle(g, x + 0.025 + i * 0.04, y + 0.011, 0.028, '#FFFFFF')),
    ]
    const inside = (x: number, y: number, w: number, h: number) => g.slot(x + 0.02, y + 0.055, w - 0.04, h - 0.075, { cornerRadius: 6, filter: f })
    const chrome = { color: '#FFFFFF', stroke: { color: ink, width: 7 }, shadow: { color: pink, blur: 0, offsetX: 9, offsetY: 9 } }
    return {
      background: texture('mesh', ['#C9B6FF', '#FFC8EC', '#A8E6FF'], 5),
      slots: [
        inside(0.05, 0.3, 0.92, 0.66),
        g.square(0.76, 0.02, 0.5, { ...HEART, shadow: SOFT_SHADOW, filter: f }),
        inside(1.1, 0.46, 0.8, 0.5),
        g.square(1.84, 0.5, 0.54, { ...blob(9), filter: f }),
        inside(2.24, 0.04, 0.7, 0.46),
      ],
      underlay: [...win(0.05, 0.3, 0.92, 0.66), ...win(1.1, 0.46, 0.8, 0.5, '#A8E6FF'), ...win(2.24, 0.04, 0.7, 0.46, '#C9B6FF')],
      decorations: [
        g.text('caption', 'SUGAR\nRUSH', 0.08, 0.03, 0.6, { fontFamily: 'Poppins', fontSize: 170, fontWeight: 700, align: 'left', lineHeight: 0.95, ...chrome }),
        g.text('caption', 'one_more_bite.exe', 0.2, 0.308, 0.5, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, align: 'left' }),
        g.text('caption', 'NEXT >>', 0.78, 0.905, 0.17, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: pink, padding: 14 } }),
        g.text('caption', 'no thoughts,\njust frosting', 1.32, 0.08, 0.62, { fontFamily: 'Permanent Marker', fontSize: 66, color: ink, align: 'left', lineHeight: 1.1 }),
        g.text('caption', 'LOADING CAVITIES... 80%', 1.32, 0.23, 0.38, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', align: 'left', pill: { color: ink, padding: 12 } }),
        g.text('caption', 'BRB,\nDENTIST', 2.28, 0.55, 0.66, { fontFamily: 'Poppins', fontSize: 140, fontWeight: 700, align: 'right', lineHeight: 0.95, ...chrome }),
        g.sticker('retro-chrome-sparkle', 0.58, 0.13, 0.14, 8),
        g.sticker('retro-y2k-star', 2.06, 0.36, 0.12, 10),
        g.sticker('fl-1f9c1', 1.98, 0.07, 0.15, 8),
        g.sticker('fl-1f369', 2.76, 0.8, 0.14, -12),
      ],
    }
  }),
)

const feastIssue = idea(
  ['food/999.jpg', 'food/292.jpg', 'food/488.jpg', 'food/835.jpg', 'food/1060.jpg'],
  designed({ id: 'food-feast-issue', name: 'The feast issue', tags: ['food', 'magazine'], slots: 5, slides: 4 }, (g) => {
    const red = '#B5121B'
    const ink = '#141414'
    const m = { filter: 'matte' as const }
    const lbl = (t: string, x: number, y: number, w: number, c = ink, align: 'left' | 'center' | 'right' = 'left') => g.text('caption', t, x, y, w, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: c, align, letterSpacing: 5 })
    const bars = [0, 2, 3, 6, 8, 9, 12, 13, 15, 18, 19, 21, 24, 26, 27, 30].map((b, i) => g.shape('rect', 3.71 + b * 0.0068, 0.875, i % 3 ? 0.0045 : 0.009, 0.06, ink))
    return {
      background: texture('linen', ['#FFF4E4', '#F2E4CC'], 8),
      slots: [
        g.slot(0.06, 0.3, 0.88, 0.65, m),
        g.slot(1.06, 0.36, 0.64, 0.58, m),
        g.slot(1.78, 0.05, 0.6, 0.48, m),
        g.slot(2.06, 0.58, 1.02, 0.37, m),
        g.slot(3.12, 0.42, 0.82, 0.4, m),
      ],
      underlay: [g.shape('rect', 3.7, 0.86, 0.24, 0.09, '#FFFFFF'), rule(g, 1.06, 0.06, 0.62, ink), rule(g, 3.12, 0.36, 0.82, ink)],
      decorations: [
        g.text('caption', 'FEAST', 0.06, 0.01, 0.88, { fontFamily: 'DM Serif Display', fontSize: 300, color: red, lineHeight: 1, letterSpacing: 6 }),
        lbl('ISSUE 07 · THE DINNER PARTY ISSUE · NOV 2026', 0.06, 0.245, 0.88, ink, 'center'),
        g.shape('rect', 0.72, 0.272, 0.64, 0.065, red),
        lbl('INSIDE: THE MENU →', 0.76, 0.289, 0.56, '#FFFFFF', 'center'),
        g.text('caption', 'CONTENTS\n02  The table, set twice\n03  Pasta from scratch(ish)\n04  The dessert incident\n05  Who stayed till 2am', 1.06, 0.075, 0.68, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.75 }),
        g.text('caption', '“Who made\nthe sauce?”', 2.44, 0.1, 0.54, { fontFamily: 'Playfair Display', fontSize: 92, italic: true, color: red, align: 'left', lineHeight: 1.05 }),
        g.text('caption', "That's a\nwrap.", 3.1, 0.06, 0.86, { fontFamily: 'DM Serif Display', fontSize: 170, color: red, align: 'left', lineHeight: 0.95 }),
        g.sticker('fl-1f35d', 3.74, 0.1, 0.17, -8),
        g.sticker('fl-1f377', 2.84, 0.38, 0.12, 10),
        g.sticker('ph-fork-knife', 1.8, 0.62, 0.1, 0, red),
        ...bars,
      ],
    }
  }),
)

const coffeePassport = idea(
  ['food/1060.jpg', 'photo-dump/431.jpg', 'photo-dump/42.jpg', 'photo-dump/882.jpg', 'holidays/755.jpg', 'photo-dump/691.jpg', 'valentines/365.jpg', 'photo-dump/163.jpg', 'food/835.jpg'],
  designed({ id: 'food-coffee-passport', name: 'Coffee passport', tags: ['food', 'stationery'], slots: 9, slides: 7 }, (g) => {
    const ink = '#2B1B12'
    const cobalt = '#2348C8'
    const cream = '#FFF8EC'
    const pr = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, filter: 'warm' as const }
    const card = { x: 3.06, y: 0.08, w: 0.86, h: 0.38 }
    return {
      background: texture('kraft', ['#C9A66B', '#B38D56'], 3),
      slots: [
        g.slot(0.06, 0.33, 0.88, 0.61, pr, -2),
        g.slot(0.88, 0.06, 0.86, 0.44, pr, 3),
        g.slot(1.22, 0.53, 0.96, 0.41, pr, -2),
        g.slot(2.06, 0.06, 0.86, 0.44, pr, -3),
        g.slot(2.44, 0.53, 0.96, 0.41, pr, 2),
        g.slot(3.62, 0.53, 0.96, 0.41, pr, -3),
        g.slot(4.3, 0.06, 0.86, 0.44, pr, 2),
        g.slot(4.84, 0.53, 0.96, 0.41, pr, 3),
        g.slot(5.56, 0.06, 0.86, 0.44, pr, -2),
      ],
      underlay: [g.shape('rect', 0, 0.035, 7, 0.006, ink), g.shape('rect', 0, 0.96, 7, 0.006, ink), g.shape('rect', card.x, card.y, card.w, card.h, cream, -2, { cornerRadius: 12 })],
      decorations: [
        g.text('date', 'COFFEE\nPASSPORT', 0.08, 0.065, 0.6, { fontSize: 180, color: ink, align: 'left', lineHeight: 0.88, letterSpacing: 4 }),
        g.text('caption', 'NEXT STAMP →', 0.6, 0.9, 0.34, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cream, pill: { color: cobalt, padding: 14 } }),
        g.sticker('ph-coffee', 0.64, 0.1, 0.16, 8, ink),
        rotate(g.text('caption', 'STAMPS · 5 CAFÉS · 1 WEEKEND\nFLAT WHITE — oat, obviously\nCORTADO — tiny cup, huge opinions\nPOUR-OVER — took eleven minutes\nICED LATTE — it was 9°C\nESPRESSO — drank it standing up', card.x + 0.05, card.y + 0.045, card.w - 0.1, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.7 }), -2),
        g.sticker('labels-postmark', 3.66, 0.3, 0.22, -12, cobalt),
        g.sticker('labels-postmark', 1.5, 0.38, 0.2, 10, cobalt),
        g.sticker('labels-postmark', 4.98, 0.4, 0.2, -6, cobalt),
        g.text('date', 'VISA\nEXPIRED', 6.08, 0.54, 0.86, { fontSize: 200, color: ink, align: 'left', lineHeight: 0.88, letterSpacing: 4 }),
        g.text('handwritten', '(out of beans)', 6.08, 0.82, 0.8, { fontSize: 72, color: cobalt, align: 'left' }),
        g.sticker('labels-stamp-solid', 6.52, 0.08, 0.36, 10, cobalt),
        rotate(g.text('date', 'DENIED:\nDECAF', 6.56, 0.15, 0.28, { fontSize: 62, color: cream, lineHeight: 0.95 }), 10),
      ],
    }
  }),
)

const picnicSzn = idea(
  ['anniversary/1012.jpg', 'food/674.jpg', 'food/1080.jpg', 'summer/824.jpg', 'valentines/429.jpg', 'summer/517.jpg'],
  designed({ id: 'food-picnic-szn', name: 'Picnic szn', tags: ['food', 'sky'], slots: 6, slides: 4 }, (g) => {
    const red = '#E23B4E'
    const pol = { ...POLAROID, filter: 'warm' as const }
    const soft = { color: 'rgba(20,40,80,0.35)', blur: 14, offsetX: 0, offsetY: 4 }
    const blanket = [
      g.shape('rect', 0, 0.74, 4, 0.26, '#FFFFFF'),
      ...Array.from({ length: 20 }, (_, i) => g.shape('rect', i * 0.2, 0.74, 0.1, 0.26, 'rgba(226,59,78,0.55)')),
      ...Array.from({ length: 4 }, (_, i) => g.shape('rect', 0, 0.74 + i * 0.07, 4, 0.035, 'rgba(226,59,78,0.55)')),
    ]
    return {
      background: sky('kloofendal_48d_partly_cloudy_puresky', 0, 0),
      slots: [
        g.slot(0.07, 0.36, 0.88, 0.58, pol, -4),
        g.slot(0.7, 0.04, 0.66, 0.38, pol, 5),
        g.slot(1.2, 0.46, 0.96, 0.46, pol, 3),
        g.slot(2.56, 0.05, 0.84, 0.46, pol, -4),
        g.slot(2.24, 0.54, 0.68, 0.4, pol, 4),
        g.slot(3.48, 0.08, 0.46, 0.42, pol, 4),
      ],
      underlay: blanket,
      decorations: [
        g.text('handwritten', 'picnic\nszn', 0.08, 0.03, 0.6, { fontFamily: 'Pacifico', fontSize: 150, color: '#FFFFFF', align: 'left', lineHeight: 1.05, stroke: { color: red, width: 7 }, shadow: { color: red, blur: 0, offsetX: 5, offsetY: 6 } }),
        g.text('caption', 'SUN · 1PM · THE BIG OAK', 0.12, 0.315, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: red, letterSpacing: 2, pill: { color: '#FFFFFF', padding: 14 } }),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: red, padding: 14 } }),
        g.text('handwritten', 'bring snacks,\nnot plans', 1.42, 0.08, 0.5, { fontSize: 88, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', '5/5 ants\nagree', 2.22, 0.1, 0.32, { fontSize: 88, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', 'same blanket,\nnext sunday?', 3.07, 0.57, 0.9, { fontFamily: 'Pacifico', fontSize: 96, color: '#FFFFFF', align: 'left', lineHeight: 1.15, stroke: { color: red, width: 6 }, shadow: { color: red, blur: 0, offsetX: 4, offsetY: 5 } }),
        g.sticker('sun', 1.88, 0.1, 0.16, 0, '#FFD23F'),
        g.sticker('fl-1f349', 0.84, 0.68, 0.15, -10),
        g.sticker('fl-1f353', 1.04, 0.86, 0.12, 12),
        g.sticker('fl-1f41d', 2.94, 0.46, 0.1, 15),
        g.sticker('fl-1f98b', 3.84, 0.46, 0.12, -10),
        g.sticker('fl-1f377', 3.74, 0.82, 0.13, 8),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [brunchClub, sundaySlowly, brunchReceipts, nightMarket, marketHaul, sugarRush, feastIssue, coffeePassport, picnicSzn]
