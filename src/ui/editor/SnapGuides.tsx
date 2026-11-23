import { Group, Line } from 'react-konva'
import type { Guide } from '../../model/snap'

const SNAP_COLOR = '#e5367a'

export function SnapGuides({ guides, width, height, scale }: { guides: Guide[]; width: number; height: number; scale: number }) {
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
    </Group>
  )
}
