import { readingOrder } from '../../../model/geometry'
import { ARCH, blob, DEEP_SHADOW, designed, gradient, HEART, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, torn, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (occasion: string, photos: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion, samples: order.map((s) => photos[s.i]), ...t }
}
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })

const pumpkinRiot = idea(
  'halloween',
  ['party/548.jpg', 'halloween/878.jpg', 'halloween/1028.jpg', 'city-break/545.jpg', 'halloween/227.jpg'],
  designed({ id: 'halloween-pumpkin-riot', name: 'Pumpkin riot', tags: ['halloween', 'bold'], slots: 5, slides: 4 }, (g) => {
    const void_ = '#0B0B0F'
    const pumpkin = '#FF6D00'
    const slime = '#7CFF4F'
    const bone = '#F5F5F5'
    const rip = (seed: number) => ({ ...torn(seed), filter: 'noir' as const })
    const drip = (x: number, w: number, lengths: number[]) => [
      g.shape('rect', x, 0, w, 0.035, slime),
      ...lengths.map((len, i) => g.shape('rect', x + 0.02 + (i * (w - 0.08)) / (lengths.length - 1), 0.01, 0.04, len, slime, 0, { cornerRadius: 22 })),
    ]
    return {
      background: gradient(0, [0, void_], [0.325, void_], [0.325, pumpkin], [0.6, pumpkin], [0.6, void_], [0.8, void_], [0.8, '#8A2BE2'], [1, '#8A2BE2']),
      slots: [
        g.slot(0.07, 0.35, 0.98, 0.58, rip(4), -3),
        g.slot(1.14, 0.1, 0.82, 0.42, rip(9), 3),
        g.slot(1.56, 0.55, 0.9, 0.4, rip(17), -2),
        g.slot(2.16, 0.08, 0.92, 0.42, rip(21), 3),
        g.slot(2.82, 0.53, 1.1, 0.42, rip(25), -3),
      ],
      decorations: [
        g.text('headline', 'SPOOKY\nSEASON', 0.07, 0.03, 0.9, { fontSize: 205, color: pumpkin, align: 'left', lineHeight: 0.98, stroke: { color: slime, width: 4 }, shadow: hard(slime, 8) }),
        g.text('caption', 'SWIPE →', 0.72, 0.925, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: void_, pill: { color: slime, padding: 12 } }),
        g.sticker('fl-1f987', 0.94, 0.22, 0.12, 14),
        ...drip(1.6, 0.84, [0.09, 0.05, 0.12, 0.04, 0.1, 0.06]),
        g.text('caption', 'COSTUME RATING: 9/10', 1.2, 0.5, 0.5, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: void_, pill: { color: slime, padding: 14 } }),
        g.sticker('fl-1f383', 1.1, 0.64, 0.26, -8),
        g.text('caption', "the candy\ndidn't\nsurvive", 2.5, 0.58, 0.3, { fontFamily: 'Permanent Marker', fontSize: 50, color: slime, align: 'left', lineHeight: 1.1 }),
        g.sticker('fl-1f36c', 2.54, 0.8, 0.13, 14),
        g.sticker('fl-1f578-fe0f', 2.98, 0.0, 0.14, 0),
        g.text('headline', "BOO.\nYOU'VE BEEN\nSPOOKED.", 3.16, 0.05, 0.8, { fontSize: 140, color: bone, align: 'left', lineHeight: 0.98, shadow: hard(void_, 8) }),
        g.text('caption', 'BEST DRESSED: [NAME]', 3.0, 0.495, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: void_, pill: { color: pumpkin, padding: 14 } }),
        g.sticker('fl-1f47b', 3.74, 0.78, 0.18, 10),
      ],
    }
  }),
)

