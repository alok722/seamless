import { readingOrder } from '../../../model/geometry'
import { ARCH, designed, ELLIPSE, FILM, gradient, POLAROID, PRINT, round, sky, SOFT_SHADOW, solid, texture, torn, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (photos: string[], t: DesignedTemplate): Idea => {
  const slots = t.build(t.slides, 'portrait').slots
  return { ...t, occasion: 'new-year', samples: readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i }))).map((s) => photos[s.i]) }
}

const countdown = idea(
  ['new-year/828.jpg', 'new-year/660.jpg', 'new-year/274.jpg', 'party/407.jpg', 'new-year/959.jpg', 'concert/117.jpg', 'new-year/249.jpg', 'new-year/1079.jpg'],
  designed({ id: 'new-year-countdown', name: 'Countdown', tags: ['new-year', 'bold'], slots: 8, slides: 5 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const gold = '#F9C80E'
    const orange = '#F86624'
    const card = { ...round(22), shadow: SOFT_SHADOW, ...VIVID }
    const film = { ...FILM, ...VIVID }
    const numeral = (n: number) => g.text('headline', String(4 - n), n + 0.55, 0.0, 0.4, { fontSize: 380, color: 'rgba(0,0,0,0)', align: 'right', lineHeight: 1, shadow: null, stroke: { color: gold, width: 6 } })
    const clock = (n: number, t: string) => g.text('caption', t, n + 0.07, 0.04, 0.4, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'left', letterSpacing: 2 })
    return {
      background: texture('bokeh', ['#0A0A0A', '#1A0A26', '#F9C80E', '#662E9B'], 31),
      slots: [
        g.slot(0.56, 0.66, 0.64, 0.28, film, -3),
        g.slot(1.2, 0.12, 0.36, 0.3, card, 4),
        g.slot(1.72, 0.36, 0.58, 0.28, film, 3),
        g.slot(2.1, 0.08, 0.4, 0.26, card, -4),
        g.slot(2.62, 0.6, 0.68, 0.3, film, -2),
        g.slot(3.12, 0.1, 0.4, 0.34, card, 3),
        g.slot(3.68, 0.36, 0.62, 0.28, film, -3),
        g.square(4.5, 0.6, 0.4, { ...ELLIPSE, shadow: SOFT_SHADOW, ...VIVID }),
      ],
      decorations: [
        ...[0, 1, 2, 3].map(numeral),
        clock(0, '23:59:56'),
        clock(1, '23:59:57'),
        clock(2, '23:59:58'),
        clock(3, '23:59:59'),
        clock(4, '00:00:00'),
        g.text('headline', "2027,\nWE'RE\nREADY", 0.07, 0.22, 0.86, { fontSize: 190, color: gold, align: 'left', lineHeight: 0.95, shadow: { color: '#EA3546', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'SWIPE →', 0.07, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0A0A0A', pill: { color: gold, padding: 14 } }),
        rotate(g.text('handwritten', '3… still dancing', 1.18, 0.5, 0.6, { fontFamily: 'Permanent Marker', fontSize: 54, color: orange, align: 'left' }), -4),
        rotate(g.text('handwritten', "2… where's\nmy glass?", 2.08, 0.7, 0.5, { fontFamily: 'Permanent Marker', fontSize: 54, color: orange, align: 'left' }), 3),
        rotate(g.text('handwritten', '1… find\nyour person', 3.08, 0.47, 0.56, { fontFamily: 'Permanent Marker', fontSize: 54, color: orange, align: 'left' }), -3),
        g.text('headline', 'HAPPY\nNEW\nYEAR', 4.4, 0.08, 0.56, { fontSize: 210, color: gold, align: 'left', lineHeight: 0.92, shadow: { color: orange, blur: 0, offsetX: 8, offsetY: 8 } }),
        g.text('caption', 'SEE YOU ON THE\nDANCE FLOOR', 4.4, 0.52, 0.56, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'left' }),
        g.sticker('fl-1f386', 4.06, 0.68, 0.2, 8),
        g.sticker('fl-1f942', 4.3, 0.8, 0.16, -10),
        g.sticker('retro-disco-ball', 2.54, 0.34, 0.2, 8),
        g.sticker('confetti', 1.42, 0.82, 0.2, 10),
        g.sticker('retro-sparkle-burst', 0.86, 0.5, 0.12, 0, gold),
        g.sticker('retro-sparkle-burst', 3.58, 0.74, 0.1, 0, orange),
      ],
    }
  }),
)

const resolutions = idea(
  ['new-year/660.jpg', 'new-year/175.jpg', 'new-year/828.jpg', 'friends/390.jpg', 'new-year/959.jpg', 'friends/695.jpg'],
  designed({ id: 'new-year-resolutions', name: 'Resolutions', tags: ['new-year', 'minimal'], slots: 6, slides: 4 }, (g) => {
    const MATTE = { filter: 'matte' as const }
    const ink = '#111111'
    const blue = '#0047AB'
    const signal = '#FF5A36'
    const photo = { shadow: SOFT_SHADOW, ...MATTE }
    const item = (n: string, text: string, x: number, y: number) => [
      g.text('date', n, x, y, 0.2, { fontSize: 140, color: signal, letterSpacing: 0, align: 'left' }),
      g.text('caption', text, x + 0.2, y + 0.03, 0.5, { fontFamily: 'Inter', fontSize: 36, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.25 }),
    ]
    const folio = (n: number) => g.text('caption', `NOTES / 0${n + 1}`, n + 0.62, 0.035, 0.32, { fontFamily: 'Inter', fontSize: 20, fontWeight: 700, color: ink, letterSpacing: 6, align: 'right' })
    return {
      background: solid('#F2F0EB'),
      slots: [
        g.slot(0.5, 0.6, 0.42, 0.32, photo),
        g.slot(0.7, 0.08, 0.52, 0.34, photo),
        g.slot(1.32, 0.16, 0.32, 0.3, photo),
        g.slot(1.7, 0.64, 0.6, 0.3, photo),
        g.slot(2.78, 0.1, 0.52, 0.36, photo),
        g.slot(3.44, 0.1, 0.46, 0.38, photo),
      ],
      underlay: [g.shape('rect', 0, 0.56, 4, 0.004, blue)],
      decorations: [
        ...[1, 2, 3].map(folio),
        g.text('date', 'NEW YEAR,\nSAME ME,\nBETTER\nLIGHTING', 0.07, 0.05, 0.6, { fontSize: 150, color: ink, letterSpacing: 1, lineHeight: 0.88, align: 'left' }),
        g.text('headline', 'notes for 2027', 0.07, 0.46, 0.6, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 60, color: blue, align: 'left', shadow: null }),
        g.text('caption', 'SWIPE FOR THE LIST →', 0.07, 0.9, 0.4, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: blue, letterSpacing: 4, align: 'left' }),
        ...item('01', 'Drink water.\n(coffee counts)', 1.06, 0.6),
        ...item('02', 'Call mum.\nActually listen.', 2.06, 0.08),
        ...item('03', 'Say yes\nmore.', 2.38, 0.62),
        g.text('headline', "Let's go.", 3.06, 0.6, 0.9, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontWeight: 700, fontSize: 190, color: signal, align: 'left', shadow: null }),
        g.text('caption', '04 — your turn. reply below.', 3.08, 0.84, 0.8, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: ink, align: 'left' }),
        g.sticker('scribbles-tick', 1.62, 0.6, 0.1, -8, blue),
        g.sticker('scribbles-underline', 0.07, 0.42, 0.3, 0, signal),
        g.sticker('scribbles-tick', 2.86, 0.6, 0.1, 6, blue),
      ],
    }
  }),
)

