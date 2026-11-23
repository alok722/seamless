import { designed, gradient, keyline, POLAROID, sky, SOFT_SHADOW, texture, type Grid } from '../../designed/dsl'
import { idea } from '../idea'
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

const noDaysOff = idea(
  'fitness',
  ['fitness/770.jpg', 'fitness/1077.jpg', 'fitness/281.jpg', 'fitness/839.jpg', 'fitness/904.jpg', 'fitness/173.jpg'],
  designed({ id: 'fitness-no-days-off', name: 'No days off', tags: ['fitness', 'bold'], slots: 6, slides: 5 }, (g) => {
    const noir = { frame: 'keyline' as const, borderColor: '#F5F5F5', shadow: { color: 'rgba(0,0,0,0.6)', blur: 24, offsetY: 10 }, filter: 'noir' as const }
    return {
      background: gradient(160, [0, '#0D0D0D'], [1, '#1E1E1E']),
      slots: [
        g.slot(0.06, 0.2, 0.98, 0.64, noir, -3),
        g.slot(1.12, 0.5, 0.84, 0.44, noir, 3),
        g.slot(1.74, 0.06, 0.94, 0.48, noir, -2),
        g.slot(2.6, 0.54, 0.84, 0.42, noir, 3),
        g.slot(3.3, 0.06, 0.96, 0.5, noir, -3),
        g.slot(4.34, 0.08, 0.6, 0.46, noir, 4),
      ],
      underlay: [
        rotate(g.shape('rect', 0.5, 0.84, 1.2, 0.08, '#FF3D00'), -12),
        rotate(g.shape('rect', 1.5, 0.42, 1.0, 0.06, '#FF3D00'), -12),
        rotate(g.shape('rect', 2.5, 0.5, 1.1, 0.08, '#C6FF00'), -12),
        rotate(g.shape('rect', 3.6, 0.5, 1.0, 0.06, '#FF3D00'), -12),
        rotate(g.shape('rect', 4.3, 0.9, 0.9, 0.06, '#C6FF00'), -12),
      ],
      decorations: [
        g.text('headline', 'NO DAYS OFF', 0.06, 0.045, 0.9, { fontSize: 180, italic: true, color: '#C6FF00', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', 'SWIPE →', 0.74, 0.9, 0.22, { fontFamily: 'Inter', fontSize: 28, fontWeight: 700, color: '#0D0D0D', letterSpacing: 2, pill: { color: '#C6FF00', padding: 14 } }),
        g.text('headline', 'PR: 100 KG\n(WE SCREAMED)', 1.08, 0.07, 0.62, { fontSize: 96, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: null }),
        g.text('headline', '5:42 /KM', 2.06, 0.62, 0.52, { fontSize: 120, italic: true, color: '#C6FF00', align: 'left', shadow: null }),
        g.text('headline', 'LEG DAY\nSURVIVED', 3.5, 0.62, 0.48, { fontSize: 104, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('headline', 'SEE YOU\nAT 6AM', 4.08, 0.6, 0.86, { fontSize: 190, italic: true, color: '#C6FF00', align: 'left', lineHeight: 1.0, shadow: null }),
        g.sticker('ph-lightning', 0.86, 0.03, 0.11, 14, '#FF3D00'),
        g.sticker('fl-1f525', 1.62, 0.42, 0.12, 8),
        g.sticker('ph-timer', 2.5, 0.84, 0.12, -10, '#C6FF00'),
        g.sticker('ph-barbell', 4.66, 0.48, 0.22, -12, '#C6FF00'),
        g.sticker('fl-1f3c6', 3.36, 0.82, 0.1, 6),
      ],
    }
  }),
)

const trainingLog = idea(
  'fitness',
  ['fitness/1077.jpg', 'fitness/770.jpg', 'fitness/173.jpg', 'fitness/839.jpg', 'fitness/841.jpg'],
  designed({ id: 'fitness-training-log', name: 'Training log', tags: ['fitness', 'minimal'], slots: 5, slides: 4 }, (g) => {
    const line = { ...keyline('#FFFFFF'), shadow: { color: 'rgba(17,17,17,0.14)', blur: 16, offsetY: 6 }, filter: 'cool' as const }
    const pts: [number, number][] = [[1.1, 0.535], [1.4, 0.52], [1.7, 0.528], [2.0, 0.51], [2.3, 0.518], [2.6, 0.5], [2.9, 0.508], [3.2, 0.49], [3.5, 0.496]]
    const chart = pts.slice(1).map(([x, y], i) => seg(g, pts[i][0], pts[i][1], x, y, '#0066FF', 8))
    const dots = pts.map(([x, y]) => g.shape('ellipse', x - 0.012, y - 0.01, 0.024, 0.0192, '#F4F4F2', 0, { stroke: { color: '#0066FF', width: 6 } }))
    const rules = [0.2, 0.4, 0.6, 0.8].map((y) => g.shape('line', 0, y - 0.002, 4, 0.004, 'none', 0, { stroke: { color: '#D0D0CC', width: 2 } }))
    const mono = (text: string, x: number, y: number, w: number, color = '#111111') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: 26, color, align: 'left', letterSpacing: 2, lineHeight: 1.5 })
    return {
      background: texture('concrete', ['#F4F4F2', '#E9E9E5', '#D6D6D1'], 4),
      slots: [
        g.slot(0.06, 0.29, 1.04, 0.6, line),
        g.slot(1.3, 0.05, 1.0, 0.42, line),
        g.slot(2.0, 0.57, 1.04, 0.39, line),
        g.slot(2.5, 0.05, 0.86, 0.42, line),
        g.slot(3.42, 0.05, 0.52, 0.42, line),
      ],
      underlay: rules,
      decorations: [
        ...chart,
        seg(g, 3.5, 0.496, 3.92, 0.5, '#FF5C39', 8, 'arrow'),
        ...dots,
        g.text('headline', 'TRAINING\nLOG 07', 0.08, 0.04, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 150, color: '#111111', align: 'left', lineHeight: 1.0, shadow: null }),
        g.text('caption', '→ NEXT ENTRY', 0.72, 0.915, 0.22, { fontFamily: 'Space Mono', fontSize: 24, fontWeight: 700, color: '#F4F4F2', pill: { color: '#111111', padding: 12 } }),
        mono('FIG. 2 — long run, slow tea', 1.3, 0.005, 0.7),
        mono('DIST 12.4 KM\nHR 152 AVG\nMOOD: smug\nLEGS: jelly', 1.24, 0.6, 0.6),
        g.text('headline', 'PROGRESS,\nNOT\nPERFECTION.', 3.12, 0.57, 0.84, { fontFamily: 'Oswald', fontWeight: 700, fontSize: 104, color: '#111111', align: 'left', lineHeight: 1.0, shadow: null }),
        mono('NEXT BLOCK STARTS MONDAY', 3.13, 0.9, 0.8, '#FF5C39'),
        g.sticker('ph-heartbeat', 1.72, 0.62, 0.1, 0, '#0066FF'),
        g.sticker('ph-sneaker', 2.36, 0.07, 0.1, -8, '#111111'),
        g.sticker('ph-target', 3.82, 0.55, 0.09, 0, '#FF5C39'),
      ],
    }
  }),
)

const sweatClub = idea(
  'fitness',
  ['fitness/770.jpg', 'fitness/173.jpg', 'fitness/839.jpg', 'fitness/904.jpg', 'friends/390.jpg', 'fitness/841.jpg'],
  designed({ id: 'fitness-sweat-club', name: 'Sweat club', tags: ['fitness', 'scrapbook'], slots: 6, slides: 5 }, (g) => {
    const pol = { ...POLAROID, filter: 'vivid' as const }
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: SOFT_SHADOW, filter: 'vivid' as const }
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    return {
      background: texture('paper', ['#FFF4E6', '#F2DFC6'], 6),
      slots: [
        g.slot(0.06, 0.3, 0.98, 0.6, pol, 3),
        g.slot(1.3, 0.5, 0.94, 0.45, print, -4),
        g.slot(1.76, 0.05, 0.9, 0.42, pol, 4),
        g.slot(2.68, 0.54, 0.92, 0.4, pol, -3),
        g.slot(3.2, 0.06, 0.9, 0.42, print, 3),
        g.slot(4.28, 0.05, 0.68, 0.46, pol, -5),
      ],
      underlay: [
        rotate(g.shape('paper', 1.12, 0.06, 0.52, 0.4, '#FFFFFF'), -3),
        rotate(g.shape('rect', 3.72, 0.56, 1.2, 0.36, '#FF477E', 0, { cornerRadius: 28 }), 2),
      ],
      decorations: [
        g.text('headline', 'the sweat\nclub', 0.06, 0.03, 0.88, { fontFamily: 'Permanent Marker', fontSize: 150, uppercase: false, color: '#FF477E', align: 'left', lineHeight: 1.0, shadow: { color: '#5B5F97', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.sticker('scribbles-curved-arrow', 0.8, 0.1, 0.14, 20, '#FF477E'),
        g.tape(0.54, 0.29, -4),
        g.tape(1.0, 0.6, 8),
        g.text('caption', 'week 1 streak', 1.16, 0.1, 0.44, { fontFamily: 'Caveat', fontSize: 56, fontWeight: 700, color: '#FF477E' }),
        ...days.slice(0, 5).map((_, i) => circle(g, 1.165 + i * 0.06 - 0.003, 0.2, 0.056, '#00C2A8')),
        ...days.map((d, i) => g.text('caption', d, 1.16 + i * 0.06, 0.2, 0.05, { fontFamily: 'Space Mono', fontSize: 38, fontWeight: 700, color: i < 5 ? '#FFFFFF' : '#5B5F97' })),
        g.text('caption', '5 of 7. not bad.', 1.16, 0.3, 0.44, { fontFamily: 'Poppins', fontSize: 32, fontWeight: 700, color: '#111111' }),
        g.tape(2.2, 0.04, -6),
        rotate(g.shape('torn-strip', 2.24, 0.44, 0.86, 0.11, '#5B5F97'), -4),
        rotate(g.text('caption', 'leg day survivors', 2.26, 0.465, 0.82, { fontFamily: 'Permanent Marker', fontSize: 54, color: '#FFF4E6' }), -4),
        g.tape(3.14, 0.53, 5),
        g.sticker('fl-1f45f', 2.22, 0.8, 0.12, -10),
        g.tape(3.65, 0.05, -3),
        g.text('headline', 'we can do\nhard things', 3.8, 0.6, 1.04, { fontFamily: 'Permanent Marker', fontSize: 100, uppercase: false, color: '#FFF4E6', lineHeight: 1.1, shadow: null }),
        g.text('caption', 'see you thursday, team', 3.84, 0.82, 0.96, { fontFamily: 'Caveat', fontSize: 52, fontWeight: 700, color: '#FFD000' }),
        g.sticker('scribbles-doodle-star', 1.96, 0.47, 0.1, -8, '#FFD000'),
        g.sticker('scribbles-doodle-star', 4.86, 0.5, 0.09, -12, '#FFD000'),
      ],
    }
  }),
)

const raceBib = idea(
  'fitness',
  ['fitness/1077.jpg', 'fitness/770.jpg', 'road-trip/563.jpg', 'fitness/173.jpg', 'friends/390.jpg'],
  designed({ id: 'fitness-race-bib', name: 'Race bib', tags: ['fitness', 'stationery'], slots: 5, slides: 4 }, (g) => {
    const print = { frame: 'print' as const, borderColor: '#FFFFFF', shadow: { color: 'rgba(40,8,0,0.35)', blur: 22, offsetY: 10 }, filter: 'warm' as const }
    const mono = (text: string, x: number, y: number, w: number, color: string, size = 28, align: 'left' | 'center' = 'left') => g.text('caption', text, x, y, w, { fontFamily: 'Space Mono', fontSize: size, fontWeight: 700, color, align, letterSpacing: 2, lineHeight: 1.45 })
    const pins = (x: number, y: number, w: number, h: number) => [[x + 0.03, y + 0.025], [x + w - 0.055, y + 0.025], [x + 0.03, y + h - 0.045], [x + w - 0.055, y + h - 0.045]].map(([px, py]) => circle(g, px, py, 0.025, '#B9C0C9'))
    return {
      background: gradient(180, [0, '#D04A2C'], [1, '#A9361F']),
      slots: [
        g.slot(0.06, 0.44, 1.02, 0.5, print, 2),
        g.slot(1.12, 0.52, 0.86, 0.42, print, -3),
        g.slot(1.7, 0.06, 0.9, 0.44, print, 2),
        g.slot(2.62, 0.5, 0.86, 0.44, print, -2),
        g.slot(3.2, 0.06, 0.74, 0.42, print, 3),
      ],
      underlay: [
        ...[0.045, 0.5, 0.955].map((y) => g.shape('rect', 0, y - 0.003, 4, 0.006, 'rgba(255,255,255,0.85)')),
        g.shape('rect', 0.08, 0.05, 0.84, 0.33, '#FFFFFF', 0, { cornerRadius: 18 }),
        g.shape('rect', 0.08, 0.05, 0.84, 0.07, '#14213D', 0, { cornerRadius: 18 }),
        ...pins(0.08, 0.05, 0.84, 0.33),
        rotate(g.shape('rect', 1.1, 0.06, 0.5, 0.29, '#FFFDF7'), -3),
      ],
      decorations: [
        mono('CITY HALF MARATHON · WAVE B', 0.1, 0.068, 0.8, '#FFFFFF', 30, 'center'),
        g.text('date', '0427', 0.08, 0.14, 0.84, { fontSize: 280, color: '#14213D', letterSpacing: 6, lineHeight: 1.0 }),
        g.text('caption', 'SWIPE →', 0.74, 0.925, 0.22, { fontFamily: 'Space Mono', fontSize: 28, fontWeight: 700, color: '#14213D', pill: { color: '#FFD23F', padding: 14 } }),
        rotate(mono('SPLITS\nKM 5 ...... 27:40\nKM 10 ..... 55:12\nKM 15 ... 1:24:03\nKM 21 ... 1:58:46\nNEW PB ✓', 1.14, 0.1, 0.42, '#14213D', 28), -3),
        g.text('date', 'KM 18:\nWHY DID I\nSIGN UP', 2.08, 0.58, 0.5, { fontSize: 96, color: '#FFFFFF', align: 'left', letterSpacing: 3, lineHeight: 0.95 }),
        g.text('date', 'SAME RACE,\nNEXT YEAR?', 3.52, 0.55, 0.44, { fontSize: 108, color: '#FFD23F', align: 'left', letterSpacing: 3, lineHeight: 0.95, shadow: { color: 'rgba(20,33,61,0.5)', blur: 0, offsetX: 5, offsetY: 5 } }),
        g.sticker('fl-1f3c5', 2.66, 0.08, 0.26, -8),
        g.sticker('ph-sneaker-move', 0.8, 0.36, 0.1, -8, '#FFD23F'),
        g.sticker('ph-timer', 2.4, 0.85, 0.1, 10, '#FFFFFF'),
        g.sticker('fl-1f4a6', 3.62, 0.76, 0.1, -6),
      ],
    }
  }),
)

const nightRun = idea(
  'fitness',
  ['fitness/770.jpg', 'fitness/904.jpg', 'fitness/1077.jpg', 'fitness/281.jpg', 'fitness/173.jpg', 'fitness/839.jpg', 'fitness/841.jpg'],
  designed({ id: 'fitness-night-run', name: 'Night run club', tags: ['fitness', 'neon'], slots: 7, slides: 6 }, (g) => {
    const pink = '#FF2E97'
    const cyan = '#00F0FF'
    const neon = (c: string) => ({ frame: 'keyline' as const, borderColor: c, shadow: { color: c, blur: 30, offsetY: 0 }, filter: 'cool' as const })
    const glow = (c: string) => ({ color: c, blur: 28, offsetX: 0, offsetY: 0 })
    const beat: [number, number][] = [[0, 0.51]]
    for (let s = 1; s < 6; s++) beat.push([s - 0.24, 0.51], [s - 0.2, 0.478], [s - 0.15, 0.548], [s - 0.1, 0.472], [s - 0.06, 0.51])
    beat.push([6, 0.51])
    const line = (c: string, w: number) => beat.slice(1).map(([x, y], i) => seg(g, beat[i][0], beat[i][1], x, y, c, w))
    return {
      background: gradient(0, [0, '#090B2A'], [0.5, '#2A0845'], [1, '#090B2A']),
      slots: [
        g.slot(0.06, 0.31, 0.98, 0.6, neon(pink)),
        g.slot(1.3, 0.04, 0.96, 0.42, neon(cyan), -2),
        g.slot(1.8, 0.56, 0.96, 0.4, neon(pink), 2),
        g.slot(2.8, 0.04, 0.96, 0.42, neon(pink), 2),
        g.slot(3.3, 0.56, 0.96, 0.4, neon(cyan), -2),
        g.slot(4.3, 0.04, 0.96, 0.42, neon(cyan), -2),
        g.slot(4.8, 0.56, 0.96, 0.4, neon(pink), 3),
      ],
      underlay: [...line('rgba(255,46,151,0.28)', 22), ...line(pink, 6)],
      decorations: [
        g.text('handwritten', 'night run', 0.06, 0.02, 0.88, { fontFamily: 'Pacifico', fontSize: 150, color: '#FFE3F1', shadow: glow(pink) }),
        g.text('date', 'C L U B', 0.06, 0.19, 0.88, { fontSize: 110, color: cyan, letterSpacing: 10, shadow: glow(cyan) }),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#090B2A', pill: { color: cyan, padding: 12 } }),
        g.text('date', '5K AT\nMIDNIGHT', 1.1, 0.6, 0.62, { fontSize: 110, color: '#FFFFFF', align: 'left', letterSpacing: 4, lineHeight: 0.95, shadow: glow(pink) }),
        g.text('handwritten', 'pace:\nvibes', 2.32, 0.06, 0.46, { fontFamily: 'Pacifico', fontSize: 64, color: cyan, align: 'left', lineHeight: 1.2, shadow: glow(cyan) }),
        g.text('handwritten', 'same time\nnext thursday?', 5.3, 0.06, 0.66, { fontFamily: 'Pacifico', fontSize: 72, color: '#FFE3F1', lineHeight: 1.2, shadow: glow(pink) }),
        g.sticker('ph-moon-stars', 0.86, 0.06, 0.1, -10, '#F9F871'),
        g.sticker('ph-sneaker-move', 2.4, 0.3, 0.12, 6, cyan),
        g.sticker('ph-person-simple-run', 2.92, 0.7, 0.12, 0, pink),
        g.sticker('ph-lightning', 4.32, 0.84, 0.1, 12, '#F9F871'),
        g.sticker('ph-heartbeat', 5.82, 0.6, 0.12, 0, pink),
      ],
    }
  }),
)

const getPhysical = idea(
  'fitness',
  ['fitness/173.jpg', 'fitness/839.jpg', 'friends/390.jpg', 'fitness/904.jpg', 'fitness/770.jpg', 'fitness/281.jpg'],
  designed({ id: 'fitness-get-physical', name: 'Get physical', tags: ['fitness', 'retro'], slots: 6, slides: 5 }, (g) => {
    const brown = '#6B2E14'
    const rust = '#D9480F'
    const vint = { filter: 'vintage' as const }
    const pr = { frame: 'print' as const, borderColor: '#FFF6E5', shadow: SOFT_SHADOW, ...vint }
    return {
      background: gradient(0, [0, '#FFF1D6'], [1, '#FFD9AE']),
      slots: [
        g.slot(0.07, 0.33, 0.88, 0.64, { mask: { kind: 'arch' }, shadow: SOFT_SHADOW, ...vint }),
        g.slot(1.1, 0.07, 0.98, 0.48, pr, -3),
        g.slot(1.72, 0.56, 0.96, 0.38, pr, 3),
        g.slot(2.72, 0.06, 0.66, 0.62, { mask: { kind: 'arch' }, shadow: SOFT_SHADOW, ...vint }),
        g.slot(3.44, 0.5, 0.92, 0.44, pr, -3),
        g.slot(4.42, 0.36, 0.54, 0.5, pr, 4),
      ],
      underlay: [
        g.sticker('retro-sunburst', 0.02, 0.28, 0.96, 0, '#FFC46B'),
        g.sticker('retro-sunburst', 3.36, 0.0, 0.5, 0, '#FFC46B'),
        ...[['#F46036', 0.84], ['#F6AE2D', 0.87], ['#2E86AB', 0.9], [brown, 0.93]].map(([c, y]) => g.shape('rect', 0, y as number, 5, 0.03, c as string)),
      ],
      decorations: [
        g.text('headline', "LET'S GET\nPHYSICAL", 0.06, 0.03, 0.88, { fontFamily: 'Abril Fatface', fontSize: 140, color: brown, lineHeight: 1.0, shadow: { color: '#F6AE2D', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'leg warmers mandatory', 0.06, 0.245, 0.88, { fontFamily: 'Pacifico', fontSize: 50, color: rust }),
        g.sticker('retro-cassette', 0.8, 0.5, 0.3, -8),
        g.text('caption', 'SWIPE →', 0.72, 0.9, 0.2, { fontFamily: 'Montserrat', fontSize: 26, fontWeight: 700, color: '#FFF1D6', letterSpacing: 3, pill: { color: brown, padding: 14 } }),
        g.text('handwritten', 'warm-up: 2 min\ncool-down: never', 1.1, 0.6, 0.56, { fontFamily: 'Pacifico', fontSize: 48, color: brown, align: 'left', lineHeight: 1.35 }),
        g.sticker('retro-smiley', 3.48, 0.13, 0.24, -8),
        g.text('headline', 'SAME TIME,\nSAME SWEAT', 4.06, 0.06, 0.88, { fontFamily: 'Abril Fatface', fontSize: 112, color: brown, lineHeight: 1.0, shadow: { color: '#F6AE2D', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('handwritten', 'class dismissed, darlings', 4.06, 0.245, 0.88, { fontFamily: 'Pacifico', fontSize: 44, color: rust }),
        g.sticker('retro-daisy', 2.56, 0.6, 0.14, 12),
        g.sticker('retro-rainbow', 4.24, 0.8, 0.16, -6),
      ],
    }
  }),
)

const personalBest = idea(
  'fitness',
  ['fitness/281.jpg', 'friends/390.jpg', 'fitness/770.jpg', 'fitness/839.jpg'],
  designed({ id: 'fitness-personal-best', name: 'Personal best era', tags: ['fitness', 'y2k'], slots: 4, slides: 3 }, (g) => {
    const ink = '#2B2560'
    const fade = { filter: 'fade' as const }
    const chrome = { color: '#F7F7FF', stroke: { color: ink, width: 5 }, shadow: { color: '#FF5FD2', blur: 0, offsetX: 8, offsetY: 8 } }
    const capsule = (r: number) => ({ frame: 'keyline' as const, borderColor: '#FFFFFF', cornerRadius: r, shadow: { color: 'rgba(43,37,96,0.28)', blur: 26, offsetY: 10 }, ...fade })
    return {
      background: texture('mesh', ['#E6E0FF', '#AFC3FF', '#FFC9EE', '#CFF4FF'], 11),
      slots: [
        g.slot(0.06, 0.28, 1.02, 0.62, { mask: { kind: 'blob', seed: 3 }, shadow: { color: 'rgba(43,37,96,0.3)', blur: 30, offsetY: 12 }, ...fade }),
        g.slot(1.14, 0.42, 0.92, 0.5, capsule(80), -3),
        g.slot(1.76, 0.05, 0.6, 0.32, capsule(200), 3),
        g.square(2.44, 0.05, 0.52, { mask: { kind: 'ellipse' }, shadow: { color: 'rgba(43,37,96,0.3)', blur: 30, offsetY: 12 }, ...fade }),
      ],
      underlay: [
        g.sticker('retro-orb-ring', 0.72, 0.1, 0.36, -10),
        g.sticker('retro-orb', 2.06, 0.3, 0.24, 0),
      ],
      decorations: [
        g.text('headline', 'PERSONAL\nBEST ERA', 0.06, 0.04, 0.88, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 130, align: 'left', lineHeight: 1.0, ...chrome }),
        g.text('caption', 'SWIPE →', 0.74, 0.935, 0.22, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 12 } }),
        g.text('headline', 'NEW PR\nUNLOCKED', 1.14, 0.06, 0.58, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 86, align: 'left', lineHeight: 1.0, ...chrome, shadow: { color: '#7FE7FF', blur: 0, offsetX: 6, offsetY: 6 } }),
        g.text('caption', 'DEADLIFT · 120 KG\nloading strength...\n████████░░ 80%', 1.14, 0.22, 0.58, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: ink, align: 'left', lineHeight: 1.4 }),
        g.text('headline', 'MAIN\nCHARACTER\nENERGY', 2.1, 0.52, 0.86, { fontFamily: 'Montserrat', fontWeight: 700, italic: true, fontSize: 108, lineHeight: 1.0, ...chrome }),
        g.text('caption', 'see you at the squat rack', 2.12, 0.86, 0.78, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: ink, padding: 14 } }),
        g.sticker('retro-chrome-sparkle', 0.92, 0.82, 0.14, 10),
        g.sticker('retro-y2k-star', 0.02, 0.84, 0.12, -12),
        g.sticker('retro-chrome-sparkle', 1.82, 0.34, 0.1, -8),
        g.sticker('retro-y2k-star', 2.88, 0.44, 0.1, 14),
      ],
    }
  }),
)

const coverStory = idea(
  'fitness',
  ['fitness/770.jpg', 'fitness/281.jpg', 'fitness/839.jpg', 'fitness/173.jpg', 'fitness/841.jpg'],
  designed({ id: 'fitness-cover-story', name: 'Cover story', tags: ['fitness', 'magazine'], slots: 5, slides: 4 }, (g) => {
    const red = '#E63946'
    const ink = '#161616'
    const film = { filter: 'film' as const }
    const pg = { frame: 'none' as const, shadow: { color: 'rgba(0,0,0,0.18)', blur: 18, offsetY: 6 }, ...film }
    const soft = { color: 'rgba(0,0,0,0.45)', blur: 16, offsetX: 0, offsetY: 3 }
    const bars = [0, 3, 5, 6, 9, 11, 14, 15, 17, 20, 22, 23, 26, 28, 31].map((b, i) => g.shape('rect', 0.72 + b * 0.0058, 0.865, i % 3 ? 0.0035 : 0.0075, 0.075, ink))
    return {
      background: texture('linen', ['#F6F0E6', '#E6DBC9'], 5),
      slots: [
        g.slot(0, 0, 1.18, 1, { frame: 'none', ...film }),
        g.slot(1.26, 0.34, 0.6, 0.58, pg),
        g.slot(1.94, 0.06, 0.66, 0.5, pg),
        g.slot(2.68, 0.5, 0.62, 0.44, pg),
        g.slot(3.36, 0.08, 0.58, 0.46, pg),
      ],
      underlay: [g.shape('rect', 1.18, 0.965, 2.82, 0.004, red)],
      decorations: [
        g.text('headline', 'STRONG', 0.04, 0.01, 0.92, { fontFamily: 'DM Serif Display', fontSize: 250, color: red, lineHeight: 1.0, shadow: { color: 'rgba(0,0,0,0.25)', blur: 20, offsetX: 0, offsetY: 4 } }),
        g.text('caption', '12 weeks.\n1 stubborn\nhuman.', 0.07, 0.56, 0.5, { fontFamily: 'Playfair Display', fontSize: 74, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.shape('rect', 0.7, 0.85, 0.22, 0.105, '#FFFFFF'),
        ...bars,
        g.text('caption', 'INSIDE →', 0.72, 0.775, 0.2, { fontFamily: 'Space Mono', fontSize: 26, fontWeight: 700, color: '#FFFFFF', pill: { color: red, padding: 12 } }),
        g.text('caption', 'In this issue —\n04  Leg day, a love story\n09  Protein & other personalities\n12  The PR we don\'t discuss', 1.26, 0.06, 0.62, { fontFamily: 'Playfair Display', fontSize: 32, color: ink, align: 'left', lineHeight: 1.6 }),
        g.shape('rect', 1.26, 0.29, 0.12, 0.006, red),
        g.text('caption', '“I don\'t run.\nExcept now\nI do.”', 2.04, 0.62, 0.6, { fontFamily: 'DM Serif Display', fontSize: 72, color: red, align: 'left', lineHeight: 1.1 }),
        g.text('headline', 'Next issue:\nThe Marathon.', 3.36, 0.62, 0.6, { fontFamily: 'DM Serif Display', fontSize: 92, uppercase: false, color: ink, align: 'left', lineHeight: 1.05, shadow: null }),
        g.sticker('scribbles-asterisk', 2.62, 0.08, 0.1, 0, red),
        g.sticker('ph-sneaker', 3.08, 0.3, 0.1, -8, ink),
        g.sticker('ph-barbell', 3.66, 0.84, 0.12, -10, red),
      ],
    }
  }),
)

const sunriseMiles = idea(
  'fitness',
  ['fitness/904.jpg', 'fitness/770.jpg', 'fitness/173.jpg', 'friends/390.jpg', 'fitness/839.jpg', 'hiking/177.jpg', 'fitness/1077.jpg', 'fitness/281.jpg'],
  designed({ id: 'fitness-sunrise-miles', name: 'Sunrise miles', tags: ['fitness', 'sky'], slots: 8, slides: 7 }, (g) => {
    const card = { frame: 'card' as const, borderColor: '#FFFFFF', cornerRadius: 14, shadow: { color: 'rgba(60,20,40,0.3)', blur: 24, offsetY: 10 }, filter: 'warm' as const }
    const soft = { color: 'rgba(70,25,40,0.45)', blur: 18, offsetX: 0, offsetY: 4 }
    return {
      background: sky('qwantani_dusk_2_puresky', 0.08, 0),
      slots: [
        g.slot(0.06, 0.38, 1.0, 0.58, card, -2),
        g.slot(1.5, 0.05, 1.0, 0.4, card, 2),
        g.slot(1.14, 0.5, 0.84, 0.45, card, -2),
        g.slot(2.5, 0.5, 1.0, 0.45, card, 2),
        g.slot(3.5, 0.05, 1.0, 0.4, card, -2),
        g.slot(4.5, 0.5, 1.0, 0.45, card, -3),
        g.slot(5.24, 0.05, 0.96, 0.4, card, 2),
        g.slot(5.6, 0.5, 0.84, 0.45, card, 3),
      ],
      underlay: [
        g.shape('line', 0, 0.468, 7, 0.006, 'none', 0, { stroke: { color: 'rgba(255,255,255,0.75)', width: 4 } }),
        ...[1, 2, 3, 4, 5, 6].map((m) => circle(g, m - 0.5 - 0.012, 0.459, 0.024, '#FFFFFF')),
      ],
      decorations: [
        g.text('headline', '5AM\nCLUB', 0.06, 0.03, 0.88, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 200, color: '#FFFFFF', align: 'left', lineHeight: 1.0, shadow: soft }),
        g.text('caption', 'SWIPE →', 0.74, 0.27, 0.2, { fontFamily: 'Montserrat', fontSize: 24, fontWeight: 700, color: '#3A1C32', letterSpacing: 3, pill: { color: '#FFFFFF', padding: 12 } }),
        g.text('handwritten', 'coffee is\nthe reward', 1.08, 0.06, 0.42, { fontFamily: 'Dancing Script', fontSize: 72, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('caption', 'the sky did\nthat for us', 2.6, 0.1, 0.8, { fontFamily: 'Playfair Display', fontSize: 84, fontWeight: 700, italic: true, color: '#FFFFFF', align: 'left', lineHeight: 1.05, shadow: soft }),
        g.text('handwritten', 'no one else\nwas awake', 3.58, 0.58, 0.86, { fontFamily: 'Dancing Script', fontSize: 96, fontWeight: 700, color: '#FFFFFF', align: 'left', lineHeight: 1.1, shadow: soft }),
        g.text('headline', 'the sun\nalways shows up.\nso do we.', 6.24, 0.06, 0.72, { fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 80, uppercase: false, color: '#FFFFFF', lineHeight: 1.1, shadow: soft }),
        g.sticker('ph-sun', 4.64, 0.08, 0.2, 0, '#FFE3B3'),
        g.sticker('fl-2615', 1.2, 0.3, 0.1, 10),
        g.sticker('ph-sneaker-move', 2.06, 0.86, 0.1, -8, '#FFFFFF'),
        g.sticker('ph-sun-horizon', 6.6, 0.66, 0.2, 0, '#FFFFFF'),
        g.sticker('ph-heartbeat', 4.62, 0.3, 0.1, 0, '#FFFFFF'),
      ],
    }
  }),
)

export const IDEAS: Idea[] = [noDaysOff, trainingLog, sweatClub, raceBib, nightRun, getPhysical, personalBest, coverStory, sunriseMiles]
