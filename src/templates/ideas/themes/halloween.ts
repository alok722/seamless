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
  ['party/548.jpg', 'halloween/878.jpg', 'halloween/254.jpg', 'halloween/1028.jpg', 'city-break/545.jpg', 'halloween/227.jpg'],
  designed({ id: 'halloween-pumpkin-riot', name: 'Pumpkin riot', tags: ['halloween', 'bold'], slots: 6, slides: 4 }, (g) => {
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
        g.slot(0.16, 0.47, 0.66, 0.46, rip(4), -4),
        g.slot(0.9, 0.1, 0.48, 0.32, rip(9), 5),
        g.slot(1.44, 0.16, 0.46, 0.32, rip(13), -2),
        g.slot(1.7, 0.58, 0.68, 0.32, rip(17), -3),
        g.slot(2.68, 0.1, 0.62, 0.34, rip(21), 4),
        g.slot(3.4, 0.08, 0.52, 0.36, rip(25), -3),
      ],
      decorations: [
        g.text('headline', 'SPOOKY\nSEASON', 0.07, 0.04, 0.88, { fontSize: 220, color: pumpkin, align: 'left', lineHeight: 0.98, stroke: { color: slime, width: 4 }, shadow: hard(slime, 8) }),
        g.text('caption', 'costumes were rated', 0.08, 0.375, 0.8, { fontFamily: 'Permanent Marker', fontSize: 52, color: slime, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.7, 0.935, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: void_, pill: { color: slime, padding: 12 } }),
        g.text('caption', 'COSTUME RATING: 9/10', 1.06, 0.5, 0.5, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: void_, pill: { color: slime, padding: 14 } }),
        g.sticker('fl-1f383', 1.08, 0.64, 0.24, -8),
        ...drip(1.66, 0.8, [0.1, 0.06, 0.15, 0.05, 0.11, 0.07]),
        g.text('caption', "the candy\ndidn't survive", 2.42, 0.5, 0.62, { fontFamily: 'Permanent Marker', fontSize: 60, color: slime, align: 'left', lineHeight: 1.1 }),
        g.text('caption', 'BEST DRESSED: [NAME]', 2.44, 0.72, 0.5, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: void_, pill: { color: pumpkin, padding: 14 } }),
        g.sticker('fl-1f36c', 2.9, 0.82, 0.14, 14),
        g.sticker('scribbles-curved-arrow', 2.42, 0.38, 0.14, 160, slime),
        g.text('headline', "BOO.\nYOU'VE BEEN\nSPOOKED.", 3.08, 0.5, 0.86, { fontSize: 140, color: bone, align: 'left', lineHeight: 0.98, shadow: hard(void_, 8) }),
        g.sticker('fl-1f47b', 3.72, 0.8, 0.2, 10),
        g.sticker('fl-1f987', 3.78, 0.47, 0.13, -12),
        g.sticker('fl-1f987', 0.88, 0.45, 0.1, 14),
        g.sticker('fl-1f578-fe0f', 2.02, 0.42, 0.18, 0),
        g.sticker('retro-sparkle-burst', 0.84, 0.05, 0.1, 0, slime),
      ],
    }
  }),
)

