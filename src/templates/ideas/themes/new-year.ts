import { readingOrder } from '../../../model/geometry'
import { ARCH, designed, ELLIPSE, FILM, gradient, POLAROID, round, sky, SOFT_SHADOW, solid, texture, torn, type DesignedTemplate, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const idea = (photos: string[], t: DesignedTemplate): Idea => {
  const slots = t.build(t.slides, 'portrait').slots
  return { ...t, occasion: 'new-year', samples: readingOrder(slots.map((s, i) => ({ x: s.x, y: s.y, i }))).map((s) => photos[s.i]) }
}

const countdown = idea(
  ['new-year/660.jpg', 'new-year/828.jpg', 'new-year/274.jpg', 'new-year/959.jpg', 'new-year/249.jpg', 'party/407.jpg'],
  designed({ id: 'new-year-countdown', name: 'Countdown', tags: ['new-year', 'bold'], slots: 6, slides: 5 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const gold = '#F9C80E'
    const orange = '#F86624'
    const card = { ...round(22), shadow: SOFT_SHADOW, ...VIVID }
    const film = { ...FILM, ...VIVID }
    const numeral = (n: string, x: number, y: number) => g.text('headline', n, x, y, 0.2, { fontSize: 380, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 1, shadow: null, stroke: { color: gold, width: 6 } })
    const note = (t: string, x: number, y: number, w: number, rot: number) => rotate(g.text('handwritten', t, x, y, w, { fontFamily: 'Permanent Marker', fontSize: 50, color: orange, align: 'left', lineHeight: 1.1 }), rot)
    return {
      background: texture('bokeh', ['#0A0A0A', '#1A0A26', '#F9C80E', '#662E9B'], 31),
      slots: [
        g.slot(0.06, 0.3, 0.82, 0.65, card, -2),
        g.slot(0.92, 0.46, 0.74, 0.48, film, -3),
        g.slot(1.56, 0.04, 0.9, 0.48, film, 3),
        g.slot(2.56, 0.48, 0.9, 0.46, film, -2),
        g.slot(3.56, 0.04, 0.9, 0.48, film, 3),
        g.slot(4.48, 0.44, 0.48, 0.52, card, 3),
      ],
      decorations: [
        numeral('3', 1.08, 0.02),
        numeral('2', 2.06, 0.56),
        note("where's\nmy glass?", 2.24, 0.62, 0.3, 3),
        numeral('1', 3.06, 0.02),
        note('find your\nperson', 3.04, 0.32, 0.48, -3),
        g.text('headline', "2027,\nWE'RE READY", 0.07, 0.04, 0.86, { fontSize: 170, color: gold, align: 'left', lineHeight: 0.95, shadow: { color: '#EA3546', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'SWIPE →', 0.68, 0.89, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#0A0A0A', pill: { color: gold, padding: 14 } }),
        g.text('headline', 'HAPPY\nNEW\nYEAR', 4.5, 0.05, 0.46, { fontSize: 160, color: gold, align: 'left', lineHeight: 0.92, shadow: { color: orange, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.sticker('fl-1f942', 4.32, 0.82, 0.16, -10),
        g.sticker('retro-disco-ball', 2.6, 0.04, 0.2, 8),
        g.sticker('confetti', 1.68, 0.62, 0.2, 10),
        g.sticker('retro-sparkle-burst', 1.36, 0.3, 0.12, 0, gold),
        g.sticker('retro-sparkle-burst', 3.62, 0.62, 0.12, 0, orange),
      ],
    }
  }),
)

const resolutions = idea(
  ['new-year/660.jpg', 'new-year/175.jpg', 'friends/390.jpg', 'new-year/828.jpg', 'friends/695.jpg'],
  designed({ id: 'new-year-resolutions', name: 'Resolutions', tags: ['new-year', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const MATTE = { filter: 'matte' as const }
    const ink = '#111111'
    const blue = '#0047AB'
    const signal = '#FF5A36'
    const photo = { shadow: SOFT_SHADOW, ...MATTE }
    return {
      background: solid('#F2F0EB'),
      slots: [
        g.slot(0.07, 0.31, 0.82, 0.62, photo),
        g.slot(0.92, 0.06, 0.72, 0.46, photo),
        g.slot(1.74, 0.6, 0.9, 0.36, photo),
        g.slot(1.7, 0.06, 0.96, 0.46, photo),
        g.slot(2.72, 0.06, 0.96, 0.46, photo),
      ],
      underlay: [g.shape('rect', 0, 0.56, 4, 0.004, blue)],
      decorations: [
        g.text('date', 'NEW YEAR, SAME ME,\nBETTER LIGHTING', 0.07, 0.05, 0.86, { fontSize: 130, color: ink, letterSpacing: 1, lineHeight: 0.88, align: 'left' }),
        g.text('headline', 'notes for 2027', 0.07, 0.225, 0.6, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontSize: 56, color: blue, align: 'left', shadow: null }),
        g.text('caption', 'SWIPE FOR THE LIST →', 0.07, 0.945, 0.5, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: blue, letterSpacing: 4, align: 'left' }),
        g.text('caption', '01  Drink water. (coffee counts)\n02  Call mum. Actually listen.\n03  Say yes more.', 1.06, 0.62, 0.64, { fontFamily: 'Inter', fontSize: 32, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.7 }),
        g.text('headline', "Let's go.", 3.06, 0.6, 0.9, { fontFamily: 'Playfair Display', italic: true, uppercase: false, fontWeight: 700, fontSize: 190, color: signal, align: 'left', shadow: null }),
        g.text('caption', '04 — your turn. reply below.', 3.08, 0.8, 0.8, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: ink, align: 'left' }),
        g.sticker('scribbles-tick', 1.3, 0.8, 0.1, -8, blue),
        g.sticker('scribbles-underline', 0.07, 0.172, 0.3, 0, signal),
        g.sticker('scribbles-tick', 2.72, 0.62, 0.12, 6, blue),
      ],
    }
  }),
)

const midnightGlitter = idea(
  ['new-year/660.jpg', 'party/407.jpg', 'new-year/959.jpg', 'party/56.jpg', 'new-year/828.jpg', 'party/395.jpg', 'party/223.jpg', 'new-year/1079.jpg'],
  designed({ id: 'new-year-midnight-glitter', name: 'Midnight glitter', tags: ['new-year', 'scrapbook'], slots: 8, slides: 5 }, (g) => {
    const VIVID = { filter: 'vivid' as const }
    const gold = '#FFD700'
    const pink = '#FF4FA0'
    const aub = '#1B1035'
    const pol = { ...POLAROID, ...VIVID }
    return {
      background: texture('mesh', [aub, pink, aub, '#4CC9F0'], 8),
      slots: [
        g.slot(0.07, 0.3, 0.84, 0.62, pol, 3),
        g.slot(0.94, 0.05, 0.7, 0.42, { ...torn(4), ...VIVID }, -6),
        g.slot(1.12, 0.5, 0.8, 0.44, pol, 4),
        g.slot(1.72, 0.06, 0.8, 0.4, { ...torn(13), ...VIVID }, 4),
        g.slot(2.56, 0.5, 0.84, 0.44, pol, -4),
        g.slot(3.3, 0.06, 0.84, 0.42, pol, 6),
        g.slot(3.6, 0.52, 0.8, 0.42, { ...torn(21), ...VIVID }, 5),
        g.slot(4.48, 0.4, 0.46, 0.52, pol, -4),
      ],
      underlay: [
        rotate(g.shape('rect', 2.0, 0.5, 0.5, 0.13, pink, 0, { cornerRadius: 16 }), -5),
        rotate(g.shape('rect', 2.04, 0.515, 0.42, 0.1, 'none', 0, { stroke: { color: '#ffffff', width: 3 }, cornerRadius: 10 }), -5),
      ],
      decorations: [
        rotate(g.text('handwritten', 'Hello\n2027!', 0.06, 0.02, 0.84, { fontFamily: 'Pacifico', fontSize: 130, color: gold, lineHeight: 1.05, stroke: { color: '#ffffff', width: 3 }, shadow: { color: 'rgba(27,16,53,0.6)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.sticker('party-hat', 0.72, 0.18, 0.18, 18),
        g.text('caption', 'swipe →', 0.7, 0.9, 0.2, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: aub, pill: { color: gold, padding: 14 } }),
        g.sticker('washi-gold-foil', 1.14, -0.02, 0.18, -10),
        rotate(g.text('caption', 'ADMIT ONE · 31.12', 2.0, 0.542, 0.5, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: '#ffffff' }), -5),
        g.text('handwritten', 'glitter everywhere.\nstill.', 2.04, 0.72, 0.5, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: '#ffffff', align: 'left' }),
        g.sticker('bubbles-pastel-thought', 2.54, 0.04, 0.42, -4),
        g.text('caption', 'resolution #1:\nsleep', 2.6, 0.13, 0.3, { fontFamily: 'Poppins', fontSize: 32, fontWeight: 700, color: aub }),
        g.sticker('washi-gold-dots', 3.62, -0.02, 0.18, -6),
        rotate(g.text('handwritten', 'cheers\nto us', 4.18, 0.06, 0.78, { fontFamily: 'Pacifico', fontSize: 120, color: gold, lineHeight: 1.05, stroke: { color: '#ffffff', width: 3 }, shadow: { color: 'rgba(27,16,53,0.6)', blur: 0, offsetX: 6, offsetY: 6 } }), -4),
        g.sticker('fl-1f942', 4.76, 0.8, 0.17, 10),
        g.sticker('retro-y2k-star', 1.94, 0.82, 0.12, 12),
      ],
    }
  }),
)

const neonMidnight = idea(
  ['new-year/274.jpg', 'concert/117.jpg', 'party/395.jpg', 'new-year/249.jpg', 'new-year/579.jpg', 'party/223.jpg'],
  designed({ id: 'new-year-neon-midnight', name: 'Neon midnight', tags: ['new-year', 'neon'], slots: 6, slides: 4 }, (g) => {
    const COOL = { filter: 'cool' as const }
    const pink = '#FF2BD6'
    const cyan = '#00F0FF'
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const tube = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 30, offsetY: 0 }, ...COOL })
    return {
      background: sky('brushed_concrete', 0.82, 0),
      slots: [
        g.slot(0.07, 0.32, 0.84, 0.6, tube(cyan)),
        g.slot(0.94, 0.06, 0.7, 0.42, tube(pink)),
        g.slot(1.42, 0.54, 0.9, 0.4, tube(pink)),
        g.slot(1.72, 0.06, 0.74, 0.42, tube(cyan)),
        g.slot(2.4, 0.5, 0.92, 0.44, tube(cyan)),
        g.slot(3.42, 0.34, 0.52, 0.6, tube(pink)),
      ],
      decorations: [
        g.text('handwritten', 'open\nall night', 0.08, 0.03, 0.84, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 160, color: '#FFD6F6', align: 'left', lineHeight: 0.95, shadow: glow(pink) }),
        g.text('caption', 'SWIPE →', 0.7, 0.9, 0.22, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#07021A', letterSpacing: 3, pill: { color: cyan, padding: 12 } }),
        g.text('caption', 'DANCE FLOOR\nCLAIMED', 1.04, 0.58, 0.36, { fontFamily: 'Montserrat', fontSize: 42, fontWeight: 700, color: '#D9FDFF', align: 'left', lineHeight: 1.05, shadow: glow(cyan) }),
        g.text('date', '2027', 2.5, 0.04, 0.56, { fontSize: 240, color: 'rgba(0,0,0,0)', letterSpacing: 6, align: 'left', stroke: { color: cyan, width: 5 }, shadow: glow(cyan) }),
        g.text('handwritten', 'kiss at 12,\nkebab at 3', 2.52, 0.3, 0.46, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 52, color: '#FFD6F6', align: 'left', shadow: glow(pink) }),
        g.text('handwritten', 'last call,\nfirst light', 3.08, 0.05, 0.86, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 110, color: '#FFD6F6', align: 'right', lineHeight: 1.0, shadow: glow(pink) }),
        g.sticker('ph-martini', 0.78, 0.18, 0.12, -10, pink),
        g.sticker('ph-disco-ball', 1.12, 0.76, 0.14, 8, cyan),
        g.sticker('ph-moon-stars', 3.12, 0.32, 0.14, 0, cyan),
      ],
    }
  }),
)

const y2k27 = idea(
  ['new-year/660.jpg', 'party/407.jpg', 'friends/390.jpg', 'new-year/959.jpg', 'party/395.jpg', 'new-year/274.jpg', 'new-year/828.jpg', 'new-year/1079.jpg'],
  designed({ id: 'new-year-y2k27', name: 'Y2K27', tags: ['new-year', 'y2k'], slots: 8, slides: 6 }, (g) => {
    const FILM_LOOK = { filter: 'film' as const }
    const indigo = '#3A2BD9'
    const hot = '#FF4FD8'
    const cam = { ...round(30), frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...FILM_LOOK }
    const chrome = { color: '#ffffff', stroke: { color: indigo, width: 8 }, shadow: { color: hot, blur: 0, offsetX: 10, offsetY: 10 } }
    return {
      background: gradient(0, [0, '#C8B6FF'], [0.2, '#B8F2FF'], [0.4, '#FFC6F0'], [0.6, '#E6E9F0'], [0.8, '#B8F2FF'], [1, '#C8B6FF']),
      slots: [
        g.slot(0.07, 0.31, 0.84, 0.62, cam, -2),
        g.slot(0.94, 0.06, 0.72, 0.44, cam, 4),
        g.slot(1.5, 0.52, 0.9, 0.42, cam, -3),
        g.slot(1.78, 0.06, 0.84, 0.42, cam, 3),
        g.slot(2.74, 0.06, 0.9, 0.42, cam, -3),
        g.slot(3.5, 0.52, 0.9, 0.42, cam, 3),
        g.slot(4.3, 0.06, 0.9, 0.44, cam, -4),
        g.slot(5.2, 0.44, 0.74, 0.5, cam, 3),
      ],
      decorations: [
        g.text('headline', 'Y2K 27', 0.07, 0.03, 0.86, { fontSize: 290, align: 'left', lineHeight: 0.85, ...chrome }),
        g.text('handwritten', 'new year, new firmware', 0.07, 0.225, 0.86, { fontFamily: 'Pacifico', fontSize: 44, color: indigo, align: 'left' }),
        g.text('caption', '▶▶ SWIPE', 0.7, 0.9, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: indigo, padding: 12 } }),
        g.sticker('bubbles-chat', 1.04, 0.56, 0.38, 0, '#ffffff'),
        g.text('caption', 'who took\nmy glitter??', 1.07, 0.625, 0.32, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: indigo }),
        g.text('caption', 'battery: 2%\nvibes: 100%', 2.62, 0.64, 0.6, { fontFamily: 'Space Mono', fontSize: 40, fontWeight: 700, color: indigo, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'SEE YOU\nIN THE\nFUTURE', 5.28, 0.04, 0.68, { fontSize: 140, align: 'left', lineHeight: 0.92, ...chrome }),
        g.sticker('retro-chrome-sparkle', 0.8, 0.2, 0.16, 10),
        g.sticker('retro-y2k-star', 3.76, 0.18, 0.14, -8),
        g.sticker('retro-chrome-sparkle', 4.5, 0.6, 0.24, -6),
        g.sticker('retro-orb', 4.88, 0.76, 0.18, 0),
      ],
    }
  }),
)

