import { ARCH, designed, DEEP_SHADOW, ELLIPSE, FILM, FILMSTRIP, gradient, POLAROID, PRINT, round, sky, SOFT_SHADOW, texture, torn, type Grid } from '../../designed/dsl'
import { readingOrder } from '../../../model/geometry'
import type { DesignedTemplate } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (occasion: string, photos: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion, samples: order.map((s) => photos[s.i]), ...t }
}
const hard = (color: string, d = 8) => ({ color, blur: 0, offsetX: d, offsetY: d })

const headliner = idea(
  'concert',
  ['concert/158.jpg', 'concert/452.jpg', 'new-year/828.jpg', 'concert/836.jpg', 'party/407.jpg', 'year-recap/639.jpg', 'friends/390.jpg'],
  designed({ id: 'concert-headliner-poster', name: 'Headliner poster', tags: ['concert', 'bold'], slots: 7, slides: 5 }, (g) => {
    const vivid = { filter: 'vivid' as const }
    const card = { frame: 'card' as const, borderColor: '#0B0B0B', ...vivid }
    return {
      background: texture('mesh', ['#FF0080', '#7928CA', '#FF8A00', '#7928CA', '#FF0080', '#FF8A00'], 21),
      slots: [
        g.slot(0.1, 0.47, 0.74, 0.44, { ...FILM, ...vivid }, -2),
        g.slot(0.86, 0.08, 0.6, 0.3, { frame: 'negative', ...vivid }, 3),
        g.slot(1.3, 0.67, 0.86, 0.28, { ...FILMSTRIP, ...vivid }, -2),
        g.slot(2.12, 0.1, 0.46, 0.44, card, -3),
        g.slot(2.72, 0.06, 0.6, 0.34, { frame: 'negative', ...vivid }, 4),
        g.slot(3.3, 0.48, 0.56, 0.38, card, 3),
        g.slot(4.28, 0.52, 0.5, 0.36, { ...POLAROID, ...vivid }, 4),
      ],
      decorations: [
        g.text('caption', 'LIVE · [CITY] · 14–16 JUN', 0.08, 0.035, 0.6, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#ffffff', pill: { color: '#0B0B0B', padding: 14 } }),
        g.text('headline', "SUNDOWN\nFEST '26", 0.07, 0.1, 0.8, { fontSize: 200, color: '#ffffff', align: 'left', lineHeight: 0.98, shadow: hard('#0B0B0B', 9) }),
        g.text('caption', 'DAY 1  ·  DAY 2  ·  DAY 3', 0.08, 0.405, 0.7, { fontFamily: 'Space Mono', fontSize: 32, fontWeight: 700, color: '#00F5D4', align: 'left', letterSpacing: 2 }),
        g.text('headline', 'FRONT ROW\nOR BUST', 1.08, 0.42, 0.86, { fontSize: 150, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, shadow: null, stroke: { color: '#ffffff', width: 5 } }),
        g.text('caption', 'lost my voice,\nfound my people', 1.5, 0.1, 0.5, { fontFamily: 'Permanent Marker', fontSize: 52, color: '#00F5D4', align: 'left', lineHeight: 1.15, shadow: hard('#0B0B0B', 4) }),
        g.text('caption', 'THE LINEUP', 2.22, 0.6, 0.5, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0B0B', align: 'left', letterSpacing: 6 }),
        g.text('headline', 'THE VELVET\nHOURS', 2.2, 0.64, 0.6, { fontSize: 104, color: '#ffffff', align: 'left', lineHeight: 0.98, shadow: hard('#0B0B0B', 6) }),
        g.text('caption', 'NOVA KID · LUMEN · DJ PAPAYA', 2.22, 0.8, 0.62, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#0B0B0B', align: 'left' }),
        g.text('caption', 'BEST NIGHT\nOF THE YEAR', 3.42, 0.14, 0.6, { fontFamily: 'Permanent Marker', fontSize: 60, color: '#ffffff', align: 'left', lineHeight: 1.1, shadow: hard('#0B0B0B', 4) }),
        rotate(g.shape('rect', 3.6, 0.88, 0.72, 0.055, '#00F5D4', 0, { cornerRadius: 16 }), -5),
        rotate(g.text('caption', 'ALL ACCESS ✦ ALL ACCESS', 3.62, 0.893, 0.68, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0B0B', letterSpacing: 2 }), -5),
        g.text('headline', 'SAME FIELD\nNEXT YEAR', 4.07, 0.08, 0.88, { fontSize: 160, color: '#ffffff', align: 'left', lineHeight: 0.98, shadow: hard('#0B0B0B', 9) }),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0B0B0B', pill: { color: '#00F5D4', padding: 12 } }),
        g.sticker('labels-tag-round', 2.02, 0.5, 0.15, -18, '#00F5D4'),
        g.sticker('retro-disco-ball', 2.62, 0.44, 0.22, -8),
        g.sticker('fl-1f3a4', 4.72, 0.78, 0.18, 12),
        g.sticker('fl-1f3b8', 3.82, 0.36, 0.18, -14),
        g.sticker('confetti', 4.1, 0.42, 0.18, 8),
        g.sticker('ph-music-notes', 0.82, 0.42, 0.1, 10, '#00F5D4'),
        g.sticker('retro-sparkle-burst', 1.88, 0.1, 0.1, 0, '#FFE14D'),
        g.sticker('retro-sparkle-burst', 4.84, 0.44, 0.08, 0, '#FFE14D'),
      ],
    }
  }),
)

const setlist = idea(
  'concert',
  ['concert/453.jpg', 'concert/452.jpg', 'concert/117.jpg', 'concert/1082.jpg', 'concert/158.jpg'],
  designed({ id: 'concert-setlist', name: 'Setlist', tags: ['concert', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const noir = { filter: 'noir' as const, shadow: DEEP_SHADOW }
    const red = '#FF2D55'
    const mono = (text: string, x: number, y: number, w: number, color = '#F5F5F5') =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, color, align: 'left', letterSpacing: 1 })
    const gaffer = (x: number, y: number, r: number) => rotate(g.shape('tape', x, y, 0.17, 0.034, '#3D3D3D'), r)
    return {
      background: texture('concrete', ['#0A0A0A', '#161616', '#3D3D3D'], 4),
      slots: [
        g.slot(0.2, 0.33, 0.6, 0.5, noir),
        g.slot(0.86, 0.1, 0.52, 0.38, noir, -2),
        g.slot(1.5, 0.46, 0.4, 0.3, noir, 2),
        g.slot(2.12, 0.08, 0.54, 0.5, noir),
        g.slot(2.72, 0.5, 0.56, 0.32, noir, -2),
      ],
      underlay: [g.shape('rect', 0.08, 0.872, 3.84, 0.004, red)],
      decorations: [
        g.text('date', 'SETLIST', 0.08, 0.05, 0.84, { fontSize: 270, color: '#F5F5F5', align: 'left', letterSpacing: 6, lineHeight: 0.95 }),
        mono('NOVA KID · THE ROXY · 03.10.26', 0.09, 0.265, 0.8, '#BDBDBD'),
        gaffer(0.2, 0.32, -8),
        gaffer(0.68, 0.81, -6),
        gaffer(1.3, 0.09, 6),
        mono('01 — the one that made me cry', 0.08, 0.9, 0.86),
        g.text('handwritten', 'ears still ringing', 1.08, 0.54, 0.4, { fontFamily: 'Permanent Marker', fontSize: 60, color: red, align: 'left', lineHeight: 1.1 }),
        mono('04 — [song title here]', 1.08, 0.9, 0.86),
        g.text('date', 'LOUDER THAN\nTHE ALBUM', 2.1, 0.62, 0.6, { fontSize: 110, color: '#F5F5F5', align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
        mono('07 — the one we screamed', 2.08, 0.9, 0.86),
        g.sticker('scribbles-circle', 2.04, 0.858, 0.12, 0, red),
        g.text('date', 'ENCORE.', 3.08, 0.2, 0.86, { fontSize: 250, color: red, align: 'left', letterSpacing: 6, lineHeight: 0.95 }),
        g.text('handwritten', 'thank you, goodnight', 3.1, 0.4, 0.8, { fontFamily: 'Permanent Marker', fontSize: 50, color: '#F5F5F5', align: 'left' }),
        mono('12 — encore, obviously', 3.08, 0.9, 0.86),
        g.sticker('ph-microphone-stage', 3.66, 0.56, 0.2, 8, red),
        g.sticker('ph-speaker-high', 3.42, 0.66, 0.1, -6, '#BDBDBD'),
        g.text('caption', 'NEXT TRACK →', 0.7, 0.892, 0.24, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#0A0A0A', pill: { color: red, padding: 12 } }),
      ],
    }
  }),
)

const festivalBrain = idea(
  'concert',
  [
    'concert/452.jpg',
    'friends/390.jpg',
    'concert/836.jpg',
    'year-recap/639.jpg',
    'party/407.jpg',
    'friends/695.jpg',
    'concert/158.jpg',
    'year-recap/590.jpg',
    'new-year/660.jpg',
    'party/548.jpg',
    'year-recap/816.jpg',
    'new-year/959.jpg',
  ],
  designed({ id: 'concert-festival-brain', name: 'Festival brain', tags: ['concert', 'scrapbook'], slots: 12, slides: 6 }, (g) => {
    const film = { filter: 'film' as const }
    const pol = { ...POLAROID, ...film }
    const rip = (seed: number) => ({ ...torn(seed), ...film })
    const pink = '#F72585'
    const ink = '#3A0CA3'
    const marker = (text: string, x: number, y: number, w: number, size = 68, color = ink) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color, align: 'left', lineHeight: 1.15 })
    return {
      background: texture('clouds', ['#FFC8E4', '#BDEBFF', '#FFFFFF', '#FFF3E0'], 5),
      slots: [
        g.slot(0.16, 0.4, 0.58, 0.46, pol, 3),
        g.slot(0.82, 0.6, 0.42, 0.32, rip(3), -5),
        g.slot(1.34, 0.36, 0.4, 0.34, pol, 5),
        g.slot(1.8, 0.08, 0.48, 0.38, pol, -6),
        g.slot(2.24, 0.52, 0.42, 0.33, pol, -3),
        g.slot(2.74, 0.56, 0.52, 0.34, rip(8), 5),
        g.slot(3.16, 0.1, 0.5, 0.4, pol, -4),
        g.slot(3.76, 0.08, 0.5, 0.38, rip(11), 4),
        g.slot(4.34, 0.54, 0.36, 0.3, pol, 3),
        g.slot(4.74, 0.56, 0.52, 0.36, rip(15), -4),
        g.slot(5.32, 0.1, 0.54, 0.42, pol, -4),
        g.slot(5.06, 0.12, 0.24, 0.2, pol, 7),
      ],
      underlay: [rotate(g.shape('rect', 1.2, 0.8, 0.9, 0.06, '#4CC9F0', 0, { cornerRadius: 20 }), -4)],
      decorations: [
        rotate(g.text('handwritten', 'festival\nbrain', 0.06, 0.03, 0.9, { fontFamily: 'Pacifico', fontSize: 210, color: pink, align: 'left', lineHeight: 1.05, stroke: { color: '#ffffff', width: 10 }, shadow: { color: 'rgba(58,12,163,0.25)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.text('caption', '[FESTIVAL] · WEEKEND ONE', 0.18, 0.89, 0.56, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 14 } }),
        g.sticker('washi-sheer-lilac', 0.36, 0.37, 0.2, -4),
        g.sticker('scribbles-curved-arrow', 0.74, 0.22, 0.14, 20, pink),
        marker('slept 3 hours,\nzero regrets', 1.06, 0.1, 0.7),
        rotate(g.text('caption', 'GA · 3-DAY PASS · GA · 3-DAY PASS', 1.22, 0.812, 0.86, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: ink, letterSpacing: 2 }), -4),
        g.sticker('washi-stripe-candy', 1.42, 0.33, 0.16, 6),
        g.sticker('washi-confetti', 1.94, 0.05, 0.18, -8),
        marker('meet at the flag\n(we never did)', 2.34, 0.1, 0.62),
        g.sticker('fl-1f308', 2.62, 0.3, 0.16, 8),
        g.sticker('washi-sheer-mint', 3.3, 0.07, 0.18, 5),
        marker('our tent\n(probably)', 3.36, 0.6, 0.56, 60, pink),
        g.sticker('fl-26fa', 3.42, 0.79, 0.15, -6),
        g.sticker('scribbles-loop-arrow', 3.62, 0.76, 0.12, -20, ink),
        marker('lost & found:\nmy voice', 4.32, 0.1, 0.62),
        g.sticker('retro-y2k-star', 4.86, 0.36, 0.11, 12),
        g.sticker('labels-tag-round', 4.36, 0.34, 0.15, 14, '#B5E48C'),
        g.sticker('washi-sheer-peach', 5.52, 0.07, 0.18, -3),
        g.sticker('sparkles', 5.18, 0.38, 0.12, 0),
        rotate(g.text('handwritten', 'post-festival\nblues loading...', 5.3, 0.58, 0.68, { fontFamily: 'Pacifico', fontSize: 86, color: pink, align: 'left', lineHeight: 1.15, stroke: { color: '#ffffff', width: 6 } }), -4),
        rotate(g.shape('rect', 5.34, 0.88, 0.5, 0.03, '#ffffff', 0, { cornerRadius: 12, stroke: { color: ink, width: 4 } }), -4),
        rotate(g.shape('rect', 5.35, 0.884, 0.18, 0.022, '#FFD60A', 0, { cornerRadius: 10 }), -4),
        g.sticker('retro-y2k-star', 0.86, 0.04, 0.1, -10),
      ],
    }
  }),
)

const admitOne = idea(
  'concert',
  ['concert/158.jpg', 'concert/453.jpg', 'concert/452.jpg', 'concert/836.jpg', 'concert/117.jpg', 'year-recap/816.jpg'],
  designed({ id: 'concert-admit-one', name: 'Admit one', tags: ['concert', 'ticket'], slots: 6, slides: 4 }, (g) => {
    const print = { ...PRINT, filter: 'vintage' as const }
    const paper = '#F1E6CC'
    const cream = '#FFF3DC'
    const red = '#D62839'
    const mono = (text: string, x: number, y: number, w: number, size = 24, align: 'left' | 'center' = 'left') =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color: cream, align, letterSpacing: 2, lineHeight: 1.4 })
    const perforation = Array.from({ length: 19 }, (_, i) => circle(g, 3.29, 0.135 + i * 0.039, 0.022, paper))
    const barcode = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2].reduce<{ x: number; bars: ReturnType<Grid['shape']>[] }>(
      (acc, w, i) => ({ x: acc.x + w * 0.0055 + 0.006, bars: i % 2 ? acc.bars : [...acc.bars, g.shape('rect', acc.x, 0.77, w * 0.0055, 0.07, cream)] }),
      { x: 3.43, bars: [] },
    ).bars
    return {
      background: texture('paper', [paper, '#E3D2AC'], 9),
      slots: [
        g.slot(0.14, 0.47, 0.72, 0.35, print, -2),
        g.slot(0.84, 0.14, 0.5, 0.3, print, 4),
        g.slot(1.72, 0.54, 0.64, 0.32, print, 2),
        g.slot(2.12, 0.13, 0.46, 0.34, print, -3),
        g.slot(2.66, 0.52, 0.52, 0.3, print, -2),
        g.slot(3.42, 0.15, 0.42, 0.26, print, 3),
      ],
      underlay: [
        g.shape('rect', 0.06, 0.07, 3.88, 0.86, red, 0, { cornerRadius: 40 }),
        g.shape('rect', 0.1, 0.1, 3.8, 0.8, 'none', 0, { cornerRadius: 26, stroke: { color: 'rgba(255,243,220,0.6)', width: 4 } }),
        circle(g, 3.24, 0.03, 0.1, paper),
        circle(g, 3.24, 0.89, 0.1, paper),
        ...perforation,
      ],
      decorations: [
        mono('★ NOVA KID — LIVE ★', 0.14, 0.125, 0.72),
        g.text('headline', 'ADMIT\nONE', 0.13, 0.15, 0.74, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 200, color: cream, align: 'left', lineHeight: 0.95, shadow: { color: 'rgba(90,10,20,0.45)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'SWIPE →', 0.68, 0.84, 0.18, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: red, pill: { color: cream, padding: 12 } }),
        g.text('handwritten', 'worth every penny', 1.4, 0.15, 0.56, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 70, color: cream, align: 'left', italic: false }),
        mono('GATE B · DOORS 19:00\nNO RE-ENTRY', 1.42, 0.25, 0.54),
        g.text('headline', 'ROW F\nSEAT 12', 1.1, 0.55, 0.6, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 140, color: cream, align: 'left', lineHeight: 0.98, shadow: null }),
        g.sticker('labels-postmark', 1.62, 0.36, 0.26, -8, cream),
        mono('VALID FOR ONE\nUNFORGETTABLE\nNIGHT', 2.68, 0.15, 0.56, 26),
        g.sticker('ph-star-four', 2.66, 0.38, 0.08, 0, cream),
        g.sticker('ph-star-four', 2.62, 0.88, 0.06, 0, cream),
        g.text('headline', 'KEEP\nTHE\nSTUB', 3.4, 0.45, 0.5, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 96, color: cream, align: 'left', lineHeight: 0.95, shadow: null }),
        ...barcode,
        mono('No. 004127', 3.42, 0.85, 0.5, 20),
      ],
    }
  }),
)

const laser = idea(
  'concert',
  ['concert/158.jpg', 'concert/452.jpg', 'party/223.jpg', 'concert/453.jpg', 'new-year/1079.jpg', 'year-recap/816.jpg', 'new-year/274.jpg', 'party/56.jpg'],
  designed({ id: 'concert-laser-show', name: 'Laser show', tags: ['concert', 'neon'], slots: 8, slides: 5 }, (g) => {
    const cyan = '#00F0FF'
    const pink = '#FF2BD6'
    const neon = (c: string) => round(28, { frame: 'line', borderColor: c, filter: 'cool', shadow: { color: c, blur: 30, offsetY: 0 } })
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const beam = (px: number, py: number, angle: number, len: number, color: string) => {
      const rad = (angle * Math.PI) / 180
      const cx = px * 1080 + ((len * 1080) / 2) * Math.cos(rad)
      const cy = py * 1350 + ((len * 1080) / 2) * Math.sin(rad)
      return { ...g.shape('rect', (cx - (len * 1080) / 2) / 1080, (cy - 3) / 1350, len, 6 / 1350, color, angle), opacity: 0.4 }
    }
    const fan = [-168, -150, -132, -112, -90, -68, -48, -30, -12].map((a, i) => beam(2.5, 1.02, a, 2.3, i % 2 ? pink : cyan))
    const outline = (text: string, x: number, y: number, w: number, size: number, c: string) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: size, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, stroke: { color: c, width: 4 }, shadow: glow(c) })
    const solidGlow = (text: string, x: number, y: number, w: number, size: number, c: string) =>
      g.text('headline', text, x, y, w, { fontFamily: 'Montserrat', fontWeight: 700, fontSize: size, color: '#ffffff', align: 'left', lineHeight: 1, shadow: glow(c) })
    const script = (text: string, x: number, y: number, w: number, c: string) =>
      g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontWeight: 700, fontSize: 76, color: c, align: 'left', lineHeight: 1.05, shadow: glow(c) })
    return {
      background: gradient(0, [0, '#05010F'], [0.6, '#120A3A'], [1, '#2B0A5E']),
      slots: [
        g.slot(0.1, 0.47, 0.6, 0.43, neon(cyan)),
        g.slot(0.78, 0.3, 0.52, 0.3, neon(pink), 3),
        g.slot(1.42, 0.3, 0.42, 0.26, neon(cyan), -2),
        g.slot(1.6, 0.64, 0.82, 0.3, neon(cyan)),
        g.slot(2.1, 0.1, 0.44, 0.36, neon(pink), 2),
        g.slot(2.66, 0.08, 0.62, 0.42, neon(pink), -2),
        g.slot(3.56, 0.56, 0.72, 0.36, neon(pink), 2),
        g.slot(4.4, 0.42, 0.5, 0.44, neon(cyan), -2),
      ],
      underlay: fan,
      decorations: [
        g.text('caption', 'NOVA KID · THE ARENA · 21.11', 0.08, 0.04, 0.8, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: cyan, align: 'left', letterSpacing: 2 }),
        solidGlow('LOST\nIN THE', 0.07, 0.08, 0.9, 150, cyan),
        outline('LIGHTS', 0.07, 0.3, 0.9, 150, pink),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#05010F', pill: { color: cyan, padding: 12 } }),
        script('bass in my\nchest, still', 1.4, 0.08, 0.56, cyan),
        g.sticker('ph-waveform', 1.86, 0.32, 0.12, 0, pink),
        g.sticker('fl-1f3a7', 1.1, 0.68, 0.16, -10),
        solidGlow('23 SONGS\n0 SKIPS', 2.5, 0.58, 0.5, 74, pink),
        g.text('caption', 'SECTION B · ROW 4', 2.5, 0.8, 0.48, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: cyan, align: 'left', letterSpacing: 2 }),
        script('the whole room\nwas glowing', 3.36, 0.12, 0.62, pink),
        g.sticker('ph-lightning', 3.4, 0.36, 0.14, -12, '#FFE600'),
        g.sticker('retro-chrome-sparkle', 3.08, 0.5, 0.12, 0),
        solidGlow('SAME TIME', 4.07, 0.08, 0.9, 120, cyan),
        outline('NEXT TOUR?', 4.07, 0.18, 0.92, 120, pink),
        g.sticker('ph-speaker-high', 4.1, 0.6, 0.12, -8, cyan),
        g.sticker('retro-chrome-sparkle', 4.84, 0.36, 0.1, 0),
      ],
    }
  }),
)

