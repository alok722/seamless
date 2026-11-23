import { readingOrder } from '../../../model/geometry'
import { blob, designed, gradient, sky, solid, texture, ARCH, DEEP_SHADOW, ELLIPSE, HEART, POLAROID, SOFT_SHADOW, type DesignedTemplate } from '../../designed/dsl'
import type { Idea } from '../index'

const idea = (bySlot: string[], t: DesignedTemplate): Idea => {
  const order = readingOrder(t.build(t.slides, 'portrait').slots.map((s, i) => ({ x: s.x, y: s.y, i })))
  return { occasion: 'graduation', samples: order.map((o) => bySlot[o.i]), ...t }
}

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })

const capToss = idea(
  ['friends/390.jpg', 'graduation/193.jpg', 'photo-dump/823.jpg', 'year-recap/1035.jpg', 'graduation/819.jpg', 'hiking/685.jpg'],
  designed({ id: 'graduation-cap-toss', name: 'Cap toss', tags: ['graduation', 'bold'], slots: 6, slides: 5 }, (g) => {
    const vivid = { filter: 'vivid' as const }
    const navy = '#0D1B5E'
    const gold = '#FFC300'
    const white = { frame: 'keyline' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
    const stamp = { frame: 'stamp' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...vivid }
    return {
      background: gradient(90, [0, '#13247A'], [1, '#0A1548']),
      slots: [
        g.slot(0.05, 0.4, 1.04, 0.55, white, -2),
        g.slot(1.2, 0.06, 0.96, 0.5, white, 3),
        g.slot(2.34, 0.07, 0.46, 0.4, stamp, -5),
        g.slot(2.22, 0.52, 0.96, 0.44, white, -2),
        g.slot(3.22, 0.06, 0.9, 0.58, white, 2),
        g.slot(4.2, 0.42, 0.74, 0.52, white, -3),
      ],
      underlay: [rotate(g.shape('rect', -0.2, 0.74, 5.4, 0.14, gold), -2)],
      decorations: [
        g.text('date', 'CLASS OF', 0.07, 0.04, 0.86, { fontSize: 120, color: '#ffffff', align: 'left', letterSpacing: 6 }),
        g.text('date', '2026', 0.05, 0.12, 0.9, { fontSize: 400, color: gold, align: 'left', letterSpacing: 4, lineHeight: 0.9, shadow: { color: '#E63946', blur: 0, offsetX: 10, offsetY: 10 } }),
        g.sticker('fl-1f393', 0.68, 0.1, 0.24, 10),
        g.sticker('arrow-right', 0.82, 0.9, 0.12, -4, gold),
        g.text('date', '4 YEARS.\n1 DEGREE.', 1.16, 0.58, 0.6, { fontSize: 120, color: '#ffffff', align: 'left', lineHeight: 0.95 }),
        rotate(g.text('handwritten', 'we survived 47 finals', 1.16, 0.795, 0.9, { fontFamily: 'Permanent Marker', fontSize: 56, color: navy, align: 'left' }), -2),
        g.sticker('labels-rosette', 2.02, 0.44, 0.16, -8),
        g.sticker('confetti', 3.4, 0.68, 0.22, 20),
        g.text('date', "WHAT'S NEXT?\nEVERYTHING.", 4.08, 0.07, 0.86, { fontSize: 136, color: '#ffffff', align: 'right', lineHeight: 0.95 }),
        g.text('caption', 'SOFIA REYES · BA HISTORY', 4.38, 0.3, 0.56, { fontFamily: 'Montserrat', fontSize: 22, fontWeight: 700, color: gold, letterSpacing: 4, align: 'right' }),
        g.sticker('ph-graduation-cap', 4.74, 0.84, 0.2, -14, gold),
      ],
    }
  }),
)

const thesis = idea(
  ['photo-dump/42.jpg', 'friends/390.jpg', 'graduation/193.jpg', 'friends/596.jpg', 'photo-dump/431.jpg'],
  designed({ id: 'graduation-the-thesis', name: 'The thesis', tags: ['graduation', 'editorial'], slots: 5, slides: 4 }, (g) => {
    const matte = { filter: 'matte' as const }
    const ink = '#151515'
    const ox = '#7A1F2B'
    const line = { frame: 'line' as const, borderColor: ink, ...matte }
    const serif =(text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontFamily: 'DM Serif Display', fontSize: size, color: ink, align: 'left', uppercase: false, lineHeight: 1.0, shadow: null })
    const lora = (text: string, x: number, y: number, w: number, size = 34) => g.text('caption', text, x, y, w, { fontFamily: 'Lora', italic: true, fontSize: size, color: '#3E5C76', align: 'left', lineHeight: 1.3 })
    const grid = Array.from({ length: 19 }, (_, i) => g.shape('line', 0, 0.05 * (i + 1), 4, 0.004, 'none', 0, { stroke: { color: 'rgba(62,92,118,0.13)', width: 2 } }))
    return {
      background: texture('paper', ['#F7F5F0', '#ECE7DC'], 17),
      slots: [
        g.slot(0.08, 0.4, 1.1, 0.52, line),
        g.slot(1.3, 0.06, 1.06, 0.56, { ...line, filter: 'bw' }),
        g.slot(2.48, 0.06, 0.46, 0.38, line),
        g.slot(2.46, 0.5, 1.0, 0.44, line),
        g.slot(3.54, 0.36, 0.4, 0.44, line),
      ],
      underlay: grid,
      decorations: [
        serif('On Finishing:\nA Study', 0.08, 0.08, 0.86, 128),
        lora('by Maya Chen, BSc Psychology, 2026', 0.08, 0.3, 0.86, 32),
        g.text('caption', 'SEE FIG. 2 →', 0.08, 0.935, 0.3, { fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, color: '#F7F5F0', pill: { color: ox, padding: 12 } }),
        lora('Methods: attend lectures (mostly).\nPanic. Repeat.\nResults: mixed. Mostly caffeine.', 1.3, 0.68, 0.7, 38),
        serif('Conclusion:\nWe did it.', 3.06, 0.08, 0.88, 128),
        g.sticker('scribbles-circle', 3.21, 0.13, 0.25, -6, ox),
        rotate(g.shape('rect', 3.52, 0.85, 0.4, 0.075, 'none', 0, { stroke: { color: ox, width: 5 }, cornerRadius: 6 }), -6),
        rotate(g.text('caption', 'APPROVED', 3.52, 0.862, 0.4, { fontFamily: 'Space Mono', fontSize: 38, fontWeight: 700, color: ox, letterSpacing: 6 }), -6),
        g.sticker('ph-books', 2.2, 0.72, 0.12, -8, ox),
        g.sticker('scribbles-underline', 0.08, 0.17, 0.3, 0, ox),
      ],
    }
  }),
)

