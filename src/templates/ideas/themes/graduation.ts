import { readingOrder } from '../../../model/geometry'
import { blob, designed, gradient, sky, solid, texture, ARCH, DEEP_SHADOW, ELLIPSE, HEART, POLAROID, SOFT_SHADOW, type DesignedTemplate } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (bySlot: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'graduation', samples: order.map((o) => bySlot[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })

const capToss = idea(
  ['friends/390.jpg', 'graduation/193.jpg', 'year-recap/1035.jpg', 'photo-dump/823.jpg', 'friends/596.jpg', 'graduation/819.jpg', 'hiking/685.jpg'],
  designed({ id: 'graduation-cap-toss', name: 'Cap toss', tags: ['graduation', 'bold'], slots: 7, slides: 5 }, (g) => {
    const vivid = { filter: 'vivid' as const }
    const navy = '#0D1B5E'
    const gold = '#FFC300'
    const white = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
    const stamp = { frame: 'stamp' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
    return {
      background: gradient(90, [0, '#13247A'], [1, '#0A1548']),
      slots: [
        g.slot(0.18, 0.47, 0.6, 0.46, white, -3),
        g.slot(0.84, 0.08, 0.6, 0.4, white, 4),
        g.slot(1.76, 0.52, 0.8, 0.42, white),
        g.slot(2.2, 0.1, 0.34, 0.36, stamp, -5),
        g.slot(2.58, 0.13, 0.34, 0.36, stamp, 4),
        g.slot(2.86, 0.46, 0.58, 0.4, white, -2),
        g.slot(3.64, 0.5, 0.62, 0.4, white, 2),
      ],
      underlay: [rotate(g.shape('rect', -0.2, 0.74, 5.4, 0.14, gold), -2)],
      decorations: [
        g.text('date', 'CLASS OF', 0.07, 0.04, 0.86, { fontSize: 120, color: '#ffffff', align: 'left', letterSpacing: 6 }),
        g.text('date', '2026', 0.05, 0.11, 0.9, { fontSize: 440, color: gold, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: { color: '#E63946', blur: 0, offsetX: 10, offsetY: 10 } }),
        g.sticker('arrow-right', 0.84, 0.9, 0.12, -4, gold),
        g.text('date', '4 YEARS.\n1 DEGREE.', 1.5, 0.08, 0.48, { fontSize: 120, color: '#ffffff', align: 'left', lineHeight: 0.95 }),
        rotate(g.text('handwritten', 'we survived 47 finals', 1.06, 0.815, 0.66, { fontFamily: 'Permanent Marker', fontSize: 50, color: navy, align: 'left' }), -2),
        g.text('caption', 'TRADING CARDS · ROOKIES 2022', 2.18, 0.5, 0.6, { fontFamily: 'Montserrat', fontSize: 20, fontWeight: 700, color: '#A8DADC', letterSpacing: 4, align: 'left' }),
        g.text('date', "DEAN'S LIST\nOF VIBES", 3.5, 0.08, 0.46, { fontSize: 104, color: gold, align: 'left', lineHeight: 0.95 }),
        g.sticker('labels-rosette', 3.5, 0.26, 0.18, -8),
        g.text('date', "WHAT'S NEXT?\nEVERYTHING.", 4.08, 0.07, 0.86, { fontSize: 136, color: '#ffffff', align: 'right', lineHeight: 0.95 }),
        g.text('caption', 'SOFIA REYES · BA HISTORY', 4.38, 0.29, 0.56, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: gold, letterSpacing: 4, align: 'right' }),
        g.sticker('ph-graduation-cap', 4.46, 0.34, 0.36, -14, gold),
        g.sticker('fl-1f393', 1.62, 0.34, 0.16, 10),
        g.sticker('confetti', 1.2, 0.5, 0.18, 0),
        g.sticker('confetti', 4.3, 0.74, 0.2, 20),
        g.sticker('sparkle', 0.9, 0.52, 0.06, 0, gold),
        g.sticker('sparkle', 3.2, 0.3, 0.07, 0, gold),
      ],
    }
  }),
)

const thesis = idea(
  ['photo-dump/42.jpg', 'friends/390.jpg', 'friends/596.jpg', 'photo-dump/431.jpg', 'graduation/193.jpg'],
  designed({ id: 'graduation-the-thesis', name: 'The thesis', tags: ['graduation', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const matte = { filter: 'matte' as const }
    const ink = '#151515'
    const ox = '#7A1F2B'
    const line = { frame: 'line' as const, borderColor: ink, ...matte }
    const mono = (text: string, x: number, y: number, w: number, extra = {}) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 22, color: ink, align: 'left', lineHeight: 1.4, ...extra })
    const serif = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: size, color: ink, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null })
    const lora = (text: string, x: number, y: number, w: number, size = 34) => g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontSize: size, color: '#3E5C76', align: 'left', lineHeight: 1.3 })
    const grid = Array.from({ length: 19 }, (_, i) => g.shape('line', 0, 0.05 * (i + 1), 4, 0.004, 'none', 0, { stroke: { color: 'rgba(62,92,118,0.13)', width: 2 } }))
    return {
      background: texture('paper', ['#F7F5F0', '#ECE7DC'], 17),
      slots: [
        g.slot(0.46, 0.5, 0.7, 0.37, line),
        g.slot(1.56, 0.4, 1.08, 0.5, { ...line, filter: 'bw' }),
        g.slot(2.72, 0.06, 0.5, 0.34, line),
        g.square(2.72, 0.55, 0.22, line),
        g.slot(3.42, 0.08, 0.5, 0.34, line),
      ],
      underlay: grid,
      decorations: [
        serif('On Finishing:\nA Study', 0.08, 0.08, 0.86, 128),
        lora('by Maya Chen, BSc Psychology, 2026', 0.08, 0.3, 0.86, 32),
        mono('ABSTRACT\n4 years.\n1,200 coffees.\n1 degree.', 0.08, 0.5, 0.36, { fontSize: 26 }),
        mono('Fig. 1 — Pre-exam optimism', 0.46, 0.895, 0.6, { fontSize: 20 }),
        g.text('caption', 'SEE FIG. 2 →', 0.08, 0.9, 0.3, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#F7F5F0', pill: { color: ox, padding: 12 } }),
        serif('1. Methods', 1.08, 0.08, 0.84, 84),
        lora('Attend lectures (mostly).\nPanic. Repeat.¹', 1.08, 0.18, 0.84),
        mono('¹ Results may vary.', 1.2, 0.93, 0.36, { fontSize: 18 }),
        mono('Fig. 2 — The moment', 1.56, 0.915, 0.6, { fontSize: 20 }),
        serif('2. Results', 2.08, 0.08, 0.6, 72),
        lora('Mixed.\nMostly\ncaffeine.', 2.08, 0.17, 0.5, 32),
        mono('Fig. 3 — The people\nwho got me here', 2.72, 0.415, 0.5, { fontSize: 18 }),
        mono('Fig. 4 — Fuel', 2.72, 0.75, 0.3, { fontSize: 18 }),
        mono('Fig. 5 — Home, 2022–26', 3.42, 0.44, 0.5, { fontSize: 18 }),
        serif('Conclusion:\nWe did it.', 3.08, 0.54, 0.86, 136),
        g.sticker('scribbles-circle', 3.24, 0.59, 0.26, -6, ox),
        rotate(g.shape('rect', 3.46, 0.84, 0.4, 0.075, 'none', 0, { stroke: { color: ox, width: 5 }, cornerRadius: 6 }), -6),
        rotate(g.text('caption', 'APPROVED', 3.46, 0.852, 0.4, { fontFamily: 'Space Mono', fontSize: 38, fontWeight: 700, color: ox, letterSpacing: 6 }), -6),
        g.sticker('ph-books', 2.44, 0.2, 0.12, -8, ox),
        g.sticker('scribbles-underline', 0.08, 0.17, 0.3, 0, ox),
      ],
    }
  }),
)

