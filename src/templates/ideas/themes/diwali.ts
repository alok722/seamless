import { ARCH, DEEP_SHADOW, designed, ELLIPSE, gradient, POLAROID, PRINT, round, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })
const WARM = { filter: 'warm' as const }

const sixLetters = idea(
  'diwali',
  ['party/548.jpg', 'party/407.jpg', 'food/835.jpg', 'party/351.jpg', 'baby/838.jpg', 'new-year/828.jpg', 'friends/695.jpg', 'party/223.jpg', 'new-year/959.jpg'],
  designed({ id: 'diwali-six-letters', name: 'Six letters of light', tags: ['diwali', 'big type'], slots: 9, slides: 6 }, (g) => {
    const saffron = '#FFB627'
    const cream = '#FFF4E0'
    const pink = '#FF4FA3'
    const indigo = '#1B0B3B'
    const frame = { frame: 'print' as const, borderColor: cream, shadow: DEEP_SHADOW, ...WARM }
    const letter = (ch: string, x: number, y: number, w: number) =>
      g.text('headline', ch, x, y, w, { fontFamily: 'Abril Fatface', fontSize: 600, color: saffron, align: 'left', lineHeight: 1, shadow: hard(pink, 12) })
    const note = (t: string, x: number, y: number, w: number, fontSize = 60) =>
      g.text('handwritten', t, x, y, w, { fontFamily: 'Caveat', fontSize, fontWeight: 700, color: cream, align: 'left', lineHeight: 1.1 })
    return {
      background: gradient(0, [0, indigo], [0.5, '#2E0B52'], [1, '#5C0F4E']),
      slots: [
        g.slot(0.08, 0.06, 0.6, 0.38, frame, -3),
        g.slot(0.74, 0.12, 0.5, 0.3, frame, 4),
        g.slot(1.1, 0.54, 0.44, 0.36, frame, -4),
        g.slot(1.58, 0.58, 0.56, 0.34, frame, 3),
        g.slot(2.1, 0.07, 0.56, 0.38, frame, 2),
        g.slot(2.78, 0.1, 0.46, 0.3, frame, -5),
        g.slot(3.1, 0.64, 0.5, 0.3, frame, -3),
        g.slot(3.68, 0.6, 0.6, 0.34, frame, 4),
        g.slot(4.5, 0.08, 0.72, 0.4, frame, 3),
      ],
      decorations: [
        letter('D', 0.07, 0.42, 0.5),
        g.text('caption', 'THE DIWALI\nALPHABET · 2026', 0.52, 0.5, 0.44, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: saffron, align: 'left', letterSpacing: 3, lineHeight: 1.3 }),
        note('is for diyas\non every ledge', 0.52, 0.61, 0.44, 64),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: indigo, pill: { color: saffron, padding: 14 } }),
        letter('I', 1.3, 0.03, 0.3),
        note('is for inevitable\nsugar crash', 1.56, 0.14, 0.42),
        letter('W', 2.17, 0.47, 0.56),
        note('is for\nwardrobe\nchange no. 3', 2.73, 0.6, 0.26, 52),
        letter('A', 3.3, 0.03, 0.55),
        note('is for aunties\nand their questions', 3.3, 0.47, 0.64, 56),
        letter('L', 4.3, 0.45, 0.45),
        note('is for laddoos.\nplural.', 4.68, 0.62, 0.32, 52),
        letter('I', 5.36, 0.03, 0.3),
        note('is for in it\nfor the lights', 5.6, 0.14, 0.36, 52),
        g.text('headline', 'SAME LIGHTS,\nNEXT YEAR?', 5.06, 0.62, 0.88, { fontFamily: 'Abril Fatface', fontSize: 104, color: saffron, lineHeight: 1.05, shadow: hard(pink, 6) }),
        g.text('caption', 'HAPPY DIWALI · LOVE, [NAME]', 5.08, 0.84, 0.84, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 3 }),
        g.sticker('fl-1fa94', 0.6, 0.73, 0.2, -4),
        g.sticker('retro-sparkle-burst', 1.64, 0.34, 0.14, -10, saffron),
        g.sticker('fl-1fa94', 2.92, 0.84, 0.14, 6),
        g.sticker('fl-1fa94', 4.86, 0.86, 0.14, -6),
        g.sticker('fl-1fa94', 5.24, 0.47, 0.13, -4),
        g.sticker('fl-1fa94', 5.44, 0.49, 0.13, 0),
        g.sticker('fl-1fa94', 5.64, 0.47, 0.13, 4),
        g.sticker('twinkle', 0.9, 0.5, 0.06, 0, saffron),
        g.sticker('twinkle', 2.2, 0.9, 0.07, 0, saffron),
        g.sticker('twinkle', 3.9, 0.48, 0.06, 0, cream),
        g.sticker('twinkle', 4.15, 0.06, 0.07, 0, saffron),
        g.sticker('sparkle', 5.86, 0.5, 0.08, 0, pink),
      ],
    }
  }),
)