const yearbook = idea(
  ['friends/390.jpg', 'photo-dump/823.jpg', 'summer/64.jpg', 'friends/469.jpg', 'graduation/819.jpg', 'year-recap/590.jpg', 'friends/695.jpg'],
  designed({ id: 'graduation-yearbook-signatures', name: 'Yearbook signatures', tags: ['graduation', 'scrapbook'], slots: 7, slides: 5 }, (g) => {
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
        g.slot(0.1, 0.3, 0.94, 0.6, pol, 3),
        g.slot(1.2, 0.06, 0.66, 0.46, pol, -5),
        g.square(1.2, 0.55, 0.52, { ...HEART, shadow: SOFT_SHADOW, ...film }),
        g.slot(1.92, 0.07, 0.72, 0.5, pol, 4),
        g.slot(2.3, 0.56, 0.74, 0.4, { frame: 'stamp', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...film }, -4),
        g.slot(2.84, 0.07, 0.76, 0.48, pol, -3),
        g.slot(3.66, 0.52, 0.72, 0.44, pol, -5),
      ],
      underlay: [rotate(g.sticker('scraps-notebook-lined', 4.38, 0.4, 0.6), -4)],
      decorations: [
        rotate(g.shape('rect', 0.06, 0.135, 0.5, 0.085, 'rgba(255,190,11,0.85)'), -3),
        marker("WE'RE OUTTA\nHERE!", 0.08, 0.05, 0.86, 110),
        g.text('caption', 'SWIPE & SIGN →', 0.58, 0.935, 0.36, { fontFamily: 'Poppins', fontSize: 24, fontWeight: 700, color: '#ffffff', pill: { color: biro, padding: 12 } }),
        g.tape(1.53, 0.06, -10),
        g.tape(2.28, 0.07, 6),
        g.tape(3.22, 0.07, -4),
        g.sticker('scraps-sticky-pink', 1.74, 0.6, 0.36, 6),
        rotate(g.text('handwritten', 'ur the reason\nI passed stats\n— Kai', 1.78, 0.655, 0.3, { fontFamily: 'Caveat', fontSize: 42, fontWeight: 700, color: ink, lineHeight: 1.0 }), 6),
        marker('HAGS!!', 3.66, 0.14, 0.4, 96, pink),
        g.tape(4.02, 0.52, 8),
        marker('see you at\nthe reunion', 4.3, 0.1, 0.66, 88),
        sign('you owe me $5\n— Dev', 4.52, 0.56, 0.44, -4, '#8338EC', 66),
        g.sticker('retro-smiley', 4.76, 0.84, 0.14, 12),
        g.sticker('fl-1f393', 0.86, 0.24, 0.14, 12),
        g.sticker('scribbles-heart', 0.04, 0.86, 0.1, -10, pink),
      ],
    }
  }),
)