const yearbook = idea(
  ['friends/390.jpg', 'friends/596.jpg', 'photo-dump/823.jpg', 'summer/64.jpg', 'friends/469.jpg', 'photo-dump/103.jpg', 'year-recap/590.jpg', 'graduation/819.jpg', 'friends/695.jpg', 'party/407.jpg'],
  designed({ id: 'graduation-yearbook-signatures', name: 'Yearbook signatures', tags: ['graduation', 'scrapbook'], slots: 10, slides: 5 }, (g) => {
    const film = { filter: 'film' as const }
    const pol = { ...POLAROID, ...film }
    const biro = '#3A86FF'
    const pink = '#FF006E'
    const ink = '#22223B'
    const sign = (text: string, x: number, y: number, w: number, rot: number, color = biro, size = 50) => rotate(g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontSize: size, fontWeight: 700, color, align: 'left', lineHeight: 1.0 }), rot)
    const marker = (text: string, x: number, y: number, w: number, size: number, color = biro) => rotate(g.text('headline', text, x, y, w, { fontFamily: 'Permanent Marker', fontSize: size, color, align: 'left', lineHeight: 1.0, shadow: null }), -3)
    return {
      background: texture('plaster', ['#FFFDF5', '#F2ECDA'], 9),
      slots: [
        g.slot(0.16, 0.44, 0.6, 0.46, pol, 4),
        g.slot(0.8, 0.07, 0.42, 0.33, pol, -6),
        g.slot(1.42, 0.1, 0.36, 0.3, pol, 3),
        g.square(1.3, 0.54, 0.36, { ...HEART, shadow: SOFT_SHADOW, ...film }),
        g.slot(1.86, 0.08, 0.42, 0.34, pol, 5),
        g.slot(2.32, 0.5, 0.38, 0.34, { ...blob(8), ...film }),
        g.slot(2.3, 0.08, 0.4, 0.3, pol, -4),
        g.slot(2.8, 0.52, 0.42, 0.36, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }, -4),
        g.slot(3.32, 0.08, 0.44, 0.34, pol, 3),
        g.slot(3.78, 0.5, 0.46, 0.36, pol, -5),
      ],
      underlay: [
        rotate(g.sticker('scraps-notebook-lined', 4.32, 0.46, 0.56), -4),
        rotate(g.sticker('scraps-notebook-grid', 1.02, 0.6, 0.34), 6),
      ],
      decorations: [
        rotate(g.shape('rect', 0.06, 0.175, 0.44, 0.09, 'rgba(255,190,11,0.85)'), -3),
        marker("WE'RE", 0.08, 0.05, 0.84, 128),
        marker('OUTTA', 0.08, 0.165, 0.84, 128),
        marker('HERE!', 0.08, 0.28, 0.84, 128, pink),
        g.text('caption', 'SWIPE & SIGN →', 0.58, 0.935, 0.36, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: biro, padding: 12 } }),
        g.tape(1.0, 0.08, -10),
        g.tape(1.6, 0.1, 6),
        g.tape(2.07, 0.085, -4),
        sign('stay cool,\nnever change\n— Jess', 1.08, 0.66, 0.3, -6, '#8338EC', 40),
        sign('remember the\nlibrary at 3am??', 1.3, 0.43, 0.5, -4),
        g.sticker('scraps-sticky-pink', 1.76, 0.6, 0.38, 6),
        rotate(g.text('handwritten', 'ur the reason\nI passed stats\n— Kai', 1.8, 0.655, 0.32, { fontFamily: 'Caveat', fontSize: 42, fontWeight: 700, color: ink, lineHeight: 1.0 }), 6),
        marker('HAGS!!', 2.72, 0.14, 0.28, 74, pink),
        sign('(have a great\nsummer)', 2.74, 0.26, 0.26, -3, ink, 34),
        g.tape(2.5, 0.08, 5),
        g.tape(3.54, 0.08, -6),
        sign('you owe me $5\n— Dev', 3.3, 0.5, 0.42, -5, '#8338EC', 46),
        g.tape(4.0, 0.5, 8),
        marker('see you at\nthe reunion', 4.3, 0.1, 0.66, 88),
        g.text('caption', 'CLASS OF 2026', 4.32, 0.33, 0.5, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: ink, letterSpacing: 6, align: 'left' }),
        sign('— Ana xo', 4.46, 0.58, 0.4, -4, pink, 52),
        sign('— Theo :)', 4.5, 0.68, 0.4, -4, biro, 52),
        sign('call me!!!', 4.44, 0.78, 0.4, -4, '#8338EC', 52),
        g.sticker('retro-smiley', 4.76, 0.86, 0.14, 12),
        g.sticker('retro-y2k-star', 4.26, 0.84, 0.1, -10),
        g.sticker('scribbles-doodle-star', 2.62, 0.88, 0.1, 10, '#FFBE0B'),
        g.sticker('fl-1f393', 0.66, 0.36, 0.14, 12),
        g.sticker('scribbles-swirl', 3.1, 0.3, 0.1, 0, biro),
        g.sticker('scribbles-heart', 0.06, 0.84, 0.1, -10, pink),
      ],
    }
  }),
)