const mithaiMenu = idea(
  'diwali',
  ['food/835.jpg', 'food/686.jpg', 'food/999.jpg', 'valentines/815.jpg', 'baby/822.jpg'],
  designed({ id: 'diwali-mithai-menu', name: 'Mithai menu', tags: ['diwali', 'menu', 'food'], slots: 5, slides: 3 }, (g) => {
    const rose = '#C2185B'
    const pista = '#3E6B35'
    const ivory = '#FFFBF2'
    const gold = '#C99A2E'
    const ink = '#3A2418'
    const stripes = Array.from({ length: 25 }, (_, k) => ({ cx: k * 0.125, fill: k % 2 ? ivory : rose }))
    const rows: [string, string][] = [
      ['Kaju katli', '14 (gone)'],
      ['Gulab jamun', 'just one*'],
      ['Jalebi', 'still warm'],
      ['Besan laddoo', "Nani's recipe"],
      ['Soan papdi', 're-gifted'],
    ]
    const strip = { x: 1.82, y: 0.86, w: 0.62, h: 0.075 }
    return {
      background: texture('linen', ['#F6EAD2', '#EBDCBF'], 3),
      underlay: [
        ...stripes.map((s) => circle(g, s.cx - 0.0625, 0.025, 0.125, s.fill)),
        ...stripes.map((s) => g.shape('rect', s.cx - 0.0625, 0, 0.125, 0.075, s.fill)),
        g.shape('rect', 1.15, 0.165, 0.76, 0.77, 'rgba(58,36,24,0.14)', 0, { cornerRadius: 8 }),
        g.shape('rect', 1.12, 0.15, 0.76, 0.77, ivory, 0, { cornerRadius: 8, stroke: { color: rose, width: 4 } }),
        g.shape('rect', 1.14, 0.166, 0.72, 0.738, 'rgba(0,0,0,0)', 0, { cornerRadius: 4, stroke: { color: gold, width: 2 } }),
      ],
      slots: [
        g.slot(0.08, 0.52, 0.48, 0.4, { ...ARCH, shadow: SOFT_SHADOW, ...WARM }),
        g.slot(0.64, 0.58, 0.5, 0.3, { ...PRINT, ...WARM }, 4),
        g.slot(1.54, 0.66, 0.36, 0.26, { ...POLAROID, ...WARM }, 6),
        g.slot(2.1, 0.15, 0.48, 0.36, { ...PRINT, ...WARM }, -3),
        g.square(2.56, 0.2, 0.34, { ...ELLIPSE, shadow: SOFT_SHADOW, ...WARM }),
      ],
      decorations: [
        g.text('headline', 'Mithai\nMenu', 0.08, 0.15, 0.84, { fontFamily: 'DM Serif Display', fontSize: 200, color: rose, uppercase: false, lineHeight: 0.95, align: 'left', shadow: null }),
        g.text('caption', 'SERVED ALL NIGHT · NO RESERVATIONS', 0.08, 0.45, 0.84, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: pista, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.72, 0.925, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: ivory, pill: { color: rose, padding: 14 } }),
        g.text('caption', "TODAY'S SPECIALS", 1.12, 0.19, 0.76, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: rose, letterSpacing: 6 }),
        g.shape('rect', 1.35, 0.235, 0.3, 0.003, gold),
        ...rows.flatMap(([name, note], i) => {
          const y = 0.27 + i * 0.085
          return [
            g.text('caption', name, 1.18, y, 0.4, { fontFamily: 'DM Serif Display', fontSize: 48, color: ink, align: 'left' }),
            g.text('handwritten', note, 1.46, y - 0.004, 0.36, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: rose, align: 'right' }),
            ...Array.from({ length: 32 }, (_, j) => circle(g, 1.18 + j * 0.02, y + 0.064, 0.006, gold)),
          ]
        }),
        g.text('handwritten', '*it was not just one', 1.18, 0.72, 0.4, { fontFamily: 'Caveat', fontSize: 46, fontWeight: 700, color: pista, align: 'left' }),
        rotate(g.shape('torn-strip', strip.x, strip.y, strip.w, strip.h, rose), -4),
        rotate(g.text('caption', 'BILL: PAID IN HUGS', strip.x, strip.y + (strip.h - 36 / 1350) / 2, strip.w, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: ivory }), -4),
        g.tape(2.34, 0.15, -6),
        g.text('headline', 'Kitchen\nclosed.', 2.08, 0.55, 0.86, { fontFamily: 'DM Serif Display', fontSize: 170, color: rose, uppercase: false, lineHeight: 0.95, align: 'left', shadow: null }),
        g.text('handwritten', 'diet resumes monday', 2.08, 0.8, 0.8, { fontFamily: 'Caveat', fontSize: 64, fontWeight: 700, color: pista, align: 'left' }),
        g.sticker('fl-1fa94', 0.5, 0.84, 0.12, -6),
        g.sticker('fl-1fab7', 0.8, 0.15, 0.14, 10),
        g.sticker('fl-1fa94', 2.78, 0.83, 0.14, 6),
        g.sticker('ph-flower', 2.84, 0.52, 0.1, 12, '#E8890C'),
      ],
    }
  }),
)