const reportCard = idea(
  ['friends/390.jpg', 'photo-dump/42.jpg', 'year-recap/1035.jpg', 'graduation/193.jpg'],
  designed({ id: 'graduation-report-card', name: 'Report card', tags: ['graduation', 'stationery'], slots: 4, slides: 3 }, (g) => {
    const warm = { filter: 'warm' as const }
    const card = { frame: 'card' as const, borderColor: '#ffffff', shadow: SOFT_SHADOW, ...warm }
    const ink = '#1D1D1F'
    const red = '#E5383B'
    const row = 0.062
    const top = 0.12
    const subjects = 'REPORT CARD 22—26\n— — — — — — — —\nNAPPING\nDEADLINES\nGROUP CHATS\nCAFFEINE\nVIBES\n— — — — — — — —\nTOTAL: 1 DEGREE'
    return {
      background: gradient(0, [0, '#9BE8C2'], [0.55, '#D9F5A6'], [1, '#FFE27A']),
      slots: [
        g.slot(0.04, 0.34, 0.9, 0.62, card, -3),
        g.slot(1.6, 0.05, 0.66, 0.46, card, 4),
        g.slot(1.54, 0.56, 0.72, 0.4, card, -3),
        g.slot(2.32, 0.34, 0.62, 0.6, card, 2),
      ],
      underlay: [g.shape('paper', 0.9, 0.08, 0.64, 0.66, '#FFFDF7')],
      decorations: [
        g.text('caption', 'FINAL\nGRADES', 0.07, 0.04, 0.86, { fontFamily: 'Space Mono', fontSize: 150, fontWeight: 700, color: ink, align: 'left', lineHeight: 0.95 }),
        g.text('handwritten', 'Jordan Ali · Class of 2026', 0.08, 0.265, 0.7, { fontFamily: 'Permanent Marker', fontSize: 36, color: red, align: 'left' }),
        g.text('caption', subjects, 0.98, top, 0.42, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: ink, align: 'left', lineHeight: (row * 1350) / 28 }),
        g.text('handwritten', 'A+\nB-\nA\nA*\nA++', 1.3, top + 2 * row, 0.2, { fontFamily: 'Permanent Marker', fontSize: 50, color: red, align: 'left', lineHeight: (row * 1350) / 50 }),
        g.sticker('arrow-right', 0.8, 0.9, 0.12, 0, ink),
        rotate(g.text('handwritten', "teacher's note:\nshows promise.\ntalks in class.", 1.02, 0.77, 0.48, { fontFamily: 'Permanent Marker', fontSize: 40, color: red, align: 'left', lineHeight: 1.15 }), -3),
        g.text('caption', 'CLASS\nDISMISSED.', 2.28, 0.05, 0.66, { fontFamily: 'Space Mono', fontSize: 100, fontWeight: 700, color: ink, align: 'right', lineHeight: 0.95 }),
        g.sticker('scribbles-tick', 1.4, 0.56, 0.14, 0, '#1E9E5A'),
        g.sticker('fl-270f-fe0f', 1.44, 0.04, 0.12, 30),
        g.sticker('fl-1f393', 2.78, 0.82, 0.18, -10),
        g.sticker('scribbles-double-underline', 2.58, 0.21, 0.3, 0, red),
      ],
    }
  }),
)