const reportCard = idea(
  ['friends/390.jpg', 'photo-dump/42.jpg', 'year-recap/1035.jpg', 'graduation/193.jpg', 'photo-dump/431.jpg'],
  designed({ id: 'graduation-report-card', name: 'Report card', tags: ['graduation', 'stationery'], slots: 5, slides: 3 }, (g) => {
    const warm = { filter: 'warm' as const }
    const card = { frame: 'card' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...warm }
    const ink = '#1D1D1F'
    const red = '#E5383B'
    const mono = (text: string, x: number, y: number, w: number, extra = {}) => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, color: ink, align: 'left', ...extra })
    const grade = (text: string, y: number) => rotate(g.text('handwritten', text, 1.04, y, 0.16, { fontFamily: 'Permanent Marker', fontSize: 50, color: red, align: 'left' }), -4)
    const rows: [string, string][] = [['NAPPING', 'A+'], ['DEADLINES', 'B-'], ['GROUP CHATS', 'A'], ['CAFFEINE', 'A*'], ['VIBES', 'A++']]
    return {
      background: gradient(0, [0, '#9BE8C2'], [0.55, '#D9F5A6'], [1, '#FFE27A']),
      slots: [
        g.slot(0.1, 0.44, 0.5, 0.48, card, -3),
        g.slot(1.36, 0.06, 0.44, 0.36, card, 4),
        g.slot(1.72, 0.52, 0.6, 0.4, card, -3),
        g.slot(2.4, 0.06, 0.52, 0.38, card, -2),
        g.slot(2.62, 0.72, 0.32, 0.24, card, 4),
      ],
      underlay: [g.shape('paper', 0.66, 0.26, 0.62, 0.7, '#FFFDF7')],
      decorations: [
        g.text('caption', 'FINAL\nGRADES', 0.07, 0.04, 0.86, { fontFamily: 'Space Mono', fontSize: 150, fontWeight: 700, color: ink, align: 'left', lineHeight: 0.95 }),
        g.text('handwritten', 'Jordan Ali · Class of 2026', 0.08, 0.27, 0.58, { fontFamily: 'Permanent Marker', fontSize: 36, color: red, align: 'left' }),
        mono('REPORT CARD\n2022 — 2026', 0.72, 0.3, 0.5, { fontSize: 24, fontWeight: 700, lineHeight: 1.3 }),
        mono('— — — — — — — — — —', 0.72, 0.37, 0.5, { fontSize: 22 }),
        ...rows.flatMap(([subject, mark], i) => [mono(subject, 0.72, 0.42 + i * 0.07, 0.34, { fontSize: 28, fontWeight: 700 }), grade(mark, 0.405 + i * 0.07)]),
        mono('— — — — — — — — — —', 0.72, 0.77, 0.5, { fontSize: 22 }),
        mono('TOTAL: 1 DEGREE', 0.72, 0.81, 0.5, { fontSize: 30, fontWeight: 700 }),
        mono('no refunds, no resits', 0.72, 0.87, 0.5, { fontSize: 20 }),
        g.sticker('labels-seal-starburst', 0.44, 0.36, 0.18, 8, red),
        g.text('handwritten', 'A+', 0.44, 0.405, 0.18, { fontFamily: 'Permanent Marker', fontSize: 70, color: '#ffffff' }),
        g.text('caption', 'SWIPE →', 0.1, 0.945, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 10 } }),
        rotate(g.text('handwritten', "teacher's note:\nshows promise.\ntalks in class.", 1.32, 0.5, 0.4, { fontFamily: 'Permanent Marker', fontSize: 40, color: red, align: 'left', lineHeight: 1.15 }), -3),
        g.text('caption', 'CLASS\nDISMISSED.', 2.06, 0.5, 0.88, { fontFamily: 'Space Mono', fontSize: 112, fontWeight: 700, color: ink, align: 'right', lineHeight: 0.95 }),
        g.sticker('scribbles-tick', 1.86, 0.36, 0.14, 0, '#1E9E5A'),
        g.sticker('fl-270f-fe0f', 1.3, 0.86, 0.12, 30),
        g.sticker('fl-1f393', 2.38, 0.78, 0.18, -10),
        g.sticker('scribbles-double-underline', 2.4, 0.62, 0.3, 0, red),
      ],
    }
  }),
)

