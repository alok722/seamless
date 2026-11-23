import { ARCH, DEEP_SHADOW, designed, ELLIPSE, gradient, POLAROID, PRINT, round, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })
const WARM = { filter: 'warm' as const }

const sixLetters = idea(
  'diwali',
  ['party/548.jpg', 'party/407.jpg', 'food/835.jpg', 'party/351.jpg', 'party/223.jpg', 'new-year/959.jpg'],
  designed({ id: 'diwali-six-letters', name: 'Six letters of light', tags: ['diwali', 'big type'], slots: 6, slides: 6 }, (g) => {
    const saffron = '#FFB627'
    const cream = '#FFF4E0'
    const pink = '#FF4FA3'
    const indigo = '#1B0B3B'
    const frame = { frame: 'print' as const, borderColor: cream, shadow: DEEP_SHADOW, ...WARM }
    const letter = (ch: string, x: number, y: number, w: number) =>
      g.text('headline', ch, x, y, w, { fontFamily: 'Abril Fatface', fontSize: 440, color: saffron, align: 'left', lineHeight: 1, shadow: hard(pink, 10) })
    const note = (t: string, x: number, y: number, w: number, fontSize = 50) =>
      g.text('handwritten', t, x, y, w, { fontFamily: 'Caveat', fontSize, fontWeight: 700, color: cream, align: 'left', lineHeight: 1.1 })
    return {
      background: gradient(0, [0, indigo], [0.5, '#2E0B52'], [1, '#5C0F4E']),
      slots: [
        g.slot(0.06, 0.04, 1.06, 0.6, frame, -2),
        g.slot(1.08, 0.44, 0.9, 0.52, frame, 2),
        g.slot(1.36, 0.04, 1.3, 0.38, frame, -1),
        g.slot(2.5, 0.46, 1.2, 0.5, frame, 2),
        g.slot(3.46, 0.04, 1.2, 0.42, frame, -2),
        g.slot(4.62, 0.5, 1.32, 0.46, frame, -1),
      ],
      decorations: [
        letter('D', 0.06, 0.63, 0.4),
        note('is for diyas\non every ledge', 0.38, 0.73, 0.36, 58),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: indigo, pill: { color: saffron, padding: 14 } }),
        letter('I', 1.16, 0.03, 0.2),
        letter('W', 2.06, 0.6, 0.44),
        letter('A', 3.06, 0.03, 0.36),
        note('is for aunties\nand their questions', 3.06, 0.345, 0.38, 52),
        letter('L', 4.06, 0.6, 0.3),
        note('is for laddoos.\nplural.', 4.34, 0.72, 0.28, 54),
        letter('I', 5.06, 0.03, 0.2),
        g.text('headline', 'SAME LIGHTS,\nNEXT YEAR?', 5.28, 0.08, 0.66, { fontFamily: 'Abril Fatface', fontSize: 96, color: saffron, align: 'left', lineHeight: 1.05, shadow: hard(pink, 5) }),
        g.sticker('fl-1fa94', 0.84, 0.56, 0.16, -6),
        g.sticker('retro-sparkle-burst', 2.74, 0.1, 0.16, -10, saffron),
        g.sticker('fl-1fa94', 3.76, 0.82, 0.14, 6),
        g.sticker('fl-1fa94', 5.36, 0.33, 0.13, -4),
        g.sticker('fl-1fa94', 5.56, 0.35, 0.13, 0),
        g.sticker('fl-1fa94', 5.76, 0.33, 0.13, 4),
      ],
    }
  }),
)