const familyGroup = idea(
  'diwali',
  ['party/351.jpg', 'new-year/1079.jpg', 'food/835.jpg', 'party/407.jpg', 'baby/838.jpg', 'new-year/959.jpg', 'friends/695.jpg'],
  designed({ id: 'diwali-family-group', name: 'Family group chat', tags: ['diwali', 'chat', 'family'], slots: 7, slides: 4 }, (g) => {
    const marigold = '#FFC23D'
    const night = '#0A3528'
    const mint = '#CFE8DD'
    const photo = round(22, WARM)
    const bubbleText = (text: string, x: number, y: number, w: number) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Inter', fontSize: 34, color: '#1B1B1B', align: 'left', lineHeight: 1.3 })
    const msg = (from: string, color: string, text: string, x: number, y: number, w: number) => {
      const h = (26 + 34 * 1.3 * text.split('\n').length + 44) / 1350
      return [
        g.shape('rect', x, y, w, h, '#FFFFFF', 0, { cornerRadius: 28 }),
        g.text('caption', from, x + 0.04, y + 0.016, w - 0.08, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color, align: 'left' }),
        bubbleText(text, x + 0.04, y + 0.016 + 26 / 1350, w - 0.08),
      ]
    }
    const mine = (text: string, x: number, y: number, w: number) => [
      g.shape('rect', x, y, w, (34 * 1.3 * text.split('\n').length + 40) / 1350, marigold, 0, { cornerRadius: 28 }),
      bubbleText(text, x + 0.04, y + 20 / 1350, w - 0.08),
    ]
    const bubble = (x: number, y: number, w: number, h: number, fill: string) => g.shape('rect', x, y, w, h, fill, 0, { cornerRadius: 28 })
    return {
      background: gradient(90, [0, '#0F4C3A'], [1, '#08281F']),
      underlay: [
        g.shape('rect', 0, 0, 4, 0.09, night),
        circle(g, 0.06, 0.015, 0.06, marigold),
        bubble(0.56, 0.5, 0.74, 0.34, marigold),
        bubble(1.7, 0.13, 0.62, 0.28, '#FFFFFF'),
        bubble(1.36, 0.54, 0.56, 0.34, '#FFFFFF'),
        bubble(2.4, 0.13, 0.54, 0.28, marigold),
        bubble(2.66, 0.62, 0.64, 0.3, '#FFFFFF'),
        bubble(3.42, 0.47, 0.5, 0.3, marigold),
      ],
      slots: [
        g.slot(0.575, 0.512, 0.71, 0.27, photo),
        g.slot(1.715, 0.142, 0.59, 0.256, photo),
        g.slot(1.375, 0.552, 0.53, 0.26, photo),
        g.slot(2.415, 0.142, 0.25, 0.256, photo),
        g.slot(2.675, 0.142, 0.25, 0.256, photo),
        g.slot(2.675, 0.632, 0.61, 0.276, photo),
        g.slot(3.435, 0.482, 0.47, 0.276, photo),
      ],
      decorations: [
        g.sticker('fl-1fa94', 0.066, 0.012, 0.05),
        g.text('caption', 'The Sharmas', 0.14, 0.014, 0.6, { fontFamily: 'Inter', fontSize: 30, fontWeight: 700, color: '#FFFFFF', align: 'left' }),
        g.text('caption', 'Mummy, Papa, Dadi, +44 others', 0.14, 0.05, 0.7, { fontFamily: 'Inter', fontSize: 20, color: mint, align: 'left' }),
        g.text('date', 'DIWALI\nGROUP CHAT', 0.07, 0.13, 0.88, { fontSize: 220, color: marigold, align: 'left', letterSpacing: 2, lineHeight: 0.92 }),
        g.text('caption', 'TODAY', 0.44, 0.45, 0.12, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: night, pill: { color: mint, padding: 10 } }),
        ...msg('Mummy', '#C2185B', 'rangoli at 5.\nNO excuses.', 0.07, 0.5, 0.46),
        g.text('caption', '7:42 PM', 1.0, 0.8, 0.27, { fontFamily: 'Inter', fontSize: 20, fontWeight: 700, color: '#5A4300', align: 'right' }),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: night, pill: { color: marigold, padding: 14 } }),
        ...msg('Chachu', '#6A1B9A', 'who finished the\nkaju katli??', 1.06, 0.13, 0.56),
        ...mine('it was the dog.', 1.52, 0.44, 0.4),
        bubbleText('the good plates came out', 1.39, 0.825, 0.5),
        ...msg('Dadi', '#D84315', 'beta, send photos\nwith the flash on', 2.06, 0.45, 0.58),
        ...msg('Papa · forwarded', '#1565C0', 'Wishing you light,\nladdoos and low\ncholesterol', 2.06, 0.62, 0.52),
        g.text('date', 'SEEN BY\nALL 47', 3.07, 0.13, 0.86, { fontSize: 220, color: marigold, align: 'left', letterSpacing: 2, lineHeight: 0.92 }),
        g.sticker('heart', 3.38, 0.795, 0.06, 0, '#FF5A5F'),
        g.text('caption', 'Dadi reacted to 23 photos', 3.46, 0.8, 0.5, { fontFamily: 'Inter', fontSize: 24, color: mint, align: 'left' }),
        g.text('caption', 'HAPPY DIWALI FROM THE SHARMAS', 3.38, 0.9, 0.56, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: marigold, letterSpacing: 3 }),
        g.sticker('heart', 0.54, 0.8, 0.07, -8, '#FF5A5F'),
        g.sticker('retro-sparkle-burst', 1.94, 0.45, 0.1, 10, marigold),
        g.sticker('fl-1fa94', 2.82, 0.47, 0.12, -6),
        g.sticker('fl-1fab7', 3.8, 0.38, 0.12, 8),
        g.sticker('sparkle', 0.9, 0.38, 0.08, 0, marigold),
      ],
    }
  }),
)