const nightlyHaunt = idea(
  'halloween',
  ['halloween/878.jpg', 'party/548.jpg', 'halloween/977.jpg', 'city-break/545.jpg', 'new-year/175.jpg'],
  designed({ id: 'halloween-nightly-haunt', name: 'Nightly haunt', tags: ['halloween', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const ink = '#111111'
    const blood = '#6B0F1A'
    const line = { frame: 'line' as const, borderColor: ink, filter: 'vintage' as const }
    const rule = (y: number, h = 0.003) => g.shape('rect', 0.06, y, 3.88, h, ink)
    const lora = (text: string, x: number, y: number, w: number, size = 30, align: 'left' | 'center' = 'left', color = ink) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontSize: size, color, align, lineHeight: 1.3 })
    const head = (text: string, x: number, y: number, w: number, size: number, align: 'left' | 'center' = 'left') =>
      g.text('headline', text, x, y, w, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: size, color: ink, align, lineHeight: 1.02, shadow: null })
    const mono = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 20, color: '#5E5A50', align: 'left', letterSpacing: 2, uppercase: true })
    return {
      background: texture('paper', ['#EDE3D1', '#D9CBB0'], 13),
      slots: [
        g.slot(0.2, 0.36, 0.6, 0.4, line),
        g.slot(0.88, 0.36, 0.54, 0.26, line),
        g.slot(1.06, 0.72, 0.38, 0.2, line),
        g.slot(2.08, 0.13, 0.82, 0.46, line),
        g.slot(2.96, 0.56, 0.46, 0.33, line),
      ],
      underlay: [
        rule(0.045, 0.006),
        rule(0.055),
        rule(0.3),
        rule(0.338),
        rule(0.95, 0.006),
        g.shape('rect', 1.47, 0.36, 0.002, 0.57, ink),
        g.shape('rect', 3.45, 0.36, 0.002, 0.57, ink),
      ],
      decorations: [
        head('THE NIGHTLY\nHAUNT', 0.07, 0.07, 0.86, 116, 'center'),
        lora('Late Edition · 31 October · [Town]', 0.08, 0.305, 0.84, 28, 'center'),
        head('LOCAL GHOSTS\nATTEND PARTY', 0.12, 0.775, 0.76, 60, 'center'),
        lora('Witnesses report excessive candy', 0.1, 0.9, 0.8, 26, 'center'),
        g.text('caption', 'CONT. P.2 →', 0.74, 0.958, 0.2, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#EDE3D1', pill: { color: blood, padding: 8 } }),
        mono('Vol. XIII · Page 2', 1.06, 0.1, 0.6),
        head('MOON SPOTTED,\nFULL AGAIN', 1.06, 0.13, 0.88, 74),
        lora('Fig. 2 — the punch bowl, moments before', 0.88, 0.635, 0.56, 22),
        head('PUNCH WAS\n40% DRY ICE', 1.52, 0.38, 0.44, 46),
        lora('Sources confirm the\nfog machine "had\nopinions." Guests\nfled to the porch,\nthen came back\nfor seconds.', 1.52, 0.52, 0.44, 26),
        mono('Weather: fog, then ghouls', 1.52, 0.86, 0.44),
        mono('Page 3', 2.08, 0.1, 0.3),
        head('COSTUME CONTEST\nTURNS FERAL', 2.08, 0.62, 0.84, 70),
        lora('Judges remain missing. Prize: one\nslightly haunted pumpkin.', 2.08, 0.79, 0.84, 26),
        mono('Page 4 · Final', 3.08, 0.1, 0.5),
        g.text('headline', 'Sleep well.\nIf you can.', 3.08, 0.115, 0.86, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: 88, color: blood, align: 'left', lineHeight: 1.05, shadow: null }),
        lora('— The Editors', 3.1, 0.255, 0.6, 26),
        head('OBITUARIES', 3.5, 0.58, 0.44, 38),
        lora('My diet, 31 Oct.\nRest in pieces.', 3.5, 0.64, 0.44, 26),
        g.sticker('ph-skull', 3.6, 0.76, 0.12, -6, ink),
        g.sticker('ph-moon', 3.78, 0.4, 0.12, 0, blood),
        g.sticker('labels-seal-wax', 2.74, 0.06, 0.15, 10, blood),
        g.sticker('ph-ghost', 1.84, 0.62, 0.1, 8, ink),
      ],
    }
  }),
)