const mithaiMenu = idea(
  'diwali',
  ['food/835.jpg', 'food/686.jpg', 'valentines/815.jpg', 'baby/822.jpg'],
  designed({ id: 'diwali-mithai-menu', name: 'Mithai menu', tags: ['diwali', 'menu', 'food'], slots: 4, slides: 3 }, (g) => {
    const rose = '#C2185B'
    const pista = '#3E6B35'
    const ivory = '#FFFBF2'
    const gold = '#C99A2E'
    const ink = '#3A2418'
    const stripes = Array.from({ length: 25 }, (_, k) => ({ cx: k * 0.125, fill: k % 2 ? ivory : rose }))
    const rows: [string, string][] = [
      ['Kaju katli', '14 (gone)'],
      ['Gulab jamun', 'just one. ish'],
      ['Jalebi', 'still warm'],
      ['Besan laddoo', "Nani's recipe"],
      ['Soan papdi', 're-gifted'],
    ]
    const card = { x: 1.2, y: 0.15, w: 0.62, h: 0.5 }
    const row = 0.08
    const top = card.y + 0.05
    return {
      background: texture('linen', ['#F6EAD2', '#EBDCBF'], 3),
      underlay: [
        ...stripes.map((s) => circle(g, s.cx - 0.0625, 0.025, 0.125, s.fill)),
        ...stripes.map((s) => g.shape('rect', s.cx - 0.0625, 0, 0.125, 0.075, s.fill)),
      ],
      slots: [
        g.slot(0.05, 0.29, 1.02, 0.62, { ...PRINT, shadow: SOFT_SHADOW, ...WARM }, -2),
        g.slot(1.08, 0.66, 0.82, 0.3, { ...PRINT, shadow: SOFT_SHADOW, ...WARM }, 3),
        g.slot(1.7, 0.08, 0.82, 0.5, { ...PRINT, ...WARM }, -3),
        g.square(2.48, 0.05, 0.5, { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }),
      ],
      decorations: [
        g.text('headline', 'Mithai Menu', 0.08, 0.135, 0.88, { fontFamily: 'DM Serif Display', fontSize: 150, color: rose, uppercase: false, lineHeight: 0.95, align: 'left', shadow: null }),
        g.text('caption', 'SWIPE →', 0.74, 0.875, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: ivory, pill: { color: rose, padding: 14 } }),
        g.shape('rect', card.x + 0.03, card.y + 0.015, card.w, card.h, 'rgba(58,36,24,0.18)', 0, { cornerRadius: 8 }),
        g.shape('rect', card.x, card.y, card.w, card.h, ivory, 0, { cornerRadius: 8, stroke: { color: rose, width: 4 } }),
        g.shape('rect', card.x + 0.02, card.y + 0.016, card.w - 0.04, card.h - 0.032, 'rgba(0,0,0,0)', 0, { cornerRadius: 4, stroke: { color: gold, width: 2 } }),
        g.text('caption', rows.map((r) => r[0]).join('\n'), card.x + 0.05, top, 0.32, { fontFamily: 'DM Serif Display', fontSize: 46, color: ink, align: 'left', lineHeight: (row * 1350) / 46 }),
        g.text('handwritten', rows.map((r) => r[1]).join('\n'), card.x + 0.29, top - 0.004, 0.28, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: rose, align: 'right', lineHeight: (row * 1350) / 50 }),
        ...rows.flatMap((_, i) => Array.from({ length: 27 }, (_, j) => circle(g, card.x + 0.05 + j * 0.02, top + i * row + 0.066, 0.006, gold))),
        g.tape(2.1, 0.085, -6),
        g.text('headline', 'Kitchen\nclosed.', 2.08, 0.6, 0.86, { fontFamily: 'DM Serif Display', fontSize: 160, color: rose, uppercase: false, lineHeight: 0.95, align: 'left', shadow: null }),
        g.text('handwritten', 'diet resumes monday', 2.08, 0.84, 0.8, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: pista, align: 'left' }),
        g.sticker('fl-1fa94', 0.02, 0.8, 0.14, -6),
        g.sticker('fl-1fab7', 1.1, 0.08, 0.14, 10),
        g.sticker('fl-1fa94', 2.8, 0.8, 0.14, 6),
        g.sticker('ph-flower', 2.86, 0.42, 0.1, 12, '#E8890C'),
      ],
    }
  }),
)

