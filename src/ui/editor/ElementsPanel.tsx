import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { ShapeItem, StickerItem, StickerRef } from '../../model/types'
import { drawShape } from '../../render/draw'
import { MiniCanvas } from '../MiniCanvas'
import { BUILTIN_STICKERS, STICKER_PACKS } from '../../stickers/builtin'
import { EMOJI, EMOJI_CATEGORIES, searchEmoji } from '../../stickers/emoji'
import { useEditorContext } from './editorContext'
import { freeSpot, slideCenterNearView } from './placement'

const STICKER_SIZE = 240

type ShapeDef = { shape: ShapeItem['shape']; label: string; fill: string; width: number; height: number; stroke?: ShapeItem['stroke'] }

const SHAPES: ShapeDef[] = [
  { shape: 'torn-strip', label: 'Torn paper strip', fill: '#f4efe6', width: 900, height: 120 },
  { shape: 'paper', label: 'Paper card', fill: '#f6f1e7', width: 600, height: 700 },
  { shape: 'tape', label: 'Tape', fill: 'rgba(232,217,181,0.85)', width: 220, height: 64 },
]

const BASIC_SHAPES: ShapeDef[] = [
  { shape: 'rect', label: 'Rectangle', fill: '#e4ddd0', width: 400, height: 300 },
  { shape: 'ellipse', label: 'Circle', fill: '#e4ddd0', width: 320, height: 320 },
  { shape: 'line', label: 'Line', fill: 'none', width: 500, height: 40, stroke: { color: '#1c1c1c', width: 8 } },
  { shape: 'arrow', label: 'Arrow', fill: 'none', width: 500, height: 80, stroke: { color: '#1c1c1c', width: 8 } },
]

const previewShape = (s: ShapeDef) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
  const k = Math.min((w - 8) / s.width, (h - 8) / s.height)
  ctx.translate((w - s.width * k) / 2, (h - s.height * k) / 2)
  ctx.scale(k, k)
  const stroke = s.stroke && { ...s.stroke, width: Math.max(s.stroke.width, 3 / k) }
  drawShape(ctx, { id: s.shape, kind: 'shape', shape: s.shape, fill: s.fill, seed: 3, x: 0, y: 0, width: s.width, height: s.height, rotation: 0, opacity: 1, origin: 'user', stroke })
}
const PREVIEWS = SHAPES.map(previewShape)
const BASIC_PREVIEWS = BASIC_SHAPES.map(previewShape)

export function ElementsPanel() {
  const { store, viewport } = useEditorContext()
  const [tab, setTab] = useState<'stickers' | 'emoji'>('stickers')
  const [query, setQuery] = useState('')
  const [pack, setPack] = useState('all')
  const [category, setCategory] = useState(EMOJI_CATEGORIES[0])
  const shown = useMemo(() => (query.trim() ? searchEmoji(query) : EMOJI.filter((e) => e.c === category)), [query, category])

  const add = (ref: StickerRef) => {
    const c = slideCenterNearView(store, viewport)
    const at = freeSpot(store, c.x - STICKER_SIZE / 2, c.y - STICKER_SIZE / 2)
    const item: StickerItem = {
      id: crypto.randomUUID(),
      kind: 'sticker',
      x: at.x,
      y: at.y,
      width: STICKER_SIZE,
      height: STICKER_SIZE,
      rotation: 0,
      opacity: 1,
      origin: 'user',
      ref,
      flipX: false,
    }
    store.getState().addItems([item])
    store.getState().select([item.id])
  }

  const addShape = (s: ShapeDef) => {
    const c = slideCenterNearView(store, viewport)
    const at = freeSpot(store, c.x - s.width / 2, c.y - s.height / 2)
    const item: ShapeItem = {
      id: crypto.randomUUID(),
      kind: 'shape',
      shape: s.shape,
      fill: s.fill,
      seed: Math.floor(Math.random() * 1e6),
      x: at.x,
      y: at.y,
      width: s.width,
      height: s.height,
      rotation: 0,
      opacity: 1,
      origin: 'user',
      ...(s.stroke && { stroke: s.stroke }),
    }
    store.getState().addItems([item])
    store.getState().select([item.id])
  }

  return (
    <aside className="panel" data-testid="elements-panel">
      <h2>Elements</h2>
      <div className="segmented segmented--full" role="radiogroup" aria-label="Element type">
        <button role="radio" className="segmented__item" aria-checked={tab === 'stickers'} data-testid="elements-tab-stickers" onClick={() => setTab('stickers')}>
          Stickers
        </button>
        <button role="radio" className="segmented__item" aria-checked={tab === 'emoji'} data-testid="elements-tab-emoji" onClick={() => setTab('emoji')}>
          Emoji
        </button>
      </div>
      {tab === 'stickers' ? (
        <>
        <h3>Shapes</h3>
        <div className="shape-row">
          {BASIC_SHAPES.map((s, i) => (
            <button key={s.shape} className="sticker-cell" data-testid={`shape-${s.shape}`} title={s.label} aria-label={s.label} onClick={() => addShape(s)}>
              <MiniCanvas width={56} height={56} draw={BASIC_PREVIEWS[i]} />
            </button>
          ))}
        </div>
        <h3>Paper and tape</h3>
        <div className="shape-row">
          {SHAPES.map((s, i) => (
            <button key={s.shape} className="sticker-cell" data-testid={`shape-${s.shape}`} title={s.label} aria-label={s.label} onClick={() => addShape(s)}>
              <MiniCanvas width={56} height={56} draw={PREVIEWS[i]} />
            </button>
          ))}
        </div>
        <h3>Stickers</h3>
        <div className="chips chips--tight" role="group" aria-label="Sticker packs">
          {['all', ...STICKER_PACKS].map((p) => (
            <button key={p} className="chip" data-testid={`sticker-pack-${p}`} aria-pressed={pack === p} onClick={() => setPack(p)}>
              {p[0].toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div className="sticker-grid">
          {BUILTIN_STICKERS.filter((s) => pack === 'all' || s.pack === pack).map((s) => (
            <button key={s.id} className="sticker-cell" data-testid={`sticker-${s.id}`} title={s.label} aria-label={s.label} onClick={() => add({ set: 'builtin', id: s.id })}>
              <img src={s.url} alt="" draggable={false} />
            </button>
          ))}
        </div>
        </>
      ) : (
        <>
          <label className="panel-search">
            <Search size={15} strokeWidth={1.75} />
            <input data-testid="emoji-search" type="search" placeholder="Search emoji" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search emoji" />
          </label>
          {!query.trim() && (
            <div className="chips chips--tight" role="group" aria-label="Emoji categories">
              {EMOJI_CATEGORIES.map((c, i) => (
                <button key={c} className="chip" data-testid={`emoji-cat-${i}`} aria-pressed={category === c} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
          {shown.length === 0 && <p className="panel__hint">No emoji match “{query}”.</p>}
          <div className="emoji-grid">
            {shown.map((e) => (
              <button key={e.u} className="emoji-cell" data-testid={`emoji-${e.u}`} title={e.n} aria-label={e.n} onClick={() => add({ set: 'emoji', code: e.u })}>
                <img src={`/emoji/${e.u}.svg`} alt="" loading="lazy" draggable={false} />
              </button>
            ))}
          </div>
        </>
      )}
    </aside>
  )
}