const diplomaExe = idea(
  ['year-recap/1035.jpg', 'photo-dump/823.jpg', 'graduation/193.jpg', 'year-recap/401.jpg', 'friends/596.jpg', 'year-recap/639.jpg'],
  designed({ id: 'graduation-diploma-exe', name: 'Diploma.exe', tags: ['graduation', 'y2k'], slots: 6, slides: 4 }, (g) => {
    const cool = { filter: 'cool' as const }
    const ink = '#1B1464'
    const pink = '#FF2BD6'
    const dot = (x: number, y: number) => g.shape('ellipse', x, y, 0.026, (0.026 * 1080) / 1350, '#ffffff', 0, { stroke: { color: ink, width: 3 } })
    const win = (x: number, y: number, w: number, h: number) => [
      g.shape('rect', x, y, w, h, '#ffffff', 0, { stroke: { color: ink, width: 5 }, cornerRadius: 12 }),
      g.shape('rect', x, y, w, 0.05, pink, 0, { stroke: { color: ink, width: 5 }, cornerRadius: 12 }),
      dot(x + w - 0.13, y + 0.015),
      dot(x + w - 0.09, y + 0.015),
      dot(x + w - 0.05, y + 0.015),
    ]
    const inside = (x: number, y: number, w: number, h: number) => g.slot(x + 0.02, y + 0.065, w - 0.04, h - 0.08, cool)
    const chrome = { color: pink, blur: 0, offsetX: 7, offsetY: 7 }
    const hero = [0.05, 0.37, 1.1, 0.6] as const
    const campus = [1.46, 0.06, 0.96, 0.58] as const
    const last = [2.28, 0.5, 1.04, 0.46] as const
    return {
      background: gradient(0, [0, '#C9D6FF'], [0.3, '#F5F7FA'], [0.62, '#E8CCFF'], [1, '#B8F3FF']),
      slots: [
        inside(...hero),
        g.square(1.22, 0.6, 0.44, { ...ELLIPSE, shadow: SOFT_SHADOW, ...cool }),
        inside(...campus),
        g.slot(2.5, 0.06, 0.44, 0.38, { frame: 'instant', borderColor: '#ffffff', shadow: SOFT_SHADOW, ...cool }, 4),
        inside(...last),
        g.slot(3.4, 0.44, 0.56, 0.5, { ...blob(12), ...cool }),
      ],
      underlay: [...win(...hero), ...win(...campus), ...win(...last)],
      decorations: [
        g.text('headline', 'LEVEL\nUNLOCKED', 0.07, 0.04, 0.86, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 124, color: ink, align: 'left', lineHeight: 0.98, shadow: chrome }),
        g.shape('rect', 0.08, 0.3, 0.84, 0.04, '#ffffff', 0, { stroke: { color: ink, width: 4 }, cornerRadius: 20 }),
        g.shape('rect', 0.09, 0.307, 0.82, 0.026, pink, 0, { cornerRadius: 14 }),
        g.text('caption', '> degree.exe · 100%', 0.08, 0.255, 0.84, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ink, align: 'left' }),
        g.text('caption', 'SWIPE →', 0.8, 0.94, 0.18, { fontFamily: 'Space Mono', fontSize: 20, fontWeight: 700, color: '#ffffff', pill: { color: ink, padding: 10 } }),
        g.text('caption', 'ERROR 404:\nfree time\nnot found\n\nretry? [Y/N]', 1.08, 0.08, 0.38, { fontFamily: 'Space Mono', fontSize: 36, fontWeight: 700, color: pink, align: 'left', lineHeight: 1.15 }),
        g.text('headline', 'BRB,\nADULTING', 3.07, 0.06, 0.88, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 122, color: ink, align: 'right', lineHeight: 0.98, shadow: chrome }),
        g.text('caption', 'shut down? never.', 3.58, 0.33, 0.36, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#ffffff', align: 'right', pill: { color: pink, padding: 12 } }),
        g.sticker('retro-y2k-star', 0.72, 0.03, 0.16, 12),
        g.sticker('retro-chrome-sparkle', 1.74, 0.66, 0.16, 0),
        g.sticker('retro-orb', 3.18, 0.4, 0.12, 0),
        g.sticker('ph-graduation-cap', 3.8, 0.84, 0.14, 12, pink),
      ],
    }
  }),
)