const diplomaExe = idea(
  ['year-recap/1035.jpg', 'friends/390.jpg', 'photo-dump/823.jpg', 'graduation/193.jpg', 'year-recap/401.jpg', 'friends/596.jpg', 'year-recap/639.jpg'],
  designed({ id: 'graduation-diploma-exe', name: 'Diploma.exe', tags: ['graduation', 'y2k'], slots: 7, slides: 4 }, (g) => {
    const cool = { filter: 'cool' as const }
    const ink = '#1B1464'
    const pink = '#FF2BD6'
    const win = (x: number, y: number, w: number, h: number, title: string) => [
      g.shape('rect', x, y, w, h, '#ffffff', 0, { stroke: { color: ink, width: 5 }, cornerRadius: 12 }),
      g.shape('rect', x, y, w, 0.05, pink, 0, { stroke: { color: ink, width: 5 }, cornerRadius: 12 }),
      g.text('caption', title, x + 0.02, y + 0.008, w * 0.7, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'left' }),
      g.text('caption', '— ▢ ✕', x + w - 0.22, y + 0.008, 0.2, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'right' }),
    ]
    const inside = (x: number, y: number, w: number, h: number) => g.slot(x + 0.02, y + 0.065, w - 0.04, h - 0.08, cool)
    const chrome = { color: pink, blur: 0, offsetX: 7, offsetY: 7 }
    return {
      background: gradient(0, [0, '#C9D6FF'], [0.3, '#F5F7FA'], [0.62, '#E8CCFF'], [1, '#B8F3FF']),
      slots: [
        inside(0.08, 0.46, 0.64, 0.48),
        inside(0.8, 0.52, 0.52, 0.4),
        g.square(1.4, 0.54, 0.36, { ...ELLIPSE, shadow: SOFT_SHADOW, ...cool }),
        inside(1.8, 0.08, 0.6, 0.42),
        g.slot(2.5, 0.1, 0.42, 0.34, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...cool }, 4),
        inside(2.72, 0.56, 0.58, 0.38),
        g.slot(3.42, 0.52, 0.46, 0.4, { ...blob(12), ...cool }),
      ],
      underlay: [
        ...win(0.08, 0.46, 0.64, 0.48, 'grad_pic.jpg'),
        ...win(0.8, 0.52, 0.52, 0.4, 'squad.png'),
        ...win(1.8, 0.08, 0.6, 0.42, 'campus_final.jpg'),
        ...win(2.72, 0.56, 0.58, 0.38, 'last_day.mov'),
      ],
      decorations: [
        g.text('headline', 'LEVEL\nUNLOCKED', 0.07, 0.04, 0.86, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 124, color: ink, align: 'left', lineHeight: 0.98, shadow: chrome }),
        g.text('caption', '> downloading degree.exe', 0.08, 0.3, 0.84, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: ink, align: 'left' }),
        g.shape('rect', 0.08, 0.36, 0.84, 0.04, '#ffffff', 0, { stroke: { color: ink, width: 4 }, cornerRadius: 20 }),
        g.shape('rect', 0.09, 0.367, 0.82, 0.026, pink, 0, { cornerRadius: 14 }),
        g.text('caption', '100%', 0.08, 0.405, 0.84, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: ink, align: 'right' }),
        g.text('caption', 'SWIPE →', 0.8, 0.94, 0.18, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 10 } }),
        g.text('caption', 'ERROR 404:\nfree time\nnot found', 1.38, 0.1, 0.4, { fontFamily: 'Space Mono', fontSize: 40, fontWeight: 700, color: pink, align: 'left', lineHeight: 1.15 }),
        g.text('caption', 'retry? [Y/N]', 1.38, 0.255, 0.4, { fontFamily: 'Space Mono', fontSize: 24, color: ink, align: 'left' }),
        g.text('caption', '★ saved to\n/memories', 2.36, 0.5, 0.34, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.2 }),
        g.text('headline', 'BRB,\nADULTING', 3.07, 0.06, 0.88, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 122, color: ink, align: 'right', lineHeight: 0.98, shadow: chrome }),
        g.text('caption', 'shut down? never.', 3.58, 0.33, 0.36, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'right', pill: { color: pink, padding: 12 } }),
        g.sticker('retro-y2k-star', 0.72, 0.03, 0.16, 12),
        g.sticker('retro-chrome-sparkle', 1.22, 0.38, 0.16, 0),
        g.sticker('retro-orb-ring', 1.62, 0.8, 0.18, -8),
        g.sticker('retro-chrome-sparkle', 2.46, 0.72, 0.14, 0),
        g.sticker('retro-orb', 3.18, 0.4, 0.12, 0),
        g.sticker('ph-graduation-cap', 3.66, 0.4, 0.14, 12, pink),
        g.sticker('retro-y2k-star', 3.86, 0.82, 0.12, -12),
      ],
    }
  }),
)