const familyGroup = idea(
  'diwali',
  ['party/351.jpg', 'food/835.jpg', 'party/407.jpg', 'baby/838.jpg', 'new-year/959.jpg'],
  designed({ id: 'diwali-family-group', name: 'Family group chat', tags: ['diwali', 'chat', 'family'], slots: 5, slides: 4 }, (g) => {
    const marigold = '#FFC23D'
    const night = '#0A3528'
    const photo = round(22, WARM)
    const inset = 0.014
    const msg = (text: string, x: number, y: number, w: number, fill = '#FFFFFF') => [
      g.shape('rect', x, y, w, (38 * 1.3 * text.split('\n').length + 40) / 1350, fill, 0, { cornerRadius: 28 }),
      g.text('caption', text, x + 0.04, y + 20 / 1350, w - 0.08, { fontFamily: 'Inter', fontSize: 38, color: '#1B1B1B', align: 'left', lineHeight: 1.3 }),
    ]
    const bubble = (x: number, y: number, w: number, h: number, fill: string) => g.shape('rect', x, y, w, h, fill, 0, { cornerRadius: 30 })
    const inside = (x: number, y: number, w: number, h: number) => g.slot(x + inset, y + inset * 0.8, w - 2 * inset, h - 2 * inset * 0.8, photo)
    const hero = { x: 0.06, y: 0.38, w: 1.1, h: 0.58 }
    const plate = { x: 1.22, y: 0.31, w: 0.66, h: 0.65 }
    const album = { x: 1.94, y: 0.11, w: 0.92, h: 0.6 }
    const last = { x: 2.9, y: 0.46, w: 1.04, h: 0.5 }
    const half = (album.w - 3 * inset) / 2
    return {
      background: gradient(90, [0, '#0F4C3A'], [1, '#08281F']),
      underlay: [
        g.shape('rect', 0, 0, 4, 0.085, night),
        circle(g, 0.06, 0.012, 0.056, marigold),
        bubble(hero.x, hero.y, hero.w, hero.h, marigold),
        bubble(plate.x, plate.y, plate.w, plate.h, '#FFFFFF'),
        bubble(album.x, album.y, album.w, album.h, marigold),
        bubble(last.x, last.y, last.w, last.h, '#FFFFFF'),
      ],
      slots: [
        inside(hero.x, hero.y, hero.w, hero.h),
        inside(plate.x, plate.y, plate.w, plate.h),
        g.slot(album.x + inset, album.y + inset * 0.8, half, album.h - 2 * inset * 0.8, photo),
        g.slot(album.x + 2 * inset + half, album.y + inset * 0.8, half, album.h - 2 * inset * 0.8, photo),
        inside(last.x, last.y, last.w, last.h),
      ],
      decorations: [
        g.sticker('fl-1fa94', 0.064, 0.01, 0.048),
        g.text('caption', 'The Sharmas · 47 members', 0.14, 0.024, 0.8, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#FFFFFF', align: 'left' }),
        g.text('date', 'DIWALI\nGROUP CHAT', 0.07, 0.11, 0.88, { fontSize: 180, color: marigold, align: 'left', letterSpacing: 2, lineHeight: 0.92 }),
        g.sticker('arrow-right', 0.86, 0.29, 0.13, 0, marigold),
        ...msg('who finished the\nkaju katli??', 1.22, 0.11, 0.6),
        ...msg('it was the dog.', 1.46, 0.225, 0.42, marigold),
        ...msg('beta, send photos\nwith the flash on', 2.06, 0.76, 0.62),
        g.text('date', 'SEEN BY\nALL 47', 3.07, 0.11, 0.86, { fontSize: 180, color: marigold, align: 'left', letterSpacing: 2, lineHeight: 0.92 }),
        g.sticker('heart', 3.84, 0.41, 0.1, 10, '#FF5A5F'),
        g.sticker('retro-sparkle-burst', 1.9, 0.72, 0.1, 10, marigold),
        g.sticker('fl-1fab7', 2.74, 0.66, 0.12, 8),
      ],
    }
  }),
)

const blockbuster = idea(
  'diwali',
  ['new-year/660.jpg', 'photo-dump/859.jpg', 'food/488.jpg', 'valentines/696.jpg', 'new-year/828.jpg', 'friends/390.jpg'],
  designed({ id: 'diwali-blockbuster', name: 'Diwali blockbuster', tags: ['diwali', 'movie', 'bold'], slots: 6, slides: 5 }, (g) => {
    const yellow = '#FFD23F'
    const pink = '#FF3D8B'
    const deep = '#062F2F'
    const cream = '#FFF6E0'
    const VIVID = { filter: 'vivid' as const }
    const still = round(6, VIVID)
    const poster = { frame: 'print' as const, borderColor: yellow, shadow: DEEP_SHADOW, ...VIVID }
    const title = { fontFamily: 'Anton', color: yellow, stroke: { color: deep, width: 6 }, shadow: hard(pink, 10) }
    const act = (label: string, x: number, y: number) =>
      g.text('headline', label, x, y, 0.84, { ...title, fontSize: 84, align: 'left', lineHeight: 1, stroke: { color: deep, width: 4 }, shadow: hard(pink, 4) })
    const strip = { y: 0.18, h: 0.64 }
    const stills = [1.1, 1.88, 2.66, 3.44]
    return {
      background: gradient(0, [0, '#0E7C7B'], [1, '#0A5958']),
      underlay: [
        g.sticker('retro-sunburst', 0.0, -0.12, 1.0, 0, pink),
        g.shape('rect', 4.08, 0, 0.92, 1, deep),
        g.shape('rect', 0.88, strip.y, 3.26, strip.h, '#101414'),
        ...Array.from({ length: 46 }, (_, i) => [
          g.shape('rect', 0.92 + i * 0.07, strip.y + 0.013, 0.03, 0.022, cream, 0, { cornerRadius: 4 }),
          g.shape('rect', 0.92 + i * 0.07, strip.y + strip.h - 0.035, 0.03, 0.022, cream, 0, { cornerRadius: 4 }),
        ]).flat(),
      ],
      slots: [
        g.slot(0.07, 0.33, 0.98, 0.6, poster, -2),
        ...stills.map((x) => g.slot(x, strip.y + 0.045, 0.7, strip.h - 0.09, still)),
        g.slot(4.14, 0.05, 0.78, 0.56, poster, 3),
      ],
      decorations: [
        g.text('headline', 'DIWALI\nNIGHTS', 0.06, 0.025, 0.88, { ...title, fontSize: 205, lineHeight: 0.92, shadow: hard(pink, 10) }),
        g.text('caption', 'NOW SHOWING →', 0.69, 0.895, 0.27, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: deep, pill: { color: yellow, padding: 14 } }),
        act('ACT I\nTHE GREAT CLEANING', 1.1, 0.035),
        act('ACT II\nTHE RANGOLI', 2.1, 0.84),
        act('ACT III\nTHE CRACKERS', 3.1, 0.035),
        g.text('headline', 'THE END.\nDIRECTED BY MUMMY.\nSEQUEL NEXT YEAR.', 4.1, 0.65, 0.84, { ...title, fontSize: 92, lineHeight: 1.05, stroke: { color: deep, width: 4 }, shadow: hard(pink, 5) }),
        g.sticker('fl-1fa94', 0.8, 0.27, 0.14, -6),
        g.sticker('fl-1f37f', 1.8, 0.82, 0.15, 8),
        g.sticker('fl-1f3ac', 2.86, 0.02, 0.15, -8),
        g.sticker('fl-1f39f-fe0f', 3.84, 0.83, 0.15, 10),
      ],
    }
  }),
)