const nightlyHaunt = idea(
  'halloween',
  ['halloween/878.jpg', 'party/548.jpg', 'city-break/545.jpg', 'new-year/175.jpg'],
  designed({ id: 'halloween-nightly-haunt', name: 'Nightly haunt', tags: ['halloween', 'editorial'], slots: 4, slides: 4 }, (g) => {
    const ink = '#111111'
    const blood = '#6B0F1A'
    const line = { frame: 'line' as const, borderColor: ink, filter: 'vintage' as const }
    const rule = (y: number, h = 0.003) => g.shape('rect', 0.06, y, 3.88, h, ink)
    const head = (text: string, x: number, y: number, w: number, size: number, align: 'left' | 'center' = 'left') =>
      g.text('headline', text, x, y, w, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: size, color: ink, align, lineHeight: 1.02, shadow: null })
    return {
      background: texture('paper', ['#EDE3D1', '#D9CBB0'], 13),
      slots: [
        g.slot(0.07, 0.33, 1.0, 0.58, line),
        g.slot(1.12, 0.33, 0.94, 0.58, line),
        g.slot(2.12, 0.06, 0.96, 0.54, line),
        g.slot(3.14, 0.34, 0.8, 0.58, line),
      ],
      underlay: [rule(0.045, 0.006), rule(0.055), rule(0.3), rule(0.95, 0.006)],
      decorations: [
        head('THE NIGHTLY\nHAUNT', 0.07, 0.07, 0.86, 116, 'center'),
        g.text('caption', 'Late Edition · 31 October · [Town]', 0.08, 0.255, 0.84, { fontFamily: 'Lora', italic: true, fontSize: 28, color: ink, align: 'center', lineHeight: 1.3 }),
        g.text('caption', 'CONT. P.2 →', 0.74, 0.958, 0.2, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#EDE3D1', pill: { color: blood, padding: 8 } }),
        head('PUNCH WAS\n40% DRY ICE', 1.12, 0.08, 0.86, 96),
        g.sticker('ph-ghost', 1.82, 0.1, 0.12, 8, ink),
        g.sticker('labels-seal-wax', 2.96, 0.0, 0.14, 10, blood),
        head('COSTUME CONTEST\nTURNS FERAL', 2.12, 0.66, 0.86, 76),
        g.sticker('ph-skull', 2.84, 0.8, 0.1, -6, ink),
        g.text('headline', 'Sleep well.\nIf you can.', 3.14, 0.08, 0.8, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: 88, color: blood, align: 'left', lineHeight: 1.05, shadow: null }),
        g.sticker('ph-moon', 3.78, 0.1, 0.12, 0, blood),
      ],
    }
  }),
)

const treatBag = idea(
  'halloween',
  ['photo-dump/823.jpg', 'party/548.jpg', 'halloween/553.jpg', 'halloween/923.jpg', 'halloween/943.jpg', 'halloween/977.jpg', 'hiking/633.jpg'],
  designed({ id: 'halloween-treat-bag', name: 'Treat bag', tags: ['halloween', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
    const pol = { ...POLAROID, filter: 'warm' as const }
    const orange = '#FF9F1C'
    const lilac = '#F6E7FF'
    const green = '#C3F584'
    const tape = (x: number, y: number, r: number) => g.sticker('washi-sheer-peach', x, y, 0.17, r, orange)
    const script = (text: string, x: number, y: number, w: number, size = 68, color = lilac) =>
      g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: size, color, align: 'left', lineHeight: 1.05 })
    return {
      background: texture('bokeh', ['#2D1B4E', '#1E1035', '#FF9F1C', '#C3F584'], 31),
      slots: [
        g.slot(0.07, 0.36, 1.0, 0.58, pol, 3),
        g.slot(1.16, 0.05, 0.72, 0.45, pol, -5),
        g.slot(1.62, 0.52, 0.84, 0.44, pol, 4),
        g.slot(2.6, 0.05, 0.8, 0.45, pol, -3),
        g.slot(2.56, 0.54, 0.94, 0.42, pol, 5),
        g.slot(3.62, 0.52, 0.84, 0.44, pol, -4),
        g.slot(4.3, 0.05, 0.64, 0.52, pol, 4),
      ],
      decorations: [
        rotate(g.text('handwritten', 'trick or\ntreat!', 0.06, 0.02, 0.9, { fontFamily: 'Pacifico', fontSize: 190, color: orange, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 9 }, shadow: hard('#1E1035', 6) }), -4),
        tape(0.46, 0.3, -6),
        g.text('caption', 'SWIPE →', 0.66, 0.925, 0.2, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#2D1B4E', pill: { color: orange, padding: 12 } }),
        g.tape(1.52, 0.03, -4),
        script('candy haul:\n[N] pieces', 1.1, 0.6, 0.48, 72),
        g.sticker('fl-1f36c', 1.2, 0.76, 0.14, -12),
        g.tape(2.04, 0.5, 6),
        g.sticker('bubbles-pastel-round', 1.9, 0.06, 0.4, 0),
        g.text('handwritten', 'boo!\n(affectionately)', 1.95, 0.12, 0.3, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 46, color: '#2D1B4E', lineHeight: 1.05 }),
        g.sticker('fl-1f47b', 2.4, 0.38, 0.14, -10),
        g.tape(3.0, 0.03, 6),
        g.tape(3.03, 0.52, -5),
        script('best costume:\n[NAME] as a\nhaunted toaster', 3.46, 0.08, 0.8, 60, green),
        g.tape(4.04, 0.5, 7),
        tape(4.54, -0.02, 4),
        rotate(g.text('handwritten', 'stay spooky,\nfriends', 4.5, 0.64, 0.48, { fontFamily: 'Pacifico', fontSize: 84, color: orange, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 6 }, shadow: hard('#1E1035', 5) }), -3),
        g.sticker('fl-1f383', 4.74, 0.82, 0.18, 8),
      ],
    }
  }),
)

