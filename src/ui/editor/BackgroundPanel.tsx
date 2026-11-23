import { useCallback } from 'react'
import { Shuffle } from 'lucide-react'
import type { Background, PatternStyle } from '../../model/types'
import { drawPattern, PATTERN_PALETTES } from '../../render/patterns'
import { MiniCanvas } from '../MiniCanvas'
import { BlobImage } from '../BlobImage'
import { useEditor, useEditorContext } from './editorContext'
import { ColorField } from './fields/ColorField'
import { SliderField } from './fields/SliderField'

const SOLIDS = ['#ffffff', '#f5f0e8', '#fde2e4', '#e2ece9', '#dbe7f6', '#fff1c1', '#111111', '#2b2b2b', '#1f3a5f', '#3d2c2e', '#c9ada7', '#84a59d']

const GRADIENTS: [string, string][] = [
  ['#f6d365', '#fda085'],
  ['#a1c4fd', '#c2e9fb'],
  ['#fbc2eb', '#a6c1ee'],
  ['#84fab0', '#8fd3f4'],
  ['#ffecd2', '#fcb69f'],
  ['#ee9ca7', '#ffdde1'],
  ['#0f2027', '#2c5364'],
  ['#232526', '#414345'],
]

const PATTERNS: { style: PatternStyle; label: string }[] = [
  { style: 'waves', label: 'Soft waves' },
  { style: 'blobs', label: 'Blobs' },
  { style: 'radial', label: 'Glow' },
  { style: 'grain', label: 'Paper' },
]

const randomSeed = () => Math.floor(Math.random() * 1e6)

const linear = (a: string, b: string, angle = 0): Background => ({
  kind: 'linear',
  angle,
  stops: [
    { offset: 0, color: a },
    { offset: 1, color: b },
  ],
})

function PatternPreview({ style, colors, seed }: { style: PatternStyle; colors: string[]; seed: number }) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.scale(w / 1620, h / 675)
      drawPattern(ctx, { kind: 'pattern', style, colors, seed }, 1620, 675)
    },
    [style, colors, seed],
  )
  return <MiniCanvas width={96} height={40} draw={draw} className="pattern-cell__canvas" />
}

export function BackgroundPanel() {
  const { store, photos, hiddenPhotoIds } = useEditorContext()
  const bg = useEditor((s) => s.doc.background)
  const set = (b: Background) => store.getState().setBackground(b)
  const visible = photos.filter((p) => !hiddenPhotoIds.has(p.id))

  return (
    <aside className="panel" data-testid="background-panel">
      <h2>Background</h2>
      <p className="panel__hint">Spans every slide, so gradients and photos stay seamless across the cuts.</p>

      <h3>Colour</h3>
      <div className="swatches">
        {SOLIDS.map((c, i) => (
          <button
            key={c}
            className="swatch"
            data-testid={`bg-solid-${i}`}
            aria-label={`Colour ${c}`}
            aria-pressed={bg.kind === 'solid' && bg.color === c}
            style={{ background: c }}
            onClick={() => set({ kind: 'solid', color: c })}
          />
        ))}
      </div>
      {bg.kind === 'solid' && (
        <ColorField label="Custom colour" testId="bg-solid-custom" value={bg.color} mutate={(d, color) => (d.background = { kind: 'solid', color })} />
      )}

      <h3>Gradient</h3>
      <div className="swatches">
        {GRADIENTS.map(([a, b], i) => (
          <button
            key={a + b}
            className="swatch"
            data-testid={`bg-gradient-${i}`}
            aria-label={`Gradient ${a} to ${b}`}
            aria-pressed={bg.kind === 'linear' && bg.stops[0]?.color === a && bg.stops[1]?.color === b}
            style={{ background: `linear-gradient(90deg, ${a}, ${b})` }}
            onClick={() => set(linear(a, b, bg.kind === 'linear' ? bg.angle : 0))}
          />
        ))}
      </div>
      {bg.kind === 'linear' && (
        <>
          <SliderField
            label="Angle"
            testId="bg-angle"
            min={0}
            max={360}
            value={bg.angle}
            unit="°"
            mutate={(d, v) => {
              if (d.background.kind === 'linear') d.background.angle = v
            }}
          />
          {bg.stops.map((s, i) => (
            <ColorField
              key={i}
              label={i === 0 ? 'Start' : 'End'}
              testId={`bg-stop-${i}`}
              value={s.color}
              mutate={(d, color) => {
                if (d.background.kind === 'linear') d.background.stops[i].color = color
              }}
            />
          ))}
        </>
      )}

      <h3>Abstract</h3>
      <div className="pattern-grid">
        {PATTERNS.map((p) => {
          const colors = bg.kind === 'pattern' ? bg.colors : PATTERN_PALETTES[0]
          const seed = bg.kind === 'pattern' ? bg.seed : 3
          return (
            <button
              key={p.style}
              className="pattern-cell"
              data-testid={`bg-pattern-${p.style}`}
              aria-label={p.label}
              title={p.label}
              aria-pressed={bg.kind === 'pattern' && bg.style === p.style}
              onClick={() => set({ kind: 'pattern', style: p.style, colors, seed: bg.kind === 'pattern' ? bg.seed : randomSeed() })}
            >
              <PatternPreview style={p.style} colors={colors} seed={seed} />
              <span>{p.label}</span>
            </button>
          )
        })}
      </div>
      {bg.kind === 'pattern' && (
        <>
          <div className="swatches">
            {PATTERN_PALETTES.map((pal, i) => (
              <button
                key={pal.join()}
                className="swatch"
                data-testid={`bg-palette-${i}`}
                aria-label={`Palette ${i + 1}`}
                aria-pressed={bg.colors.join() === pal.join()}
                style={{ background: `linear-gradient(90deg, ${pal.join(', ')})` }}
                onClick={() => set({ ...bg, colors: pal })}
              />
            ))}
          </div>
          <button className="btn btn--block" data-testid="bg-pattern-shuffle" onClick={() => set({ ...bg, seed: randomSeed() })}>
            <Shuffle size={15} strokeWidth={1.75} /> Shuffle
          </button>
        </>
      )}

      <h3>Photo</h3>
      {visible.length === 0 ? (
        <p className="panel__hint">Add photos to use one as a blurred background.</p>
      ) : (
        <div className="photo-grid photo-grid--small">
          {visible.map((p, i) => (
            <button
              key={p.id}
              className="photo-thumb photo-thumb--button"
              data-testid={`bg-photo-${i}`}
              aria-label={`Use ${p.name} as background`}
              aria-pressed={bg.kind === 'photo' && bg.photoId === p.id}
              onClick={() => set({ kind: 'photo', photoId: p.id, blur: bg.kind === 'photo' ? bg.blur : 40, dim: bg.kind === 'photo' ? bg.dim : 0.1 })}
            >
              <BlobImage blob={p.thumb} />
            </button>
          ))}
        </div>
      )}
      {bg.kind === 'photo' && (
        <>
          <SliderField
            label="Blur"
            testId="bg-blur"
            min={0}
            max={120}
            value={bg.blur}
            mutate={(d, v) => {
              if (d.background.kind === 'photo') d.background.blur = v
            }}
          />
          <SliderField
            label="Darken"
            testId="bg-dim"
            min={0}
            max={60}
            value={bg.dim}
            scale={100}
            unit="%"
            mutate={(d, v) => {
              if (d.background.kind === 'photo') d.background.dim = v
            }}
          />
        </>
      )}
    </aside>
  )
}