const blockbuster = idea(
  'diwali',
  ['new-year/660.jpg', 'photo-dump/859.jpg', 'photo-dump/691.jpg', 'food/488.jpg', 'valentines/696.jpg', 'new-year/828.jpg', 'party/407.jpg', 'friends/390.jpg'],
  designed({ id: 'diwali-blockbuster', name: 'Diwali blockbuster', tags: ['diwali', 'movie', 'bold'], slots: 8, slides: 5 }, (g) => {
    const yellow = '#FFD23F'
    const pink = '#FF3D8B'
    const deep = '#062F2F'
    const cream = '#FFF6E0'
    const VIVID = { filter: 'vivid' as const }
    const still = round(6, VIVID)
    const poster = { frame: 'print' as const, borderColor: yellow, shadow: DEEP_SHADOW, ...VIVID }
    const title = { fontFamily: 'Anton', color: yellow, stroke: { color: deep, width: 6 }, shadow: hard(pink, 10) }
    const act = (n: string, name: string, note: string, x: number) => [
      g.text('headline', `ACT ${n}`, x, 0.05, 0.84, { ...title, fontSize: 130, align: 'left', lineHeight: 1, shadow: hard(pink, 6) }),
      g.text('handwritten', name, x, 0.175, 0.84, { fontFamily: 'Permanent Marker', fontSize: 52, color: cream, align: 'left' }),
      g.text('caption', note, x, 0.76, 0.84, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: cream, align: 'left' }),
    ]
    const credit = (role: string, name: string, y: number) => [
      g.text('caption', role, 4.16, y, 0.76, { fontFamily: 'Montserrat', fontSize: 20, fontWeight: 700, color: yellow, letterSpacing: 6 }),
      g.text('headline', name, 4.16, y + 0.022, 0.76, { fontSize: 56, color: cream, lineHeight: 1, shadow: null }),
    ]
    return {
      background: gradient(0, [0, '#0E7C7B'], [1, '#0A5958']),
      underlay: [
        g.sticker('retro-sunburst', 0.0, -0.1, 1.0, 0, pink),
        g.shape('rect', 4.08, 0, 0.92, 1, deep),
        g.shape('rect', 0.86, 0.3, 3.26, 0.42, '#101414'),
        ...Array.from({ length: 46 }, (_, i) => [
          g.shape('rect', 0.9 + i * 0.07, 0.31, 0.03, 0.022, cream, 0, { cornerRadius: 4 }),
          g.shape('rect', 0.9 + i * 0.07, 0.688, 0.03, 0.022, cream, 0, { cornerRadius: 4 }),
        ]).flat(),
      ],
      slots: [
        g.slot(0.1, 0.41, 0.72, 0.44, poster, -2),
        g.slot(1.06, 0.35, 0.5, 0.32, still),
        g.slot(1.6, 0.35, 0.34, 0.32, still),
        g.slot(2.06, 0.35, 0.34, 0.32, still),
        g.slot(2.44, 0.35, 0.5, 0.32, still),
        g.slot(3.06, 0.35, 0.5, 0.32, still),
        g.slot(3.6, 0.35, 0.34, 0.32, still),
        g.slot(4.32, 0.05, 0.42, 0.24, poster, 3),
      ],
      decorations: [
        g.text('caption', 'THE SHARMAS PRESENT', 0.08, 0.035, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 8 }),
        g.text('headline', 'DIWALI\nNIGHTS', 0.06, 0.07, 0.88, { ...title, fontSize: 230, lineHeight: 0.92, shadow: hard(pink, 12) }),
        g.text('handwritten', 'one family. 400 diyas.\nzero chill.', 0.08, 0.865, 0.6, { fontFamily: 'Permanent Marker', fontSize: 44, color: yellow, align: 'left' }),
        g.text('caption', 'NOW SHOWING →', 0.69, 0.9, 0.27, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: deep, pill: { color: yellow, padding: 14 } }),
        ...act('I', 'The Great Cleaning', 'found: 3 remotes, 1 old grudge', 1.08),
        ...act('II', 'The Rangoli', 'the dog walked through it. twice.', 2.08),
        ...act('III', 'The Crackers', 'neighbours 1, our eardrums 0', 3.08),
        ...credit('DIRECTED BY', 'MUMMY', 0.35),
        ...credit('PRODUCED BY', "PAPA'S WALLET", 0.435),
        ...credit('SWEETS BY', 'HALWAI JI', 0.52),
        ...credit('SOUND BY', 'THE NEIGHBOURS', 0.605),
        g.text('headline', 'THE END', 4.12, 0.7, 0.84, { ...title, fontSize: 150, lineHeight: 1 }),
        g.text('handwritten', 'sequel: same time next year', 4.12, 0.85, 0.84, { fontFamily: 'Permanent Marker', fontSize: 40, color: cream }),
        g.sticker('fl-1f37f', 1.9, 0.78, 0.16, 8),
        g.sticker('fl-1f3ac', 2.9, 0.06, 0.16, -8),
        g.sticker('fl-1f39f-fe0f', 3.92, 0.8, 0.16, 10),
        g.sticker('fl-1fa94', 0.74, 0.36, 0.14, -6),
        g.sticker('retro-y2k-star', 4.86, 0.3, 0.1, 12),
      ],
    }
  }),
)