const sideA = idea(
  'concert',
  ['concert/836.jpg', 'concert/39.jpg', 'concert/453.jpg', 'concert/145.jpg', 'party/548.jpg', 'concert/1082.jpg'],
  designed({ id: 'concert-side-a', name: 'Side A', tags: ['concert', 'retro'], slots: 6, slides: 4 }, (g) => {
    const warm = { filter: 'warm' as const, shadow: SOFT_SHADOW }
    const brown = '#5A2A12'
    const rust = '#C2410C'
    const cream = '#FBEBD0'
    const label = (text: string, x: number, y: number, w: number, color = rust) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color, align: 'left', letterSpacing: 4, uppercase: true })
    const script = (text: string, x: number, y: number, w: number, size: number, color = rust) =>
      g.text('handwritten', text, x, y, w, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: size, color, align: 'left', lineHeight: 1.1 })
    return {
      background: gradient(90, [0, cream], [0.64, cream], [0.64, '#F5B700'], [0.7, '#F5B700'], [0.7, '#F26B1D'], [0.76, '#F26B1D'], [0.76, rust], [0.82, rust], [0.82, brown], [1, brown]),
      slots: [
        g.slot(0.1, 0.4, 0.5, 0.54, { ...ARCH, ...warm }),
        g.slot(1.36, 0.34, 0.56, 0.27, round(40, warm), 2),
        g.slot(1.7, 0.64, 0.7, 0.3, round(40, warm), -2),
        g.slot(2.1, 0.1, 0.46, 0.46, { ...ARCH, ...warm }),
        g.square(2.7, 0.13, 0.6, { ...ELLIPSE, ...warm }),
        g.slot(3.42, 0.36, 0.48, 0.32, round(40, warm), 3),
      ],
      underlay: [g.sticker('retro-vinyl', 0.62, 0.34, 0.62, 0), g.sticker('retro-sunburst', 3.28, 0.26, 0.74, 0, '#F5B700')],
      decorations: [
        label('Live at the Paramount · one night only', 0.08, 0.045, 0.9),
        g.text('headline', 'SIDE A', 0.07, 0.07, 0.9, { fontFamily: 'Abril Fatface', fontSize: 230, color: brown, align: 'left', lineHeight: 1, shadow: { color: '#F5B700', blur: 0, offsetX: 7, offsetY: 7 } }),
        script('the night they played\nevery song we know', 0.08, 0.255, 0.9, 50),
        g.text('caption', 'PRESS PLAY ▸', 0.64, 0.9, 0.3, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: brown, letterSpacing: 2, pill: { color: cream, padding: 14 } }),
        label('Tracklist', 1.36, 0.07, 0.6, brown),
        g.text('caption', 'A1  Opening Night\nA2  Front Row Feelings\nA3  Lost My Voice\nA4  Encore, Please', 1.36, 0.11, 0.62, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: brown, align: 'left', lineHeight: 1.55 }),
        script('turn it up,\nagain', 2.48, 0.84, 0.5, 52, cream),
        g.text('headline', 'FLIP TO\nSIDE B', 3.38, 0.08, 0.6, { fontFamily: 'Abril Fatface', fontSize: 120, color: brown, align: 'left', lineHeight: 1, shadow: { color: '#F5B700', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.sticker('retro-cassette', 3.06, 0.64, 0.22, -10),
        label('B-sides coming soon', 3.42, 0.9, 0.56, cream),
        g.sticker('retro-flower-power', 2.56, 0.5, 0.1, 12),
        g.sticker('ph-music-notes', 1.0, 0.18, 0.1, 8, rust),
      ],
    }
  }),
)

