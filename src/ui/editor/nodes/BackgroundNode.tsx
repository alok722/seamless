import { Shape } from 'react-konva'
import type { ProjectDoc } from '../../../model/types'
import { assetsOf } from '../../../render/assets'
import { drawBackground } from '../../../render/draw'

export function BackgroundNode({ doc, width, height, background }: { doc: ProjectDoc; width: number; height: number; background: HTMLCanvasElement | null }) {
  return (
    <Shape
      listening={false}
      width={width}
      height={height}
      sceneFunc={(context) => drawBackground(context._context, doc, assetsOf(new Map(), background), width, height)}
    />
  )
}