const gradNight = idea(
  ['party/395.jpg', 'new-year/660.jpg', 'party/195.jpg', 'party/407.jpg', 'new-year/959.jpg', 'year-recap/590.jpg'],
  designed({ id: 'graduation-grad-night', name: 'Grad night', tags: ['graduation', 'neon'], slots: 6, slides: 4 }, (g) => {
    const lime = '#B6FF3B'
    const orange = '#FF7A1A'
    const cyan = '#22E4FF'
    const glowSlot = (color: string) => ({ cornerRadius: 40, shadow: { color, blur: 50, offsetY: 0 }, filter: 'vivid' as const })
    const glow = (color: string) => ({ color, blur: 26, offsetX: 0, offsetY: 0 })
    const tube = (text: string, x: number, y: number, w: number, size: number, color: string, align: 'left' | 'right' = 'left') => g.text('handwritten', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: 'rgba(0,0,0,0)', align, lineHeight: 1.05, stroke: { color, width: 6 }, shadow: glow(color) })
    return {
      background: gradient(0, [0, '#04141A'], [0.5, '#071F2B'], [1, '#120720']),
      slots: [
        g.slot(0.1, 0.5, 0.56, 0.42, glowSlot(cyan), -2),
        g.slot(0.74, 0.12, 0.52, 0.34, glowSlot(lime), 4),
        g.slot(1.36, 0.42, 0.42, 0.5, glowSlot(orange), -2),
        g.slot(1.86, 0.6, 0.5, 0.32, glowSlot(cyan), 3),
        g.slot(2.62, 0.1, 0.56, 0.38, glowSlot(lime), 3),
        g.slot(3.42, 0.56, 0.5, 0.36, glowSlot(orange), -3),
      ],
      decorations: [
        tube('grad\nnight', 0.06, 0.02, 0.86, 200, '#FF4FD8'),
        g.text('caption', "CLASS OF '26 · NO CURFEW", 0.08, 0.42, 0.66, { fontFamily: 'Oswald', fontSize: 30, fontWeight: 700, color: lime, align: 'left', letterSpacing: 5 }),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Oswald', fontSize: 26, fontWeight: 700, color: '#04141A', letterSpacing: 3, pill: { color: lime, padding: 12 } }),
        g.text('headline', 'CAPS OFF.\nVOLUME UP.', 1.32, 0.08, 0.66, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 100, color: '#FFE9D6', align: 'left', lineHeight: 1.0, shadow: glow(orange) }),
        g.text('caption', 'tassel: moved.\nworries: none.', 1.86, 0.38, 0.5, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: lime, align: 'left', lineHeight: 1.3 }),
        tube('midnight\nmemories', 2.32, 0.54, 0.64, 86, cyan, 'right'),
        g.text('headline', 'SEE YOU\nIN THE REAL\nWORLD', 3.06, 0.07, 0.88, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 112, color: '#F3FFE0', align: 'right', lineHeight: 1.0, shadow: glow(lime) }),
        g.text('caption', '06.06.26 · THE ROOFTOP', 3.36, 0.44, 0.58, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: cyan, align: 'right' }),
        g.sticker('retro-disco-ball', 2.34, 0.1, 0.22, -8),
        g.sticker('fl-1f393', 0.7, 0.66, 0.12, 14),
        g.sticker('retro-sparkle-burst', 3.12, 0.62, 0.18, 0, orange),
        g.sticker('twinkle', 1.24, 0.06, 0.07, 0, cyan),
        g.sticker('twinkle', 2.3, 0.88, 0.06, 0, lime),
        g.sticker('ph-music-notes', 1.2, 0.86, 0.1, -10, orange),
      ],
    }
  }),
)

