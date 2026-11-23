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
  ['food/488.jpg', 'food/493.jpg', 'food/999.jpg', 'food/1080.jpg', 'photo-dump/431.jpg', 'food/835.jpg'],
  designed({ id: 'food-brunch-club', name: 'Brunch club', tags: ['food', 'bold'], slots: 6, slides: 4 }, (g) => {
    const plate = { ...ELLIPSE, shadow: SOFT_SHADOW, filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#FFF8EE', filter: 'vivid' as const }
    return {
      background: gradient(0, [0, '#E63946'], [0.325, '#E63946'], [0.325, '#FFE8A3'], [0.675, '#FFE8A3'], [0.675, '#2A9D8F'], [0.9, '#2A9D8F'], [0.9, '#E63946'], [1, '#E63946']),
      slots: [
        g.square(0.18, 0.45, 0.64, plate),
        g.square(0.86, 0.06, 0.42, plate),
        g.slot(1.72, 0.5, 0.66, 0.42, card, 3),
        g.square(2.1, 0.07, 0.5, plate),
        g.slot(2.8, 0.1, 0.5, 0.36, card, -3),
        g.square(3.44, 0.1, 0.46, plate),
      ],
      underlay: [
        circle(g, 0.15, 0.426, 0.7, '#FFF8EE'),
        circle(g, 0.84, 0.044, 0.46, '#FFF8EE'),
        circle(g, 2.08, 0.054, 0.54, '#1D1D1D'),
        circle(g, 3.42, 0.084, 0.5, '#FFF8EE'),
        rotate(g.shape('rect', 1.08, 0.44, 0.58, 0.44, '#FFF8EE', 0, { cornerRadius: 18 }), -2),
      ],
      decorations: [
        g.text('headline', 'BRUNCH\nCLUB', 0.08, 0.04, 0.84, { fontSize: 230, color: '#FFE8A3', align: 'left', lineHeight: 0.95, shadow: { color: '#1D1D1D', blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', 'EST. 2026 · MEMBERS: 4', 0.08, 0.37, 0.5, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#FFF8EE', align: 'left', pill: { color: '#1D1D1D', padding: 16 } }),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#1D1D1D', pill: { color: '#FFE8A3', padding: 14 } }),
        rotate(g.text('caption', "TODAY'S MENU", 1.12, 0.47, 0.5, { fontFamily: 'Anton', fontSize: 64, color: '#E63946', align: 'left' }), -2),
        rotate(g.text('caption', 'EGGS ........... YES\nPANCAKES .. ALSO YES\nMIMOSAS . OBVIOUSLY', 1.12, 0.58, 0.52, { fontFamily: 'Space Mono', fontSize: 31, fontWeight: 700, color: '#1D1D1D', align: 'left', lineHeight: 1.9 }), -2),
        rotate(g.text('handwritten', 'no notes, chef', 1.12, 0.79, 0.5, { fontSize: 54, color: '#2A9D8F', align: 'left' }), -2),
        g.text('handwritten', 'rated 5 forks', 2.44, 0.86, 0.52, { fontSize: 60, color: '#1D1D1D', align: 'left' }),
        g.text('headline', 'SAME TABLE\nNEXT SUNDAY', 3.07, 0.56, 0.88, { fontSize: 150, color: '#FFE8A3', align: 'left', lineHeight: 0.98, shadow: { color: '#1D1D1D', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'BRUNCH CLUB · TABLE 4 · 11AM', 3.07, 0.83, 0.62, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFF8EE', align: 'left', pill: { color: '#1D1D1D', padding: 14 } }),
        g.sticker('labels-seal-starburst', 2.5, 0.49, 0.3, 8, '#E63946'),
        rotate(g.text('date', "CHEF'S\nKISS", 2.53, 0.57, 0.24, { fontSize: 58, color: '#FFF8EE', letterSpacing: 2, lineHeight: 0.95 }), 8),
        ...[0, 1, 2, 3, 4].map((i) => g.sticker('ph-fork-knife', 2.45 + i * 0.09, 0.8, 0.07, 0, '#E63946')),
        g.sticker('fl-1f95e', 1.68, 0.3, 0.2, -8),
        g.sticker('fl-2615', 0.72, 0.68, 0.16, 10),
        g.sticker('fl-1f951', 1.36, 0.06, 0.14, 12),
        g.sticker('fl-1f950', 3.76, 0.47, 0.16, -10),
        g.sticker('fl-1f374', 3.76, 0.86, 0.14, 8),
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
    const label = (t: string, x: number, y: number, w = 0.5) => g.text('caption', t, x, y, w, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: paprika, align: 'left', letterSpacing: 5, uppercase: true })
    const note = (t: string, x: number, y: number, w = 0.52) => g.text('caption', t, x, y, w, { fontFamily: 'Lora', fontSize: 38, italic: true, color: ink, align: 'left', lineHeight: 1.35 })
    const folio = (i: number) => g.text('caption', `0${i + 1} / 05`, i + 0.06, 0.945, 0.3, { fontFamily: 'Inter', fontSize: 20, color: ink, align: 'left', letterSpacing: 4 })
    return {
      background: texture('marble', ['#F7F3EC', '#EFE8DC', '#CFC4B2'], 4),
      slots: [
        g.slot(0.08, 0.46, 0.5, 0.44, matte),
        g.slot(0.7, 0.18, 0.66, 0.42, plain),
        g.slot(1.52, 0.1, 0.38, 0.34, matte),
        g.slot(1.66, 0.54, 0.64, 0.36, plain),
        g.slot(2.7, 0.12, 0.6, 0.4, plain),
        g.slot(3.66, 0.5, 0.66, 0.4, matte),
      ],
      underlay: [g.shape('rect', 2.62, 0.08, 0.76, 0.48, '#A3B18A'), rule(g, 0.08, 0.4, 0.5, ink), rule(g, 4.08, 0.44, 0.84, ink)],
      decorations: [
        label('A BRUNCH JOURNAL — NO. 12', 0.08, 0.05, 0.84),
        g.text('caption', 'Sunday,\nslowly.', 0.08, 0.09, 0.84, { fontFamily: 'Playfair Display', fontSize: 170, italic: true, color: ink, align: 'left', lineHeight: 1.0 }),
        g.text('caption', 'Fig. 1 — the good table by the window', 0.08, 0.915, 0.6, { fontFamily: 'Inter', fontSize: 20, color: ink, align: 'left' }),
        g.text('caption', 'continue reading →', 0.62, 0.86, 0.32, { fontFamily: 'Lora', fontSize: 32, italic: true, color: paprika, align: 'right' }),
        label('COURSE 01', 1.06, 0.66),
        note('Strawberries & yogurt.\nNotes of: June.', 1.06, 0.7, 0.56),
        label('COURSE 02', 2.06, 0.1),
        note('Shakshuka. Notes of smoke,\nand regret for not\nordering two.', 2.06, 0.14, 0.56),
        g.text('caption', 'The coffee: strong.\nThe company: stronger.', 2.36, 0.64, 0.6, { fontFamily: 'Playfair Display', fontSize: 58, italic: true, color: paprika, align: 'left', lineHeight: 1.15 }),
        label('COURSE 03', 3.42, 0.14),
        note('Pastries. Notes of:\nbutter, mostly joy.', 3.42, 0.18, 0.54),
        g.sticker('ph-coffee', 3.12, 0.66, 0.12, 0, paprika),
        g.sticker('flower', 3.4, 0.78, 0.1, -8, '#A3B18A'),
        g.text('caption', 'The bill was\nworth it.', 4.08, 0.14, 0.86, { fontFamily: 'Playfair Display', fontSize: 150, italic: true, color: paprika, align: 'left', lineHeight: 1.0 }),
        label('THANKS FOR READING — SAM & JO', 4.08, 0.47, 0.84),
        note('Next issue:\npancakes, obviously.', 4.42, 0.6, 0.52),
        g.sticker('ph-fork-knife', 4.44, 0.76, 0.1, 0, ink),
        ...[0, 1, 2, 3, 4].map(folio),
      ],
    }
  }),
)

const brunchReceipts = idea(
  ['food/999.jpg', 'food/1080.jpg', 'photo-dump/431.jpg', 'food/493.jpg', 'food/835.jpg', 'food/488.jpg', 'photo-dump/882.jpg', 'photo-dump/42.jpg', 'valentines/429.jpg'],
  designed({ id: 'food-brunch-receipts', name: 'Brunch receipts', tags: ['food', 'scrapbook'], slots: 9, slides: 5 }, (g) => {
    const film = 'film' as const
    const pol = { ...POLAROID, filter: film }
    const rip = (seed: number) => ({ ...torn(seed), filter: film })
    const ketchup = '#FF3C38'
    const ink = '#2E282A'
    const mono = { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700 as const, color: ink, align: 'left' as const, lineHeight: 1.45 }
    return {
      background: texture('terrazzo', ['#FFF7E6', '#FBE7C6', '#FF8C42'], 11),
      slots: [
        g.slot(0.14, 0.5, 0.56, 0.42, pol, 4),
        g.slot(0.84, 0.34, 0.5, 0.32, pol, -5),
        g.slot(1.42, 0.06, 0.42, 0.34, pol, 3),
        g.slot(1.1, 0.72, 0.32, 0.24, rip(3), -4),
        g.slot(1.78, 0.56, 0.48, 0.36, rip(8), 2),
        g.slot(2.36, 0.52, 0.46, 0.4, pol, 3),
        g.slot(2.76, 0.08, 0.48, 0.34, pol, -4),
        g.slot(3.3, 0.5, 0.42, 0.36, rip(14), -3),
        g.slot(3.8, 0.56, 0.5, 0.34, rip(21), 5),
      ],
      underlay: [
        rotate(g.shape('paper', 0.06, 0.03, 0.72, 0.42, '#FFFFFF'), -3),
        rotate(g.shape('paper', 4.1, 0.08, 0.8, 0.4, '#FFD93D'), 3),
      ],
      decorations: [
        rotate(g.text('caption', 'Brunch\nReceipts', 0.1, 0.05, 0.64, { fontFamily: 'Abril Fatface', fontSize: 130, color: ketchup, align: 'left', lineHeight: 0.98 }), -3),
        rotate(g.text('caption', '1x HANGOVER CURE ... 12.00\n2x PANCAKES ....... 18.00\n1x MIMOSA (OR 3) ... 9.00\nTOTAL ......... WORTH IT', 0.1, 0.25, 0.66, mono), -3),
        g.tape(0.42, 0.495, -6),
        g.tape(1.08, 0.33, 8),
        g.tape(1.62, 0.055, -4),
        g.tape(2.0, 0.55, 5),
        g.tape(2.6, 0.51, -7),
        g.tape(3.0, 0.07, 6),
        g.tape(4.04, 0.55, -5),
        g.text('handwritten', "there's\ndessert →", 0.7, 0.8, 0.28, { fontSize: 50, color: ink, align: 'left', lineHeight: 1.0 }),
        g.sticker('scraps-sticky-yellow', 1.5, 0.42, 0.28, 5),
        rotate(g.text('handwritten', 'order the\nspecial.\ntrust me', 1.53, 0.47, 0.24, { fontSize: 44, color: ink, lineHeight: 1.0 }), 5),
        g.sticker('bubbles-round', 2.06, 0.06, 0.4, -4, '#FFFFFF'),
        rotate(g.text('handwritten', 'is this\noat milk?', 2.11, 0.13, 0.3, { fontSize: 56, color: ink, lineHeight: 1.0 }), -4),
        g.text('handwritten', 'the waffle was\nthe main character', 3.3, 0.18, 0.62, { fontSize: 62, color: ink, align: 'left', lineHeight: 1.05 }),
        g.sticker('scribbles-wavy-underline', 3.3, 0.164, 0.34, 0, ketchup),
        rotate(g.text('caption', 'full &\nhappy', 4.16, 0.1, 0.7, { fontFamily: 'Abril Fatface', fontSize: 170, color: ketchup, align: 'left', lineHeight: 0.95 }), 3),
        g.text('caption', 'SAME BOOTH · NEXT SUNDAY', 4.36, 0.92, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFF7E6', pill: { color: ink, padding: 12 } }),
        g.sticker('fl-1f95e', 4.5, 0.6, 0.26, -8),
        g.sticker('fl-1f373', 0.78, 0.6, 0.12, 12),
        g.sticker('fl-1f9c7', 3.62, 0.38, 0.14, -10),
        g.sticker('fl-1f9cb', 2.86, 0.62, 0.14, 8),
        g.sticker('retro-cherry', 1.86, 0.4, 0.12, -12),
        g.sticker('washi-gingham-red', 3.3, 0.86, 0.18, -8),
        g.sticker('scraps-coffee-ring', 2.2, 0.82, 0.18, 0, '#B9772E'),
      ],
    }
  }),
)

const nightMarket = idea(
  ['food/686.jpg', 'city-break/342.jpg', 'photo-dump/797.jpg', 'food/999.jpg', 'food/1060.jpg', 'food/835.jpg', 'food/488.jpg', 'food/292.jpg'],
  designed({ id: 'food-night-market', name: 'Night market', tags: ['food', 'neon'], slots: 8, slides: 5 }, (g) => {
    const pink = '#FF2BD6'
    const cyan = '#00F0FF'
    const yellow = '#FFE600'
    const glow = (c: string) => ({ color: c, blur: 26, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 28, offsetY: 0 }, filter: 'cool' as const })
    const box = (x: number, y: number, w: number, h: number, c: string) => g.shape('rect', x, y, w, h, 'rgba(0,0,0,0)', 0, { stroke: { color: c, width: 5 }, cornerRadius: 22 })
    const mono = (t: string, x: number, y: number, w: number, c: string) => g.text('caption', t, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: c, align: 'left', letterSpacing: 2, lineHeight: 1.5 })
    return {
      background: gradient(90, [0, '#0B0221'], [0.7, '#1E0638'], [1, '#2A0845']),
      slots: [
        g.slot(0.08, 0.54, 0.6, 0.38, neon(pink), -2),
        g.slot(0.76, 0.16, 0.54, 0.34, neon(cyan), 3),
        g.slot(1.42, 0.08, 0.48, 0.34, neon(yellow), -2),
        g.slot(1.7, 0.54, 0.6, 0.36, neon(pink), 2),
        g.slot(2.4, 0.56, 0.52, 0.34, neon(cyan), -3),
        g.slot(2.76, 0.12, 0.54, 0.34, neon(yellow), 3),
        g.slot(3.42, 0.1, 0.46, 0.32, neon(pink), -2),
        g.slot(3.72, 0.56, 0.58, 0.36, neon(cyan), 3),
      ],
      underlay: [g.shape('rect', 0, 0.972, 5, 0.006, pink), box(2.06, 0.08, 0.62, 0.38, cyan), box(3.06, 0.5, 0.56, 0.36, yellow)],
      decorations: [
        g.text('handwritten', 'open late', 0.08, 0.04, 0.6, { fontFamily: 'Pacifico', fontSize: 84, color: pink, align: 'left', shadow: glow(pink) }),
        g.text('date', 'NIGHT\nMARKET', 0.08, 0.15, 0.7, { fontSize: 250, color: cyan, align: 'left', lineHeight: 0.88, letterSpacing: 4, shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#0B0221', pill: { color: yellow, padding: 14 } }),
        g.text('handwritten', 'ate everything,\nregret nothing', 1.04, 0.56, 0.64, { fontFamily: 'Pacifico', fontSize: 62, color: yellow, align: 'left', lineHeight: 1.25, shadow: glow(yellow) }),
        mono('STALL 01 → 07\nBANGKOK · 22:40', 1.06, 0.82, 0.6, '#FFFFFF'),
        g.text('date', 'STALL 07', 2.1, 0.11, 0.54, { fontSize: 110, color: cyan, align: 'left', letterSpacing: 4, shadow: glow(cyan) }),
        mono('MANGO STICKY RICE\nQUEUE: 25 MIN\nWORTH IT: YES', 2.1, 0.27, 0.56, '#FFFFFF'),
        g.text('handwritten', 'spice level:', 3.1, 0.53, 0.5, { fontFamily: 'Pacifico', fontSize: 54, color: yellow, align: 'left', shadow: glow(yellow) }),
        ...[0, 1, 2, 3].map((i) => g.sticker('fl-1f336-fe0f', 3.1 + i * 0.12, 0.65, 0.11, -10 + i * 6)),
        mono('SEND MILK', 3.1, 0.78, 0.5, '#FFFFFF'),
        g.text('date', 'TOO FULL\nTO WALK', 4.36, 0.1, 0.6, { fontSize: 190, color: pink, align: 'left', lineHeight: 0.9, letterSpacing: 3, shadow: glow(pink) }),
        g.text('handwritten', 'same stalls, next friday', 4.36, 0.4, 0.6, { fontFamily: 'Pacifico', fontSize: 48, color: cyan, align: 'left', shadow: glow(cyan) }),
        g.text('caption', 'CLOSING TIME · 2AM', 4.4, 0.9, 0.44, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0221', pill: { color: pink, padding: 14 } }),
        g.sticker('fl-1f35c', 4.5, 0.6, 0.26, 8),
        g.sticker('fl-1f95f', 1.88, 0.42, 0.14, -12),
        g.sticker('fl-1f9cb', 0.7, 0.62, 0.13, 10),
        g.sticker('fl-1f32e', 2.94, 0.48, 0.13, -8),
        g.sticker('twinkle', 0.66, 0.1, 0.08, 0, yellow),
        g.sticker('twinkle', 2.3, 0.5, 0.07, 0, pink),
        g.sticker('twinkle', 4.86, 0.52, 0.07, 0, cyan),
      ],
    }
  }),
)

const marketHaul = idea(
  ['food/75.jpg', 'food/1080.jpg', 'valentines/429.jpg', 'food/674.jpg', 'summer/517.jpg', 'summer/824.jpg', 'food/493.jpg', 'food/488.jpg', 'food/292.jpg', 'food/835.jpg'],
  designed({ id: 'food-market-haul', name: 'Market haul', tags: ['food', 'retro'], slots: 10, slides: 6 }, (g) => {
    const brown = '#3D1F0E'
    const orange = '#E4572E'
    const mustard = '#F2A900'
    const avocado = '#7A8C2E'
    const v = 'vintage' as const
    const arch = { mask: { kind: 'arch' as const }, shadow: SOFT_SHADOW, filter: v }
    const rnd = { cornerRadius: 28, shadow: SOFT_SHADOW, filter: v }
    const oval = { ...ELLIPSE, shadow: SOFT_SHADOW, filter: v }
    const script = (t: string, x: number, y: number, w: number, c = orange, size = 66) => g.text('handwritten', t, x, y, w, { fontFamily: 'Dancing Script', fontSize: size, fontWeight: 700, color: c, align: 'left', lineHeight: 1.05 })
    const label = (t: string, x: number, y: number, w: number) => g.text('caption', t, x, y, w, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: brown, align: 'left', letterSpacing: 4 })
    return {
      background: gradient(90, [0, '#FFF1D6'], [0.8, '#FFF1D6'], [0.8, mustard], [0.85, mustard], [0.85, orange], [0.9, orange], [0.9, brown], [1, brown]),
      slots: [
        g.slot(0.22, 0.46, 0.5, 0.48, arch),
        g.slot(0.82, 0.12, 0.48, 0.32, rnd, 3),
        g.square(1.1, 0.5, 0.4, oval),
        g.slot(1.66, 0.5, 0.62, 0.38, rnd, -2),
        g.slot(2.38, 0.46, 0.5, 0.44, arch),
        g.slot(2.78, 0.08, 0.52, 0.34, rnd, -3),
        g.square(3.38, 0.08, 0.38, oval),
        g.slot(3.8, 0.48, 0.5, 0.4, rnd, 3),
        g.slot(4.3, 0.5, 0.42, 0.4, arch),
        g.slot(4.8, 0.1, 0.5, 0.32, rnd, -3),
      ],
      underlay: [circle(g, 0.12, 0.5, 0.7, mustard), circle(g, 2.32, 0.52, 0.62, avocado), circle(g, 5.5, 0.06, 0.44, orange), circle(g, 5.62, 0.156, 0.2, mustard)],
      decorations: [
        g.text('caption', 'Market\nHaul', 0.08, 0.05, 0.84, { fontFamily: 'DM Serif Display', fontSize: 220, color: brown, align: 'left', lineHeight: 0.9 }),
        label("SAT · 8AM · GROWERS' MARKET", 0.08, 0.4, 0.84),
        g.text('caption', 'SWIPE →', 0.76, 0.91, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: brown, pill: { color: mustard, padding: 14 } }),
        script('picked at 8am,\neaten by 9', 1.36, 0.12, 0.6),
        label('HAUL NO. 14', 1.38, 0.33, 0.5),
        g.sticker('retro-rainbow', 1.5, 0.34, 0.18, -6),
        g.sticker('retro-sunburst', 2.08, 0.06, 0.4, 0, orange),
        g.text('date', 'FRESH\nAS\nHECK', 2.19, 0.178, 0.18, { fontSize: 40, color: '#FFF1D6', lineHeight: 0.95, letterSpacing: 1 }),
        g.text('caption', 'STRAWBERRIES ...... $4\nPEACHES ............... $6\nGRAPES .................. $5\nNOT SHARING .. PRICELESS', 3.06, 0.5, 0.72, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.6 }),
        script('the peaches were\nthe whole point', 4.34, 0.12, 0.46, orange, 60),
        g.sticker('fl-1f351', 4.42, 0.3, 0.13, -10),
        g.text('caption', 'See you next\nSaturday', 5.08, 0.5, 0.86, { fontFamily: 'DM Serif Display', fontSize: 124, color: brown, align: 'left', lineHeight: 0.95 }),
        script('bring the big tote', 5.08, 0.7, 0.8, avocado, 56),
        g.sticker('fl-1f34b', 0.8, 0.6, 0.12, 12),
        g.sticker('fl-1f353', 1.9, 0.44, 0.12, -8),
        g.sticker('fl-1f347', 3.84, 0.34, 0.13, 10),
        g.sticker('retro-daisy', 2.94, 0.44, 0.12, 0),
        g.sticker('retro-daisy', 0.04, 0.84, 0.1, 15),
        g.sticker('retro-flower-power', 5.78, 0.3, 0.14, -10),
        g.sticker('ph-basket', 5.78, 0.57, 0.12, -6, brown),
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
    const win = (x: number, y: number, w: number, h: number, title: string, bar = pink) => [
      g.shape('rect', x + 0.015, y + 0.012, w, h, ink, 0, { cornerRadius: 16 }),
      g.shape('rect', x, y, w, h, '#FFFFFF', 0, { stroke: { color: ink, width: 4 }, cornerRadius: 16 }),
      g.shape('rect', x, y, w, 0.045, bar, 0, { stroke: { color: ink, width: 4 }, cornerRadius: 16 }),
      g.text('caption', title, x + 0.03, y + 0.008, w - 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, align: 'left' }),
      g.text('caption', '_ □ ×', x + w - 0.17, y + 0.006, 0.15, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: ink, align: 'right' }),
    ]
    const chrome = { color: '#FFFFFF', stroke: { color: ink, width: 7 }, shadow: { color: pink, blur: 0, offsetX: 9, offsetY: 9 } }
    return {
      background: texture('mesh', ['#C9B6FF', '#FFC8EC', '#A8E6FF'], 5),
      slots: [
        g.slot(0.15, 0.51, 0.62, 0.4, { cornerRadius: 6, filter: f }),
        g.square(0.78, 0.09, 0.46, { ...HEART, shadow: SOFT_SHADOW, filter: f }),
        g.slot(1.13, 0.56, 0.5, 0.34, { cornerRadius: 6, filter: f }),
        g.square(1.8, 0.52, 0.4, { ...blob(9), filter: f }),
        g.slot(2.33, 0.11, 0.58, 0.32, { cornerRadius: 6, filter: f }),
      ],
      underlay: [...win(0.12, 0.46, 0.68, 0.48, 'dessert_01.jpg'), ...win(1.1, 0.51, 0.56, 0.42, 'cookies_final_v2.jpg', '#A8E6FF'), ...win(2.3, 0.06, 0.64, 0.4, 'one_more_bite.exe', '#C9B6FF')],
      decorations: [
        g.text('caption', 'SUGAR\nRUSH', 0.08, 0.05, 0.84, { fontFamily: 'Poppins', fontSize: 200, fontWeight: 700, align: 'left', lineHeight: 0.95, ...chrome }),
        g.text('caption', 'DESSERT TOUR · VOL. 2', 0.08, 0.37, 0.46, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.text('caption', 'NEXT >>', 0.8, 0.91, 0.17, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: pink, padding: 14 } }),
        g.text('caption', 'no thoughts,\njust frosting', 1.3, 0.14, 0.66, { fontFamily: 'Permanent Marker', fontSize: 66, color: ink, align: 'left', lineHeight: 1.1 }),
        g.text('caption', 'LOADING CAVITIES... 80%', 1.3, 0.38, 0.66, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', align: 'left', pill: { color: ink, padding: 12 } }),
        g.text('caption', 'BRB,\nDENTIST', 2.28, 0.5, 0.66, { fontFamily: 'Poppins', fontSize: 150, fontWeight: 700, align: 'right', lineHeight: 0.95, ...chrome }),
        g.text('caption', 'XOXO, THE SWEET TOOTH CLUB', 2.3, 0.88, 0.64, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.sticker('retro-chrome-sparkle', 0.6, 0.27, 0.14, 8),
        g.sticker('retro-chrome-sparkle', 1.98, 0.34, 0.13, -10),
        g.sticker('retro-y2k-star', 2.08, 0.4, 0.12, 10),
        g.sticker('retro-y2k-star', 0.04, 0.84, 0.1, -8),
        g.sticker('fl-1f369', 1.06, 0.38, 0.14, -12),
        g.sticker('fl-1f9c1', 2.12, 0.08, 0.15, 8),
        g.sticker('fl-1f36d', 2.22, 0.78, 0.12, -14),
        g.sticker('retro-orb', 1.6, 0.9, 0.1, 0),
      ],
    }
  }),
)

const feastIssue = idea(
  ['food/999.jpg', 'food/292.jpg', 'food/488.jpg', 'food/674.jpg', 'food/835.jpg', 'food/1060.jpg'],
  designed({ id: 'food-feast-issue', name: 'The feast issue', tags: ['food', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const red = '#B5121B'
    const ink = '#141414'
    const m = { filter: 'matte' as const }
    const lbl = (t: string, x: number, y: number, w: number, c = ink, align: 'left' | 'center' | 'right' = 'left') => g.text('caption', t, x, y, w, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: c, align, letterSpacing: 5 })
    const bars = [0, 2, 3, 6, 8, 9, 12, 13, 15, 18, 19, 21, 24, 26, 27, 30].map((b, i) => g.shape('rect', 3.71 + b * 0.0068, 0.875, i % 3 ? 0.0045 : 0.009, 0.06, ink))
    return {
      background: texture('linen', ['#FFF4E4', '#F2E4CC'], 8),
      slots: [
        g.slot(0.06, 0.3, 0.88, 0.64, m),
        g.slot(1.06, 0.56, 0.5, 0.34, m),
        g.slot(1.7, 0.08, 0.64, 0.38, m),
        g.slot(2.42, 0.08, 0.24, 0.38, m),
        g.slot(2.72, 0.52, 0.6, 0.38, m),
        g.slot(3.44, 0.48, 0.5, 0.34, m),
      ],
      underlay: [g.shape('rect', 3.7, 0.86, 0.24, 0.09, '#FFFFFF'), rule(g, 1.06, 0.215, 0.56, ink), rule(g, 3.08, 0.43, 0.86, ink)],
      decorations: [
        g.text('caption', 'FEAST', 0.06, 0.01, 0.88, { fontFamily: 'DM Serif Display', fontSize: 300, color: red, lineHeight: 1, letterSpacing: 6 }),
        lbl('ISSUE 07 · THE DINNER PARTY ISSUE · NOV 2026', 0.06, 0.245, 0.88, ink, 'center'),
        g.text('caption', 'Table for eight', 0.1, 0.34, 0.5, { fontFamily: 'Playfair Display', fontSize: 60, italic: true, color: red, pill: { color: '#FFF4E4', padding: 18 } }),
        g.text('caption', '12 GUESTS · 4 COURSES · 1 OVEN', 0.1, 0.83, 0.56, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#FFFFFF', letterSpacing: 3, pill: { color: ink, padding: 14 } }),
        g.shape('rect', 0.72, 0.465, 0.64, 0.065, red),
        lbl('INSIDE: THE MENU →', 0.76, 0.482, 0.56, '#FFFFFF', 'center'),
        g.text('caption', 'Contents', 1.06, 0.06, 0.6, { fontFamily: 'DM Serif Display', fontSize: 120, color: ink, align: 'left' }),
        g.text('caption', '02  The table, set twice\n03  Pasta from scratch(ish)\n04  The dessert incident\n05  Who stayed till 2am', 1.06, 0.25, 0.62, { fontFamily: 'Montserrat', fontSize: 28, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.9 }),
        g.text('caption', 'FIG. 2 —\nthe good plates\ncame out', 1.6, 0.76, 0.36, { fontFamily: 'Playfair Display', fontSize: 34, italic: true, color: red, align: 'left', lineHeight: 1.2 }),
        g.text('caption', '“Who made\nthe sauce?”', 2.06, 0.54, 0.62, { fontFamily: 'Playfair Display', fontSize: 96, italic: true, color: red, align: 'left', lineHeight: 1.05 }),
        lbl('— EVERYONE, AT ONCE', 2.06, 0.79, 0.6, ink),
        g.text('caption', "That's a\nwrap.", 3.08, 0.08, 0.86, { fontFamily: 'DM Serif Display', fontSize: 180, color: red, align: 'left', lineHeight: 0.95 }),
        lbl('NEXT ISSUE: LEFTOVERS', 3.08, 0.45, 0.86, ink),
        g.sticker('fl-1f35d', 3.64, 0.22, 0.17, -8),
        g.sticker('fl-1f377', 2.5, 0.8, 0.12, 10),
        ...bars,
      ],
    }
  }),
)

const coffeePassport = idea(
  ['food/1060.jpg', 'photo-dump/431.jpg', 'photo-dump/42.jpg', 'photo-dump/882.jpg', 'holidays/755.jpg', 'photo-dump/691.jpg', 'valentines/365.jpg', 'photo-dump/163.jpg', 'food/835.jpg', 'food/493.jpg', 'food/999.jpg', 'food/686.jpg'],
  designed({ id: 'food-coffee-passport', name: 'Coffee passport', tags: ['food', 'stationery'], slots: 12, slides: 7 }, (g) => {
    const ink = '#2B1B12'
    const cobalt = '#2348C8'
    const cream = '#FFF8EC'
    const pr = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, filter: 'warm' as const }
    const cafes = [
      ['CAFÉ 01 · LISBON', 'FLAT WHITE', 'oat, obviously · 9/10'],
      ['CAFÉ 02 · PORTO', 'CORTADO', 'tiny cup, huge opinions · 8/10'],
      ['CAFÉ 03 · PORTO', 'POUR-OVER', 'took eleven minutes · 10/10'],
      ['CAFÉ 04 · BRAGA', 'ICED LATTE', 'it was 9°C · 7/10'],
      ['CAFÉ 05 · BRAGA', 'ESPRESSO', 'drank it standing up · 9/10'],
    ]
    const bridges = [1, 2, 3, 4, 5, 6].map((k) => g.slot(k - 0.28, k % 2 ? 0.54 : 0.1, 0.58, 0.36, pr, k % 2 ? 3 : -3))
    const extras = [1, 2, 3, 4, 5].map((i) => g.slot(i + 0.4, i % 2 ? 0.56 : 0.1, 0.48, 0.32, pr, i % 2 ? -2 : 2))
    const tickets = cafes.map((_, n) => {
      const i = n + 1
      return g.shape('rect', i + 0.06, i % 2 ? 0.08 : 0.54, 0.62, 0.36, cream, i % 2 ? -2 : 2, { cornerRadius: 12 })
    })
    const stamps = cafes.flatMap(([where, drink, note], n) => {
      const i = n + 1
      const y = i % 2 ? 0.08 : 0.54
      const r = i % 2 ? -2 : 2
      return [
        rotate(g.text('caption', where, i + 0.1, y + 0.04, 0.54, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: cobalt, align: 'left', letterSpacing: 2 }), r),
        rotate(g.text('date', drink, i + 0.1, y + 0.08, 0.54, { fontSize: 100, color: ink, align: 'left', letterSpacing: 2 }), r),
        rotate(g.text('caption', note, i + 0.1, y + 0.28, 0.54, { fontFamily: 'Space Mono', fontSize: 22, color: ink, align: 'left' }), r),
        g.sticker('labels-postmark', i + 0.48, y + 0.1, 0.2, -14 + n * 7, cobalt),
      ]
    })
    return {
      background: texture('kraft', ['#C9A66B', '#B38D56'], 3),
      slots: [g.slot(0.08, 0.5, 0.56, 0.42, pr, -2), ...bridges, ...extras],
      underlay: [...tickets, g.shape('rect', 0, 0.035, 7, 0.006, ink), g.shape('rect', 0, 0.96, 7, 0.006, ink)],
      decorations: [
        g.text('date', 'COFFEE\nPASSPORT', 0.08, 0.07, 0.86, { fontSize: 200, color: ink, align: 'left', lineHeight: 0.88, letterSpacing: 4 }),
        g.text('caption', '7 CAFÉS · 1 WEEKEND · 0 SLEEP', 0.08, 0.41, 0.6, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, pill: { color: ink, padding: 14 } }),
        g.text('caption', 'NEXT STAMP →', 0.6, 0.915, 0.34, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cream, pill: { color: cobalt, padding: 14 } }),
        g.sticker('ph-coffee', 0.74, 0.08, 0.16, 8, ink),
        ...stamps,
        g.text('date', 'VISA\nEXPIRED', 6.08, 0.5, 0.86, { fontSize: 210, color: ink, align: 'left', lineHeight: 0.88, letterSpacing: 4 }),
        g.text('handwritten', '(out of beans)', 6.08, 0.8, 0.8, { fontSize: 72, color: cobalt, align: 'left' }),
        g.sticker('labels-stamp-solid', 6.48, 0.08, 0.36, 10, cobalt),
        rotate(g.text('date', 'DENIED:\nDECAF', 6.52, 0.15, 0.28, { fontSize: 62, color: cream, lineHeight: 0.95 }), 10),
        g.sticker('fl-2615', 6.1, 0.32, 0.14, -8),
      ],
    }
  }),
)

const picnicSzn = idea(
  ['anniversary/1012.jpg', 'food/674.jpg', 'food/1080.jpg', 'summer/824.jpg', 'valentines/429.jpg', 'summer/517.jpg', 'friends/695.jpg'],
  designed({ id: 'food-picnic-szn', name: 'Picnic szn', tags: ['food', 'sky'], slots: 7, slides: 4 }, (g) => {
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
        g.slot(0.12, 0.46, 0.56, 0.42, pol, -4),
        g.slot(0.76, 0.1, 0.54, 0.34, pol, 5),
        g.slot(1.08, 0.5, 0.4, 0.34, pol, 3),
        g.slot(1.72, 0.52, 0.56, 0.36, pol, -3),
        g.slot(2.36, 0.52, 0.38, 0.34, pol, 4),
        g.slot(2.8, 0.1, 0.5, 0.34, pol, -4),
        g.slot(3.4, 0.08, 0.5, 0.34, pol, 4),
      ],
      underlay: blanket,
      decorations: [
        g.text('handwritten', 'picnic\nszn', 0.08, 0.03, 0.84, { fontFamily: 'Pacifico', fontSize: 190, color: '#FFFFFF', align: 'left', lineHeight: 1.05, stroke: { color: red, width: 8 }, shadow: { color: red, blur: 0, offsetX: 6, offsetY: 7 } }),
        g.text('caption', 'SUN · 1PM · THE BIG OAK', 0.08, 0.37, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: red, letterSpacing: 2, pill: { color: '#FFFFFF', padding: 14 } }),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: red, padding: 14 } }),
        g.text('handwritten', 'bring snacks,\nnot plans', 1.36, 0.12, 0.6, { fontSize: 88, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', '5/5 ants\nagree', 2.08, 0.14, 0.6, { fontSize: 88, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', 'same blanket,\nnext sunday?', 3.07, 0.47, 0.9, { fontFamily: 'Pacifico', fontSize: 96, color: '#FFFFFF', align: 'left', lineHeight: 1.15, stroke: { color: red, width: 6 }, shadow: { color: red, blur: 0, offsetX: 4, offsetY: 5 } }),
        g.text('caption', 'BYO STRAWBERRIES', 3.4, 0.9, 0.4, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: red, letterSpacing: 2, pill: { color: '#FFFFFF', padding: 14 } }),
        g.sticker('sun', 1.8, 0.3, 0.16, 0, '#FFD23F'),
        g.sticker('fl-1f349', 0.68, 0.74, 0.16, -10),
        g.sticker('fl-1f353', 1.5, 0.82, 0.12, 12),
        g.sticker('fl-1f41d', 2.62, 0.4, 0.1, 15),
        g.sticker('fl-1f98b', 3.8, 0.4, 0.12, -10),
        g.sticker('fl-1f377', 2.9, 0.8, 0.14, 8),
        g.sticker('fl-1f9c0', 3.08, 0.74, 0.12, -6),
        g.sticker('scribbles-dashed-arrow', 2.3, 0.3, 0.16, 20, '#FFFFFF'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [brunchClub, sundaySlowly, brunchReceipts, nightMarket, marketHaul, sugarRush, feastIssue, coffeePassport, picnicSzn]
