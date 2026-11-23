import { useMemo, useRef, useState } from 'react'
import { CopyCheck, RotateCcw } from 'lucide-react'
import { coverSourceRect } from '../../model/geometry'
import { PHOTO_STYLE } from '../../model/project'
import type { Adjustments, PhotoItem, ProjectDoc } from '../../model/types'
import { adjustRange } from '../../render/adjust'
import { sizeOf, type ImageSource } from '../../render/assets'
import { drawPhoto } from '../../render/draw'
import { FILTER_PRESETS } from '../../render/filters'
import { MiniCanvas } from '../MiniCanvas'
import { useEditorContext } from './editorContext'

const SWATCH = 56
const CENTER = { focusX: 0.5, focusY: 0.5, zoom: 1 }

const GROUPS: { title: string; keys: [keyof Adjustments, string][] }[] = [
  {
    title: 'Light',
    keys: [
      ['exposure', 'Exposure'],
      ['contrast', 'Contrast'],
      ['highlights', 'Highlights'],
      ['shadows', 'Shadows'],
    ],
  },
  {
    title: 'Colour',
    keys: [
      ['saturation', 'Saturation'],
      ['warmth', 'Warmth'],
      ['tint', 'Tint'],
    ],
  },
  {
    title: 'Effects',
    keys: [
      ['fade', 'Fade'],
      ['vignette', 'Vignette'],
      ['sharpen', 'Sharpen'],
      ['grain', 'Grain'],
    ],
  },
]

function swatchSource(img: ImageSource | undefined): HTMLCanvasElement {
  const k = Math.ceil(SWATCH * (window.devicePixelRatio || 1))
  const c = document.createElement('canvas')
  c.width = k
  c.height = k
  const ctx = c.getContext('2d')!
  if (img) {
    const { sx, sy, sw, sh } = coverSourceRect(sizeOf(img), { width: k, height: k }, CENTER)
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, k, k)
  } else {
    const g = ctx.createLinearGradient(0, 0, k, k)
    g.addColorStop(0, '#d9a066')
    g.addColorStop(0.5, '#6f9fd8')
    g.addColorStop(1, '#5e8f5a')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, k, k)
  }
  return c
}

function AdjustSlider({
  label,
  testId,
  min,
  max,
  value,
  apply,
  onReset,
}: {
  label: string
  testId: string
  min: number
  max: number
  value: number
  apply(d: ProjectDoc, v: number): void
  onReset(): void
}) {
  const { store } = useEditorContext()
  const [draft, setDraft] = useState<number | null>(null)
  const drag = useRef({ active: false, pending: null as number | null, frame: 0 })
  const flush = () => {
    const r = drag.current
    cancelAnimationFrame(r.frame)
    r.frame = 0
    if (r.pending === null) return
    const v = r.pending
    r.pending = null
    store.getState().updateGesture((d) => apply(d, v))
  }
  const end = () => {
    drag.current.active = false
    flush()
    store.getState().endGesture()
    setDraft(null)
  }
  const shown = draft ?? Math.round(value)
  return (
    <div className="slider">
      <span className="slider__head">
        <span className="slider__reset" data-testid={`${testId}-label`} title="Double-click to reset" onDoubleClick={onReset}>
          {label}
        </span>
        <span className="slider__value">{shown}</span>
      </span>
      <input
        type="range"
        aria-label={label}
        data-testid={testId}
        min={min}
        max={max}
        step={1}
        value={shown}
        onPointerDown={() => {
          drag.current.active = true
          store.getState().beginGesture()
        }}
        onChange={(e) => {
          const r = drag.current
          r.pending = Number(e.target.value)
          if (!r.active) {
            flush()
            store.getState().endGesture()
            return
          }
          setDraft(r.pending)
          if (!r.frame) r.frame = requestAnimationFrame(flush)
        }}
        onPointerUp={end}
        onBlur={end}
      />
    </div>
  )
}