const coverStory = idea(
  'concert',
  ['concert/453.jpg', 'concert/836.jpg', 'concert/158.jpg', 'concert/452.jpg', 'year-recap/816.jpg'],
  designed({ id: 'concert-cover-story', name: 'Cover story', tags: ['concert', 'magazine'], slots: 5, slides: 3 }, (g) => {
    const matte = { filter: 'matte' as const }
    const cobalt = '#1F3BFF'
    const red = '#FF3B30'
    const ink = '#14110F'
    const mono = (text: string, x: number, y: number, w: number, color = '#ffffff', size = 22) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color, align: 'left', letterSpacing: 2, lineHeight: 1.35 })
    const serif = (text: string, x: number, y: number, w: number, size: number, color = ink, italic = false) =>
      g.text('headline', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: size, color, align: 'left', lineHeight: 1, italic, uppercase: false, shadow: null })
    const bars = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2].reduce<{ x: number; out: ReturnType<Grid['shape']>[] }>(
      (acc, w, i) => ({ x: acc.x + w * 0.005 + 0.005, out: i % 2 ? acc.out : [...acc.out, g.shape('rect', acc.x, 0.885, w * 0.005, 0.06, '#ffffff')] }),
      { x: 0.74, out: [] },
    ).out
    const stat = (n: string, label: string, y: number) => [serif(n, 2.5, y, 0.44, 76, red), g.text('caption', label, 2.5, y + 0.058, 0.44, { fontFamily: 'Lora', italic: true, fontSize: 26, color: ink, align: 'left' })]
    return {
      background: texture('linen', ['#F4F1EA', '#E4DED0'], 6),
      slots: [
        g.slot(0.08, 0.215, 0.84, 0.64, matte),
        g.slot(1.22, 0.42, 0.46, 0.36, matte),
        g.slot(1.82, 0.08, 0.58, 0.32, matte),
        g.slot(2.08, 0.5, 0.52, 0.42, matte),
        g.slot(2.66, 0.5, 0.28, 0.18, matte),
      ],
      underlay: [g.shape('rect', 0, 0, 1.14, 1, cobalt), ...bars],
      decorations: [
        g.text('headline', 'FRONTROW', 0.03, 0.03, 0.94, { fontFamily: 'DM Serif Display', fontSize: 172, color: '#ffffff', lineHeight: 0.95, shadow: null }),
        mono('THE LIVE MUSIC ISSUE · NO. 03', 0.08, 0.172, 0.84),
        g.text('caption', '+ EVERY SONG, RANKED', 0.52, 0.245, 0.37, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        g.text('caption', 'EXCLUSIVE', 0.11, 0.6, 0.22, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 10 } }),
        g.text('headline', 'I WAS\nTHERE.', 0.1, 0.645, 0.6, { fontFamily: 'DM Serif Display', fontSize: 120, color: '#ffffff', align: 'left', lineHeight: 0.92, stroke: { color: ink, width: 2 }, shadow: { color: 'rgba(0,0,0,0.6)', blur: 18, offsetX: 0, offsetY: 4 } }),
        mono('OCT 2026\n£4.99', 0.08, 0.88, 0.3),
        g.text('caption', 'COVER STORY →', 0.36, 0.89, 0.32, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: red, padding: 12 } }),
        mono('02', 1.03, 0.04, 0.1),
        g.text('headline', '“I screamed\nevery single\nword.”', 1.2, 0.07, 0.62, { fontFamily: 'Playfair Display', fontWeight: 700, italic: true, fontSize: 84, color: ink, align: 'left', lineHeight: 1.08, shadow: null }),
        mono('WORDS & PHOTOS: [YOUR NAME]', 1.22, 0.34, 0.6, red, 20),
        serif('T', 1.22, 0.8, 0.12, 120, red),
        g.text('caption', 'he lights dropped at 9:14\nand twenty thousand phones\nwent up at once.', 1.33, 0.805, 0.64, { fontFamily: 'Lora', fontSize: 26, color: ink, align: 'left', lineHeight: 1.35 }),
        g.sticker('scribbles-asterisk', 1.74, 0.46, 0.1, 0, red),
        mono('BY THE NUMBERS', 2.5, 0.06, 0.44, red, 20),
        ...stat('2h 14m', 'on stage', 0.1),
        ...stat('23', 'songs, zero skips', 0.21),
        ...stat('1', 'voice, lost', 0.32),
        serif('fin.', 2.66, 0.7, 0.3, 140, red, true),
        mono('see you\nin the pit.', 2.68, 0.84, 0.28, ink, 20),
      ],
    }
  }),
)

