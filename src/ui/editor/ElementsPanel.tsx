import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { StickerItem, StickerRef } from '../../model/types'
import { BUILTIN_STICKERS } from '../../stickers/builtin'
import { EMOJI, EMOJI_CATEGORIES, searchEmoji } from '../../stickers/emoji'
import { useEditorContext } from './editorContext'
import { freeSpot, slideCenterNearView } from './placement'

const STICKER_SIZE = 240

export function ElementsPanel() {
  const { store, viewport } = useEditorContext()
  const [tab, setTab] = useState<'stickers' | 'emoji'>('stickers')
  const [query, setQuery] = useState('')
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
        <div className="sticker-grid">
          {BUILTIN_STICKERS.map((s) => (
            <button key={s.id} className="sticker-cell" data-testid={`sticker-${s.id}`} title={s.label} aria-label={s.label} onClick={() => add({ set: 'builtin', id: s.id })}>
              <img src={s.url} alt="" draggable={false} />
            </button>
          ))}
        </div>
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