const rangoliSeason = idea(
  'diwali',
  ['valentines/1027.jpg', 'baby/838.jpg', 'party/407.jpg', 'party/56.jpg', 'new-year/1079.jpg', 'friends/390.jpg'],
  designed({ id: 'diwali-rangoli-season', name: 'Rangoli season', tags: ['diwali', 'pattern', 'colourful'], slots: 6, slides: 4 }, (g) => {
    const pink = '#FF4F8B'
    const marigold = '#FFB627'
    const cream = '#FFF6E8'
    const teal = '#19B3A6'
    const plum = '#4A1030'
    const VIVID = { filter: 'vivid' as const }
    const d = 0.66
    const r = d / 2
    const at = (cx: number, cy: number, size: number, fill: string) => circle(g, cx - size / 2, cy - size * 0.4, size, fill)
    const ring = (n: number, radius: number, offset: number) =>
      Array.from({ length: n }, (_, k) => ((offset + (k * 360) / n) * Math.PI) / 180).map((a) => [radius * Math.cos(a), radius * 0.8 * Math.sin(a)] as const)
    const rangoli = (cx: number, cy: number) => [
      ...ring(8, r + 0.19, 0).map(([dx, dy], k) => g.shape('ellipse', cx + dx - 0.06, cy + dy - 0.02, 0.12, 0.04, marigold, k * 45)),
      ...ring(8, r + 0.18, 22.5).map(([dx, dy]) => at(cx + dx, cy + dy, 0.04, cream)),
      at(cx, cy, d + 0.24, pink),
      ...ring(16, r + 0.1, 0).map(([dx, dy]) => at(cx + dx, cy + dy, 0.022, cream)),
      at(cx, cy, d + 0.14, marigold),
      at(cx, cy, d + 0.08, cream),
      at(cx, cy, d + 0.04, teal),
    ]
    const center = (cx: number, cy: number) => g.square(cx - r, cy - r * 0.8, d, { ...ELLIPSE, ...VIVID })
    return {
      background: texture('plaster', ['#B5462B', '#A63D24', '#C25536'], 9),
      underlay: [...rangoli(2.0, 0.4), ...rangoli(3.0, 0.6)],
      slots: [
        g.slot(0.06, 0.21, 0.8, 0.75, { ...ARCH, shadow: SOFT_SHADOW, ...VIVID }, -2),
        g.slot(0.8, 0.06, 0.56, 0.4, { ...POLAROID, ...VIVID }, 5),
        g.slot(1.04, 0.5, 0.5, 0.46, { ...PRINT, ...VIVID }, -4),
        center(2.0, 0.4),
        center(3.0, 0.6),
        g.slot(3.52, 0.27, 0.44, 0.5, { ...POLAROID, ...VIVID }, -4),
      ],
      decorations: [
        g.text('handwritten', 'Rangoli season', 0.07, 0.025, 0.9, { fontFamily: 'Pacifico', fontSize: 116, color: cream, align: 'left', lineHeight: 1.1, shadow: hard(plum, 6) }),
        g.text('caption', 'CHALK ON THE KNEES SINCE 6 AM', 0.08, 0.15, 0.7, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.66, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: plum, pill: { color: marigold, padding: 14 } }),
        g.text('handwritten', "the dog's paw prints\nare part of the design", 2.5, 0.04, 0.48, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: cream, align: 'left', lineHeight: 1.1 }),
        g.text('handwritten', 'Mind the\nrangoli', 3.58, 0.03, 0.4, { fontFamily: 'Pacifico', fontSize: 92, color: cream, align: 'left', lineHeight: 1.1, shadow: hard(plum, 5) }),
        g.text('caption', 'COME IN. SHOES OFF.\nSTEP AROUND IT.', 3.54, 0.84, 0.44, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 2, align: 'left', lineHeight: 1.4 }),
        g.sticker('fl-1fa94', 0.0, 0.8, 0.15, -6),
        g.sticker('fl-1fa94', 3.42, 0.66, 0.13, -4),
        g.sticker('ph-flower', 1.5, 0.45, 0.08, 10, marigold),
        g.sticker('ph-flower', 2.4, 0.9, 0.08, -12, cream),
      ],
    }
  }),
)