const gradNight = idea(
  ['party/395.jpg', 'new-year/660.jpg', 'party/407.jpg', 'new-year/959.jpg', 'year-recap/590.jpg'],
  designed({ id: 'graduation-grad-night', name: 'Grad night', tags: ['graduation', 'neon'], slots: 5, slides: 4 }, (g) => {
    const lime = '#B6FF3B'
    const orange = '#FF7A1A'
    const cyan = '#22E4FF'
    const glowSlot = (color: string) => ({ cornerRadius: 40, shadow: { color, blur: 50, offsetY: 0 }, filter: 'vivid' as const })
    const glow = (color: string) => ({ color, blur: 26, offsetX: 0, offsetY: 0 })
    const tube = (text: string, x: number, y: number, w: number, size: number, color: string, align: 'left' | 'right' = 'left') => g.text('handwritten', text, x, y, w, { fontFamily: 'Pacifico', fontSize: size, color: 'rgba(0,0,0,0)', align, lineHeight: 1.05, stroke: { color, width: 6 }, shadow: glow(color) })
    return {
      background: gradient(0, [0, '#04141A'], [0.5, '#071F2B'], [1, '#120720']),
      slots: [
        g.slot(0.07, 0.38, 1.0, 0.56, glowSlot(cyan), -2),
        g.slot(1.26, 0.06, 0.96, 0.52, glowSlot(lime), 3),
        g.slot(1.2, 0.64, 0.6, 0.32, glowSlot(orange), -3),
        g.slot(2.3, 0.5, 1.0, 0.44, glowSlot(orange), 2),
        g.slot(3.34, 0.48, 0.6, 0.46, glowSlot(cyan), -3),
      ],
      decorations: [
        tube('grad\nnight', 0.06, 0.02, 0.86, 170, '#FF4FD8'),
        g.text('caption', "CLASS OF '26 · NO CURFEW", 0.44, 0.245, 0.54, { fontFamily: 'Oswald', fontSize: 30, fontWeight: 700, color: lime, align: 'left', letterSpacing: 5 }),
        g.text('caption', 'SWIPE →', 0.74, 0.92, 0.2, { fontFamily: 'Oswald', fontSize: 26, fontWeight: 700, color: '#04141A', letterSpacing: 3, pill: { color: lime, padding: 12 } }),
        g.text('caption', 'tassel: moved.\nworries: none.', 1.86, 0.66, 0.42, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: lime, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'CAPS OFF.\nVOLUME UP.', 2.3, 0.08, 0.64, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 100, color: '#FFE9D6', align: 'left', lineHeight: 1.0, shadow: glow(orange) }),
        g.text('headline', 'SEE YOU\nIN THE REAL\nWORLD', 3.06, 0.07, 0.88, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 112, color: '#F3FFE0', align: 'right', lineHeight: 1.0, shadow: glow(lime) }),
        g.sticker('retro-disco-ball', 2.7, 0.3, 0.2, -8),
        g.sticker('fl-1f393', 0.74, 0.05, 0.16, 14),
        g.sticker('retro-sparkle-burst', 3.12, 0.3, 0.16, 0, orange),
        g.sticker('twinkle', 2.2, 0.86, 0.06, 0, lime),
        g.sticker('ph-music-notes', 1.86, 0.84, 0.1, -10, orange),
      ],
    }
  }),
)