const treatBag = idea(
  'halloween',
  [
    'photo-dump/823.jpg',
    'party/548.jpg',
    'halloween/553.jpg',
    'halloween/776.jpg',
    'new-year/660.jpg',
    'halloween/943.jpg',
    'halloween/977.jpg',
    'hiking/633.jpg',
    'halloween/923.jpg',
    'halloween/167.jpg',
  ],
  designed({ id: 'halloween-treat-bag', name: 'Treat bag', tags: ['halloween', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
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
        g.slot(0.18, 0.4, 0.6, 0.47, pol, 3),
        g.slot(0.84, 0.56, 0.46, 0.33, pol, -5),
        g.slot(1.4, 0.5, 0.38, 0.32, pol, 4),
        g.slot(1.78, 0.1, 0.48, 0.36, pol, -6),
        g.slot(2.14, 0.54, 0.44, 0.34, pol, -3),
        g.slot(2.7, 0.56, 0.54, 0.36, pol, 5),
        g.slot(3.32, 0.54, 0.4, 0.32, pol, -4),
        g.slot(3.8, 0.1, 0.48, 0.36, pol, 6),
        g.slot(4.4, 0.08, 0.5, 0.38, pol, -3),
        g.slot(4.38, 0.5, 0.28, 0.2, pol, 6),
      ],
      decorations: [
        rotate(g.text('handwritten', 'trick or\ntreat!', 0.06, 0.02, 0.9, { fontFamily: 'Pacifico', fontSize: 190, color: orange, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 9 }, shadow: hard('#1E1035', 6) }), -4),
        tape(0.4, 0.38, -6),
        g.text('caption', 'SWIPE →', 0.6, 0.925, 0.2, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#2D1B4E', pill: { color: orange, padding: 12 } }),
        tape(1.0, 0.54, 8),
        script('candy haul:\n[N] pieces', 1.08, 0.1, 0.66, 76),
        g.sticker('fl-1f36c', 1.5, 0.3, 0.14, -12),
        tape(1.96, 0.08, -4),
        g.sticker('bubbles-pastel-round', 2.3, 0.06, 0.5, 0),
        g.text('handwritten', 'boo!\n(affectionately)', 2.36, 0.15, 0.38, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 52, color: '#2D1B4E', lineHeight: 1.05 }),
        tape(2.96, 0.54, 6),
        script('best costume:\n[NAME] as a\nhaunted toaster', 3.12, 0.1, 0.64, 60, green),
        tape(4.02, 0.08, -7),
        g.sticker('fl-1f36d', 3.62, 0.84, 0.13, 14),
        g.sticker('fl-1f47b', 2.04, 0.84, 0.15, -10),
        g.sticker('fl-1f383', 4.72, 0.5, 0.2, 8),
        tape(4.62, 0.06, 4),
        rotate(g.text('handwritten', 'stay spooky,\nfriends', 4.08, 0.73, 0.88, { fontFamily: 'Pacifico', fontSize: 96, color: orange, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 6 }, shadow: hard('#1E1035', 5) }), -3),
        g.sticker('stars-trio', 0.8, 0.24, 0.14, 10, green),
        g.sticker('stars-trio', 3.2, 0.42, 0.12, -8, lilac),
        circle(g, 0.84, 0.05, 0.08, lilac),
      ],
    }
  }),
)