const oneLight = idea(
  'diwali',
  ['new-year/660.jpg', 'party/548.jpg', 'party/407.jpg', 'new-year/579.jpg', 'party/195.jpg'],
  designed({ id: 'diwali-one-light', name: 'One light', tags: ['diwali', 'minimal', 'monochrome'], slots: 5, slides: 3 }, (g) => {
    const cream = '#F3ECE0'
    const saffron = '#FF9F1C'
    const grey = '#8A8178'
    const frame = { frame: 'keyline' as const, borderColor: cream, shadow: DEEP_SHADOW, filter: 'bw' as const }
    const serif = { fontFamily: 'Playfair Display', italic: true, align: 'left' as const, lineHeight: 1.05 }
    const label = { fontFamily: 'Inter', fontSize: 22, fontWeight: 700 as const, letterSpacing: 8, align: 'left' as const }
    return {
      background: texture('concrete', ['#141210', '#1A1714', '#221E1A'], 4),
      underlay: [g.shape('rect', 0, 0.975, 3, 0.004, saffron)],
      slots: [
        g.slot(0.05, 0.32, 0.9, 0.64, frame, -2),
        g.slot(0.8, 0.03, 0.6, 0.36, frame, 3),
        g.slot(1.42, 0.05, 0.56, 0.56, frame, -2),
        g.slot(1.56, 0.6, 0.84, 0.36, frame, 3),
        g.slot(2.44, 0.04, 0.5, 0.6, frame, -3),
      ],
      decorations: [
        g.text('caption', 'DEEPAVALI · 2026', 0.08, 0.04, 0.6, { ...label, color: grey }),
        g.text('headline', 'One light', 0.08, 0.065, 0.7, { ...serif, fontSize: 150, color: cream, uppercase: false, shadow: null }),
        g.text('headline', 'is enough.', 0.08, 0.18, 0.7, { ...serif, fontSize: 150, color: saffron, uppercase: false, shadow: null }),
        g.text('caption', 'swipe →', 0.74, 0.885, 0.18, { ...serif, fontSize: 36, color: '#141210', align: 'center', lineHeight: 1, pill: { color: saffron, padding: 12 } }),
        g.text('headline', 'Lights out.\nDiyas on.', 1.06, 0.66, 0.48, { ...serif, fontSize: 84, color: cream, uppercase: false, shadow: null }),
        g.text('headline', 'Shubh\nDeepavali', 2.42, 0.7, 0.56, { ...serif, fontSize: 108, color: cream, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.sticker('fl-1fa94', 0.06, 0.82, 0.16, -4),
        g.sticker('fl-1fa94', 2.78, 0.5, 0.15, 4),
        g.sticker('twinkle', 1.08, 0.52, 0.05, 0, cream),
        g.sticker('twinkle', 2.12, 0.5, 0.05, 0, saffron),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [sixLetters, mithaiMenu, familyGroup, blockbuster, rangoliSeason, oneLight]
