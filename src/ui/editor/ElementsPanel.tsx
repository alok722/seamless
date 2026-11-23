import { useLiveQuery } from 'dexie-react-hooks'
import { ImagePlus, Search, X } from 'lucide-react'
import { memo, useCallback, useDeferredValue, useMemo, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { ShapeItem, StickerItem, StickerRef } from '../../model/types'
import { drawShape } from '../../render/draw'
import { deleteSticker, listStickers } from '../../storage/assetsRepo'
import type { UserStickerRecord } from '../../storage/db'
import { BlobImage } from '../BlobImage'
import { MiniCanvas } from '../MiniCanvas'
import { notifyFailures } from '../notices'
import { findSticker, ILLUSTRATED_PACKS, ORIGINAL_STICKERS, BUILTIN_STICKERS, STICKER_PACKS, type BuiltinSticker } from '../../stickers/builtin'
import { pushRecent, recentStickers } from '../../stickers/recent'
import { searchStickers } from '../../stickers/search'
import { EMOJI, EMOJI_CATEGORIES, searchEmoji } from '../../stickers/emoji'
import { stickerKey } from '../../render/assets'
import { importStickerFile, STICKER_ACCEPT } from '../../stickers/userStickers'
import { useEditor, useEditorContext } from './editorContext'
import { EmptyState } from './EmptyState'
import { FRAME_PRESETS, framePhoto, framePreview, type FramePreset } from './frames'
import { freeSpot, slideCenterNearView } from './placement'

const STICKER_SIZE = 240
const SEARCH_CAP = 120
const EMOJI_NAMES = new Map(EMOJI.map((e) => [e.u, e.n]))

const packName = (p: string) => (p === 'all' ? 'Featured' : p[0].toUpperCase() + p.slice(1))

const StickerGrid = memo(function StickerGrid({ stickers, onAdd }: { stickers: BuiltinSticker[]; onAdd(s: BuiltinSticker): void }) {
  return (
    <div className="sticker-grid">
      {stickers.map((s) => (
        <button key={s.id} className="sticker-cell" data-testid={`sticker-${s.id}`} title={s.label} aria-label={s.label} onClick={() => onAdd(s)}>
          <img src={s.url} alt="" loading="lazy" draggable={false} />
        </button>
      ))}
    </div>
  )
})

function RecentRow({ onAdd }: { onAdd(ref: StickerRef): void }) {
  const cells = recentStickers().flatMap((r): { key: string; ref: StickerRef; url: string; label: string }[] => {
    if (r.set === 'emoji') return [{ key: stickerKey(r), ref: r, url: `/emoji/${r.code}.svg`, label: EMOJI_NAMES.get(r.code) ?? 'Emoji' }]
    const s = findSticker(r.id)
    return s ? [{ key: stickerKey(r), ref: r, url: s.url, label: s.label }] : []
  })
  if (!cells.length) return null
  return (
    <>
      <h3>Recent</h3>
      <div className="sticker-grid sticker-grid--recent">
        {cells.map((c) => (
          <button key={c.key} className="sticker-cell" data-testid={`sticker-recent-${c.key}`} title={c.label} aria-label={`Add ${c.label}`} onClick={() => onAdd(c.ref)}>
            <img src={c.url} alt="" draggable={false} />
          </button>
        ))}
      </div>
    </>
  )
}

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

const FRAME_PREVIEWS = FRAME_PRESETS.map((p) => framePreview(p, 5))

function Frames() {
  const { store, viewport } = useEditorContext()
  const photoIds = useEditor(useShallow((s) => s.doc.items.filter((i) => i.kind === 'photo' && s.selectedIds.includes(i.id)).map((i) => i.id)))
  const apply = (p: FramePreset) => {
    const s = store.getState()
    if (photoIds.length) {
      s.updateItems(photoIds, { frame: p.frame, mask: p.mask, borderColor: p.borderColor, shadow: p.shadow })
      return
    }
    const k = Math.min(1, (0.7 * FORMATS[s.doc.format].height) / p.height, (0.8 * SLIDE_WIDTH) / p.width)
    const c = slideCenterNearView(store, viewport)
    const at = freeSpot(store, c.x - (p.width * k) / 2, c.y - (p.height * k) / 2)
    const it = framePhoto(p, at, k)
    s.addItems([it])
    s.select([it.id])
  }
  return (
    <>
      <p className="panel__hint" data-testid="frames-hint">
        {photoIds.length
          ? `Click a frame to restyle the ${photoIds.length === 1 ? 'selected photo' : `${photoIds.length} selected photos`}.`
          : 'Click a frame to add it empty, then drag a photo from Photos onto it. Select photos first to restyle them instead.'}
      </p>
      <div className="frame-presets">
        {FRAME_PRESETS.map((p, i) => (
          <button key={p.id} className="frame-preset" data-testid={`frame-preset-${p.id}`} title={p.label} onClick={() => apply(p)}>
            <MiniCanvas width={64} height={64} draw={FRAME_PREVIEWS[i]} />
            <span>{p.label}</span>
          </button>
        ))}
      </div>
    </>
  )
}

function MyStickers({ onAdd }: { onAdd(s: UserStickerRecord): void }) {
  const stickers = useLiveQuery(listStickers)
  const input = useRef<HTMLInputElement>(null)
  const upload = async (files: File[]) => {
    const failed: { name: string; reason: string }[] = []
    for (const f of files)
      try {
        await importStickerFile(f)
      } catch (err) {
        failed.push({ name: f.name, reason: (err as Error).message })
      }
    notifyFailures(failed)
  }
  return (
    <>
      <input
        ref={input}
        type="file"
        hidden
        multiple
        accept={STICKER_ACCEPT}
        data-testid="my-sticker-input"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])]
          e.target.value = ''
          void upload(files)
        }}
      />
      <button className="btn btn--block" data-testid="my-sticker-upload" onClick={() => input.current?.click()}>
        <ImagePlus size={15} strokeWidth={1.75} /> Upload stickers
      </button>
      <p className="panel__hint">PNG, SVG or WebP, up to 5 MB each. They stay on this device.</p>
      {stickers && stickers.length === 0 && (
        <EmptyState art="stickers" title="Make it yours">
          Upload a logo, a doodle or a cut-out and it waits here for every project.
        </EmptyState>
      )}
      <div className="sticker-grid">
        {stickers?.map((s) => (
          <div key={s.id} className="my-sticker">
            <button className="sticker-cell" data-testid={`my-sticker-add-${s.id}`} title={s.name} aria-label={`Add ${s.name}`} onClick={() => onAdd(s)}>
              <BlobImage blob={s.blob} draggable={false} />
            </button>
            <button className="my-sticker__delete" data-testid={`my-sticker-delete-${s.id}`} aria-label={`Remove ${s.name}`} title="Remove" onClick={() => void deleteSticker(s.id)}>
              <X size={12} strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export function ElementsPanel() {
  const { store, viewport } = useEditorContext()
  const [tab, setTab] = useState<'stickers' | 'frames' | 'emoji' | 'mine'>('stickers')
  const [query, setQuery] = useState('')
  const [pack, setPack] = useState('all')
  const [stickerQuery, setStickerQuery] = useState('')
  const [, setRecentTick] = useState(0)
  const deferredQuery = useDeferredValue(stickerQuery)
  const [showAll, setShowAll] = useState(false)
  const found = useMemo(() => searchStickers(deferredQuery), [deferredQuery])
  const shownFound = useMemo(() => (showAll ? found : found.slice(0, SEARCH_CAP)), [found, showAll])
  const packStickers = useMemo(() => (pack === 'all' ? ORIGINAL_STICKERS : BUILTIN_STICKERS.filter((s) => s.pack === pack)), [pack])
  const [category, setCategory] = useState(EMOJI_CATEGORIES[0])
  const shown = useMemo(() => (query.trim() ? searchEmoji(query) : EMOJI.filter((e) => e.c === category)), [query, category])

  const add = useCallback((ref: StickerRef, w = 1, h = 1) => {
    const width = (STICKER_SIZE * w) / Math.max(w, h)
    const height = (STICKER_SIZE * h) / Math.max(w, h)
    const c = slideCenterNearView(store, viewport)
    const at = freeSpot(store, c.x - width / 2, c.y - height / 2)
    const item: StickerItem = {
      id: crypto.randomUUID(),
      kind: 'sticker',
      x: at.x,
      y: at.y,
      width,
      height,
      rotation: 0,
      opacity: 1,
      origin: 'user',
      ref,
      flipX: false,
    }
    store.getState().addItems([item])
    store.getState().select([item.id])
    pushRecent(ref)
    setRecentTick((t) => t + 1)
  }, [store, viewport])
  const addBuiltin = useCallback((s: BuiltinSticker) => add({ set: 'builtin', id: s.id }), [add])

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
        <button role="radio" className="segmented__item" aria-checked={tab === 'frames'} data-testid="elements-tab-frames" onClick={() => setTab('frames')}>
          Frames
        </button>
        <button role="radio" className="segmented__item" aria-checked={tab === 'emoji'} data-testid="elements-tab-emoji" onClick={() => setTab('emoji')}>
          Emoji
        </button>
        <button role="radio" className="segmented__item" aria-checked={tab === 'mine'} data-testid="elements-tab-mine" onClick={() => setTab('mine')}>
          Mine
        </button>
      </div>
      {tab === 'stickers' ? (
        <>
          <label className="panel-search">
            <Search size={15} strokeWidth={1.75} />
            <input data-testid="sticker-search" type="search" placeholder="Search stickers" value={stickerQuery} onChange={(e) => {
              setStickerQuery(e.target.value)
              setShowAll(false)
            }} aria-label="Search stickers" />
          </label>
          {stickerQuery.trim() ? (
            <>
              {found.length === 0 && deferredQuery === stickerQuery && <p className="panel__hint">No stickers match “{stickerQuery}”.</p>}
              <StickerGrid stickers={shownFound} onAdd={addBuiltin} />
              {shownFound.length < found.length && (
                <button className="btn btn--block" data-testid="sticker-show-all" onClick={() => setShowAll(true)}>
                  Show all {found.length.toLocaleString('en')}
                </button>
              )}
            </>
          ) : (
            <>
              <RecentRow onAdd={(ref) => add(ref)} />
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
              {[
                { label: 'Hand-drawn', packs: ['all', ...STICKER_PACKS] },
                { label: 'Illustrated', packs: [...ILLUSTRATED_PACKS, 'icons'] },
              ].map((g) => (
                <div key={g.label} className="sticker-packs">
                  <span className="sticker-packs__label">{g.label}</span>
                  <div className="chips chips--tight" role="group" aria-label={`${g.label} packs`}>
                    {g.packs.map((p) => (
                      <button key={p} className="chip" data-testid={`sticker-pack-${p}`} aria-pressed={pack === p} onClick={() => setPack(p)}>
                        {packName(p)}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <StickerGrid stickers={packStickers} onAdd={addBuiltin} />
            </>
          )}
        </>
      ) : tab === 'frames' ? (
        <Frames />
      ) : tab === 'mine' ? (
        <MyStickers onAdd={(s) => add({ set: 'user', id: s.id }, s.width, s.height)} />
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