const witchingHour = idea(
  'halloween',
  ['city-break/545.jpg', 'halloween/227.jpg', 'holidays/232.jpg', 'halloween/878.jpg', 'photo-dump/797.jpg', 'halloween/254.jpg', 'year-recap/903.jpg'],
  designed({ id: 'halloween-witching-hour', name: 'Witching hour', tags: ['halloween', 'sky'], slots: 7, slides: 5 }, (g) => {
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
        g.slot(0.12, 0.4, 0.48, 0.54, { ...ARCH, ...cool }),
        g.slot(0.74, 0.62, 0.56, 0.3, frame, 3),
        g.slot(1.36, 0.32, 0.42, 0.42, { ...ARCH, ...cool }),
        g.slot(1.82, 0.06, 0.52, 0.34, frame, -3),
        g.slot(2.1, 0.5, 0.46, 0.38, { ...ARCH, ...cool }),
        g.slot(2.7, 0.54, 0.56, 0.36, frame, 3),
        g.slot(3.62, 0.08, 0.68, 0.36, frame, -2),
      ],
      underlay: [circle(g, 0.56, 0.3, 0.38, moon), circle(g, 4.42, 0.08, 0.44, moon)],
      decorations: [
        serif('the witching\nhour', 0.07, 0.05, 0.9, 140),
        pill('31.10 · MIDNIGHT · [TOWN]', 0.08, 0.305, 0.44),
        pill('SWIPE →', 0.72, 0.555, 0.2),
        g.sticker('fl-1f987', 0.74, 0.34, 0.1, -12),
        g.text('caption', 'the fog rolled in\nright on cue', 1.38, 0.08, 0.46, { fontFamily: 'Lora', italic: true, fontSize: 52, color: '#ffffff', align: 'left', lineHeight: 1.2, shadow: shade }),
        g.sticker('fl-1f987', 1.12, 0.3, 0.09, -8),
        g.sticker('fl-1f987', 1.22, 0.22, 0.06, 10),
        serif('curfew?\nnever heard\nof her.', 2.42, 0.1, 0.56, 84),
        g.sticker('ph-moon-stars', 3.38, 0.14, 0.14, -6, lilac),
        pill('porch light off, ghosts on', 3.36, 0.66, 0.56),
        g.sticker('ph-ghost', 3.62, 0.76, 0.12, 8, lilac),
        g.sticker('fl-1f987', 4.5, 0.18, 0.1, -10),
        g.sticker('fl-1f987', 4.72, 0.28, 0.07, 12),
        serif('goodnight,\nghouls', 4.08, 0.56, 0.88, 130),
        g.text('caption', '— with love, [NAME]', 4.1, 0.78, 0.7, { fontFamily: 'Lora', italic: true, fontSize: 32, color: lilac, align: 'left', shadow: shade }),
      ],
    }
  }),
)

const creatureFeature = idea(
  'halloween',
  [
    'party/548.jpg',
    'halloween/1028.jpg',
    'photo-dump/823.jpg',
    'halloween/776.jpg',
    'hiking/209.jpg',
    'halloween/553.jpg',
    'new-year/1079.jpg',
    'halloween/943.jpg',
    'holidays/891.jpg',
    'halloween/923.jpg',
  ],
  designed({ id: 'halloween-creature-feature', name: 'Creature feature', tags: ['halloween', 'retro'], slots: 10, slides: 6 }, (g) => {
    const red = '#B3001B'
    const mustard = '#F2A900'
    const cream = '#FFF6E0'
    const ink = '#1A1110'
    const print = { frame: 'print' as const, borderColor: cream, shadow: SOFT_SHADOW, filter: 'film' as const }
    const oswald = (text: string, x: number, y: number, w: number, size: number, color = ink, weight: 400 | 700 = 700, ls = 2) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Oswald', fontWeight: weight, fontSize: size, color, align: 'left', letterSpacing: ls, lineHeight: 1.2, uppercase: true })
    const abril = (text: string, x: number, y: number, w: number, size: number) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Abril Fatface', fontSize: size, color: red, align: 'left', lineHeight: 1, shadow: { color: mustard, blur: 0, offsetX: 6, offsetY: 6 } })
    const marquee = (k: number, text: string) => g.text('caption', text, k + 0.06, 0.948, 0.88, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 30, color: cream, letterSpacing: 6 })
    return {
      background: texture('plaster', ['#F8E9C9', '#EFD9A8'], 4),
      slots: [
        g.slot(0.14, 0.38, 0.7, 0.46, print, -3),
        g.slot(0.88, 0.1, 0.48, 0.3, print, 4),
        g.slot(1.1, 0.5, 0.46, 0.36, print, -3),
        g.slot(1.7, 0.52, 0.6, 0.36, print, 3),
        g.slot(2.38, 0.5, 0.4, 0.36, print, -3),
        g.slot(2.82, 0.08, 0.5, 0.34, print, 4),
        g.slot(3.36, 0.48, 0.36, 0.36, print, -2),
        g.slot(3.78, 0.5, 0.54, 0.38, print, 3),
        g.slot(4.38, 0.08, 0.36, 0.32, print, 3),
        g.slot(4.8, 0.1, 0.5, 0.32, print, -4),
      ],
      underlay: [
        g.sticker('retro-sunburst', 0.04, 0.24, 0.95, 0, mustard),
        g.sticker('retro-sunburst', 5.1, 0.1, 0.84, 0, mustard),
        g.shape('rect', 0, 0.94, 6, 0.06, red),
      ],
      decorations: [
        oswald('[Your name] pictures presents', 0.08, 0.035, 0.84, 26, ink, 700, 6),
        abril('CREATURE\nFEATURE', 0.07, 0.07, 0.9, 168),
        g.text('caption', 'RATED B FOR BOO', 0.52, 0.86, 0.38, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 28, color: cream, letterSpacing: 3, pill: { color: ink, padding: 12 } }),
        marquee(0, 'NOW SHOWING ✦ SWIPE →'),
        oswald('Starring', 1.42, 0.08, 0.5, 24, red, 700, 6),
        oswald('[Name] as the mummy\n[Name] as count snacula\n[Name] as ghost #2', 1.42, 0.12, 0.56, 34, ink, 400, 1),
        oswald('“terrifyingly fun”\n— ghoul weekly', 1.42, 0.32, 0.56, 30, red, 700, 1),
        marquee(1, 'ONE NIGHT ONLY ✦'),
        abril('IT CAME\nFROM THE\nGROUP CHAT', 2.07, 0.08, 0.72, 86),
        g.sticker('fl-1f47b', 2.12, 0.34, 0.14, -10),
        marquee(2, 'NO REFUNDS ✦ NO MERCY'),
        oswald('Screams!\nSnacks!\nQuestionable\ncostumes!', 3.38, 0.08, 0.58, 60, ink, 700, 1),
        marquee(3, 'BRING A FRIEND ✦ OR TWO'),
        ...[0, 1, 2, 3].map((i) => g.sticker('ph-skull', 4.38 + i * 0.12, 0.5, 0.1, 0, red)),
        g.sticker('ph-skull', 4.86, 0.5, 0.1, 0, '#B9A47A'),
        abril('4/5\nSKULLS', 4.38, 0.6, 0.6, 96),
        oswald('— the critics (us)', 4.4, 0.85, 0.56, 24, ink, 700, 2),
        marquee(4, 'NOW SHOWING ✦'),
        g.text('headline', 'THE\nEND?', 5.36, 0.2, 0.6, { fontFamily: 'Abril Fatface', fontSize: 200, color: red, align: 'left', lineHeight: 0.95, shadow: { color: ink, blur: 0, offsetX: 6, offsetY: 6 } }),
        oswald('(until next year)', 5.38, 0.6, 0.56, 32, ink, 700, 2),
        g.sticker('fl-1f383', 5.66, 0.7, 0.18, 10),
        marquee(5, 'THE END ✦ ROLL CREDITS'),
      ],
    }
  }),
)