const rangoliSeason = idea(
  'diwali',
  ['valentines/1027.jpg', 'food/488.jpg', 'baby/838.jpg', 'party/56.jpg', 'party/407.jpg', 'new-year/1079.jpg', 'friends/390.jpg'],
  designed({ id: 'diwali-rangoli-season', name: 'Rangoli season', tags: ['diwali', 'pattern', 'colourful'], slots: 7, slides: 4 }, (g) => {
    const pink = '#FF4F8B'
    const marigold = '#FFB627'
    const cream = '#FFF6E8'
    const teal = '#19B3A6'
    const plum = '#4A1030'
    const VIVID = { filter: 'vivid' as const }
    const at = (cx: number, cy: number, size: number, fill: string) => circle(g, cx - size / 2, cy - size * 0.4, size, fill)
    const rangoli = (cx: number, cy: number) => [
      ...Array.from({ length: 8 }, (_, k) => {
        const a = (k * 45 * Math.PI) / 180
        return g.shape('ellipse', cx + 0.42 * Math.cos(a) - 0.06, cy + 0.42 * 0.8 * Math.sin(a) - 0.02, 0.12, 0.04, marigold, k * 45)
      }),
      ...Array.from({ length: 8 }, (_, k) => {
        const a = ((22.5 + k * 45) * Math.PI) / 180
        return at(cx + 0.41 * Math.cos(a), cy + 0.41 * 0.8 * Math.sin(a), 0.04, cream)
      }),
      at(cx, cy, 0.7, pink),
      ...Array.from({ length: 16 }, (_, k) => {
        const a = (k * 22.5 * Math.PI) / 180
        return at(cx + 0.33 * Math.cos(a), cy + 0.33 * 0.8 * Math.sin(a), 0.022, cream)
      }),
      at(cx, cy, 0.6, marigold),
      at(cx, cy, 0.54, cream),
      at(cx, cy, 0.5, teal),
    ]
    const center = (cx: number, cy: number) => g.square(cx - 0.23, cy - 0.184, 0.46, { ...ELLIPSE, ...VIVID })
    return {
      background: texture('plaster', ['#B5462B', '#A63D24', '#C25536'], 9),
      underlay: [...rangoli(1.0, 0.6), ...rangoli(2.0, 0.4), ...rangoli(3.0, 0.6)],
      slots: [
        g.slot(0.08, 0.42, 0.42, 0.44, { ...ARCH, shadow: SOFT_SHADOW, ...VIVID }, -3),
        center(1.0, 0.6),
        g.slot(1.48, 0.7, 0.42, 0.26, { ...POLAROID, ...VIVID }, 5),
        center(2.0, 0.4),
        g.slot(2.04, 0.68, 0.42, 0.28, { ...PRINT, ...VIVID }, -4),
        center(3.0, 0.6),
        g.slot(3.5, 0.42, 0.42, 0.3, { ...POLAROID, ...VIVID }, -4),
      ],
      decorations: [
        g.text('handwritten', 'Rangoli\nseason', 0.08, 0.05, 0.84, { fontFamily: 'Pacifico', fontSize: 150, color: cream, align: 'left', lineHeight: 1.1, shadow: hard(plum, 6) }),
        g.text('caption', 'CHALK ON THE KNEES SINCE 6 AM', 0.08, 0.31, 0.84, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.6, 0.93, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: plum, pill: { color: marigold, padding: 14 } }),
        g.text('handwritten', 'stayed inside\nthe lines. mostly.', 1.06, 0.05, 0.5, { fontFamily: 'Caveat', fontSize: 58, fontWeight: 700, color: cream, align: 'left', lineHeight: 1.1 }),
        g.text('handwritten', "the dog's paw prints\nare part of the design", 2.5, 0.05, 0.48, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: cream, align: 'left', lineHeight: 1.1 }),
        g.text('handwritten', 'Mind the\nrangoli', 3.2, 0.04, 0.76, { fontFamily: 'Pacifico', fontSize: 120, color: cream, align: 'left', lineHeight: 1.1, shadow: hard(plum, 6) }),
        g.text('caption', 'COME IN. SHOES OFF.\nSTEP AROUND IT.', 3.46, 0.8, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: cream, letterSpacing: 3, align: 'left', lineHeight: 1.4 }),
        g.sticker('fl-1fa94', 0.4, 0.84, 0.14, -6),
        g.sticker('fl-1fa94', 2.4, 0.6, 0.12, 6),
        g.sticker('fl-1fa94', 3.82, 0.66, 0.14, -4),
        g.sticker('ph-flower', 1.86, 0.88, 0.08, 10, marigold),
        g.sticker('ph-flower', 2.9, 0.92, 0.07, -12, cream),
        g.sticker('ph-flower', 0.86, 0.12, 0.08, 20, marigold),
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
      underlay: [g.shape('rect', 0, 0.93, 3, 0.004, saffron)],
      slots: [
        g.slot(0.08, 0.38, 0.62, 0.46, frame, -2),
        g.slot(0.78, 0.08, 0.44, 0.28, frame, 3),
        g.slot(1.3, 0.1, 0.6, 0.5, frame, -2),
        g.slot(1.7, 0.6, 0.46, 0.26, frame, 3),
        g.slot(2.34, 0.08, 0.38, 0.44, frame, -3),
      ],
      decorations: [
        g.text('caption', 'DEEPAVALI · 2026', 0.08, 0.05, 0.6, { ...label, color: grey }),
        g.text('headline', 'One light', 0.08, 0.08, 0.84, { ...serif, fontSize: 150, color: cream, uppercase: false, shadow: null }),
        g.text('headline', 'is enough.', 0.08, 0.195, 0.84, { ...serif, fontSize: 150, color: saffron, uppercase: false, shadow: null }),
        g.text('caption', 'swipe →', 0.7, 0.87, 0.24, { ...serif, fontSize: 40, color: saffron, align: 'right' }),
        g.text('headline', 'Lights out.\nDiyas on.', 1.08, 0.64, 0.6, { ...serif, fontSize: 90, color: cream, uppercase: false, shadow: null }),
        g.text('caption', 'FIG. 2 — THE BALCONY, 9:14 PM', 1.08, 0.8, 0.6, { ...label, fontSize: 20, letterSpacing: 4, color: grey }),
        g.text('headline', 'Shubh\nDeepavali', 2.24, 0.58, 0.72, { ...serif, fontSize: 130, color: cream, uppercase: false, lineHeight: 1.0, shadow: null }),
        g.text('caption', 'FROM OUR HOME TO YOURS', 2.24, 0.8, 0.72, { ...label, color: saffron }),
        g.sticker('fl-1fa94', 0.56, 0.74, 0.18, -4),
        g.sticker('fl-1fa94', 2.62, 0.44, 0.15, 4),
        g.sticker('twinkle', 1.94, 0.2, 0.05, 0, cream),
        g.sticker('twinkle', 2.84, 0.62, 0.05, 0, saffron),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [sixLetters, mithaiMenu, familyGroup, blockbuster, rangoliSeason, oneLight]
