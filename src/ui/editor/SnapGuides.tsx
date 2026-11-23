import { Group, Label, Line, Tag, Text } from 'react-konva'
import type { Guide, Spacing } from '../../model/snap'

const SNAP_COLOR = '#e5367a'
const TICK = 5

function SpacingMarker({ s, px }: { s: Spacing; px: number }) {
  const x = s.axis === 'x'
  const mid = (s.from + s.to) / 2
  const along = (a: number, c: number) => (x ? [a, c] : [c, a])
  const t = TICK * px
  return (
    <Group name="snap-spacing">
      <Line points={[...along(s.from, s.at), ...along(s.to, s.at)]} stroke={SNAP_COLOR} strokeWidth={px} />
      <Line points={[...along(s.from, s.at - t), ...along(s.from, s.at + t)]} stroke={SNAP_COLOR} strokeWidth={px} />
      <Line points={[...along(s.to, s.at - t), ...along(s.to, s.at + t)]} stroke={SNAP_COLOR} strokeWidth={px} />
      <Label x={along(mid, s.at)[0]} y={along(mid, s.at)[1]} offsetY={x ? -2 * t : 0} offsetX={x ? 0 : -2 * t}>
        <Tag fill={SNAP_COLOR} cornerRadius={3 * px} pointerDirection={x ? 'up' : 'left'} pointerWidth={0} pointerHeight={0} />
        <Text text={String(Math.round(s.to - s.from))} fontSize={11 * px} padding={3 * px} fill="#ffffff" />
      </Label>
    </Group>
  )
}

export function SnapGuides({ guides, spacings, width, height, scale }: { guides: Guide[]; spacings: Spacing[]; width: number; height: number; scale: number }) {
  const px = 1 / scale
  return (
    <Group listening={false} name="snap-guides">
      {guides.map((g) => (
        <Line
          key={`${g.axis}${g.value}`}
          name="snap-guide"
          points={g.axis === 'x' ? [g.value, 0, g.value, height] : [0, g.value, width, g.value]}
          stroke={SNAP_COLOR}
          strokeWidth={px}
        />
      ))}
      {spacings.map((s) => (
        <SpacingMarker key={`${s.axis}${s.from}${s.at}`} s={s} px={px} />
      ))}
    </Group>
  )
}