const farOut = idea(
  ['friends/695.jpg', 'friends/390.jpg', 'graduation/819.jpg', 'summer/778.jpg', 'year-recap/791.jpg', 'friends/469.jpg', 'summer/64.jpg', 'year-recap/1035.jpg'],
  designed({ id: 'graduation-far-out', name: 'Far out', tags: ['graduation', 'retro'], slots: 8, slides: 6 }, (g) => {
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
        g.slot(0.08, 0.28, 0.84, 0.66, arch),
        g.slot(0.96, 0.08, 0.7, 0.46, print, 4),
        g.slot(1.5, 0.48, 0.6, 0.48, arch),
        g.slot(2.22, 0.06, 0.74, 0.5, print, -3),
        g.slot(2.84, 0.5, 0.8, 0.46, print, 3),
        g.slot(3.7, 0.06, 0.76, 0.5, print, 3),
        g.slot(4.46, 0.42, 0.64, 0.54, arch),
        g.slot(5.18, 0.46, 0.74, 0.48, print, -4),
      ],
      underlay: [ring(1.9, rust), ring(1.58, '#E76F51'), ring(1.26, '#F4A261'), ring(0.94, '#FFF3D6')],
      decorations: [
        abril("Far out,\nclass of '26", 0.07, 0.04, 0.86, 130),
        g.text('caption', 'SWIPE →', 0.74, 0.93, 0.2, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: '#FFF3D6', letterSpacing: 3, pill: { color: brown, padding: 12 } }),
        label('MAJOR:\nGOOD VIBES\nMINOR:\nSNACKS', 1.06, 0.62, 0.4),
        script('the long,\nstrange trip', 1.72, 0.08, 0.5),
        script('peace out,\ncampus', 4.52, 0.1, 0.56, 76),
        abril('Stay\ngroovy', 5.07, 0.06, 0.86, 180),
        g.sticker('retro-sunburst', 3.06, 0.3, 0.18, 0, '#FFF3D6'),
        g.sticker('retro-daisy', 0.8, 0.27, 0.14, -12),
        g.sticker('retro-smiley-flower', 1.98, 0.44, 0.14, -8),
        g.sticker('labels-pennant', 3.84, 0.64, 0.2, 10),
        g.sticker('fl-1f393', 5.8, 0.38, 0.16, 14),
      ],
    }
  }),
)

const done = idea(
  ['year-recap/1035.jpg', 'graduation/193.jpg', 'friends/390.jpg', 'hiking/685.jpg'],
  designed({ id: 'graduation-done', name: 'Done.', tags: ['graduation', 'big type'], slots: 4, slides: 3 }, (g) => {
    const bw = { filter: 'bw' as const }
    const cream = '#F4EFE6'
    const orange = '#FF5F1F'
    const anton = (text: string, x: number, y: number, w: number, size: number, color: string, align: 'left' | 'right' = 'left') => g.text('headline', text, x, y, w, { fontFamily: 'Anton', fontSize: size, color, align, lineHeight: 0.9, shadow: null })
    const mono = (text: string, x: number, y: number, w: number, color = cream, align: 'left' | 'right' = 'left') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color, align, letterSpacing: 2 })
    return {
      background: solid('#0E0E0E'),
      slots: [
        g.slot(0.07, 0.4, 1.0, 0.56, bw),
        g.slot(1.18, 0.04, 1.08, 0.3, bw),
        g.slot(1.62, 0.44, 0.72, 0.5, bw),
        g.slot(2.4, 0.4, 0.56, 0.54, bw),
      ],
      underlay: [g.shape('rect', 0, 0.36, 3, 0.012, orange)],
      decorations: [
        anton("IT'S", 0.07, 0.03, 0.86, 200, cream),
        anton('DONE.', 0.07, 0.15, 0.9, 260, orange),
        g.sticker('arrow-right', 0.84, 0.88, 0.12, 0, orange),
        anton('NO\nMORE\nEXAMS', 1.14, 0.42, 0.46, 180, cream),
        mono('(EVER. PROBABLY.)', 1.14, 0.9, 0.46, orange),
        anton('WHAT\nNOW?', 2.36, 0.04, 0.58, 200, orange, 'right'),
        mono('nap first. then everything.', 2.08, 0.955, 0.86, cream, 'right'),
        g.sticker('scribbles-emphasis-lines', 0.62, 0.12, 0.16, 0, orange),
        g.sticker('ph-graduation-cap', 2.3, 0.3, 0.16, -14, cream),
      ],
    }
  }),
)