const witchingHour = idea(
  'halloween',
  ['city-break/545.jpg', 'halloween/227.jpg', 'holidays/232.jpg', 'halloween/878.jpg', 'photo-dump/797.jpg', 'year-recap/903.jpg'],
  designed({ id: 'halloween-witching-hour', name: 'Witching hour', tags: ['halloween', 'sky'], slots: 6, slides: 5 }, (g) => {
    const cool = { filter: 'cool' as const, shadow: DEEP_SHADOW }
    const frame = { frame: 'keyline' as const, borderColor: '#F3EED9', ...cool }
    const moon = '#F3EED9'
    const night = '#1B1033'
    const lilac = '#E6D9FF'
    const shade = { color: 'rgba(10,5,25,0.6)', blur: 16, offsetX: 0, offsetY: 4 }
    const serif = (text: string, x: number, y: number, w: number, size: number) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: size, color: '#ffffff', align: 'left', lineHeight: 1, uppercase: false, shadow: shade })
    const pill = (text: string, x: number, y: number, w: number) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: lilac, letterSpacing: 1, pill: { color: night, padding: 12 } })
    return {
      background: sky('qwantani_dusk_2_puresky', 0.35),
      slots: [
        g.slot(0.07, 0.34, 0.84, 0.62, { ...ARCH, ...cool }),
        g.slot(1.1, 0.06, 0.8, 0.42, frame, -3),
        g.slot(1.58, 0.5, 0.84, 0.46, { ...ARCH, ...cool }),
        g.slot(2.56, 0.06, 0.9, 0.5, frame, 3),
        g.slot(3.56, 0.47, 0.86, 0.48, { ...ARCH, ...cool }),
        g.slot(3.66, 0.05, 0.96, 0.4, frame, -2),
      ],
      underlay: [circle(g, 0.8, 0.28, 0.34, moon), circle(g, 4.56, 0.03, 0.4, moon)],
      decorations: [
        serif('the witching\nhour', 0.07, 0.04, 0.9, 140),
        pill('31.10 · MIDNIGHT · [TOWN]', 0.08, 0.27, 0.44),
        pill('SWIPE →', 0.72, 0.92, 0.2),
        g.sticker('fl-1f987', 0.94, 0.34, 0.09, -12),
        g.text('caption', 'the fog rolled in\nright on cue', 1.06, 0.56, 0.5, { fontFamily: 'Lora', italic: true, fontSize: 52, color: '#ffffff', align: 'left', lineHeight: 1.2, shadow: shade }),
        serif('curfew?\nnever heard\nof her.', 2.5, 0.62, 0.6, 84),
        g.sticker('ph-moon-stars', 3.26, 0.66, 0.13, -6, lilac),
        g.sticker('fl-1f987', 4.72, 0.16, 0.1, -10),
        serif('goodnight,\nghouls', 4.46, 0.56, 0.52, 110),
        g.sticker('ph-ghost', 4.66, 0.8, 0.12, 8, lilac),
      ],
    }
  }),
)