const boardingPass = idea(
  ['new-year/660.jpg', 'friends/390.jpg', 'new-year/828.jpg', 'new-year/959.jpg'],
  designed({ id: 'new-year-boarding-pass', name: 'Boarding pass', tags: ['new-year', 'ticket'], slots: 4, slides: 3 }, (g) => {
    const WARM = { filter: 'warm' as const }
    const navy = '#0B1B3F'
    const orange = '#FF6B35'
    const grey = '#6B6B6B'
    const pol = { ...POLAROID, ...WARM }
    const ticket = { x: 0.7, y: 0.6, w: 2.24, h: 0.34 }
    return {
      background: sky('qwantani_night_puresky', 0, 0),
      slots: [
        g.slot(0.07, 0.18, 0.8, 0.74, pol, -3),
        g.slot(0.96, 0.05, 0.82, 0.5, pol, -3),
        g.slot(1.84, 0.06, 0.6, 0.48, pol, 4),
        g.slot(2.5, 0.05, 0.44, 0.5, pol, -3),
      ],
      underlay: [
        g.shape('rect', ticket.x, ticket.y, ticket.w, ticket.h, '#FFF8EC', 0, { cornerRadius: 36 }),
        g.shape('rect', 0.98, 0.772, 1.12, 0.004, orange),
        ...Array.from({ length: 9 }, (_, i) => g.shape('rect', 2.2, 0.62 + i * 0.034, 0.004, 0.018, grey)),
        ...Array.from({ length: 26 }, (_, i) => g.shape('rect', 2.3 + i * 0.022, 0.81, i % 3 ? 0.006 : 0.012, 0.08, navy)),
      ],
      decorations: [
        g.text('date', 'NOW BOARDING', 0.08, 0.04, 0.86, { fontSize: 150, color: '#ffffff', letterSpacing: 2, lineHeight: 0.9, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.68, 0.89, 0.2, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: orange, padding: 12 } }),
        g.text('date', '2026', 0.98, 0.625, 0.3, { fontSize: 170, color: navy, letterSpacing: 2, align: 'left', lineHeight: 0.9 }),
        g.sticker('ph-airplane-in-flight', 1.28, 0.63, 0.14, 0, orange),
        g.text('date', '2027', 1.46, 0.625, 0.3, { fontSize: 170, color: orange, letterSpacing: 2, align: 'left', lineHeight: 0.9 }),
        g.text('caption', 'PASSENGER: ALEX + CREW  ·  SEAT: DANCE FLOOR\nDEPARTS 23:59  ·  ARRIVES 00:00  ·  GATE: MIDNIGHT', 0.98, 0.8, 1.16, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: navy, letterSpacing: 2, align: 'left', lineHeight: 1.6 }),
        g.text('date', 'NO RETURN\nTO 2026', 2.3, 0.63, 0.6, { fontSize: 78, color: navy, letterSpacing: 3, lineHeight: 0.95, align: 'left' }),
        g.sticker('fl-1f942', 2.78, 0.44, 0.14, 8),
        g.sticker('twinkle', 0.9, 0.4, 0.06, 0, '#ffffff'),
        g.sticker('twinkle', 1.78, 0.56, 0.05, 0, '#ffffff'),
      ],
    }
  }),
)