const spookyCute = idea(
  'halloween',
  ['photo-dump/823.jpg', 'halloween/776.jpg', 'halloween/977.jpg', 'new-year/660.jpg', 'halloween/553.jpg', 'halloween/167.jpg'],
  designed({ id: 'halloween-spooky-cute', name: 'Spooky cute', tags: ['halloween', 'pastel'], slots: 6, slides: 4 }, (g) => {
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
        g.slot(0.14, 0.42, 0.62, 0.5, { ...blob(5), ...fade }),
        g.slot(0.8, 0.12, 0.52, 0.3, card, 4),
        g.slot(1.1, 0.54, 0.48, 0.36, { ...blob(9), ...fade }),
        g.slot(1.68, 0.58, 0.62, 0.34, card, -3),
        g.square(2.66, 0.08, 0.6, { ...HEART, ...fade }),
        g.slot(3.4, 0.46, 0.5, 0.42, { ...blob(13), ...fade }),
      ],
      decorations: [
        pill("OCT 31 · [NAME]'S PLACE", 0.08, 0.04, 0.46),
        pop('spooky\ncute', 0.07, 0.09, 0.9, 200),
        g.sticker('fl-1f47b', 0.66, 0.42, 0.16, 12),
        pill('SWIPE →', 0.74, 0.92, 0.2),
        g.sticker('bubbles-pastel-cloud', 1.4, 0.03, 0.52, 0),
        g.text('handwritten', 'too cute\nto spook', 1.47, 0.13, 0.38, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 64, color: plum, lineHeight: 1 }),
        pill('ghost mode: on', 1.06, 0.45, 0.34),
        g.sticker('washi-dots-blush', 1.22, 0.5, 0.18, -8),
        pop('costume\nbudget: $0\nvibes: ∞', 2.08, 0.1, 0.6, 56),
        g.sticker('fl-1f408-200d-2b1b', 2.16, 0.34, 0.2, -6),
        pill('certified boo-tiful', 2.42, 0.7, 0.44),
        g.sticker('fl-1f36c', 2.6, 0.8, 0.12, 14),
        g.sticker('heart', 3.22, 0.56, 0.08, -10, '#FF8FB8'),
        pop('stay\nspooky,\ncuties', 3.36, 0.08, 0.62, 116),
        g.sticker('ph-ghost', 3.7, 0.84, 0.12, -8, plum),
        g.sticker('hearts-trio', 3.82, 0.38, 0.12, 8, '#FF8FB8'),
        g.sticker('sparkle', 0.08, 0.86, 0.08, 0, plum),
      ],
    }
  }),
)

