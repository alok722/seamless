import { useCallback, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { ImagePlus, Shuffle, X } from 'lucide-react'
import type { Background, BackgroundSource, PatternStyle } from '../../model/types'
import { drawPattern, PATTERN_PALETTES } from '../../render/patterns'
import { isTexture } from '../../render/textures'
import { LIBRARY, libraryThumbUrl, type LibraryBackground } from '../../backgrounds/catalog'
import { BACKGROUND_ACCEPT, importBackgroundFile } from '../../backgrounds/load'
import { TEXTURE_PRESETS } from '../../backgrounds/presets'
import { deleteBackground, listBackgrounds } from '../../storage/assetsRepo'
import { MiniCanvas } from '../MiniCanvas'
import { BlobImage } from '../BlobImage'
import { notifyFailures } from '../notices'
import { useEditor, useEditorContext } from './editorContext'
import { EmptyState } from './EmptyState'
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

const TILE_SCALE = 0.5

type ImageBackground = Extract<Background, { kind: 'image' }>

const randomSeed = () => Math.floor(Math.random() * 1e6)

const linear = (a: string, b: string, angle = 0): Background => ({
  kind: 'linear',
  angle,
  stops: [
    { offset: 0, color: a },
    { offset: 1, color: b },
  ],
})

const sameSource = (bg: Background, source: BackgroundSource) => bg.kind === 'image' && bg.source.set === source.set && bg.source.id === source.id

function imageBackground(bg: Background, source: BackgroundSource, fit: 'cover' | 'tile'): ImageBackground {
  const keep = bg.kind === 'image' || bg.kind === 'photo' ? { blur: bg.blur, dim: bg.dim } : { blur: 0, dim: 0 }
  return { kind: 'image', source, fit, scale: fit === 'tile' ? TILE_SCALE : 1, ...keep }
}

function PatternPreview({ style, colors, seed, width = 96, height = 40 }: { style: PatternStyle; colors: string[]; seed: number; width?: number; height?: number }) {
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.scale(w / 1620, h / 675)
      drawPattern(ctx, { kind: 'pattern', style, colors, seed }, 1620, 675)
    },
    [style, colors, seed],
  )
  return <MiniCanvas width={width} height={height} draw={draw} className="pattern-cell__canvas" />
}

function ImageControls({ bg }: { bg: ImageBackground }) {
  const { store } = useEditorContext()
  const setFit = (fit: 'cover' | 'tile') => store.getState().setBackground({ ...bg, fit, scale: fit === 'tile' && bg.fit !== 'tile' ? TILE_SCALE : bg.scale })
  return (
    <div className="bg-controls" data-testid="bg-image-controls">
      <div className="segmented segmented--full" role="radiogroup" aria-label="Fit">
        <button role="radio" className="segmented__item" aria-checked={bg.fit === 'cover'} data-testid="bg-fit-cover" onClick={() => setFit('cover')}>
          Cover
        </button>
        <button role="radio" className="segmented__item" aria-checked={bg.fit === 'tile'} data-testid="bg-fit-tile" onClick={() => setFit('tile')}>
          Tile
        </button>
      </div>
      {bg.fit === 'tile' && (
        <SliderField
          label="Scale"
          testId="bg-image-scale"
          min={10}
          max={200}
          value={bg.scale}
          scale={100}
          unit="%"
          mutate={(d, v) => {
            if (d.background.kind === 'image') d.background.scale = Math.max(0.1, v)
          }}
        />
      )}
      <SliderField
        label="Blur"
        testId="bg-image-blur"
        min={0}
        max={120}
        value={bg.blur}
        mutate={(d, v) => {
          if (d.background.kind === 'image') d.background.blur = v
        }}
      />
      <SliderField
        label="Darken"
        testId="bg-image-dim"
        min={0}
        max={60}
        value={bg.dim}
        scale={100}
        unit="%"
        mutate={(d, v) => {
          if (d.background.kind === 'image') d.background.dim = v
        }}
      />
    </div>
  )
}

function Library({ bg, set }: { bg: Background; set(b: Background): void }) {
  const [group, setGroup] = useState<LibraryBackground['group']>(bg.kind === 'image' && LIBRARY.find((l) => l.id === bg.source.id)?.group === 'textures' ? 'textures' : 'skies')
  return (
    <>
      <div className="chips chips--tight" role="group" aria-label="Library">
        {(['skies', 'textures'] as const).map((g) => (
          <button key={g} className="chip" aria-pressed={group === g} data-testid={`bg-library-tab-${g}`} onClick={() => setGroup(g)}>
            {g === 'skies' ? 'Skies' : 'Textures'}
          </button>
        ))}
      </div>
      <div className={`bg-library bg-library--${group}`}>
        {LIBRARY.filter((l) => l.group === group).map((l) => {
          const source: BackgroundSource = { set: 'library', id: l.id }
          return (
            <button
              key={l.id}
              className="bg-thumb"
              data-testid={`bg-library-${l.id}`}
              aria-label={l.name}
              title={l.name}
              aria-pressed={sameSource(bg, source)}
              onClick={() => set(imageBackground(bg, source, l.fit))}
            >
              <img src={libraryThumbUrl(l.id)} alt="" loading="lazy" decoding="async" draggable={false} />
            </button>
          )
        })}
      </div>
    </>
  )
}