const nextChapter = idea(
  ['year-recap/1035.jpg', 'graduation/819.jpg', 'photo-dump/823.jpg', 'graduation/193.jpg', 'photo-dump/42.jpg', 'photo-dump/431.jpg', 'friends/390.jpg', 'friends/596.jpg', 'friends/695.jpg'],
  designed({ id: 'graduation-next-chapter', name: 'Next chapter', tags: ['graduation', 'sky'], slots: 9, slides: 7 }, (g) => {
    const fade = { filter: 'fade' as const }
    const print = { frame: 'print' as const, borderColor: '#ffffff', shadow: DEEP_SHADOW, ...fade }
    const navy = '#10255A'
    const chapter = (text: string, x: number, y: number, w = 0.44) => g.text('caption', text, x, y, w, { fontFamily: 'Poppins', fontSize: 22, fontWeight: 700, color: navy, letterSpacing: 3, pill: { color: '#ffffff', padding: 12 } })
    const big = (text: string, x: number, y: number, w: number, size: number) => g.text('headline', text, x, y, w, { fontFamily: 'Poppins', fontWeight: 700, fontSize: size, color: navy, align: 'left', uppercase: true, lineHeight: 0.98, shadow: { color: 'rgba(255,255,255,0.55)', blur: 18, offsetX: 0, offsetY: 0 } })
    const note = (text: string, x: number, y: number, w: number) => g.text('handwritten', text, x, y, w, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.0, pill: { color: 'rgba(16,37,90,0.82)', padding: 14 } })
    return {
      background: sky('kloofendal_48d_partly_cloudy_puresky'),
      slots: [
        g.slot(0.05, 0.43, 1.06, 0.53, print, -3),
        g.slot(1.2, 0.06, 0.9, 0.5, print, 3),
        g.slot(1.6, 0.58, 0.8, 0.38, print, -3),
        g.slot(2.22, 0.06, 0.92, 0.46, print, -2),
        g.slot(3.16, 0.52, 0.9, 0.44, print, 3),
        g.slot(3.3, 0.06, 0.88, 0.42, print, -3),
        g.slot(4.28, 0.06, 0.92, 0.46, print, 2),
        g.slot(4.7, 0.56, 0.9, 0.4, print, -3),
        g.slot(5.3, 0.06, 0.92, 0.5, print, 2),
      ],
      decorations: [
        big('NEXT\nCHAPTER\nLOADING', 0.07, 0.05, 0.86, 128),
        chapter('SAM PATEL · MA DESIGN · 2026', 0.08, 0.35, 0.62),
        g.sticker('arrow-right', 0.76, 0.33, 0.1, 0, navy),
        note('ch. 1 — who let\nme in here?', 1.14, 0.64, 0.36),
        note('ch. 2 — coffee\nwas a personality', 2.5, 0.62, 0.4),
        note("ch. 3 — couldn't have\ndone it without\nthese clowns", 4.14, 0.6, 0.44),
        big('NEXT\nSTOP:\nBERLIN', 6.08, 0.58, 0.86, 120),
        g.sticker('ph-airplane-takeoff', 6.4, 0.12, 0.42, -6, navy),
        g.sticker('scribbles-dashed-arrow', 6.2, 0.36, 0.22, -10, '#ffffff'),
        g.sticker('fl-1f393', 0.6, 0.04, 0.16, 12),
        g.sticker('fl-2615', 3.12, 0.38, 0.12, -10),
        g.sticker('fl-1f680', 5.68, 0.7, 0.14, 20),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [capToss, thesis, yearbook, reportCard, diplomaExe, gradNight, farOut, done, nextChapter]