const caseFile = idea(
  'halloween',
  ['halloween/878.jpg', 'holidays/891.jpg', 'new-year/175.jpg', 'hiking/209.jpg', 'halloween/254.jpg', 'photo-dump/797.jpg', 'hiking/633.jpg', 'halloween/1028.jpg'],
  designed({ id: 'halloween-case-file', name: 'Case file', tags: ['halloween', 'stationery'], slots: 8, slides: 5 }, (g) => {
    const print = { ...PRINT, filter: 'matte' as const }
    const ink = '#2B2118'
    const red = '#C1121F'
    const manila = '#EBD9A8'
    const type = (text: string, x: number, y: number, w: number, size = 24, color = ink, weight: 400 | 700 = 400) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: weight, color, align: 'left', lineHeight: 1.35 })
    const tag = (text: string, x: number, y: number, w: number, r: number) =>
      rotate(g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: ink, letterSpacing: 2, pill: { color: '#FBF8F0', padding: 10 } }), r)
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
      [1.1, 0.18],
      [2.0, 0.57],
      [3.1, 0.12],
      [4.07, 0.57],
    ]
    return {
      background: texture('kraft', ['#C9A66B', '#B48B4E', '#7A5A2E'], 17),
      slots: [
        g.slot(0.16, 0.43, 0.56, 0.36, print, -3),
        g.slot(0.84, 0.16, 0.52, 0.32, print, 4),
        g.slot(1.12, 0.58, 0.42, 0.3, print, -3),
        g.slot(1.72, 0.55, 0.56, 0.33, print, 3),
        g.slot(2.38, 0.53, 0.4, 0.32, print, -2),
        g.slot(2.84, 0.1, 0.52, 0.34, print, 4),
        g.slot(3.42, 0.12, 0.36, 0.28, print, -3),
        g.slot(3.8, 0.55, 0.54, 0.35, print, 3),
      ],
      underlay: [
        g.shape('rect', 0.08, 0.045, 0.42, 0.06, manila, 0, { cornerRadius: 14 }),
        g.shape('rect', 0.05, 0.08, 1.37, 0.87, manila, 0, { cornerRadius: 18 }),
        g.shape('rect', 4.5, 0.035, 0.42, 0.06, manila, 0, { cornerRadius: 14 }),
        g.shape('rect', 3.62, 0.07, 1.34, 0.88, manila, 0, { cornerRadius: 18 }),
        rotate(g.shape('rect', 1.42, 0.1, 0.52, 0.32, '#FBF8F0', 0, { cornerRadius: 4 }), 3),
      ],
      decorations: [
        type('FILE 31-10 · DO NOT BEND', 0.1, 0.055, 0.4, 18, ink, 700),
        g.text('headline', 'CASE FILE\nNO. 31', 0.11, 0.11, 0.86, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 140, color: ink, align: 'left', lineHeight: 1.02, uppercase: true, shadow: null }),
        type('SUBJECT: [NAME]\nSTATUS: UNSOLVED', 0.12, 0.33, 0.6, 24, ink, 700),
        g.sticker('scraps-paper-clip', 0.24, 0.39, 0.1, -12),
        ...stamp('CLASSIFIED', 0.36, 0.84, 0.5, -8),
        g.text('caption', 'SWIPE →', 0.76, 0.93, 0.18, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#FBF8F0', pill: { color: red, padding: 10 } }),
        tag('EXHIBIT A', 0.98, 0.5, 0.22, 4),
        rotate(type('WITNESS STATEMENT:\n"it was the cat."\n— neighbour, 9:47pm', 1.47, 0.15, 0.44, 22), 3),
        tag('EXHIBIT B', 1.16, 0.9, 0.22, -3),
        tag('EXHIBIT C', 1.9, 0.9, 0.22, 3),
        type('TIMELINE\n7:00 candy acquired\n9:30 candy gone\n9:31 suspects: all', 2.08, 0.1, 0.7, 24, ink, 700),
        tag('EXHIBIT D', 2.98, 0.465, 0.22, 4),
        type('PRIME SUSPECT:\n[NAME], dressed\nas a vampire', 3.1, 0.6, 0.62, 26, ink, 700),
        g.sticker('scribbles-swoosh-underline', 3.08, 0.64, 0.3, -4, red),
        ...pins.slice(1).map(([x, y], i) => string(pins[i][0], pins[i][1], x, y)),
        ...pins.map(([x, y]) => g.sticker('scraps-pushpin', x - 0.035, y - 0.05, 0.08, 0)),
        g.text('headline', 'CASE\nCLOSED.', 4.38, 0.12, 0.58, { fontFamily: 'Space Mono', fontWeight: 700, fontSize: 116, color: ink, align: 'left', lineHeight: 1.02, uppercase: true, shadow: null }),
        g.text('handwritten', '(for now)', 4.4, 0.33, 0.5, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 72, color: red, align: 'left' }),
        ...stamp('SOLVED?', 4.42, 0.64, 0.44, -10),
        g.sticker('fl-1f50e', 4.56, 0.78, 0.14, 10),
      ],
    }
  }),
)

