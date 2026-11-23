import { useRef } from 'react'
import type { ProjectDoc } from '../../../model/types'
import { useEditorContext } from '../editorContext'

export function SliderField({
  label,
  testId,
  min,
  max,
  step = 1,
  value,
  unit = '',
  scale = 1,
  mutate,
}: {
  label: string
  testId: string
  min: number
  max: number
  step?: number
  value: number
  unit?: string
  scale?: number
  mutate(d: ProjectDoc, v: number): void
}) {
  const { store } = useEditorContext()
  const dragging = useRef(false)
  const shown = Math.round(value * scale)
  return (
    <label className="slider">
      <span className="slider__head">
        <span>{label}</span>
        <span className="slider__value">
          {shown}
          {unit}
        </span>
      </span>
      <input
        type="range"
        data-testid={testId}
        min={min}
        max={max}
        step={step}
        value={shown}
        onPointerDown={() => {
          dragging.current = true
          store.getState().beginGesture()
        }}
        onChange={(e) => {
          const v = Number(e.target.value) / scale
          store.getState().updateGesture((d) => {
            mutate(d, v)
          })
          if (!dragging.current) store.getState().endGesture()
        }}
        onPointerUp={() => {
          dragging.current = false
          store.getState().endGesture()
        }}
        onBlur={() => {
          dragging.current = false
          store.getState().endGesture()
        }}
      />
    </label>
  )
}