const creatureFeature = idea(
  'halloween',
  ['party/548.jpg', 'photo-dump/823.jpg', 'halloween/1028.jpg', 'halloween/553.jpg', 'hiking/209.jpg', 'halloween/943.jpg', 'halloween/923.jpg'],
  designed({ id: 'halloween-creature-feature', name: 'Creature feature', tags: ['halloween', 'retro'], slots: 7, slides: 6 }, (g) => {
    const red = '#B3001B'
    const mustard = '#F2A900'
    const cream = '#FFF6E0'
    const ink = '#1A1110'
    const print = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, filter: 'film' as const }
    const oswald = (text: string, x: number, y: number, w: number, size: number, color = ink, weight: 400 | 700 = 700, ls = 2) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Oswald', fontWeight: weight, fontSize: size, color, align: 'left', letterSpacing: ls, lineHeight: 1.2, uppercase: true })
    const abril = (text: string, x: number, y: number, w: number, size: number) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Abril Fatface', fontSize: size, color: red, align: 'left', lineHeight: 1, shadow: { color: mustard, blur: 0, offsetX: 6, offsetY: 6 } })
    return {
      background: texture('plaster', ['#F8E9C9', '#EFD9A8'], 4),
      slots: [
        g.slot(0.08, 0.32, 0.98, 0.6, print, -3),
        g.slot(1.1, 0.5, 0.84, 0.42, print, 3),
        g.slot(1.5, 0.06, 0.86, 0.42, print, -2),
        g.slot(2.4, 0.48, 0.96, 0.44, print, -3),
        g.slot(3.56, 0.04, 0.92, 0.46, print, 3),
        g.slot(3.44, 0.52, 0.9, 0.42, print, 2),
        g.slot(4.48, 0.48, 1.0, 0.44, print, -3),
      ],
      underlay: [
        g.sticker('retro-sunburst', 0.04, 0.24, 0.95, 0, mustard),
        g.sticker('retro-sunburst', 5.1, 0.1, 0.84, 0, mustard),
        g.shape('rect', 0, 0.94, 6, 0.06, red),
      ],
      decorations: [
        abril('CREATURE\nFEATURE', 0.07, 0.04, 0.9, 168),
        g.text('caption', 'RATED B FOR BOO ✦ NOW SHOWING ✦ SWIPE →', 0.06, 0.948, 0.88, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 30, color: cream, letterSpacing: 6 }),
        oswald('Starring\n[Name] as the mummy\n[Name] as count snacula\n[Name] as ghost #2', 1.1, 0.07, 0.4, 36, ink, 400, 1),
        g.sticker('fl-1f47b', 1.2, 0.29, 0.15, -10),
        abril('IT CAME\nFROM THE\nGROUP CHAT', 2.42, 0.07, 0.56, 80),
        abril('4/5\nSKULLS', 3.06, 0.08, 0.46, 96),
        g.sticker('ph-skull', 3.14, 0.28, 0.13, -8, red),
        g.text('headline', 'THE\nEND?', 5.36, 0.14, 0.6, { fontFamily: 'Abril Fatface', fontSize: 200, color: red, align: 'left', lineHeight: 0.95, shadow: { color: ink, blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('fl-1f383', 5.6, 0.66, 0.2, 10),
      ],
    }
  }),
)

const spookyCute = idea(
  'halloween',
  ['photo-dump/823.jpg', 'halloween/167.jpg', 'halloween/977.jpg', 'halloween/553.jpg', 'new-year/660.jpg'],
  designed({ id: 'halloween-spooky-cute', name: 'Spooky cute', tags: ['halloween', 'pastel'], slots: 5, slides: 4 }, (g) => {
    const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
    const card = round(40, { frame: 'keyline', borderColor: '#ffffff', ...fade })
    const plum = '#4A2B5F'
    const lilac = '#E9D8FF'
    const pill = (text: string, x: number, y: number, w: number) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: lilac, pill: { color: plum, padding: 14 } })
    const pop = (text: string, x: number, y: number, w: number, size: number) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Poppins', fontWeight: 700, fontSize: size, color: plum, align: 'left', lineHeight: 0.98, uppercase: false, shadow: { color: '#ffffff', blur: 0, offsetX: 5, offsetY: 5 } })
    return {
      background: texture('watercolor', ['#FFF7FB', '#E9D8FF', '#FFD9E8', '#D4F5E9'], 7),
      slots: [
        g.slot(0.06, 0.26, 0.98, 0.66, { ...blob(5), ...fade }),
        g.slot(1.14, 0.06, 0.8, 0.44, card, 4),
        g.slot(1.58, 0.54, 0.84, 0.42, { ...blob(9), ...fade }),
        g.square(2.5, 0.06, 0.76, { ...HEART, ...fade }),
        g.slot(3.3, 0.36, 0.64, 0.58, card, -3),
      ],
      decorations: [
        pill("OCT 31 · [NAME]'S PLACE", 0.08, 0.04, 0.46),
        pop('spooky cute', 0.07, 0.1, 0.88, 140),
        g.sticker('fl-1f47b', 0.9, 0.2, 0.13, 12),
        pill('SWIPE →', 0.74, 0.92, 0.2),
        g.sticker('bubbles-pastel-cloud', 1.06, 0.54, 0.48, 0),
        g.text('handwritten', 'too cute\nto spook', 1.12, 0.64, 0.36, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 60, color: plum, lineHeight: 1 }),
        g.sticker('fl-1f408-200d-2b1b', 2.1, 0.26, 0.2, -6),
        g.sticker('fl-1f36c', 2.3, 0.86, 0.11, 14),
        pop('costume\nbudget: $0\nvibes: ∞', 2.5, 0.73, 0.5, 56),
        g.sticker('hearts-trio', 3.12, 0.7, 0.12, 8, '#FF8FB8'),
        pop('stay\nspooky,\ncuties', 3.36, 0.05, 0.6, 96),
      ],
    }
  }),
)