const farOut = idea(
  ['friends/695.jpg', 'friends/390.jpg', 'graduation/819.jpg', 'summer/778.jpg', 'photo-dump/823.jpg', 'year-recap/791.jpg', 'friends/469.jpg', 'summer/64.jpg', 'friends/596.jpg', 'year-recap/1035.jpg'],
  designed({ id: 'graduation-far-out', name: 'Far out', tags: ['graduation', 'retro'], slots: 10, slides: 6 }, (g) => {
    const vintage = { filter: 'vintage' as const }
    const print = { frame: 'print' as const, borderColor: '#FFF3D6', shadow: SOFT_SHADOW, ...vintage }
    const arch = { ...ARCH, shadow: SOFT_SHADOW, ...vintage }
    const brown = '#5C2410'
    const rust = '#C1440E'
    const hard = { color: '#FFF3D6', blur: 0, offsetX: 6, offsetY: 6 }
    const ring = (s: number, fill: string) => g.shape('ellipse', 3 - s / 2, 1 - (s * 0.8) / 2, s, s * 0.8, fill)
    const abril = (text: string, x: number, y: number, w: number, size: number, align: 'left' | 'right' | 'center' = 'left') => g.text('headline', text, x, y, w, { fontFamily: 'Abril Fatface', fontSize: size, color: brown, align, uppercase: false, lineHeight: 0.95, shadow: hard })
    const script = (text: string, x: number, y: number, w: number, size = 70) => g.text('handwritten', text, x, y, w, { fontFamily: 'Dancing Script', fontWeight: 700, fontSize: size, color: rust, align: 'left', lineHeight: 1.05 })
    const label = (text: string, x: number, y: number, w: number) => g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: 26, fontWeight: 700, color: brown, align: 'left', letterSpacing: 4, lineHeight: 1.4 })
    return {
      background: texture('kraft', ['#EDC56B', '#DDAE52'], 7),
      slots: [
        g.slot(0.12, 0.47, 0.48, 0.46, arch),
        g.slot(0.7, 0.54, 0.52, 0.34, print, 4),
        g.slot(1.36, 0.08, 0.4, 0.44, arch),
        g.slot(1.82, 0.1, 0.5, 0.34, print, -3),
        g.slot(2.4, 0.5, 0.42, 0.3, print, 3),
        g.slot(2.78, 0.6, 0.48, 0.32, print, -2),
        g.slot(3.7, 0.08, 0.52, 0.36, print, 3),
        g.slot(4.32, 0.5, 0.42, 0.44, arch),
        g.slot(4.8, 0.58, 0.5, 0.34, print, -4),
        g.slot(5.5, 0.6, 0.38, 0.3, print, 3),
      ],
      underlay: [ring(1.9, rust), ring(1.58, '#E76F51'), ring(1.26, '#F4A261'), ring(0.94, '#FFF3D6')],
      decorations: [
        abril("Far out,\nclass\nof '26", 0.07, 0.04, 0.86, 140),
        script('groovy times ahead', 0.5, 0.34, 0.5, 52),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: '#FFF3D6', letterSpacing: 3, pill: { color: brown, padding: 12 } }),
        label('MAJOR:\nGOOD VIBES\nMINOR:\nSNACKS', 1.32, 0.6, 0.4),
        script('the long,\nstrange trip', 2.4, 0.12, 0.56),
        abril('4 years\nin a\nblink', 3.32, 0.1, 0.36, 76),
        script('peace out,\ncampus', 4.3, 0.12, 0.62, 76),
        abril('Stay\ngroovy', 5.07, 0.06, 0.86, 180),
        label("CLASS OF '26\nPEACE & LOVE", 5.1, 0.42, 0.6),
        g.sticker('retro-sunburst', 2.66, 0.32, 0.18, 0, '#FFF3D6'),
        g.sticker('retro-daisy', 0.5, 0.82, 0.14, -12),
        g.sticker('retro-flower-power', 1.72, 0.52, 0.14, 10),
        g.sticker('retro-smiley-flower', 3.42, 0.42, 0.14, -8),
        g.sticker('labels-pennant', 3.98, 0.52, 0.2, 10),
        g.sticker('labels-flag-swallowtail', 3.66, 0.56, 0.18, -8),
        g.sticker('retro-rainbow-wave', 5.12, 0.7, 0.3, -6),
        g.sticker('fl-1f393', 5.76, 0.46, 0.16, 14),
        g.sticker('retro-daisy', 4.18, 0.4, 0.1, 18),
      ],
    }
  }),
)