const boogie = idea(
  ['new-year/660.jpg', 'new-year/1079.jpg', 'party/395.jpg', 'new-year/959.jpg', 'concert/117.jpg', 'new-year/828.jpg'],
  designed({ id: 'new-year-boogie', name: 'Boogie into 27', tags: ['new-year', 'retro'], slots: 6, slides: 4 }, (g) => {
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
        g.slot(0.07, 0.32, 0.84, 0.62, { ...ARCH, shadow: snap.shadow, ...VINTAGE }),
        g.square(0.86, 0.04, 0.56, { ...ELLIPSE, shadow: snap.shadow, ...VINTAGE }),
        g.slot(1.08, 0.54, 0.84, 0.4, snap, -4),
        g.slot(1.54, 0.06, 0.86, 0.44, snap, 3),
        g.slot(2.46, 0.5, 0.8, 0.44, snap, -3),
        g.square(3.36, 0.3, 0.6, { ...ELLIPSE, shadow: snap.shadow, ...VINTAGE }),
      ],
      decorations: [
        g.text('headline', "BOOGIE\nINTO '27", 0.07, 0.04, 0.8, { fontFamily: 'Abril Fatface', fontSize: 140, color: butter, align: 'left', lineHeight: 0.95, shadow: { color: magenta, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('caption', 'NYE AT THE ROLLER RINK', 0.07, 0.265, 0.7, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: tang, letterSpacing: 4, align: 'left' }),
        g.text('caption', 'groove on →', 0.62, 0.9, 0.28, { fontFamily: 'Poppins', fontSize: 28, fontWeight: 700, color: butter, pill: { color: magenta, padding: 14 } }),
        g.text('handwritten', 'roller skates\nmandatory', 2.46, 0.07, 0.54, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 64, color: butter, align: 'left' }),
        g.text('headline', "STAYIN'\nUP LATE", 3.08, 0.04, 0.88, { fontFamily: 'Abril Fatface', fontSize: 130, color: butter, align: 'left', lineHeight: 0.95, shadow: { color: magenta, blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('handwritten', 'slow dance at 12:01', 3.32, 0.84, 0.64, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 58, color: butter, align: 'right' }),
        g.sticker('retro-disco-ball', 1.38, 0.0, 0.17, -6),
        g.sticker('retro-sparkle-burst', 0.8, 0.5, 0.12, 0, butter),
        g.sticker('retro-lava-lamp', 2.84, 0.24, 0.2, 6),
        g.sticker('retro-vinyl', 1.98, 0.6, 0.22, -10),
      ],
    }
  }),
)

const newEra = idea(
  ['new-year/660.jpg', 'friends/390.jpg', 'new-year/175.jpg', 'new-year/828.jpg', 'new-year/274.jpg', 'party/395.jpg', 'new-year/959.jpg'],
  designed({ id: 'new-year-new-era', name: 'New era', tags: ['new-year', 'big type'], slots: 7, slides: 5 }, (g) => {
    const BW = { filter: 'bw' as const }
    const ink = '#0D0D0D'
    const lime = '#C6FF00'
    const photo = { shadow: SOFT_SHADOW, ...BW }
    return {
      background: texture('concrete', ['#ECEBE7', '#D9D8D3', '#9E9C96'], 4),
      slots: [
        g.slot(0.06, 0.25, 0.86, 0.69, photo),
        g.slot(0.98, 0.54, 0.82, 0.4, photo),
        g.slot(1.86, 0.54, 0.56, 0.4, photo),
        g.slot(2.28, 0.04, 0.84, 0.38, photo),
        g.slot(3.18, 0.08, 0.76, 0.4, photo),
        g.slot(3.26, 0.52, 0.86, 0.42, photo),
        g.slot(4.18, 0.5, 0.76, 0.44, photo),
      ],
      underlay: [
        g.shape('rect', 0.86, 0, 0.5, 1, lime),
        g.shape('rect', 3.7, 0, 0.55, 1, lime),
        g.text('headline', 'NEW', 1.38, 0.02, 0.95, { fontSize: 600, color: 'rgba(0,0,0,0)', align: 'left', lineHeight: 0.85, shadow: null, stroke: { color: ink, width: 8 } }),
        g.text('headline', 'ERA', 2.46, 0.44, 0.95, { fontSize: 600, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
      ],
      decorations: [
        g.text('headline', 'NEW YEAR', 0.06, 0.02, 0.9, { fontSize: 250, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
        g.text('caption', 'SWIPE →', 0.72, 0.91, 0.22, { fontFamily: 'Inter', fontSize: 24, fontWeight: 700, color: lime, letterSpacing: 3, pill: { color: ink, padding: 12 } }),
        g.text('headline', 'WHO\nDIS?', 4.3, 0.04, 0.66, { fontSize: 250, color: ink, align: 'left', lineHeight: 0.85, shadow: null }),
        g.text('caption', 'NEW YEAR. NEW NUMBER.', 4.3, 0.4, 0.64, { fontFamily: 'Inter', fontSize: 22, fontWeight: 700, color: ink, letterSpacing: 5, align: 'left' }),
        g.sticker('scribbles-asterisk', 2.12, 0.4, 0.12, 10, ink),
        g.sticker('scribbles-look-here', 0.8, 0.19, 0.14, -8, ink),
        g.sticker('scribbles-asterisk', 4.82, 0.1, 0.1, -10, ink),
      ],
    }
  }),
)

const champagneProblems = idea(
  ['new-year/660.jpg', 'new-year/828.jpg', 'friends/390.jpg', 'new-year/959.jpg', 'party/223.jpg', 'new-year/1079.jpg', 'new-year/249.jpg', 'friends/695.jpg', 'new-year/799.jpg', 'party/407.jpg'],
  designed({ id: 'new-year-champagne-problems', name: 'Champagne problems', tags: ['new-year', 'pastel'], slots: 10, slides: 7 }, (g) => {
    const FADE = { filter: 'fade' as const }
    const espresso = '#4B2E19'
    const rose = '#C2416B'
    const blush = '#F9D7D2'
    const soft = { ...round(32), frame: 'keyline' as const, borderColor: '#FFF9F2', shadow: SOFT_SHADOW, ...FADE }
    const bubble = (x: number, y: number, d: number) => g.shape('ellipse', x, y, d * 1.6, (d * 1.6 * 1080) / 1350, 'rgba(255,255,255,0.35)', 0, { stroke: { color: '#C9A15A', width: 3 } })
    const fizz: [number, number, number][] = [
      [2.12, 0.76, 0.04], [2.3, 0.84, 0.03], [2.44, 0.74, 0.02], [4.34, 0.6, 0.05], [4.56, 0.72, 0.03], [4.4, 0.84, 0.035], [4.8, 0.58, 0.025], [5.4, 0.36, 0.03], [5.62, 0.4, 0.02],
    ]
    return {
      background: texture('watercolor', ['#FFF9F2', '#F9D7D2', '#F3E3C3', '#FBE3EC'], 14),
      slots: [
        g.slot(0.08, 0.32, 0.84, 0.62, { ...ARCH, shadow: SOFT_SHADOW, ...FADE }),
        g.slot(0.94, 0.05, 0.74, 0.44, soft, 4),
        g.slot(1.1, 0.52, 0.84, 0.42, soft, -3),
        g.slot(1.76, 0.06, 0.84, 0.44, soft, 3),
        g.square(2.62, 0.44, 0.66, { ...ELLIPSE, shadow: SOFT_SHADOW, ...FADE }),
        g.slot(2.7, 0.05, 0.84, 0.36, soft, -3),
        g.slot(3.4, 0.5, 0.86, 0.44, soft, 3),
        g.slot(4.4, 0.06, 0.86, 0.44, soft, -4),
        g.slot(5.24, 0.5, 0.9, 0.44, soft, 3),
        g.slot(6.22, 0.48, 0.72, 0.46, soft, -3),
      ],
      underlay: [circle(g, 2.5, 0.36, 0.9, 'rgba(255,255,255,0.4)'), circle(g, 6.0, 0.34, 0.9, 'rgba(255,255,255,0.4)')],
      decorations: [
        ...fizz.map(([x, y, d]) => bubble(x, y, d)),
        g.text('headline', 'Champagne\nProblems', 0.07, 0.04, 0.86, { fontFamily: 'DM Serif Display', uppercase: false, fontSize: 140, color: espresso, align: 'left', lineHeight: 0.98, shadow: null }),
        g.text('caption', 'swipe for bubbles →', 0.54, 0.9, 0.4, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: blush, pill: { color: espresso, padding: 14 } }),
        g.text('handwritten', 'pop, fizz, repeat', 2.02, 0.6, 0.58, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 62, color: rose, align: 'left' }),
        g.text('handwritten', 'midnight kiss or\nmidnight snack?', 3.6, 0.1, 0.4, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 56, color: rose, align: 'left' }),
        g.text('handwritten', 'the after party\n(it was tea)', 5.34, 0.1, 0.6, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: 60, color: rose, align: 'left' }),
        g.text('headline', 'Cheers,\ndarling.', 6.2, 0.06, 0.76, { fontFamily: 'DM Serif Display', uppercase: false, fontSize: 140, color: espresso, align: 'left', lineHeight: 0.98, shadow: null }),
        g.sticker('fl-1f942', 6.7, 0.78, 0.2, -8),
        g.sticker('fl-1f37e', 4.6, 0.62, 0.18, 14),
        g.sticker('sparkle', 0.86, 0.26, 0.07, 0, '#C9A15A'),
        g.sticker('sparkle', 6.06, 0.4, 0.07, 0, '#C9A15A'),
        g.sticker('hearts-trio', 3.28, 0.4, 0.1, 8, rose),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [countdown, resolutions, midnightGlitter, neonMidnight, y2k27, boardingPass, boogie, newEra, champagneProblems]