function MyBackgrounds({ bg, set }: { bg: Background; set(b: Background): void }) {
  const { store } = useEditorContext()
  const mine = useLiveQuery(listBackgrounds)
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(0)
  const upload = async (files: File[]) => {
    const failed: { name: string; reason: string }[] = []
    setBusy(files.length)
    let last: string | null = null
    for (const f of files) {
      try {
        last = (await importBackgroundFile(f)).id
      } catch (err) {
        failed.push({ name: f.name, reason: (err as Error).message })
      }
      setBusy((n) => n - 1)
    }
    notifyFailures(failed)
    if (last) set(imageBackground(store.getState().doc.background, { set: 'user', id: last }, 'cover'))
  }
  return (
    <>
      <input
        ref={input}
        type="file"
        hidden
        multiple
        accept={BACKGROUND_ACCEPT}
        data-testid="bg-upload-input"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])]
          e.target.value = ''
          void upload(files)
        }}
      />
      <button className="btn btn--block" data-testid="bg-upload" disabled={busy > 0} onClick={() => input.current?.click()}>
        <ImagePlus size={15} strokeWidth={1.75} /> {busy > 0 ? `Adding ${busy === 1 ? 'image' : `${busy} images`}…` : 'Upload images'}
      </button>
      <p className="panel__hint">JPG, PNG or WebP up to 25 MB. Stays on this device.</p>
      {mine && mine.length === 0 && (
        <EmptyState art="backgrounds" title="Your backdrops go here" compact>
          Upload a texture or a favourite shot to reuse it anywhere.
        </EmptyState>
      )}
      {mine && mine.length > 0 && (
        <div className="bg-library bg-library--mine">
          {mine.map((b, i) => {
            const source: BackgroundSource = { set: 'user', id: b.id }
            return (
              <div key={b.id} className="my-sticker">
                <button
                  className="bg-thumb"
                  data-testid={`bg-mine-${i}`}
                  aria-label={`Use ${b.name}`}
                  title={b.name}
                  aria-pressed={sameSource(bg, source)}
                  onClick={() => set(imageBackground(bg, source, 'cover'))}
                >
                  <BlobImage blob={b.thumb ?? b.blob} draggable={false} />
                </button>
                <button className="my-sticker__delete" data-testid={`bg-mine-delete-${i}`} aria-label={`Remove ${b.name}`} title="Remove" onClick={() => void deleteBackground(b.id)}>
                  <X size={12} strokeWidth={2} />
                </button>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

export function BackgroundPanel() {
  const { store, photos, hiddenPhotoIds } = useEditorContext()
  const bg = useEditor((s) => s.doc.background)
  const set = (b: Background) => store.getState().setBackground(b)
  const visible = photos.filter((p) => !hiddenPhotoIds.has(p.id))
  const texture = bg.kind === 'pattern' && isTexture(bg.style) ? bg : null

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

      <h3>Textures</h3>
      <div className="texture-grid">
        {TEXTURE_PRESETS.map((p) => (
          <button
            key={p.id}
            className="texture-cell"
            data-testid={`bg-texture-${p.id}`}
            aria-label={p.label}
            title={p.label}
            aria-pressed={texture?.style === p.style && texture.colors.join() === p.colors.join()}
            onClick={() => set({ kind: 'pattern', style: p.style, colors: p.colors, seed: p.seed })}
          >
            <PatternPreview style={p.style} colors={p.colors} seed={p.seed} width={60} height={44} />
          </button>
        ))}
      </div>
      {texture && (
        <div className="bg-controls">
          <div className="bg-colors">
            {texture.colors.map((c, i) => (
              <ColorField
                key={i}
                label={`Colour ${i + 1}`}
                testId={`bg-texture-color-${i}`}
                value={c}
                mutate={(d, color) => {
                  if (d.background.kind === 'pattern') d.background.colors[i] = color
                }}
              />
            ))}
          </div>
          <button className="btn btn--block" data-testid="bg-texture-shuffle" onClick={() => set({ ...texture, seed: randomSeed() })}>
            <Shuffle size={15} strokeWidth={1.75} /> Shuffle
          </button>
        </div>
      )}

      <h3>Library</h3>
      <Library bg={bg} set={set} />
      {bg.kind === 'image' && bg.source.set === 'library' && <ImageControls bg={bg} />}

      <h3>My backgrounds</h3>
      <MyBackgrounds bg={bg} set={set} />
      {bg.kind === 'image' && bg.source.set === 'user' && <ImageControls bg={bg} />}

      <h3>Your photos</h3>
      {visible.length === 0 ? (
        <EmptyState art="photos" title="No photos yet" compact>
          Add some in Photos, then blur one into a soft backdrop.
        </EmptyState>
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

      <h3>Abstract</h3>
      <div className="pattern-grid">
        {PATTERNS.map((p) => {
          const colors = bg.kind === 'pattern' && !texture ? bg.colors : PATTERN_PALETTES[0]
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
      {bg.kind === 'pattern' && !texture && (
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
    </aside>
  )
}