const done = idea(
  ['year-recap/1035.jpg', 'friends/390.jpg', 'photo-dump/454.jpg', 'graduation/193.jpg', 'hiking/685.jpg'],
  designed({ id: 'graduation-done', name: 'Done.', tags: ['graduation', 'big type'], slots: 5, slides: 3 }, (g) => {
    const bw = { filter: 'bw' as const }
    const cream = '#F4EFE6'
    const orange = '#FF5F1F'
    const anton = (text: string, x: number, y: number, w: number, size: number, color: string, align: 'left' | 'right' = 'left') => g.text('headline', text, x, y, w, { fontFamily: 'Anton', fontSize: size, color, align, lineHeight: 0.9, shadow: null })
    const mono = (text: string, x: number, y: number, w: number, color = cream, align: 'left' | 'right' = 'left') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color, align, letterSpacing: 2 })
    return {
      background: solid('#0E0E0E'),
      slots: [
        g.slot(0.07, 0.56, 0.6, 0.38, bw),
        g.slot(0.76, 0.62, 0.5, 0.3, bw),
        g.slot(1.3, 0.07, 0.28, 0.3, bw),
        g.slot(1.64, 0.07, 0.68, 0.32, bw),
        g.slot(2.4, 0.07, 0.52, 0.36, bw),
      ],
      underlay: [g.shape('rect', 0, 0.515, 3, 0.012, orange)],
      decorations: [
        anton("IT'S", 0.07, 0.03, 0.86, 250, cream),
        anton('DONE.', 0.07, 0.2, 0.9, 300, orange),
        mono('MAYA OKAFOR · BSC CS · 2026', 0.07, 0.535, 0.62),
        g.text('caption', 'SWIPE →', 0.76, 0.935, 0.2, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#0E0E0E', pill: { color: orange, padding: 12 } }),
        anton('NO\nMORE\nEXAMS', 1.3, 0.42, 0.66, 200, cream),
        mono('(EVER. PROBABLY.)', 1.3, 0.94, 0.6, orange),
        anton('WHAT\nNOW?', 2.08, 0.46, 0.86, 250, orange, 'right'),
        mono('nap first. then everything.', 2.08, 0.93, 0.86, cream, 'right'),
        g.sticker('scribbles-emphasis-lines', 0.8, 0.3, 0.16, 0, orange),
        g.sticker('ph-graduation-cap', 2.14, 0.47, 0.16, -14, cream),
      ],
    }
  }),
)