const midnightGlitter = idea(
  ['new-year/660.jpg', 'party/407.jpg', 'new-year/959.jpg', 'party/56.jpg', 'new-year/828.jpg', 'party/395.jpg', 'party/223.jpg', 'concert/117.jpg', 'new-year/274.jpg', 'new-year/1079.jpg'],
  designed({ id: 'new-year-midnight-glitter', name: 'Midnight glitter', tags: ['new-year', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const gold = '#FFD700'
    const pink = '#FF4FA0'
    const aub = '#1B1035'
    const pol = { ...POLAROID, ...VIVID }
    return {
      background: texture('mesh', [aub, pink, aub, '#4CC9F0'], 8),
      slots: [
        g.slot(0.16, 0.34, 0.64, 0.5, pol, 3),
        g.slot(0.82, 0.56, 0.42, 0.34, { ...torn(4), ...VIVID }, -6),
        g.slot(1.3, 0.08, 0.42, 0.34, pol, 5),
        g.slot(1.36, 0.5, 0.3, 0.24, { ...torn(9), ...VIVID }, -4),
        g.slot(1.78, 0.1, 0.48, 0.34, pol, -5),
        g.slot(2.34, 0.08, 0.4, 0.3, { ...torn(13), ...VIVID }, 4),
        g.square(2.4, 0.68, 0.26, pol, -6),
        g.slot(2.74, 0.6, 0.52, 0.34, { ...torn(21), ...VIVID }, 5),
        g.slot(3.4, 0.5, 0.42, 0.36, pol, -4),
        g.slot(3.76, 0.08, 0.54, 0.36, pol, 6),
      ],
      underlay: [
        rotate(g.shape('rect', 2.3, 0.46, 0.5, 0.13, pink, 0, { cornerRadius: 16 }), -5),
        rotate(g.shape('rect', 2.34, 0.475, 0.42, 0.1, 'none', 0, { stroke: { color: '#ffffff', width: 3 }, cornerRadius: 10 }), -5),
      ],
      decorations: [
        rotate(g.text('handwritten', 'Hello\n2027!', 0.06, 0.03, 0.88, { fontFamily: 'Pacifico', fontSize: 140, color: gold, lineHeight: 1.05, stroke: { color: '#ffffff', width: 3 }, shadow: { color: 'rgba(27,16,53,0.6)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.sticker('party-hat', 0.66, 0.26, 0.2, 18),
        g.text('caption', 'swipe →', 0.06, 0.9, 0.2, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: aub, pill: { color: gold, padding: 14 } }),
        g.sticker('washi-gold-foil', 0.94, 0.5, 0.2, -10),
        g.sticker('washi-gold-dots', 1.42, 0.04, 0.16, 6),
        g.text('handwritten', 'glitter everywhere.\nstill.', 1.26, 0.78, 0.6, { fontFamily: 'Caveat', fontSize: 62, fontWeight: 700, color: '#ffffff', align: 'left' }),
        g.sticker('washi-gold-foil', 1.94, 0.06, 0.18, 4),
        rotate(g.text('caption', 'ADMIT ONE · 31.12', 2.3, 0.502, 0.5, { fontFamily: 'Poppins', fontSize: 36, fontWeight: 700, color: '#ffffff' }), -5),
        g.sticker('bubbles-pastel-thought', 3.22, 0.08, 0.4, -4),
        g.text('caption', 'resolution #1:\nsleep', 3.29, 0.165, 0.3, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: aub }),
        g.sticker('washi-gold-dots', 3.94, 0.04, 0.18, -6),
        rotate(g.text('handwritten', 'cheers\nto us', 4.14, 0.5, 0.8, { fontFamily: 'Pacifico', fontSize: 130, color: gold, lineHeight: 1.05, stroke: { color: '#ffffff', width: 3 }, shadow: { color: 'rgba(27,16,53,0.6)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.sticker('fl-1f942', 4.62, 0.82, 0.18, 10),
        g.sticker('confetti', 4.4, 0.02, 0.24, -8),
        g.sticker('retro-y2k-star', 2.1, 0.56, 0.12, 12),
        g.sticker('retro-y2k-star', 4.82, 0.48, 0.1, -10),
        g.sticker('sparkles', 0.8, 0.04, 0.14, 0),
        g.sticker('sparkles', 3.06, 0.52, 0.12, 0),
      ],
    }
  }),
)

const neonMidnight = idea(
  ['new-year/274.jpg', 'concert/117.jpg', 'party/395.jpg', 'new-year/249.jpg', 'party/223.jpg', 'new-year/579.jpg', 'new-year/799.jpg'],
  designed({ id: 'new-year-neon-midnight', name: 'Neon midnight', tags: ['new-year', 'neon'], slots: 7, slides: 4 }, (g) => {
    const COOL = { filter: 'cool' as const }
    const pink = '#FF2BD6'
    const cyan = '#00F0FF'
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const tube = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 30, offsetY: 0 }, ...COOL })
    return {
      background: sky('brushed_concrete', 0.82, 0),
      slots: [
        g.slot(0.16, 0.46, 0.64, 0.42, tube(cyan)),
        g.slot(0.86, 0.06, 0.44, 0.32, tube(pink)),
        g.slot(1.34, 0.5, 0.4, 0.34, tube(pink)),
        g.slot(1.82, 0.56, 0.54, 0.34, tube(cyan)),
        g.square(2.44, 0.58, 0.28, { ...ELLIPSE, shadow: { color: pink, blur: 30, offsetY: 0 }, ...COOL }),
        g.slot(2.8, 0.4, 0.52, 0.32, tube(pink)),
        g.slot(3.4, 0.5, 0.5, 0.36, tube(cyan)),
      ],
      underlay: [g.shape('rect', 1.31, 0.475, 0.46, 0.39, 'none', 0, { stroke: { color: cyan, width: 4 }, cornerRadius: 18 })],
      decorations: [
        g.text('handwritten', 'open\nall night', 0.08, 0.03, 0.84, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 170, color: '#FFD6F6', align: 'left', lineHeight: 0.95, shadow: glow(pink) }),
        g.text('caption', 'NYE · 31.12.26 · THE NEON ROOM', 0.08, 0.38, 0.84, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: cyan, letterSpacing: 5, align: 'left', shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.72, 0.92, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#07021A', letterSpacing: 3, pill: { color: cyan, padding: 12 } }),
        g.text('caption', 'DANCE FLOOR\nCLAIMED', 1.36, 0.12, 0.56, { fontFamily: 'Montserrat', fontSize: 50, fontWeight: 700, color: '#D9FDFF', align: 'left', lineHeight: 1.05, shadow: glow(cyan) }),
        g.text('date', '2027', 2.06, 0.04, 0.88, { fontSize: 320, color: 'rgba(0,0,0,0)', letterSpacing: 6, stroke: { color: cyan, width: 5 }, shadow: glow(cyan) }),
        g.text('handwritten', 'kiss at 12,\nkebab at 3', 2.4, 0.83, 0.56, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 56, color: '#FFD6F6', align: 'left', shadow: glow(pink) }),
        g.text('handwritten', 'last call,\nfirst light', 3.36, 0.06, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 120, color: '#FFD6F6', align: 'left', lineHeight: 1.0, shadow: glow(pink) }),
        g.text('caption', 'THE NEON ROOM · 01.01.27', 3.4, 0.9, 0.56, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: cyan, letterSpacing: 4, align: 'left', shadow: glow(cyan) }),
        g.sticker('ph-martini', 0.72, 0.36, 0.12, -10, pink),
        g.sticker('ph-disco-ball', 1.78, 0.1, 0.14, 8, cyan),
        g.sticker('ph-music-notes', 3.18, 0.76, 0.1, -8, pink),
        g.sticker('ph-moon-stars', 3.12, 0.12, 0.14, 0, cyan),
      ],
    }
  }),
)

const y2k27 = idea(
  ['new-year/660.jpg', 'party/407.jpg', 'friends/390.jpg', 'new-year/959.jpg', 'new-year/1079.jpg', 'party/395.jpg', 'new-year/274.jpg', 'party/223.jpg', 'new-year/828.jpg', 'concert/117.jpg'],
  designed({ id: 'new-year-y2k27', name: 'Y2K27', tags: ['new-year', 'y2k'], slots: 10, slides: 6 }, (g) => {
    const FILM_LOOK = { filter: 'film' as const }
    const indigo = '#3A2BD9'
    const hot = '#FF4FD8'
    const cam = { ...round(30), frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...FILM_LOOK }
    const chrome = { color: '#ffffff', stroke: { color: indigo, width: 8 }, shadow: { color: hot, blur: 0, offsetX: 10, offsetY: 10 } }
    const stamp = (x: number, y: number) => g.text('caption', "'27 01 01  00:03", x, y, 0.36, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FF8A1F', align: 'right', shadow: { color: 'rgba(0,0,0,0.6)', blur: 4, offsetX: 0, offsetY: 1 } })
    return {
      background: gradient(0, [0, '#C8B6FF'], [0.2, '#B8F2FF'], [0.4, '#FFC6F0'], [0.6, '#E6E9F0'], [0.8, '#B8F2FF'], [1, '#C8B6FF']),
      slots: [
        g.slot(0.1, 0.62, 0.6, 0.31, cam),
        g.slot(0.8, 0.5, 0.48, 0.34, cam, 4),
        g.slot(1.3, 0.08, 0.42, 0.36, cam, -3),
        g.slot(1.78, 0.12, 0.52, 0.34, cam, 3),
        g.square(2.4, 0.52, 0.36, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FILM_LOOK }),
        g.slot(2.8, 0.56, 0.5, 0.34, cam, -3),
        g.slot(3.3, 0.08, 0.44, 0.4, cam, 3),
        g.square(3.38, 0.6, 0.26, cam, -5),
        g.slot(3.8, 0.1, 0.5, 0.34, cam, -4),
        g.slot(4.7, 0.5, 0.6, 0.36, cam, 3),
      ],
      decorations: [
        g.text('headline', 'Y2K\n27', 0.07, 0.02, 0.86, { fontSize: 370, align: 'left', lineHeight: 0.85, ...chrome }),
        g.text('handwritten', 'new year, new firmware', 0.07, 0.535, 0.86, { fontFamily: 'Pacifico', fontSize: 50, color: indigo, align: 'left' }),
        stamp(0.3, 0.86),
        g.text('caption', '▶▶ SWIPE', 0.76, 0.92, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: indigo, padding: 12 } }),
        g.sticker('bubbles-chat', 1.34, 0.5, 0.36, 0, '#ffffff'),
        g.text('caption', 'who took\nmy glitter??', 1.36, 0.565, 0.32, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: indigo }),
        stamp(1.88, 0.4),
        g.text('caption', 'STATUS: ONLINE', 2.38, 0.42, 0.4, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: hot, padding: 12 } }),
        g.text('caption', 'battery: 2%\nvibes: 100%', 4.38, 0.12, 0.56, { fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700, color: indigo, align: 'left', lineHeight: 1.3 }),
        stamp(4.88, 0.8),
        g.text('headline', 'SEE YOU\nIN THE\nFUTURE', 5.08, 0.06, 0.86, { fontSize: 170, align: 'left', lineHeight: 0.92, ...chrome }),
        g.text('caption', 'LOGGED ON: 01.01.27 00:00', 5.38, 0.92, 0.56, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: indigo, align: 'left' }),
        g.sticker('retro-chrome-sparkle', 0.74, 0.08, 0.2, 10),
        g.text('headline', 'REMIND ME\nTOMORROW', 2.36, 0.08, 0.6, { fontSize: 110, align: 'left', lineHeight: 0.92, ...chrome }),
        g.sticker('retro-y2k-star', 2.92, 0.3, 0.14, -8),
        g.sticker('retro-chrome-sparkle', 4.32, 0.56, 0.24, -6),
        g.sticker('retro-orb', 5.5, 0.52, 0.24, 0),
        g.sticker('retro-y2k-star', 3.14, 0.46, 0.12, 12),
        g.sticker('retro-chrome-sparkle', 5.76, 0.66, 0.12, 8),
      ],
    }
  }),
)