const caseFile = idea(
  'halloween',
  ['halloween/878.jpg', 'holidays/891.jpg', 'new-year/175.jpg', 'hiking/209.jpg', 'halloween/254.jpg', 'halloween/1028.jpg'],
  designed({ id: 'halloween-case-file', name: 'Case file', tags: ['halloween', 'stationery'], slots: 6, slides: 5 }, (g) => {
    const print = { ...PRINT, filter: 'matte' as const }
    const ink = '#2B2118'
    const red = '#C1121F'
    const manila = '#EBD9A8'
    const type = (text: string, x: number, y: number, w: number, size = 24, color = ink, weight: 400 | 700 = 400) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: weight, color, align: 'left', lineHeight: 1.35 })
    const stamp = (text: string, x: number, y: number, w: number, r: number) => [
      rotate(g.shape('rect', x, y, w, 0.064, 'none', 0, { cornerRadius: 10, stroke: { color: red, width: 6 } }), r),
      rotate(g.text('caption', text, x, y + 0.003, w, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 64, color: red, letterSpacing: 8, lineHeight: 1.3 }), r),
    ]
    const string = (x1: number, y1: number, x2: number, y2: number) => {
      const dx = (x2 - x1) * 1080
      const dy = (y2 - y1) * 1350
      const len = Math.hypot(dx, dy)
      const cx = ((x1 + x2) / 2) * 1080
      const cy = ((y1 + y2) / 2) * 1350
      return g.shape('line', (cx - len / 2) / 1080, (cy - 10) / 1350, len / 1080, 20 / 1350, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color: red, width: 4 } })
    }
    const pins: [number, number][] = [
      [1.54, 0.06],
      [1.96, 0.52],
      [2.95, 0.05],
      [3.66, 0.52],
    ]
    return {
      background: texture('kraft', ['#C9A66B', '#B48B4E', '#7A5A2E'], 17),
      slots: [
        g.slot(0.08, 0.38, 0.96, 0.55, print, -3),
        g.slot(1.12, 0.06, 0.84, 0.44, print, 4),
        g.slot(1.5, 0.52, 0.92, 0.42, print, -3),
        g.slot(2.5, 0.05, 0.9, 0.44, print, 3),
        g.slot(3.16, 0.52, 1.0, 0.42, print, -2),
        g.slot(3.5, 0.05, 0.96, 0.44, print, 3),
      ],
      underlay: [
        g.shape('rect', 0.08, 0.045, 0.42, 0.06, manila, 0, { cornerRadius: 14 }),
        g.shape('rect', 0.05, 0.08, 1.37, 0.87, manila, 0, { cornerRadius: 18 }),
        g.shape('rect', 4.5, 0.035, 0.42, 0.06, manila, 0, { cornerRadius: 14 }),
        g.shape('rect', 3.62, 0.07, 1.34, 0.88, manila, 0, { cornerRadius: 18 }),
        rotate(g.shape('rect', 2.5, 0.56, 0.6, 0.36, '#FBF8F0', 0, { cornerRadius: 4 }), 2),
      ],
      decorations: [
        g.text('headline', 'CASE FILE\nNO. 31', 0.11, 0.1, 0.86, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 130, color: ink, align: 'left', lineHeight: 1.02, uppercase: true, shadow: null }),
        type('PRIME SUSPECT: [NAME]\n(DRESSED AS A VAMPIRE)', 0.12, 0.31, 0.8, 24, ink, 700),
        g.sticker('scraps-paper-clip', 0.14, 0.34, 0.1, -12),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.18, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FBF8F0', pill: { color: red, padding: 10 } }),
        rotate(type('TIMELINE\n7:00 candy acquired\n9:30 candy gone\n9:31 suspects: all\n\nWITNESS: "it was the cat."', 2.54, 0.668, 0.52, 24, ink, 700), 2),
        ...pins.slice(1).map(([x, y], i) => string(pins[i][0], pins[i][1], x, y)),
        ...pins.map(([x, y]) => g.sticker('scraps-pushpin', x - 0.035, y - 0.05, 0.08, 0)),
        g.text('headline', 'CASE\nCLOSED.', 4.22, 0.56, 0.72, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 104, color: ink, align: 'left', lineHeight: 1.02, uppercase: true, shadow: null }),
        ...stamp('SOLVED?', 4.3, 0.78, 0.44, -10),
        g.sticker('fl-1f50e', 4.76, 0.8, 0.14, 10),
      ],
    }
  }),
)