const louder = idea(
  'concert',
  [
    'concert/452.jpg',
    'concert/453.jpg',
    'concert/117.jpg',
    'concert/836.jpg',
    'party/407.jpg',
    'concert/1082.jpg',
    'concert/158.jpg',
    'concert/145.jpg',
    'friends/390.jpg',
    'year-recap/816.jpg',
    'concert/39.jpg',
  ],
  designed({ id: 'concert-louder', name: 'Louder', tags: ['concert', 'big type'], slots: 11, slides: 7 }, (g) => {
    const bw = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, filter: 'bw' as const }
    const cream = '#FFF1D6'
    const deep = '#2B0033'
    const letter = (ch: string, cut: number, outline: boolean) =>
      g.text('headline', ch, cut - 0.3, 0.03, 0.6, {
        fontSize: 600,
        lineHeight: 1,
        color: outline ? 'rgba(0,0,0,0)' : cream,
        stroke: outline ? { color: cream, width: 10 } : null,
        shadow: outline ? null : { color: 'rgba(43,0,51,0.35)', blur: 0, offsetX: 14, offsetY: 14 },
      })
    const marker = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: 52, color: cream, align: 'left', lineHeight: 1.1, shadow: { color: deep, blur: 0, offsetX: 4, offsetY: 4 } })
    const page = (k: number) => g.text('caption', `0${k + 1}/07`, k + 0.78, 0.03, 0.18, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: cream, align: 'right' })
    return {
      background: gradient(0, [0, '#FF3D00'], [0.5, '#FF006E'], [1, '#8338EC']),
      slots: [
        g.slot(0.08, 0.3, 0.5, 0.56, bw, -2),
        g.slot(1.3, 0.05, 0.42, 0.34, bw, 3),
        g.slot(1.28, 0.62, 0.4, 0.32, bw, -2),
        g.slot(2.3, 0.06, 0.4, 0.32, bw, -3),
        g.slot(2.3, 0.6, 0.42, 0.34, bw, 2),
        g.slot(3.28, 0.3, 0.44, 0.4, bw, 2),
        g.slot(4.3, 0.06, 0.4, 0.32, bw, 3),
        g.slot(4.28, 0.6, 0.44, 0.34, bw, -2),
        g.slot(5.3, 0.3, 0.42, 0.38, bw, -3),
        g.slot(6.36, 0.48, 0.34, 0.28, bw, -3),
        g.slot(6.62, 0.66, 0.32, 0.27, bw, 4),
      ],
      underlay: [letter('L', 1, false), letter('O', 2, true), letter('U', 3, false), letter('D', 4, true), letter('E', 5, false), letter('R', 6, true)],
      decorations: [
        g.text('caption', 'NOVA KID · LIVE · [CITY]', 0.08, 0.035, 0.62, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, align: 'left', letterSpacing: 2 }),
        g.text('headline', 'TURN IT', 0.07, 0.07, 0.86, { fontSize: 230, color: cream, align: 'left', lineHeight: 1, shadow: { color: deep, blur: 0, offsetX: 9, offsetY: 9 } }),
        g.text('caption', 'SWIPE →', 0.6, 0.9, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cream, pill: { color: deep, padding: 12 } }),
        ...[1, 2, 3, 4, 5, 6].map(page),
        marker('row 1,\nobviously', 3.3, 0.74, 0.5),
        marker('the drop.', 5.3, 0.72, 0.5),
        g.text('headline', 'MY EARS\nARE STILL\nRINGING', 6.32, 0.07, 0.64, { fontSize: 118, color: cream, align: 'left', lineHeight: 1, shadow: { color: deep, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.sticker('fl-1f50a', 6.12, 0.4, 0.16, -10),
        g.sticker('fl-1f3a4', 2.72, 0.42, 0.14, 12),
        g.sticker('scribbles-emphasis-lines', 0.56, 0.24, 0.12, 20, cream),
        g.sticker('retro-y2k-star', 4.72, 0.46, 0.1, 10),
        g.sticker('retro-y2k-star', 1.7, 0.48, 0.08, -10),
      ],
    }
  }),
)