const haunted = idea(
  'halloween',
  [
    'halloween/254.jpg',
    'halloween/878.jpg',
    'halloween/1028.jpg',
    'halloween/227.jpg',
    'city-break/545.jpg',
    'hiking/209.jpg',
    'new-year/175.jpg',
    'holidays/232.jpg',
    'party/548.jpg',
    'halloween/923.jpg',
    'holidays/669.jpg',
  ],
  designed({ id: 'halloween-haunted', name: 'Haunted', tags: ['halloween', 'big type'], slots: 11, slides: 7 }, (g) => {
    const bw = { filter: 'bw' as const, shadow: DEEP_SHADOW }
    const bone = '#ECE8E1'
    const orange = '#FF7A00'
    const letter = (ch: string, k: number, mode: 'solid' | 'outline' | 'accent') =>
      g.text('headline', ch, k + 0.2, 0.27, 0.6, {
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
        g.slot(0.08, 0.7, 0.6, 0.26, bw, -2),
        g.slot(0.76, 0.05, 0.48, 0.24, bw, 3),
        g.slot(1.1, 0.72, 0.5, 0.24, bw, 2),
        g.slot(1.76, 0.72, 0.48, 0.24, bw, -2),
        g.slot(2.76, 0.05, 0.48, 0.24, bw, -3),
        g.slot(3.1, 0.72, 0.5, 0.24, bw, -2),
        g.slot(3.76, 0.72, 0.48, 0.24, bw, 2),
        g.slot(4.08, 0.05, 0.5, 0.24, bw, 2),
        g.slot(4.76, 0.05, 0.48, 0.24, bw, 2),
        g.slot(5.1, 0.72, 0.5, 0.24, bw, 3),
        g.slot(5.76, 0.72, 0.48, 0.24, bw, -3),
      ],
      underlay: [
        g.shape('rect', 0.05, 0.497, 6.9, 0.004, orange),
        letter('H', 0, 'solid'),
        letter('A', 1, 'outline'),
        letter('U', 2, 'solid'),
        letter('N', 3, 'outline'),
        letter('T', 4, 'solid'),
        letter('E', 5, 'outline'),
        letter('D', 6, 'accent'),
      ],
      decorations: [
        mono('[CITY] · 31.10.26 · AFTER DARK', 0.08, 0.04, 0.66, orange),
        marker('welcome to the', 0.08, 0.1, 0.66, 76, bone),
        g.text('caption', 'SWIPE IF YOU DARE →', 0.66, 0.93, 0.3, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#0E0E10', pill: { color: orange, padding: 10 } }),
        mono('the porch light\nflickered. twice.', 2.08, 0.07, 0.62),
        g.sticker('ph-ghost', 3.72, 0.1, 0.12, 8, orange),
        marker('no one went\nupstairs', 4.3, 0.76, 0.62),
        mono('same house,\nnext october?', 6.3, 0.07, 0.64),
        g.sticker('fl-1f987', 6.7, 0.2, 0.12, -10),
        marker('happy\nhaunting.', 6.36, 0.74, 0.6, 90),
      ],
    }
  }),
)

const slimeTime = idea(
  'halloween',
  ['new-year/1079.jpg', 'party/195.jpg', 'photo-dump/797.jpg', 'party/351.jpg', 'new-year/660.jpg'],
  designed({ id: 'halloween-slime-time', name: 'Slime time', tags: ['halloween', 'neon'], slots: 5, slides: 3 }, (g) => {
    const green = '#39FF14'
    const purple = '#B026FF'
    const lilac = '#F2E6FF'
    const glow = (c: string) => ({ color: c, blur: 30, offsetX: 0, offsetY: 0 })
    const neon = (c: string) => round(24, { frame: 'line', borderColor: c, filter: 'vivid', shadow: { color: c, blur: 34, offsetY: 0 } })
    return {
      background: texture('mesh', ['#0A0014', '#1B0036', '#002A12', '#0A0014', '#1B0036'], 8),
      slots: [
        g.slot(0.1, 0.48, 0.6, 0.44, neon(green)),
        g.slot(0.78, 0.18, 0.54, 0.32, neon(purple), 3),
        g.slot(1.42, 0.08, 0.52, 0.34, neon(green), -2),
        g.slot(1.6, 0.58, 0.76, 0.34, neon(purple), -2),
        g.slot(2.46, 0.4, 0.46, 0.44, neon(green)),
      ],
      decorations: [
        g.text('date', "IT'S\nGIVING\nGHOUL", 0.07, 0.04, 0.7, { fontSize: 190, color: green, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: glow(green) }),
        g.text('caption', '31.10 · [VENUE] · LIGHTS OFF', 0.08, 0.435, 0.7, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: lilac, align: 'left', letterSpacing: 1 }),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: purple, padding: 12 } }),
        g.text('caption', 'the fog machine\nwon tonight', 1.42, 0.445, 0.56, { fontFamily: 'Permanent Marker', fontSize: 46, color: purple, align: 'left', lineHeight: 1.05, shadow: glow(purple) }),
        g.text('caption', 'GLOW STICKS: 14\nCHILL: 0', 1.06, 0.6, 0.5, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: green, align: 'left', lineHeight: 1.3, shadow: glow(green) }),
        g.sticker('fl-1f47e', 1.08, 0.78, 0.16, -10),
        g.text('date', 'LIGHTS OUT,\nSCREAMS ON', 2.07, 0.07, 0.9, { fontSize: 136, color: lilac, align: 'left', letterSpacing: 3, lineHeight: 0.92, shadow: glow(purple) }),
        g.sticker('ph-flask', 2.12, 0.42, 0.14, -12, green),
        g.sticker('ph-skull', 2.36, 0.87, 0.1, 8, purple),
        g.sticker('ph-lightning', 2.84, 0.84, 0.1, 10, green),
        g.sticker('ph-ghost', 0.72, 0.06, 0.1, 8, purple),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [pumpkinRiot, nightlyHaunt, treatBag, witchingHour, creatureFeature, spookyCute, caseFile, haunted, slimeTime]