const haunted = idea(
  'halloween',
  ['halloween/254.jpg', 'halloween/878.jpg', 'halloween/1028.jpg', 'halloween/227.jpg', 'city-break/545.jpg', 'party/548.jpg', 'holidays/669.jpg'],
  designed({ id: 'halloween-haunted', name: 'Haunted', tags: ['halloween', 'big type'], slots: 7, slides: 7 }, (g) => {
    const bw = { filter: 'bw' as const, shadow: DEEP_SHADOW }
    const bone = '#ECE8E1'
    const orange = '#FF7A00'
    const letter = (ch: string, x: number, y: number, mode: 'solid' | 'outline' | 'accent') =>
      g.text('headline', ch, x, y, 0.4, {
        align: 'left',
        fontSize: 600,
        lineHeight: 1,
        color: mode === 'outline' ? 'rgba(0,0,0,0)' : mode === 'accent' ? orange : bone,
        stroke: mode === 'outline' ? { color: bone, width: 6 } : null,
        shadow: null,
      })
    const marker = (text: string, x: number, y: number, w: number, size = 52, color = orange) => g.text('caption', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color, align: 'left', lineHeight: 1.1 })
    const mono = (text: string, x: number, y: number, w: number, color = bone) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color, align: 'left', lineHeight: 1.35, letterSpacing: 1 })
    return {
      background: gradient(90, [0, '#0E0E10'], [1, '#1F1D22']),
      slots: [
        g.slot(0.06, 0.47, 1.18, 0.5, bw, -2),
        g.slot(1.3, 0.03, 0.94, 0.52, bw, 2),
        g.slot(2.3, 0.45, 0.94, 0.52, bw, -2),
        g.slot(3.3, 0.03, 0.94, 0.52, bw, 2),
        g.slot(4.3, 0.45, 0.94, 0.52, bw, -2),
        g.slot(5.3, 0.03, 0.94, 0.52, bw, 2),
        g.slot(6.3, 0.45, 0.64, 0.52, bw, -2),
      ],
      underlay: [
        g.shape('rect', 0.05, 0.497, 6.9, 0.004, orange),
        letter('H', 0.58, 0.02, 'solid'),
        letter('A', 1.3, 0.54, 'outline'),
        letter('U', 2.3, 0.02, 'solid'),
        letter('N', 3.3, 0.54, 'outline'),
        letter('T', 4.3, 0.02, 'solid'),
        letter('E', 5.3, 0.54, 'outline'),
        letter('D', 6.3, 0.02, 'accent'),
      ],
      decorations: [
        g.text('caption', '[CITY] · 31.10.26 · AFTER DARK', 0.07, 0.05, 0.5, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: orange, align: 'left', letterSpacing: 1 }),
        marker('welcome\nto the', 0.07, 0.13, 0.48, 80, bone),
        g.text('caption', 'SWIPE IF YOU DARE →', 0.66, 0.93, 0.3, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#0E0E10', pill: { color: orange, padding: 10 } }),
        mono('the porch light\nflickered. twice.', 2.64, 0.08, 0.34),
        g.sticker('ph-ghost', 3.72, 0.7, 0.14, 8, orange),
        marker('no one went\nupstairs', 4.64, 0.1, 0.34),
        g.sticker('fl-1f987', 5.72, 0.66, 0.14, -10),
        marker('happy\nhaunting.', 6.64, 0.1, 0.32, 64),
        g.sticker('fl-1f987', 6.76, 0.3, 0.1, 12),
      ],
    }
  }),
)