const goldenHour = idea(
  'concert',
  ['friends/695.jpg', 'year-recap/590.jpg', 'concert/836.jpg', 'friends/390.jpg', 'year-recap/639.jpg'],
  designed({ id: 'concert-golden-hour', name: 'Golden hour set', tags: ['concert', 'sky'], slots: 5, slides: 3 }, (g) => {
    const fade = { filter: 'fade' as const, shadow: SOFT_SHADOW }
    const plum = '#3A1F3D'
    const peach = '#FFE3C2'
    const pill = (text: string, x: number, y: number, w: number, size = 26) =>
      g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: size, fontWeight: 700, color: peach, letterSpacing: 1, pill: { color: plum, padding: 14 } })
    const soft = { color: 'rgba(58,31,61,0.45)', blur: 18, offsetX: 0, offsetY: 6 }
    return {
      background: sky('belfast_sunset_puresky', 0.05),
      slots: [
        g.slot(0.14, 0.42, 0.54, 0.52, { ...ARCH, ...fade }),
        g.slot(0.76, 0.28, 0.54, 0.32, round(30, fade), 3),
        g.slot(1.38, 0.17, 0.56, 0.4, round(30, fade), -2),
        g.slot(1.62, 0.63, 0.74, 0.31, round(30, fade), 2),
        g.square(2.44, 0.46, 0.48, { ...ELLIPSE, ...fade }),
      ],
      decorations: [
        pill('OPEN-AIR · [PARK] · AUG 9', 0.08, 0.05, 0.5, 22),
        g.text('headline', 'golden\nhour set', 0.07, 0.1, 0.9, { fontFamily: 'DM Serif Display', fontSize: 190, color: '#ffffff', align: 'left', lineHeight: 0.92, uppercase: false, shadow: soft }),
        pill('SWIPE →', 0.74, 0.9, 0.2, 22),
        pill('sunburn & sing-alongs', 1.38, 0.08, 0.46),
        g.text('handwritten', 'the whole field sang\nthe bridge', 1.08, 0.64, 0.5, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 54, color: '#ffffff', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('headline', 'see you at\nsoundcheck', 2.07, 0.08, 0.9, { fontFamily: 'DM Serif Display', fontSize: 140, color: '#ffffff', align: 'left', lineHeight: 0.95, uppercase: false, shadow: soft }),
        pill('next summer · same field', 2.1, 0.33, 0.48, 22),
        g.sticker('retro-sunset', 2.12, 0.41, 0.22, -6),
        g.sticker('fl-1f33b', 2.78, 0.84, 0.14, 12),
        g.sticker('fl-1f3b8', 0.6, 0.4, 0.16, 14),
        g.sticker('ph-music-notes', 1.9, 0.52, 0.1, -10, peach),
        g.sticker('ph-sun', 2.82, 0.3, 0.1, 0, peach),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [headliner, setlist, festivalBrain, admitOne, laser, sideA, coverStory, louder, goldenHour]
