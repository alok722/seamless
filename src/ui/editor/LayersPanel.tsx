import { useState, type DragEvent, type MouseEvent } from 'react'
import { Eye, EyeOff, Group, Image, Lock, LockOpen, Shapes, Smile, Type } from 'lucide-react'
import type { Item } from '../../model/types'
import { useEditor, useEditorContext } from './editorContext'
import { EmptyState } from './EmptyState'
import { layerName, layerRows, type LayerRow } from './layers'

const LAYER_DRAG_TYPE = 'application/x-seamless-layer'

const ICONS = { photo: Image, text: Type, sticker: Smile, shape: Shapes }

type Drop = { key: string; place: 'above' | 'below' }

function rowKey(row: LayerRow) {
  return row.kind === 'group' ? `g:${row.groupId}` : row.id
}

function NameField({ value, onDone }: { value: string; onDone(v: string | null): void }) {
  return (
    <input
      className="layer__input"
      data-testid="layer-name-input"
      aria-label="Layer name"
      defaultValue={value}
      autoFocus
      onFocus={(e) => e.target.select()}
      onBlur={(e) => onDone(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur()
        if (e.key === 'Escape') onDone(null)
      }}
    />
  )
}

export function LayersPanel() {
  const { store } = useEditorContext()
  const doc = useEditor((s) => s.doc)
  const selectedIds = useEditor((s) => s.selectedIds)
  const [renaming, setRenaming] = useState<string | null>(null)
  const [drop, setDrop] = useState<Drop | null>(null)
  const rows = layerRows(doc)
  const s = store.getState()

  const idsOf = (row: LayerRow) => (row.kind === 'group' ? row.ids : [row.id])
  const membersOf = (row: LayerRow): Item[] => doc.items.filter((i) => idsOf(row).includes(i.id))

  const pick = (row: LayerRow, e: MouseEvent) => {
    const id = idsOf(row)[0]
    if (e.shiftKey) s.selectToggle(id)
    else s.select(idsOf(row))
  }

  const onDragOver = (row: LayerRow, e: DragEvent) => {
    if (!e.dataTransfer.types.includes(LAYER_DRAG_TYPE)) return
    e.preventDefault()
    const r = e.currentTarget.getBoundingClientRect()
    const place = e.clientY < r.top + r.height / 2 ? 'above' : 'below'
    if (drop?.key !== rowKey(row) || drop.place !== place) setDrop({ key: rowKey(row), place })
  }

  const onDrop = (row: LayerRow, e: DragEvent) => {
    e.preventDefault()
    const place = drop?.place ?? 'above'
    setDrop(null)
    const ids = JSON.parse(e.dataTransfer.getData(LAYER_DRAG_TYPE) || '[]') as string[]
    const target = idsOf(row)
    const targetId = place === 'above' ? target[0] : target[target.length - 1]
    if (ids.length && !ids.includes(targetId)) s.moveLayer(ids, targetId, place)
  }

  return (
    <aside className="panel" aria-label="Layers" data-testid="layers-panel">
      <h2>Layers</h2>
      {rows.length === 0 ? (
        <EmptyState art="layers" title="A blank canvas, full of promise">
          Add a photo, some text or a sticker and it stacks up here.
        </EmptyState>
      ) : (
        <ul className="layers" onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setDrop(null)}>
          {rows.map((row) => {
            const key = rowKey(row)
            const members = membersOf(row)
            const hidden = members.every((i) => i.hidden)
            const locked = members.every((i) => i.locked)
            const selected = members.every((i) => selectedIds.includes(i.id))
            const Icon = row.kind === 'group' ? Group : ICONS[row.item.kind]
            const name = row.kind === 'group' ? 'Group' : layerName(row.item, doc)
            const ids = idsOf(row)
            return (
              <li
                key={key}
                className={[
                  'layer',
                  row.kind === 'item' && row.depth ? 'layer--child' : '',
                  selected ? 'layer--on' : '',
                  hidden ? 'layer--hidden' : '',
                  drop?.key === key ? `layer--drop-${drop.place}` : '',
                ].join(' ')}
                data-testid={row.kind === 'group' ? 'layer-group' : 'layer-row'}
                aria-selected={selected}
                draggable={renaming !== key}
                onDragStart={(e) => {
                  e.dataTransfer.setData(LAYER_DRAG_TYPE, JSON.stringify(ids))
                  e.dataTransfer.effectAllowed = 'move'
                }}
                onDragOver={(e) => onDragOver(row, e)}
                onDrop={(e) => onDrop(row, e)}
                onDragEnd={() => setDrop(null)}
              >
                {renaming === key && row.kind === 'item' ? (
                  <div className="layer__main">
                    <Icon size={15} strokeWidth={1.75} aria-hidden className="layer__icon" />
                    <NameField
                      value={name}
                      onDone={(v) => {
                        setRenaming(null)
                        if (v !== null && v.trim() !== name) s.renameItem(row.id, v)
                      }}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="layer__main"
                    onClick={(e) => pick(row, e)}
                    onDoubleClick={() => row.kind === 'item' && setRenaming(key)}
                  >
                    <Icon size={15} strokeWidth={1.75} aria-hidden className="layer__icon" />
                    <span className="layer__name" data-testid="layer-name">
                      {name}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  className="layer__toggle"
                  data-testid="layer-hide"
                  aria-pressed={hidden}
                  aria-label={hidden ? `Show ${name}` : `Hide ${name}`}
                  title={hidden ? 'Show' : 'Hide'}
                  onClick={() => s.setHidden(ids, !hidden)}
                >
                  {hidden ? <EyeOff size={14} strokeWidth={1.75} /> : <Eye size={14} strokeWidth={1.75} />}
                </button>
                <button
                  type="button"
                  className={`layer__toggle ${locked ? 'layer__toggle--on' : ''}`}
                  data-testid="layer-lock"
                  aria-pressed={locked}
                  aria-label={locked ? `Unlock ${name}` : `Lock ${name}`}
                  title={locked ? 'Unlock' : 'Lock'}
                  onClick={() => s.setLocked(ids, !locked)}
                >
                  {locked ? <Lock size={14} strokeWidth={1.75} /> : <LockOpen size={14} strokeWidth={1.75} />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <p className="panel__hint">Drag rows to reorder. Double-click a name to rename it.</p>
    </aside>
  )
}