const slimeTime = idea(
  'halloween',
  ['new-year/1079.jpg', 'party/195.jpg', 'photo-dump/797.jpg', 'new-year/660.jpg'],
  designed({ id: 'halloween-slime-time', name: 'Slime time', tags: ['halloween', 'neon'], slots: 4, slides: 3 }, (g) => {
    const green = '#39FF14'
    const purple = '#B026FF'
    const lilac = '#F2E6FF'
    const glow = (c: string) => ({ color: c, blur: 30, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => round(24, { frame: 'line', borderColor: c, filter: 'vivid', shadow: { color: c, blur: 34, offsetY: 0 } })
    return {
      background: texture('mesh', ['#0A0014', '#1B0036', '#002A12', '#0A0014', '#1B0036'], 8),
      slots: [
        g.slot(0.07, 0.36, 1.0, 0.58, neon(green)),
        g.slot(1.36, 0.06, 0.8, 0.46, neon(purple), 3),
        g.slot(1.12, 0.56, 0.82, 0.38, neon(green), -2),
        g.slot(2.22, 0.36, 0.72, 0.58, neon(purple)),
      ],
      decorations: [
        g.text('date', "IT'S GIVING\nGHOUL", 0.07, 0.03, 0.9, { fontSize: 190, color: green, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: glow(green) }),
        g.text('caption', '31.10 · [VENUE] · LIGHTS OFF', 0.08, 0.295, 0.7, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: lilac, align: 'left', letterSpacing: 1 }),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: purple, padding: 12 } }),
        g.sticker('ph-ghost', 0.84, 0.06, 0.1, 8, purple),
        g.text('caption', 'the fog\nmachine\nwon tonight', 1.08, 0.08, 0.27, { fontFamily: 'Permanent Marker', fontSize: 40, color: purple, align: 'left', lineHeight: 1.05, shadow: glow(purple) }),
        g.sticker('fl-1f47e', 1.14, 0.3, 0.16, -10),
        g.sticker('ph-skull', 1.98, 0.8, 0.1, 8, purple),
        g.text('date', 'LIGHTS OUT,\nSCREAMS ON', 2.24, 0.06, 0.72, { fontSize: 136, color: lilac, align: 'left', letterSpacing: 3, lineHeight: 0.92, shadow: glow(purple) }),
        g.text('caption', 'GLOW STICKS: 14\nCHILL: 0', 2.24, 0.265, 0.5, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: green, align: 'left', lineHeight: 1.3, shadow: glow(green) }),
        g.sticker('ph-flask', 2.8, 0.22, 0.12, -12, green),
        g.sticker('ph-lightning', 2.82, 0.86, 0.1, 10, green),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [pumpkinRiot, nightlyHaunt, treatBag, witchingHour, creatureFeature, spookyCute, caseFile, haunted, slimeTime]
