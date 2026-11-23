import { designed, gradient, keyline, POLAROID, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import type { Idea } from '../index'

const rotate = <T extends { rotation: number }>(item: T, rotation: number): T => ({ ...item, rotation })
const circle = (g: Grid, x: number, y: number, size: number, fill: string) => g.shape('ellipse', x, y, size, (size * 1080) / 1350, fill)
const seg = (g: Grid, x1: number, y1: number, x2: number, y2: number, color: string, width: number, kind: 'line' | 'arrow' = 'line') => {
  const dx = (x2 - x1) * 1080
  const dy = (y2 - y1) * 1350
  const len = Math.hypot(dx, dy)
  const h = Math.max(width * 3, 12)
  const cx = (x1 + x2) / 2
  const cy = (y1 + y2) / 2
  return g.shape(kind, cx - len / 2160, cy - h / 2700, len / 1080, h / 1350, 'none', (Math.atan2(dy, dx) * 180) / Math.PI, { stroke: { color, width } })
}

const noDaysOff: Idea = {
  occasion: 'fitness',
  samples: ['fitness/1077.jpg', 'fitness/770.jpg', 'fitness/281.jpg', 'fitness/841.jpg', 'fitness/839.jpg', 'fitness/904.jpg', 'friends/390.jpg', 'fitness/173.jpg'],
  ...designed({ id: 'fitness-no-days-off', name: 'No days off', tags: ['fitness', 'bold'], slots: 8, slides: 5 }, (g) => {
    const noir = { frame: 'keyline' as const, borderColor: '#F5F5F5', shadow: { color: 'rgba(0,0,0,0.6)', blur: 24, offsetY: 10 }, filter: 'noir' as const }
    return {
      background: gradient(160, [0, '#0D0D0D'], [1, '#1E1E1E']),
      slots: [
        g.slot(0.1, 0.52, 0.56, 0.42, noir, -4),
        g.slot(0.74, 0.58, 0.52, 0.28, noir, 3),
        g.slot(1.4, 0.62, 0.36, 0.28, noir, -3),
        g.slot(1.66, 0.1, 0.66, 0.38, noir, 2),
        g.slot(2.42, 0.12, 0.42, 0.34, noir, 3),
        g.slot(2.72, 0.58, 0.58, 0.34, noir, -3),
        g.slot(3.38, 0.56, 0.48, 0.34, noir, 4),
        g.slot(3.66, 0.08, 0.62, 0.36, noir, -3),
      ],
      underlay: [
        rotate(g.shape('rect', 0.5, 0.64, 1.1, 0.09, '#C6FF00'), -12),
        rotate(g.shape('rect', 1.55, 0.22, 1.0, 0.07, '#FF3D00'), -12),
        rotate(g.shape('rect', 2.55, 0.7, 1.05, 0.09, '#C6FF00'), -12),
        rotate(g.shape('rect', 3.6, 0.2, 0.95, 0.07, '#FF3D00'), -12),
        rotate(g.shape('rect', 4.3, 0.86, 0.9, 0.06, '#C6FF00'), -12),
      ],
      decorations: [
        g.text('headline', 'NO DAYS\nOFF', 0.06, 0.04, 0.9, { fontSize: 250, italic: true, color: '#C6FF00', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('date', 'WEEK 12 · HALF MARATHON PREP', 0.07, 0.42, 0.86, { fontSize: 56, color: '#FFFFFF', align: 'left', letterSpacing: 4 }),
        g.text('caption', 'SWIPE →', 0.74, 0.925, 0.22, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#0D0D0D', letterSpacing: 2, pill: { color: '#C6FF00', padding: 14 } }),
        g.text('headline', 'PR: 100 KG', 1.08, 0.08, 0.56, { fontSize: 120, italic: true, color: '#FFFFFF', align: 'left', shadow: null }),
        g.text('date', '(WE SCREAMED)', 1.08, 0.2, 0.56, { fontSize: 64, color: '#C6FF00', align: 'left', letterSpacing: 6 }),
        g.text('headline', '5:42 /KM', 2.06, 0.55, 0.62, { fontSize: 130, italic: true, color: '#C6FF00', align: 'left', shadow: null }),
        g.text('date', 'AND COUNTING', 2.07, 0.68, 0.6, { fontSize: 60, color: '#FFFFFF', align: 'left', letterSpacing: 8 }),
        g.text('headline', 'LEG DAY\nSURVIVED', 3.07, 0.08, 0.56, { fontSize: 110, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'BARELY', 3.08, 0.27, 0.2, { fontFamily: 'Inter', fontSize: 26, fontWeight: 700, color: '#0D0D0D', letterSpacing: 4, pill: { color: '#FF3D00', padding: 12 } }),
        g.text('headline', 'SEE YOU\nAT 6AM', 4.08, 0.5, 0.86, { fontSize: 200, italic: true, color: '#C6FF00', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'ALARM SET · SHOES BY THE DOOR', 4.09, 0.8, 0.8, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'left', letterSpacing: 4 }),
        g.sticker('ph-barbell', 4.62, 0.22, 0.26, -12, '#C6FF00'),
        g.sticker('ph-lightning', 0.86, 0.36, 0.12, 14, '#FF3D00'),
        g.sticker('fl-1f525', 1.82, 0.5, 0.12, 8),
        g.sticker('ph-timer', 2.88, 0.42, 0.12, -10, '#C6FF00'),
        g.sticker('retro-sparkle-burst', 3.86, 0.46, 0.1, 0, '#C6FF00'),
        g.sticker('fl-1f3c6', 4.4, 0.9, 0.08, 6),
      ],
    }
  }),
}

const trainingLog: Idea = {
  occasion: 'fitness',
  samples: ['fitness/839.jpg', 'fitness/841.jpg', 'fitness/770.jpg', 'fitness/1077.jpg', 'fitness/173.jpg'],
  ...designed({ id: 'fitness-training-log', name: 'Training log', tags: ['fitness', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const line = { ...keyline('#FFFFFF'), shadow: { color: 'rgba(17,17,17,0.14)', blur: 16, offsetY: 6 }, filter: 'cool' as const }
    const pts: [number, number][] = [[0.04, 0.6], [0.36, 0.55], [0.72, 0.58], [1.08, 0.5], [1.46, 0.53], [1.86, 0.45], [2.22, 0.48], [2.6, 0.4], [2.98, 0.43], [3.36, 0.34]]
    const chart = pts.slice(1).map(([x, y], i) => seg(g, pts[i][0], pts[i][1], x, y, '#0066FF', 8))
    const dots = pts.map(([x, y]) => g.shape('ellipse', x - 0.012, y - 0.01, 0.024, 0.0192, '#F4F4F2', 0, { stroke: { color: '#0066FF', width: 6 } }))
    const rules = [0.2, 0.4, 0.6, 0.8].map((y) => g.shape('line', 0, y - 0.002, 4, 0.004, 'none', 0, { stroke: { color: '#D0D0CC', width: 2 } }))
    const mono = (text: string, x: number, y: number, w: number, color = '#111111') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, color, align: 'left', letterSpacing: 2, lineHeight: 1.5 })
    return {
      background: texture('concrete', ['#F4F4F2', '#E9E9E5', '#D6D6D1'], 4),
      slots: [
        g.slot(0.32, 0.64, 0.6, 0.3, line),
        g.slot(1.1, 0.08, 0.54, 0.34, line),
        g.slot(1.7, 0.64, 0.6, 0.3, line),
        g.slot(2.62, 0.06, 0.6, 0.3, line),
        g.slot(3.44, 0.06, 0.48, 0.24, line),
      ],
      underlay: rules,
      decorations: [
        ...chart,
        seg(g, 3.36, 0.34, 3.86, 0.42, '#FF5C39', 8, 'arrow'),
        ...dots,
        g.text('headline', 'TRAINING\nLOG 07', 0.08, 0.07, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 170, color: '#111111', align: 'left', lineHeight: 1.0, shadow: null }),
        mono('BLOCK 3 OF 4 · MAR—APR', 0.09, 0.335, 0.8, '#0066FF'),
        mono('01/04', 0.8, 0.03, 0.14),
        mono('02/04', 1.8, 0.03, 0.14),
        mono('03/04', 2.8, 0.03, 0.14),
        mono('04/04', 3.8, 0.03, 0.14),
        g.text('caption', '→ NEXT ENTRY', 0.08, 0.9, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#F4F4F2', pill: { color: '#111111', padding: 12 } }),
        mono('FIG. 1 — the climb', 0.33, 0.95, 0.5),
        mono('DIST 12.4 KM\nHR 152 AVG\nMOOD: smug', 1.1, 0.66, 0.5),
        mono('FIG. 2 — long run, slow tea', 1.1, 0.43, 0.6),
        mono('INTERVALS 8×400\nREST 90 SEC\nLEGS: jelly', 2.36, 0.66, 0.5),
        mono('FIG. 3 — dawn session ↗', 2.04, 0.375, 0.5),
        g.text('headline', 'PROGRESS,\nNOT\nPERFECTION.', 3.08, 0.56, 0.86, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 118, color: '#111111', align: 'left', lineHeight: 1.0, shadow: null }),
        mono('NEXT BLOCK STARTS MONDAY', 3.09, 0.9, 0.8, '#FF5C39'),
        g.sticker('ph-heartbeat', 1.78, 0.2, 0.1, 0, '#0066FF'),
        g.sticker('ph-sneaker', 2.04, 0.2, 0.1, -8, '#111111'),
        g.sticker('ph-target', 3.62, 0.4, 0.1, 0, '#FF5C39'),
      ],
    }
  }),
}

const sweatClub: Idea = {
  occasion: 'fitness',
  samples: ['fitness/839.jpg', 'friends/390.jpg', 'fitness/281.jpg', 'fitness/770.jpg', 'fitness/904.jpg', 'fitness/841.jpg', 'summer/845.jpg', 'fitness/1077.jpg', 'fitness/173.jpg'],
  ...designed({ id: 'fitness-sweat-club', name: 'Sweat club', tags: ['fitness', 'scrapbook'], slots: 9, slides: 5 }, (g) => {
    const pol = { ...POLAROID, filter: 'vivid' as const }
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, filter: 'vivid' as const }
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    return {
      background: texture('paper', ['#FFF4E6', '#F2DFC6'], 6),
      slots: [
        g.slot(0.16, 0.34, 0.6, 0.48, pol, 3),
        g.slot(0.8, 0.62, 0.42, 0.3, print, -6),
        g.slot(1.3, 0.58, 0.42, 0.32, pol, 4),
        g.slot(1.72, 0.08, 0.5, 0.36, print, 5),
        g.slot(2.32, 0.5, 0.4, 0.34, pol, -4),
        g.slot(2.76, 0.58, 0.44, 0.3, print, 6),
        g.slot(3.3, 0.5, 0.48, 0.38, pol, -3),
        g.slot(3.74, 0.1, 0.5, 0.34, print, 4),
        g.slot(4.46, 0.14, 0.42, 0.32, pol, -6),
      ],
      underlay: [
        rotate(g.shape('paper', 1.12, 0.1, 0.5, 0.4, '#FFFFFF'), -3),
        rotate(g.shape('torn-strip', 2.2, 0.2, 0.86, 0.13, '#5B5F97'), -4),
        circle(g, 3.0, 0.12, 0.36, '#00C2A8'),
        rotate(g.shape('rect', 4.02, 0.5, 0.92, 0.36, '#FF477E', 0, { cornerRadius: 28 }), 2),
      ],
      decorations: [
        g.text('headline', 'the sweat\nclub', 0.06, 0.04, 0.88, { fontFamily: 'Permanent Marker', fontSize: 160, uppercase: false, color: '#FF477E', align: 'left', lineHeight: 1.0, shadow: { color: '#5B5F97', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'est. january · members: 4', 0.08, 0.87, 0.6, { fontFamily: 'Caveat', fontSize: 44, fontWeight: 700, color: '#5B5F97', align: 'left' }),
        g.sticker('scribbles-curved-arrow', 0.82, 0.38, 0.14, 20, '#FF477E'),
        g.tape(0.46, 0.345, -4),
        g.tape(1.0, 0.61, 8),
        g.text('caption', 'week 1 streak', 1.16, 0.13, 0.42, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: '#FF477E' }),
        ...days.map((d, i) => g.text('caption', d, 1.16 + i * 0.06, 0.23, 0.05, { fontFamily: 'Space Mono', fontSize: 38, fontWeight: 700, color: '#5B5F97' })),
        ...days.slice(0, 5).map((_, i) => g.sticker('scribbles-tick', 1.16 + i * 0.06, 0.285, 0.055, -6 + i * 3, '#00C2A8')),
        g.text('caption', '5 of 7. not bad.', 1.16, 0.36, 0.42, { fontFamily: 'Poppins', fontSize: 30, fontWeight: 700, color: '#111111' }),
        g.tape(1.97, 0.075, -6),
        g.text('caption', 'leg day survivors', 2.24, 0.215, 0.8, { fontFamily: 'Permanent Marker', fontSize: 58, color: '#FFF4E6' }),
        g.tape(2.52, 0.49, 5),
        g.sticker('fl-1f45f', 2.2, 0.86, 0.12, -10),
        g.sticker('labels-rosette', 3.06, 0.14, 0.24, 8),
        g.text('caption', 'PR!', 3.12, 0.205, 0.14, { fontFamily: 'Permanent Marker', fontSize: 56, color: '#111111' }),
        g.text('caption', '5 sessions, 0 excuses', 3.2, 0.9, 0.66, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: '#5B5F97', align: 'left' }),
        g.tape(3.99, 0.1, -3),
        g.text('headline', 'we can do\nhard things', 4.08, 0.56, 0.84, { fontFamily: 'Permanent Marker', fontSize: 104, uppercase: false, color: '#FFF4E6', lineHeight: 1.1, shadow: null }),
        g.text('caption', 'see you thursday, team', 4.12, 0.8, 0.76, { fontFamily: 'Caveat', fontSize: 50, fontWeight: 700, color: '#FFD000' }),
        g.sticker('scribbles-doodle-star', 0.88, 0.06, 0.1, 12, '#FFD000'),
        g.sticker('scribbles-doodle-star', 1.94, 0.5, 0.1, -8, '#FFD000'),
        g.sticker('scribbles-doodle-star', 2.94, 0.9, 0.08, 10, '#FFD000'),
        g.sticker('scribbles-doodle-star', 4.86, 0.06, 0.09, -12, '#FFD000'),
      ],
    }
  }),
}

const raceBib: Idea = {
  occasion: 'fitness',
  samples: ['fitness/770.jpg', 'fitness/173.jpg', 'fitness/1077.jpg', 'road-trip/563.jpg', 'friends/390.jpg', 'fitness/839.jpg'],
  ...designed({ id: 'fitness-race-bib', name: 'Race bib', tags: ['fitness', 'stationery'], slots: 6, slides: 4 }, (g) => {
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: { color: 'rgba(40,8,0,0.35)', blur: 22, offsetY: 10 }, filter: 'warm' as const }
    const mono = (text: string, x: number, y: number, w: number, color: string, size = 28, align: 'left' | 'center' = 'left') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color, align, letterSpacing: 2, lineHeight: 1.45 })
    const pins = (x: number, y: number, w: number, h: number) => [[x + 0.03, y + 0.025], [x + w - 0.055, y + 0.025], [x + 0.03, y + h - 0.045], [x + w - 0.055, y + h - 0.045]].map(([px, py]) => circle(g, px, py, 0.025, '#B9C0C9'))
    return {
      background: gradient(180, [0, '#D04A2C'], [1, '#A9361F']),
      slots: [
        g.slot(0.08, 0.63, 0.6, 0.31, print, 2),
        g.slot(0.76, 0.6, 0.5, 0.3, print, -3),
        g.slot(1.66, 0.1, 0.64, 0.4, print, 2),
        g.slot(2.36, 0.5, 0.58, 0.42, print, -2),
        g.slot(3.1, 0.66, 0.42, 0.28, print, -3),
        g.slot(3.56, 0.64, 0.38, 0.3, print, 4),
      ],
      underlay: [
        ...[0.045, 0.5, 0.955].map((y) => g.shape('rect', 0, y - 0.003, 4, 0.006, 'rgba(255,255,255,0.85)')),
        g.shape('rect', 0.08, 0.06, 0.84, 0.5, '#FFFFFF', 0, { cornerRadius: 18 }),
        g.shape('rect', 0.08, 0.06, 0.84, 0.085, '#14213D', 0, { cornerRadius: 18 }),
        ...pins(0.08, 0.06, 0.84, 0.5),
        rotate(g.shape('rect', 1.08, 0.08, 0.48, 0.44, '#FFFDF7'), -3),
      ],
      decorations: [
        mono('CITY HALF MARATHON · 2026', 0.1, 0.078, 0.8, '#FFFFFF', 30, 'center'),
        g.text('date', '0427', 0.08, 0.15, 0.84, { fontSize: 330, color: '#14213D', letterSpacing: 6, lineHeight: 1.0 }),
        mono('RUNNER: ALEX R. · WAVE B', 0.1, 0.41, 0.8, '#D04A2C', 30, 'center'),
        g.shape('rect', 0.3, 0.475, 0.4, 0.035, '#FFD23F', 0, { cornerRadius: 8 }),
        mono('GOAL: SUB-2', 0.3, 0.474, 0.4, '#14213D', 26, 'center'),
        g.text('caption', 'SWIPE →', 0.74, 0.925, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#14213D', pill: { color: '#FFD23F', padding: 14 } }),
        rotate(mono('SPLITS', 1.14, 0.11, 0.36, '#D04A2C', 34), -3),
        rotate(mono('KM 5 ...... 27:40\nKM 10 ..... 55:12\nKM 15 ... 1:24:03\nKM 21 ... 1:58:46', 1.13, 0.18, 0.4, '#14213D', 30), -3),
        rotate(mono('NEW PB ✓', 1.14, 0.42, 0.36, '#D04A2C', 40), -3),
        g.text('date', 'SUB-2\nOR BUST', 1.36, 0.58, 0.62, { fontSize: 150, color: '#FFD23F', align: 'left', letterSpacing: 4, lineHeight: 0.95, shadow: { color: 'rgba(20,33,61,0.5)', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('date', 'KM 18:\nWHY DID I\nSIGN UP', 2.36, 0.08, 0.46, { fontSize: 96, color: '#FFFFFF', align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
        g.sticker('fl-1f3c5', 2.82, 0.08, 0.36, -8),
        g.text('date', 'SAME RACE,\nNEXT YEAR?', 3.08, 0.36, 0.86, { fontSize: 140, color: '#FFFFFF', align: 'left', letterSpacing: 3, lineHeight: 0.95, shadow: { color: 'rgba(20,33,61,0.5)', blur: 0, offsetX: 6, offsetY: 6 } }),
        rotate(g.text('caption', 'FINISHER · 1:58:46', 3.32, 0.15, 0.6, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#14213D', pill: { color: '#FFFFFF', padding: 16 } }), 4),
        g.sticker('ph-sneaker-move', 0.74, 0.5, 0.1, -8, '#FFD23F'),
        g.sticker('ph-timer', 2.04, 0.86, 0.1, 10, '#FFFFFF'),
        g.sticker('fl-1f4a6', 3.04, 0.6, 0.09, -6),
      ],
    }
  }),
}

const nightRun: Idea = {
  occasion: 'fitness',
  samples: ['fitness/904.jpg', 'fitness/770.jpg', 'fitness/281.jpg', 'fitness/1077.jpg', 'summer/845.jpg', 'fitness/841.jpg', 'fitness/173.jpg', 'friends/390.jpg', 'fitness/839.jpg', 'fitness/585.jpg'],
  ...designed({ id: 'fitness-night-run', name: 'Night run club', tags: ['fitness', 'neon'], slots: 10, slides: 6 }, (g) => {
    const pink = '#FF2E97'
    const cyan = '#00F0FF'
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 30, offsetY: 0 }, filter: 'cool' as const })
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const beat: [number, number][] = [[0, 0.53]]
    for (let s = 0; s < 6; s++) beat.push([s + 0.4, 0.53], [s + 0.46, 0.47], [s + 0.52, 0.6], [s + 0.58, 0.43], [s + 0.64, 0.53])
    beat.push([6, 0.53])
    const line = (c: string, w: number) => beat.slice(1).map(([x, y], i) => seg(g, beat[i][0], beat[i][1], x, y, c, w))
    return {
      background: gradient(0, [0, '#090B2A'], [0.5, '#2A0845'], [1, '#090B2A']),
      slots: [
        g.slot(0.1, 0.63, 0.6, 0.31, neon(pink)),
        g.slot(0.78, 0.65, 0.46, 0.27, neon(cyan), 3),
        g.slot(1.28, 0.08, 0.44, 0.34, neon(cyan), -2),
        g.slot(1.8, 0.1, 0.5, 0.33, neon(pink), 2),
        g.slot(2.36, 0.62, 0.4, 0.32, neon(pink), -3),
        g.slot(2.84, 0.66, 0.48, 0.27, neon(cyan), 2),
        g.slot(3.62, 0.08, 0.66, 0.36, neon(cyan), -2),
        g.slot(3.4, 0.65, 0.44, 0.29, neon(pink), 3),
        g.slot(4.7, 0.62, 0.6, 0.31, neon(pink), -2),
        g.slot(5.44, 0.64, 0.46, 0.29, neon(cyan), 3),
      ],
      underlay: [...line('rgba(255,46,151,0.28)', 22), ...line(pink, 6)],
      decorations: [
        g.text('handwritten', 'night run', 0.06, 0.04, 0.88, { fontFamily: 'Pacifico', fontSize: 170, color: '#FFE3F1', shadow: glow(pink) }),
        g.text('date', 'C L U B', 0.06, 0.26, 0.88, { fontSize: 150, color: cyan, letterSpacing: 10, shadow: glow(cyan) }),
        g.text('caption', 'THURSDAYS · 9PM · RIVERSIDE', 0.06, 0.4, 0.88, { fontFamily: 'Space Mono', fontSize: 30, fontWeight: 700, color: '#FFFFFF', letterSpacing: 4 }),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#090B2A', pill: { color: cyan, padding: 12 } }),
        g.text('date', '5K AT\nMIDNIGHT', 1.3, 0.62, 0.6, { fontSize: 120, color: '#FFFFFF', align: 'left', letterSpacing: 4, lineHeight: 0.95, shadow: glow(pink) }),
        g.text('handwritten', 'pace: vibes', 1.3, 0.84, 0.6, { fontFamily: 'Pacifico', fontSize: 56, color: cyan, align: 'left', shadow: glow(cyan) }),
        g.text('date', 'CITY LIGHTS\nAS FINISH LINE', 2.36, 0.12, 0.62, { fontSize: 96, color: '#FFFFFF', align: 'left', letterSpacing: 3, lineHeight: 1.0, shadow: glow(cyan) }),
        g.text('caption', 'KM 3 · 24°C · NO TRAFFIC', 3.06, 0.12, 0.52, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#090B2A', align: 'left', pill: { color: pink, padding: 14 } }),
        g.text('handwritten', 'still\nglowing', 4.38, 0.12, 0.56, { fontFamily: 'Pacifico', fontSize: 96, color: '#FFE3F1', align: 'left', lineHeight: 1.15, shadow: glow(pink) }),
        g.text('handwritten', 'same time\nnext thursday?', 5.06, 0.08, 0.88, { fontFamily: 'Pacifico', fontSize: 104, color: '#FFE3F1', lineHeight: 1.2, shadow: glow(pink) }),
        g.text('caption', 'BRING A FRIEND · BRING A HEADLAMP', 5.06, 0.38, 0.88, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: cyan, letterSpacing: 2 }),
        g.sticker('ph-moon-stars', 0.86, 0.48, 0.1, -10, '#F9F871'),
        g.sticker('ph-sneaker-move', 2.06, 0.46, 0.12, 6, cyan),
        g.sticker('ph-person-simple-run', 3.12, 0.4, 0.12, 0, pink),
        g.sticker('ph-lightning', 4.32, 0.86, 0.1, 12, '#F9F871'),
        g.sticker('ph-heartbeat', 5.82, 0.48, 0.12, 0, pink),
        g.sticker('twinkle', 1.94, 0.02, 0.06, 0, '#F9F871'),
        g.sticker('twinkle', 4.94, 0.5, 0.05, 0, '#FFFFFF'),
      ],
    }
  }),
}

const getPhysical: Idea = {
  occasion: 'fitness',
  samples: ['fitness/839.jpg', 'friends/390.jpg', 'fitness/770.jpg', 'fitness/281.jpg', 'fitness/173.jpg', 'fitness/904.jpg', 'summer/845.jpg', 'fitness/841.jpg'],
  ...designed({ id: 'fitness-get-physical', name: 'Get physical', tags: ['fitness', 'retro'], slots: 8, slides: 5 }, (g) => {
    const brown = '#6B2E14'
    const rust = '#D9480F'
    const vint = { filter: 'vintage' as const }
    const pr = { frame: 'print' as const, borderColor: '#FFF6E5', shadow: SOFT_SHADOW, ...vint }
    return {
      background: gradient(0, [0, '#FFF1D6'], [1, '#FFD9AE']),
      slots: [
        g.slot(0.22, 0.42, 0.56, 0.38, { mask: { kind: 'arch' }, shadow: SOFT_SHADOW, ...vint }),
        g.slot(1.1, 0.1, 0.48, 0.44, pr, -3),
        g.square(1.5, 0.5, 0.32, { mask: { kind: 'ellipse' }, shadow: SOFT_SHADOW, ...vint }),
        g.slot(1.7, 0.08, 0.6, 0.38, pr, 3),
        g.slot(2.4, 0.42, 0.38, 0.38, { mask: { kind: 'arch' }, shadow: SOFT_SHADOW, ...vint }),
        g.slot(2.84, 0.5, 0.42, 0.3, pr, -3),
        g.slot(3.6, 0.08, 0.62, 0.38, pr, 2),
        g.slot(4.48, 0.1, 0.42, 0.34, pr, 4),
      ],
      underlay: [
        g.sticker('retro-sunburst', 0.1, 0.3, 0.8, 0, '#FFC46B'),
        g.sticker('retro-sunburst', 3.1, 0.42, 0.42, 0, '#FFC46B'),
        ...[['#F46036', 0.84], ['#F6AE2D', 0.87], ['#2E86AB', 0.9], [brown, 0.93]].map(([c, y]) => g.shape('rect', 0, y as number, 5, 0.03, c as string)),
      ],
      decorations: [
        g.text('headline', "LET'S GET\nPHYSICAL", 0.06, 0.04, 0.88, { fontFamily: 'Abril Fatface', fontSize: 160, color: brown, lineHeight: 1.0, shadow: { color: '#F6AE2D', blur: 0, offsetX: 7, offsetY: 7 } }),
        g.text('handwritten', 'leg warmers mandatory', 0.06, 0.31, 0.88, { fontFamily: 'Pacifico', fontSize: 54, color: rust }),
        g.sticker('retro-cassette', 0.82, 0.5, 0.3, -8),
        g.text('caption', 'SWIPE →', 0.06, 0.765, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#FFF1D6', letterSpacing: 3, pill: { color: brown, padding: 14 } }),
        g.text('handwritten', 'step, touch,\nstep, touch', 1.16, 0.6, 0.34, { fontFamily: 'Pacifico', fontSize: 46, color: rust, align: 'left', lineHeight: 1.3 }),
        g.text('headline', 'FEEL THE\nBURN', 2.36, 0.08, 0.6, { fontFamily: 'Abril Fatface', fontSize: 120, color: rust, align: 'left', lineHeight: 1.0, shadow: { color: '#F6AE2D', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.text('handwritten', 'warm-up: 2 min\ncool-down: never', 3.06, 0.1, 0.54, { fontFamily: 'Pacifico', fontSize: 54, color: brown, align: 'left', lineHeight: 1.35 }),
        g.sticker('retro-smiley', 3.28, 0.5, 0.26, -8),
        g.text('caption', 'CLASS OF 7AM', 3.6, 0.5, 0.36, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#FFF1D6', letterSpacing: 3, pill: { color: '#2E86AB', padding: 14 } }),
        g.text('headline', 'SAME TIME,\nSAME SWEAT', 4.06, 0.52, 0.88, { fontFamily: 'Abril Fatface', fontSize: 116, color: brown, lineHeight: 1.0, shadow: { color: '#F6AE2D', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'class dismissed, darlings', 4.06, 0.73, 0.88, { fontFamily: 'Pacifico', fontSize: 46, color: rust }),
        g.sticker('retro-daisy', 1.86, 0.5, 0.14, 12),
        g.sticker('retro-rainbow', 2.66, 0.84, 0.18, -6),
        g.sticker('retro-flower-power', 4.1, 0.38, 0.12, -12),
        g.sticker('retro-y2k-star', 0.88, 0.3, 0.08, 10),
      ],
    }
  }),
}

const personalBest: Idea = {
  occasion: 'fitness',
  samples: ['fitness/770.jpg', 'fitness/839.jpg', 'fitness/281.jpg', 'friends/390.jpg', 'summer/845.jpg'],
  ...designed({ id: 'fitness-personal-best', name: 'Personal best era', tags: ['fitness', 'y2k'], slots: 5, slides: 3 }, (g) => {
    const ink = '#2B2560'
    const fade = { filter: 'fade' as const }
    const chrome = { color: '#F7F7FF', stroke: { color: ink, width: 5 }, shadow: { color: '#FF5FD2', blur: 0, offsetX: 8, offsetY: 8 } }
    const capsule = (r: number) => ({ frame: 'keyline' as const, borderColor: '#FFFFFF', cornerRadius: r, shadow: { color: 'rgba(43,37,96,0.28)', blur: 26, offsetY: 10 }, ...fade })
    return {
      background: texture('mesh', ['#E6E0FF', '#AFC3FF', '#FFC9EE', '#CFF4FF'], 11),
      slots: [
        g.slot(0.12, 0.38, 0.62, 0.5, { mask: { kind: 'blob', seed: 3 }, shadow: { color: 'rgba(43,37,96,0.3)', blur: 30, offsetY: 12 }, ...fade }),
        g.slot(0.8, 0.62, 0.44, 0.3, capsule(160), 4),
        g.slot(1.3, 0.5, 0.42, 0.4, capsule(60), -3),
        g.slot(1.7, 0.08, 0.6, 0.34, capsule(200), 3),
        g.square(2.48, 0.08, 0.42, { mask: { kind: 'ellipse' }, shadow: { color: 'rgba(43,37,96,0.3)', blur: 30, offsetY: 12 }, ...fade }),
      ],
      underlay: [
        g.sticker('retro-orb-ring', 0.5, 0.3, 0.46, -10),
        g.sticker('retro-orb', 2.0, 0.52, 0.32, 0),
      ],
      decorations: [
        g.text('headline', 'PERSONAL\nBEST ERA', 0.06, 0.05, 0.88, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 130, lineHeight: 1.0, ...chrome }),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.text('headline', 'NEW PR\nUNLOCKED', 1.06, 0.08, 0.58, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 86, align: 'left', lineHeight: 1.0, ...chrome, shadow: { color: '#7FE7FF', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'DEADLIFT · 120 KG · NO BIG DEAL', 1.06, 0.3, 0.58, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#FFFFFF', align: 'left', pill: { color: '#FF5FD2', padding: 14 } }),
        g.text('caption', 'loading strength...\n████████░░ 80%', 1.06, 0.38, 0.58, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.4 }),
        g.text('headline', 'MAIN\nCHARACTER\nENERGY', 2.08, 0.5, 0.86, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 108, lineHeight: 1.0, ...chrome }),
        g.text('caption', 'see you at the squat rack', 2.12, 0.86, 0.78, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('retro-chrome-sparkle', 0.78, 0.36, 0.16, 10),
        g.sticker('retro-y2k-star', 0.06, 0.84, 0.12, -12),
        g.sticker('retro-chrome-sparkle', 1.86, 0.56, 0.12, -8),
        g.sticker('retro-y2k-star', 2.84, 0.42, 0.1, 14),
        g.sticker('bubbles-pastel-shout', 2.08, 0.06, 0.26, -6),
        g.text('caption', 'beast\nmode', 2.12, 0.135, 0.18, { fontFamily: 'Poppins', fontSize: 34, fontWeight: 700, color: ink, lineHeight: 1.0 }),
      ],
    }
  }),
}

const coverStory: Idea = {
  occasion: 'fitness',
  samples: ['fitness/770.jpg', 'fitness/839.jpg', 'fitness/1077.jpg', 'fitness/841.jpg', 'fitness/904.jpg', 'fitness/173.jpg'],
  ...designed({ id: 'fitness-cover-story', name: 'Cover story', tags: ['fitness', 'magazine'], slots: 6, slides: 4 }, (g) => {
    const red = '#E63946'
    const ink = '#161616'
    const film = { filter: 'film' as const }
    const pg = { frame: 'none' as const, shadow: { color: 'rgba(0,0,0,0.18)', blur: 18, offsetY: 6 }, ...film }
    const soft = { color: 'rgba(0,0,0,0.45)', blur: 16, offsetX: 0, offsetY: 3 }
    const bars = [0, 3, 5, 6, 9, 11, 14, 15, 17, 20, 22, 23, 26, 28, 31].map((b, i) => g.shape('rect', 0.72 + b * 0.0058, 0.86, i % 3 ? 0.0035 : 0.0075, 0.065, ink))
    return {
      background: texture('linen', ['#F6F0E6', '#E6DBC9'], 5),
      slots: [
        g.slot(0, 0, 1.18, 1, { frame: 'none', ...film }),
        g.slot(1.26, 0.5, 0.4, 0.42, pg),
        g.slot(1.74, 0.14, 0.56, 0.42, pg),
        g.slot(2.4, 0.06, 0.56, 0.46, pg),
        g.slot(2.82, 0.56, 0.5, 0.36, pg),
        g.slot(3.56, 0.1, 0.38, 0.38, pg),
      ],
      underlay: [g.shape('rect', 1.18, 0.965, 2.82, 0.004, red)],
      decorations: [
        g.text('headline', 'STRONG', 0.04, 0.01, 0.92, { fontFamily: 'DM Serif Display', fontSize: 250, color: red, lineHeight: 1.0, shadow: { color: 'rgba(0,0,0,0.25)', blur: 20, offsetX: 0, offsetY: 4 } }),
        g.text('caption', 'THE 5AM ISSUE', 0.07, 0.235, 0.5, { fontFamily: 'Oswald', fontSize: 40, fontWeight: 700, color: '#FFFFFF', align: 'left', letterSpacing: 6, shadow: soft }),
        g.text('caption', '12 weeks.\n1 stubborn\nhuman.', 0.07, 0.56, 0.5, { fontFamily: 'Playfair Display', fontSize: 74, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('caption', 'PLUS: why rest days count', 0.07, 0.79, 0.5, { fontFamily: 'Oswald', fontSize: 32, fontWeight: 700, color: ink, align: 'left', letterSpacing: 2, pill: { color: '#FFD60A', padding: 12 } }),
        g.shape('rect', 0.7, 0.845, 0.22, 0.12, '#FFFFFF'),
        ...bars,
        g.text('caption', 'ISSUE 04', 0.7, 0.93, 0.22, { fontFamily: 'Space Mono', fontSize: 18, fontWeight: 700, color: ink }),
        g.text('caption', 'INSIDE →', 0.72, 0.76, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: red, padding: 12 } }),
        g.text('headline', 'Inside', 1.24, 0.06, 0.5, { fontFamily: 'DM Serif Display', fontSize: 120, uppercase: false, color: ink, align: 'left', shadow: null }),
        g.text('caption', '04  Leg day, a love story\n09  Protein & other personalities\n12  The PR we don\'t discuss', 1.25, 0.2, 0.46, { fontFamily: 'Playfair Display', fontSize: 30, color: ink, align: 'left', lineHeight: 1.7 }),
        g.shape('rect', 1.25, 0.37, 0.12, 0.006, red),
        g.text('caption', '“I don\'t run.\nExcept now\nI do.”', 2.36, 0.58, 0.42, { fontFamily: 'DM Serif Display', fontSize: 72, color: red, align: 'left', lineHeight: 1.1 }),
        g.text('caption', '— the cover star, mile 9', 2.37, 0.85, 0.42, { fontFamily: 'Space Mono', fontSize: 22, color: ink, align: 'left' }),
        g.text('caption', 'NEXT ISSUE', 3.07, 0.1, 0.4, { fontFamily: 'Oswald', fontSize: 34, fontWeight: 700, color: red, align: 'left', letterSpacing: 6 }),
        g.text('headline', 'The\nMarathon.', 3.06, 0.15, 0.48, { fontFamily: 'DM Serif Display', fontSize: 110, uppercase: false, color: ink, align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'on newsstands\nand in your feed', 3.44, 0.62, 0.5, { fontFamily: 'Playfair Display', fontSize: 54, italic: true, color: ink, align: 'left', lineHeight: 1.15 }),
        g.sticker('ph-barbell', 3.46, 0.8, 0.12, -10, red),
        g.text('caption', 'p.04', 1.88, 0.92, 0.1, { fontFamily: 'Space Mono', fontSize: 20, color: ink }),
        g.text('caption', 'p.09', 2.88, 0.92, 0.1, { fontFamily: 'Space Mono', fontSize: 20, color: ink }),
        g.text('caption', 'p.12', 3.88, 0.92, 0.1, { fontFamily: 'Space Mono', fontSize: 20, color: ink }),
      ],
    }
  }),
}

const sunriseMiles: Idea = {
  occasion: 'fitness',
  samples: ['fitness/173.jpg', 'fitness/770.jpg', 'fitness/839.jpg', 'fitness/904.jpg', 'summer/845.jpg', 'fitness/1077.jpg', 'friends/390.jpg', 'fitness/281.jpg', 'hiking/177.jpg', 'fitness/841.jpg', 'fitness/585.jpg'],
  ...designed({ id: 'fitness-sunrise-miles', name: 'Sunrise miles', tags: ['fitness', 'sky'], slots: 11, slides: 7 }, (g) => {
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 14, shadow: { color: 'rgba(60,20,40,0.3)', blur: 24, offsetY: 10 }, filter: 'warm' as const }
    const soft = { color: 'rgba(70,25,40,0.45)', blur: 18, offsetX: 0, offsetY: 4 }
    const mile = (t: string, x: number, y: number) => g.text('caption', t, x, y, 0.4, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#3A1C32', letterSpacing: 3, align: 'left', pill: { color: '#FFE3B3', padding: 14 } })
    return {
      background: sky('qwantani_dusk_2_puresky', 0.08, 0),
      slots: [
        g.slot(0.14, 0.58, 0.56, 0.36, card, -2),
        g.slot(0.78, 0.62, 0.44, 0.3, card, 3),
        g.slot(1.3, 0.1, 0.42, 0.34, card, -3),
        g.slot(1.78, 0.06, 0.5, 0.32, card, 2),
        g.slot(2.36, 0.5, 0.44, 0.34, card, -2),
        g.slot(2.84, 0.6, 0.46, 0.3, card, 3),
        g.slot(3.4, 0.6, 0.38, 0.3, card, -3),
        g.slot(3.8, 0.08, 0.48, 0.34, card, 2),
        g.slot(4.24, 0.5, 0.42, 0.38, card, -3),
        g.slot(4.72, 0.6, 0.52, 0.32, card, 2),
        g.slot(5.72, 0.08, 0.56, 0.36, card, -2),
      ],
      underlay: [
        g.shape('line', 0, 0.468, 7, 0.006, 'none', 0, { stroke: { color: 'rgba(255,255,255,0.75)', width: 4 } }),
        ...[1, 2, 3, 4, 5, 6].map((m) => circle(g, m - 0.5 - 0.012, 0.459, 0.024, '#FFFFFF')),
      ],
      decorations: [
        g.text('headline', '5AM\nCLUB', 0.06, 0.04, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 250, color: '#FFFFFF', lineHeight: 1.0, shadow: soft }),
        g.text('handwritten', 'sunrise miles with the crew', 0.06, 0.42, 0.88, { fontFamily: 'Dancing Script', fontSize: 64, fontWeight: 700, color: '#FFF4E0', shadow: soft }),
        g.text('caption', 'SWIPE →', 0.76, 0.53, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#3A1C32', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 12 } }),
        mile('MILE 1 · 5:12 AM', 1.3, 0.5),
        g.text('handwritten', 'coffee is\nthe reward', 1.3, 0.6, 0.6, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('caption', 'the sky did\nthat for us', 2.34, 0.1, 0.62, { fontFamily: 'Playfair Display', fontSize: 84, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        mile('MILE 3 · PINK SKY', 2.36, 0.36),
        g.text('headline', 'GOLDEN\nPACE', 3.06, 0.08, 0.7, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 140, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        mile('MILE 4 · 6:14 AM', 3.07, 0.33),
        g.text('handwritten', 'no one else\nwas awake', 4.3, 0.12, 0.66, { fontFamily: 'Dancing Script', fontSize: 80, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        mile('MILE 6 · 6:48 AM', 5.08, 0.1),
        g.text('headline', 'FINAL MILE\n= BEST MILE', 5.3, 0.54, 0.66, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 96, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('headline', 'the sun\nalways shows up.\nso do we.', 6.06, 0.5, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 92, uppercase: false, color: '#FFFFFF', lineHeight: 1.1, shadow: soft }),
        g.text('handwritten', 'same route, tomorrow', 6.06, 0.82, 0.88, { fontFamily: 'Dancing Script', fontSize: 66, fontWeight: 700, color: '#FFF4E0', shadow: soft }),
        g.sticker('fl-1f305', 6.56, 0.1, 0.22, 6),
        g.sticker('ph-sneaker-move', 2.04, 0.86, 0.1, -8, '#FFFFFF'),
        g.sticker('fl-2615', 1.86, 0.62, 0.1, 10),
        g.sticker('ph-sun-horizon', 4.06, 0.44, 0.1, 0, '#FFFFFF'),
        g.sticker('ph-heartbeat', 5.9, 0.86, 0.1, 0, '#FFFFFF'),
      ],
    }
  }),
}

export const IDEAS: Idea[] = [noDaysOff, trainingLog, sweatClub, raceBib, nightRun, getPhysical, personalBest, coverStory, sunriseMiles]