const nextChapter = idea(
  ['year-recap/1035.jpg', 'hiking/685.jpg', 'graduation/819.jpg', 'graduation/193.jpg', 'photo-dump/823.jpg', 'photo-dump/42.jpg', 'photo-dump/431.jpg', 'year-recap/816.jpg', 'photo-dump/691.jpg', 'friends/390.jpg', 'friends/596.jpg', 'friends/695.jpg'],
  designed({ id: 'graduation-next-chapter', name: 'Next chapter', tags: ['graduation', 'sky'], slots: 12, slides: 7 }, (g) => {
    const fade = { filter: 'fade' as const }
    const print = { frame: 'print' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, ...fade }
    const navy = '#10255A'
    const chapter = (text: string, x: number, y: number, w = 0.44) => g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: navy, letterSpacing: 3, pill: { color: '#ffffff', padding: 12 } })
    const big = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontFamily: 'Poppins', fontWeight: 700, fontSize: size, color: navy, align: 'left', uppercase: true, lineHeight: 0.98, shadow: { color: 'rgba(255,255,255,0.55)', blur: 18, offsetX: 0, offsetY: 0 } })
    const note = (text: string, x: number, y: number, w: number) => g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.0, pill: { color: 'rgba(16,37,90,0.82)', padding: 14 } })
    return {
      background: sky('kloofendal_48d_partly_cloudy_puresky'),
      slots: [
        g.slot(0.1, 0.5, 0.56, 0.42, print, -3),
        g.slot(0.74, 0.58, 0.5, 0.32, print, 4),
        g.slot(1.34, 0.17, 0.42, 0.32, print, 3),
        g.slot(1.82, 0.1, 0.5, 0.36, print, -3),
        g.slot(1.4, 0.62, 0.44, 0.3, print, -3),
        g.slot(2.38, 0.56, 0.44, 0.32, print, 2),
        g.slot(2.86, 0.62, 0.48, 0.3, print, -4),
        g.slot(3.38, 0.52, 0.44, 0.38, print, 3),
        g.slot(3.78, 0.1, 0.5, 0.34, print, -3),
        g.slot(4.36, 0.1, 0.52, 0.38, print, 2),
        g.slot(4.82, 0.6, 0.5, 0.32, print, 4),
        g.slot(5.5, 0.08, 0.66, 0.44, print, -2),
      ],
      decorations: [
        big('NEXT\nCHAPTER\nLOADING', 0.07, 0.05, 0.86, 128),
        chapter('SAM PATEL · MA DESIGN · 2026', 0.08, 0.41, 0.62),
        g.text('caption', 'SWIPE →', 0.76, 0.46, 0.2, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: 3, pill: { color: navy, padding: 12 } }),
        chapter('CH. 1 — FIRST DAY', 1.32, 0.06, 0.42),
        note('who let me\nin here?', 1.34, 0.5, 0.4),
        big('3AM\nDEADLINES', 2.38, 0.12, 0.6, 96),
        chapter('CH. 2 — THE MIDDLE BIT', 2.38, 0.44, 0.54),
        chapter('CH. 3 — THE GRIND', 3.34, 0.06, 0.4),
        note('coffee was a\npersonality', 3.34, 0.16, 0.4),
        chapter('CH. 4 — MY PEOPLE', 4.34, 0.56, 0.42),
        note('could not have\ndone it without\nthese clowns', 4.34, 0.64, 0.44),
        chapter('CH. 5 — THE DAY', 5.38, 0.58, 0.4),
        big('CAP.\nGOWN.\nDONE.', 5.38, 0.65, 0.6, 100),
        chapter('CH. 6 — TO BE CONTINUED', 6.08, 0.5, 0.56),
        big('NEXT\nSTOP:\nBERLIN', 6.08, 0.58, 0.86, 120),
        g.sticker('ph-airplane-takeoff', 6.4, 0.12, 0.42, -6, navy),
        g.sticker('scribbles-dashed-arrow', 6.14, 0.24, 0.22, -10, '#ffffff'),
        g.sticker('fl-1f393', 0.6, 0.06, 0.16, 12),
        g.sticker('fl-2615', 3.24, 0.4, 0.12, -10),
        g.sticker('fl-1f680', 5.12, 0.24, 0.14, 20),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [capToss, thesis, yearbook, reportCard, diplomaExe, gradNight, farOut, done, nextChapter]
