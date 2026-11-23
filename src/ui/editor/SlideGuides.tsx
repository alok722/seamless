import { Group, Line, Rect, Shape, Text } from 'react-konva'
import { SLIDE_WIDTH } from '../../model/formats'
import { useThemeColors } from '../useThemeColors'

const FAR = 200000
const HATCH_PX = 12

export function ParkedStrip({ x, width, height, scale }: { x: number; width: number; height: number; scale: number }) {
  const c = useThemeColors()
  return (
    <Shape
      name="parked-strip"
      listening={false}
      sceneFunc={(context) => {
        const ctx = context._context
        const step = HATCH_PX / scale
        ctx.save()
        ctx.beginPath()
        ctx.rect(x, 0, width, height)
        ctx.clip()
        ctx.fillStyle = c.workspace
        ctx.fillRect(x, 0, width, height)
        ctx.beginPath()
        for (let d = -height; d < width; d += step) {
          ctx.moveTo(x + d, height)
          ctx.lineTo(x + d + height, 0)
        }
        ctx.strokeStyle = c.line
        ctx.lineWidth = 1.5 / scale
        ctx.stroke()
        ctx.restore()
      }}
    />
  )
}

export function SlideGuides({ width, height, slides, scale, strip = 0 }: { width: number; height: number; slides: number; scale: number; strip?: number }) {
  const px = 1 / scale
  const c = useThemeColors()
  const dim = { fill: c.workspace, opacity: 0.8 }
  return (
    <Group listening={false}>
      <Rect x={-FAR} y={-FAR} width={2 * FAR} height={FAR} {...dim} />
      <Rect x={-FAR} y={height} width={2 * FAR} height={FAR} {...dim} />
      <Rect x={-FAR} y={0} width={FAR} height={height} {...dim} />
      <Rect x={width + strip} y={0} width={FAR} height={height} {...dim} />
      <Rect x={0} y={0} width={width} height={height} stroke={c.line} strokeWidth={px} />
      {Array.from({ length: slides - 1 }, (_, i) => (
        <Line
          key={i}
          points={[(i + 1) * SLIDE_WIDTH, 0, (i + 1) * SLIDE_WIDTH, height]}
          stroke={c.accent}
          strokeWidth={px}
          dash={[6 * px, 5 * px]}
        />
      ))}
      {Array.from({ length: slides }, (_, i) => (
        <Text
          key={i}
          x={i * SLIDE_WIDTH}
          y={height + 10 * px}
          width={SLIDE_WIDTH}
          align="center"
          text={String(i + 1)}
          fontSize={13 * px}
          fill={c.muted}
        />
      ))}
      {strip > 0 && (
        <Text x={width} y={height + 10 * px} width={strip} align="center" text="Off canvas · not exported" fontSize={13 * px} fill={c.muted} />
      )}
    </Group>
  )
}