const boardingPass = idea(
  ['new-year/828.jpg', 'friends/390.jpg', 'new-year/660.jpg', 'new-year/959.jpg', 'party/548.jpg'],
  designed({ id: 'new-year-boarding-pass', name: 'Boarding pass', tags: ['new-year', 'ticket'], slots: 5, slides: 3 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const navy = '#0B1B3F'
    const orange = '#FF6B35'
    const grey = '#6B6B6B'
    const pol = { ...POLAROID, ...WARM }
    const field = (label: string, value: string, x: number, y: number, w: number) => [
      g.text('caption', label, x, y, w, { fontFamily: 'Montserrat', fontSize: 18, fontWeight: 700, color: grey, letterSpacing: 4, align: 'left' }),
      g.text('caption', value, x, y + 0.022, w, { fontFamily: 'Montserrat', fontSize: 30, fontWeight: 700, color: navy, align: 'left' }),
    ]
    return {
      background: sky('qwantani_night_puresky', 0, 0),
      slots: [
        g.slot(0.6, 0.06, 0.36, 0.34, pol, 5),
        g.slot(1.1, 0.06, 0.44, 0.34, pol, -4),
        g.slot(1.62, 0.1, 0.32, 0.28, pol, 5),
        g.slot(2.08, 0.06, 0.42, 0.32, pol, -3),
        g.slot(0.13, 0.6, 0.22, 0.26, { ...PRINT, borderColor: '#ffffff', ...WARM }),
      ],
      underlay: [
        g.shape('rect', 0.06, 0.48, 2.88, 0.46, '#FFF8EC', 0, { cornerRadius: 36 }),
        g.shape('rect', 0.06, 0.545, 2.88, 0.004, orange),
        ...Array.from({ length: 11 }, (_, i) => g.shape('rect', 2.2, 0.565 + i * 0.034, 0.004, 0.018, grey)),
        ...Array.from({ length: 26 }, (_, i) => g.shape('rect', 2.3 + i * 0.022, 0.78, i % 3 ? 0.006 : 0.012, 0.09, navy)),
      ],
      decorations: [
        g.text('date', 'NOW\nBOARDING', 0.08, 0.04, 0.6, { fontSize: 170, color: '#ffffff', letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('caption', 'FLIGHT NY27 · ONE WAY', 0.08, 0.32, 0.5, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#FFB38A', letterSpacing: 4, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.08, 0.4, 0.2, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: orange, padding: 12 } }),
        g.text('caption', 'BOARDING PASS', 0.12, 0.502, 0.6, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: orange, letterSpacing: 8, align: 'left' }),
        g.text('caption', 'AIR MIDNIGHT ✦ FIRST CLASS', 1.12, 0.502, 0.9, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: navy, letterSpacing: 6, align: 'left' }),
        g.text('caption', 'FROM', 0.42, 0.58, 0.3, { fontFamily: 'Montserrat', fontSize: 18, fontWeight: 700, color: grey, letterSpacing: 4, align: 'left' }),
        g.text('date', '2026', 0.42, 0.6, 0.5, { fontSize: 190, color: navy, letterSpacing: 2, align: 'left', lineHeight: 0.95 }),
        g.sticker('ph-airplane-in-flight', 0.92, 0.64, 0.14, 0, orange),
        g.text('caption', 'TO', 1.12, 0.58, 0.3, { fontFamily: 'Montserrat', fontSize: 18, fontWeight: 700, color: grey, letterSpacing: 4, align: 'left' }),
        g.text('date', '2027', 1.12, 0.6, 0.5, { fontSize: 190, color: orange, letterSpacing: 2, align: 'left', lineHeight: 0.95 }),
        ...field('PASSENGER', 'ALEX + CREW', 0.42, 0.82, 0.5),
        ...field('SEAT', 'DANCE FLOOR', 1.12, 0.82, 0.4),
        ...field('DEPARTS', '23:59', 1.62, 0.6, 0.3),
        ...field('ARRIVES', '00:00', 1.62, 0.7, 0.3),
        ...field('GATE', 'MIDNIGHT', 1.62, 0.82, 0.4),
        g.text('date', 'ONE WAY', 2.3, 0.57, 0.6, { fontSize: 90, color: navy, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'NO RETURN TO 2026', 2.3, 0.7, 0.6, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: orange, letterSpacing: 4, align: 'left' }),
        g.text('date', 'LANDED\nIN 2027', 2.56, 0.08, 0.4, { fontSize: 120, color: '#ffffff', letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('handwritten', 'welcome home', 2.56, 0.3, 0.42, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: '#FFB38A', align: 'left' }),
        g.sticker('fl-1f386', 1.96, 0.36, 0.14, 8),
        g.sticker('twinkle', 0.52, 0.24, 0.06, 0, '#ffffff'),
        g.sticker('twinkle', 2.92, 0.04, 0.05, 0, '#ffffff'),
      ],
    }
  }),
)

const boogie = idea(
  ['new-year/660.jpg', 'new-year/1079.jpg', 'new-year/959.jpg', 'party/395.jpg', 'concert/117.jpg', 'party/407.jpg', 'new-year/828.jpg'],
  designed({ id: 'new-year-boogie', name: 'Boogie into 27', tags: ['new-year', 'retro'], slots: 7, slides: 4 }, (g) => {
    const VINTAGE = { filter: 'vintage' as const }
    const plum = '#2A0A3D'
    const butter = '#FFE38A'
    const tang = '#FF8C1A'
    const magenta = '#D61C7B'
    const violet = '#5B1A8C'
    const snap = { frame: 'print' as const, borderColor: butter, cornerRadius: 28, shadow: { color: 'rgba(0,0,0,0.4)', blur: 0, offsetX: 8, offsetY: 8 }, ...VINTAGE }
    return {
      background: gradient(90, [0, plum], [0.6, plum], [0.6, butter], [0.65, butter], [0.65, tang], [0.7, tang], [0.7, magenta], [0.75, magenta], [0.75, violet], [0.8, violet], [0.8, plum], [1, plum]),
      slots: [
        g.slot(0.1, 0.38, 0.5, 0.5, { ...ARCH, shadow: snap.shadow, ...VINTAGE }),
        g.square(0.74, 0.3, 0.46, { ...ELLIPSE, shadow: snap.shadow, ...VINTAGE }),
        g.slot(1.28, 0.56, 0.44, 0.34, snap, -4),
        g.slot(1.78, 0.08, 0.52, 0.36, snap, 3),
        g.slot(2.36, 0.08, 0.38, 0.34, snap, 4),
        g.slot(2.76, 0.58, 0.54, 0.34, snap, -3),
        g.square(3.42, 0.32, 0.4, { ...ELLIPSE, shadow: snap.shadow, ...VINTAGE }),
      ],
      decorations: [
        g.text('headline', "BOOGIE\nINTO '27", 0.07, 0.04, 0.86, { fontFamily: 'Abril Fatface', fontSize: 150, color: butter, align: 'left', lineHeight: 0.95, shadow: { color: magenta, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'NYE AT THE ROLLER RINK', 0.07, 0.3, 0.7, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: tang, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'groove on →', 0.64, 0.9, 0.28, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: butter, pill: { color: magenta, padding: 14 } }),
        g.text('handwritten', 'roller skates\nmandatory', 1.26, 0.1, 0.5, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 70, color: butter, align: 'left' }),
        g.text('handwritten', 'slow dance\nat 12:01', 2.1, 0.82, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 64, color: butter, align: 'left' }),
        g.text('headline', "STAYIN'\nUP LATE", 3.08, 0.05, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: butter, align: 'left', lineHeight: 0.95, shadow: { color: magenta, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'the roller crew · 01.01.27', 3.36, 0.9, 0.6, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: tang, letterSpacing: 2, align: 'left' }),
        g.sticker('retro-disco-ball', 0.66, 0.02, 0.24, -6),
        g.sticker('retro-sparkle-burst', 1.1, 0.26, 0.12, 0, butter),
        g.sticker('retro-lava-lamp', 2.86, 0.18, 0.24, 6),
        g.sticker('retro-vinyl', 1.84, 0.62, 0.22, -10),
        g.sticker('retro-star-outline', 3.82, 0.74, 0.12, 12, tang),
        g.sticker('retro-sparkle-burst', 2.6, 0.46, 0.1, 0, tang),
      ],
    }
  }),
)

const newEra = idea(
  ['new-year/660.jpg', 'friends/390.jpg', 'new-year/175.jpg', 'new-year/828.jpg', 'new-year/274.jpg', 'party/395.jpg', 'new-year/959.jpg', 'new-year/1079.jpg'],
  designed({ id: 'new-year-new-era', name: 'New era', tags: ['new-year', 'big type'], slots: 8, slides: 5 }, (g) => {
    const BW = { filter: 'bw' as const }
    const ink = '#0D0D0D'
    const lime = '#C6FF00'
    const photo = { shadow: SOFT_SHADOW, ...BW }
    const pill = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: ink, pill: { color: lime, padding: 14 } })
    return {
      background: texture('concrete', ['#ECEBE7', '#D9D8D3', '#9E9C96'], 4),
      slots: [
        g.slot(0.1, 0.6, 0.6, 0.34, photo),
        g.slot(1.1, 0.58, 0.44, 0.34, photo),
        g.slot(1.64, 0.64, 0.28, 0.22, photo),
        g.slot(2.3, 0.08, 0.4, 0.3, photo),
        g.slot(3.42, 0.08, 0.5, 0.32, photo),
        g.slot(3.46, 0.52, 0.46, 0.4, photo),
        g.slot(4.36, 0.56, 0.52, 0.36, photo),
        g.square(2.78, 0.1, 0.26, photo),
      ],
      underlay: [
        g.shape('rect', 0.86, 0, 0.5, 1, lime),
        g.shape('rect', 3.7, 0, 0.55, 1, lime),
        g.text('headline', 'NEW', 1.38, 0.02, 0.95, { fontSize: 600, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 0.85, shadow: null, stroke: { color: ink, width: 8 } }),
        g.text('headline', 'ERA', 2.46, 0.44, 0.95, { fontSize: 600, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
      ],
      decorations: [
        g.text('headline', 'NEW\nYEAR', 0.06, 0.02, 0.9, { fontSize: 400, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.22, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: lime, letterSpacing: 3, pill: { color: ink, padding: 12 } }),
        pill('plans: TBD', 1.4, 0.5, 0.3),
        pill('vibes: rebooted', 3.34, 0.43, 0.34),
        g.text('caption', '01 — 2027 EDITION', 1.42, 0.92, 0.5, { fontFamily: 'Inter', fontSize: 20, fontWeight: 700, color: ink, letterSpacing: 6, align: 'left' }),
        g.text('headline', 'WHO\nDIS?', 4.3, 0.04, 0.66, { fontSize: 270, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
        g.text('caption', 'NEW YEAR. NEW NUMBER.', 4.36, 0.48, 0.6, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: ink, letterSpacing: 5, align: 'left' }),
        g.sticker('scribbles-asterisk', 2.04, 0.58, 0.14, 10, ink),
        g.sticker('scribbles-look-here', 0.72, 0.5, 0.16, -8, ink),
      ],
    }
  }),
)

const champagneProblems = idea(
  [
    'new-year/660.jpg',
    'new-year/828.jpg',
    'friends/390.jpg',
    'party/223.jpg',
    'new-year/959.jpg',
    'party/407.jpg',
    'new-year/1079.jpg',
    'party/56.jpg',
    'new-year/249.jpg',
    'friends/695.jpg',
    'new-year/799.jpg',
    'party/195.jpg',
  ],
  designed({ id: 'new-year-champagne-problems', name: 'Champagne problems', tags: ['new-year', 'pastel'], slots: 12, slides: 7 }, (g) => {
    const FADE = { filter: 'fade' as const }
    const espresso = '#4B2E19'
    const rose = '#C2416B'
    const blush = '#F9D7D2'
    const soft = { ...round(32), frame: 'keyline' as const, borderColor: '#FFF9F2', shadow: SOFT_SHADOW, ...FADE }
    const bubble = (x: number, y: number, d: number) => g.shape('ellipse', x, y, d * 1.6, (d * 1.6 * 1080) / 1350, 'rgba(255,255,255,0.35)', 0, { stroke: { color: '#C9A15A', width: 3 } })
    const fizz: [number, number, number][] = [
      [0.86, 0.44, 0.05], [0.92, 0.5, 0.03], [1.12, 0.4, 0.04], [1.86, 0.2, 0.06], [2.0, 0.4, 0.03], [2.82, 0.5, 0.05],
      [3.1, 0.62, 0.03], [3.8, 0.12, 0.06], [3.94, 0.34, 0.035], [4.86, 0.52, 0.05], [5.2, 0.6, 0.03], [6.1, 0.12, 0.05], [6.8, 0.48, 0.04], [6.62, 0.08, 0.03],
    ]
    return {
      background: texture('watercolor', ['#FFF9F2', '#F9D7D2', '#F3E3C3', '#FBE3EC'], 14),
      slots: [
        g.slot(0.2, 0.38, 0.6, 0.5, { ...ARCH, shadow: SOFT_SHADOW, ...FADE }),
        g.slot(0.84, 0.06, 0.44, 0.3, soft, 4),
        g.slot(1.36, 0.46, 0.44, 0.4, soft, -3),
        g.square(1.86, 0.58, 0.42, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FADE }),
        g.slot(2.36, 0.08, 0.4, 0.34, soft, 3),
        g.square(2.36, 0.52, 0.34, soft, -4),
        g.slot(2.82, 0.1, 0.48, 0.34, soft, -3),
        g.square(3.3, 0.5, 0.44, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FADE }),
        g.slot(3.8, 0.6, 0.5, 0.32, soft, 3),
        g.slot(4.36, 0.08, 0.44, 0.38, soft, -4),
        g.slot(4.84, 0.12, 0.46, 0.32, soft, 4),
        g.slot(5.38, 0.5, 0.48, 0.4, soft, -3),
      ],
      underlay: [circle(g, 3.14, 0.38, 0.76, 'rgba(255,255,255,0.4)'), circle(g, 5.9, 0.4, 0.9, 'rgba(255,255,255,0.4)')],
      decorations: [
        ...fizz.map(([x, y, d]) => bubble(x, y, d)),
        g.text('headline', 'Champagne\nProblems', 0.07, 0.05, 0.86, { fontFamily: 'DM Serif Display', uppercase: false, fontSize: 150, color: espresso, align: 'left', lineHeight: 0.98, shadow: null }),
        g.text('caption', 'MAYA & FRIENDS · NYE 2026', 0.08, 0.31, 0.7, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: rose, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'swipe for bubbles →', 0.5, 0.92, 0.44, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: blush, pill: { color: espresso, padding: 14 } }),
        g.text('handwritten', 'pop, fizz, repeat', 1.34, 0.36, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 64, color: rose, align: 'left' }),
        g.text('handwritten', 'midnight kiss or\nmidnight snack?', 3.36, 0.12, 0.62, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 60, color: rose, align: 'left' }),
        g.text('handwritten', 'cheers to soft\nbeginnings', 4.36, 0.54, 0.62, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 60, color: rose, align: 'left' }),
        g.text('handwritten', 'the after party\n(it was tea)', 5.38, 0.16, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 60, color: rose, align: 'left' }),
        rotate(g.shape('torn-strip', 5.66, 0.88, 0.82, 0.07, rose), -3),
        rotate(g.text('caption', 'NO NOTES, JUST BUBBLES', 5.66, 0.893, 0.82, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#ffffff', letterSpacing: 3 }), -3),
        g.text('headline', 'Cheers,\ndarling.', 6.08, 0.24, 0.86, { fontFamily: 'DM Serif Display', uppercase: false, fontSize: 150, color: espresso, align: 'left', lineHeight: 0.98, shadow: null }),
        g.text('handwritten', 'see you at midnight', 6.1, 0.5, 0.8, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 60, color: rose, align: 'left' }),
        g.sticker('fl-1f942', 6.5, 0.6, 0.28, -8),
        g.sticker('fl-1f37e', 1.0, 0.82, 0.16, 14),
        g.sticker('sparkle', 0.82, 0.32, 0.07, 0, '#C9A15A'),
        g.sticker('sparkle', 4.3, 0.84, 0.07, 0, '#C9A15A'),
        g.sticker('hearts-trio', 2.72, 0.82, 0.12, 8, rose),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [countdown, resolutions, midnightGlitter, neonMidnight, y2k27, boardingPass, boogie, newEra, champagneProblems]
