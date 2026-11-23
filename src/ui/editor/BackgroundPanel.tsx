import type { Background } from '../../model/types'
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

const linear = (a: string, b: string, angle = 0): Background => ({
  kind: 'linear',
  angle,
  stops: [
    { offset: 0, color: a },
    { offset: 1, color: b },
  ],
})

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
