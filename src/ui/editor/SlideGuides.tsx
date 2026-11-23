import { Group, Line, Rect, Text } from 'react-konva'
import { SLIDE_WIDTH } from '../../model/formats'

const FAR = 200000

export function SlideGuides({ width, height, slides, scale }: { width: number; height: number; slides: number; scale: number }) {
  const px = 1 / scale
  const dim = 'rgba(244,244,246,0.78)'
  return (
    <Group listening={false}>
      <Rect x={-FAR} y={-FAR} width={2 * FAR} height={FAR} fill={dim} />
      <Rect x={-FAR} y={height} width={2 * FAR} height={FAR} fill={dim} />
      <Rect x={-FAR} y={0} width={FAR} height={height} fill={dim} />
      <Rect x={width} y={0} width={FAR} height={height} fill={dim} />
      <Rect x={0} y={0} width={width} height={height} stroke="#b9b9c4" strokeWidth={px} />
      {Array.from({ length: slides - 1 }, (_, i) => (
        <Line
          key={i}
          points={[(i + 1) * SLIDE_WIDTH, 0, (i + 1) * SLIDE_WIDTH, height]}
          stroke="#6c5ce7"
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
          fill="#6e6e78"
        />
      ))}
    </Group>
  )
}