export function AdjustPanel({ items }: { items: PhotoItem[] }) {
  const { store, images } = useEditorContext()
  const s = store.getState()
  const first = items[0]
  const ids = new Set(items.map((i) => i.id))
  const each = (d: ProjectDoc, f: (it: PhotoItem) => void) => {
    for (const it of d.items) if (it.kind === 'photo' && ids.has(it.id)) f(it)
  }
  const img = first.photoId ? images.get(first.photoId) : undefined
  const src = useMemo(() => swatchSource(img), [img])
  const draws = useMemo(
    () =>
      FILTER_PRESETS.map((p) => (ctx: CanvasRenderingContext2D) => {
        const swatch: PhotoItem = { ...PHOTO_STYLE, id: first.id, kind: 'photo', photoId: null, origin: 'user', x: 0, y: 0, width: SWATCH, height: SWATCH, rotation: 0, crop: CENTER, cornerRadius: 6, filter: p.id }
        drawPhoto(ctx, swatch, src)
      }),
    [first.id, src],
  )
  const setAdjust = (it: PhotoItem, k: keyof Adjustments, v: number) => {
    const next = { ...it.adjust }
    if (v === 0) delete next[k]
    else next[k] = v
    if (Object.keys(next).length) it.adjust = next
    else delete it.adjust
  }
  const lead = items.find((it) => it.filter !== 'none') ?? first
  const dirty = items.some((it) => it.filter !== 'none' || it.filterAmount !== undefined || (it.adjust && Object.keys(it.adjust).length > 0))
  return (
    <section className="adjust" aria-label="Filters and adjustments">
      <h3>Filter</h3>
      <div className="preset-strip" role="group" aria-label="Filter presets">
        {FILTER_PRESETS.map((p, i) => (
          <button key={p.id} className="preset" data-testid={`adjust-preset-${p.id}`} aria-pressed={first.filter === p.id} onClick={() =>
              s.commit((d) =>
                each(d, (it) => {
                  it.filter = p.id
                  it.filterSource = 'user'
                  delete it.filterAmount
                }),
              )
            }
          >
            <MiniCanvas width={SWATCH} height={SWATCH} draw={draws[i]} className="preset__thumb" />
            <span className="preset__name">{p.name}</span>
          </button>
        ))}
      </div>
      {lead.filter !== 'none' && (
        <AdjustSlider
          label="Intensity"
          testId="adjust-amount"
          min={0}
          max={100}
          value={lead.filterAmount ?? 100}
          apply={(d, v) =>
            each(d, (it) => {
              it.filterAmount = v
              it.filterSource = 'user'
            })
          }
          onReset={() => s.commit((d) => each(d, (it) => delete it.filterAmount))}
        />
      )}
      {GROUPS.map((g) => (
        <div key={g.title} className="adjust__group">
          <h4 className="adjust__title">{g.title}</h4>
          {g.keys.map(([k, label]) => {
            const [min, max] = adjustRange(k)
            return (
              <AdjustSlider
                key={k}
                label={label}
                testId={`adjust-${k}`}
                min={min}
                max={max}
                value={first.adjust?.[k] ?? 0}
                apply={(d, v) => each(d, (it) => setAdjust(it, k, v))}
                onReset={() => s.commit((d) => each(d, (it) => setAdjust(it, k, 0)))}
              />
            )
          })}
        </div>
      ))}
      <div className="adjust__actions">
        <button
          className="btn"
          data-testid="adjust-reset"
          disabled={!dirty}
          onClick={() =>
            s.commit((d) =>
              each(d, (it) => {
                it.filter = 'none'
                delete it.filterAmount
                delete it.filterSource
                delete it.adjust
              }),
            )
          }
        >
          <RotateCcw size={15} strokeWidth={1.75} /> Reset
        </button>
        <button
          className="btn"
          data-testid="adjust-apply-all"
          onClick={() =>
            s.commit((d) => {
              for (const it of d.items) {
                if (it.kind !== 'photo') continue
                it.filter = first.filter
                it.filterSource = 'user'
                if (first.filterAmount === undefined) delete it.filterAmount
                else it.filterAmount = first.filterAmount
                if (first.adjust) it.adjust = { ...first.adjust }
                else delete it.adjust
              }
            })
          }
        >
          <CopyCheck size={15} strokeWidth={1.75} /> Apply to all photos
        </button>
      </div>
    </section>
  )
}
