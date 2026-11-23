import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { units, type AlignEdge } from '../../model/arrange'
import { copy, cut, hasClipboard, paste, toggleLock } from './commands'
import { useEditor, useEditorContext } from './editorContext'

const MOD = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl+'

const ALIGN: { edge: AlignEdge; label: string }[] = [
  { edge: 'left', label: 'Left' },
  { edge: 'hcenter', label: 'Centre' },
  { edge: 'right', label: 'Right' },
  { edge: 'top', label: 'Top' },
  { edge: 'vcenter', label: 'Middle' },
  { edge: 'bottom', label: 'Bottom' },
]

interface Entry {
  key: string
  label: string
  hint?: string
  disabled?: boolean
  run(): void
}

export function ContextMenu({ x, y, at, onClose }: { x: number; y: number; at: { x: number; y: number }; onClose(): void }) {
  const { store } = useEditorContext()
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x, y })
  const [alignOpen, setAlignOpen] = useState(false)
  const subRef = useRef<HTMLDivElement>(null)
  const selected = useEditor(useShallow((s) => s.doc.items.filter((i) => s.selectedIds.includes(i.id))))
  const s = store.getState()
  const has = selected.length > 0
  const free = selected.filter((i) => !i.locked)
  const unitCount = units(free).length
  const grouped = selected.some((i) => i.groupId)
  const allLocked = has && selected.every((i) => i.locked)
  const flippable = selected.some((i) => i.kind === 'photo' || i.kind === 'sticker')
  const only = selected.length === 1 ? selected[0] : undefined
  const repositionId = only?.kind === 'photo' && only.photoId ? only.id : null

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({ x: Math.max(8, Math.min(x, window.innerWidth - r.width - 8)), y: Math.max(8, Math.min(y, window.innerHeight - r.height - 8)) })
  }, [x, y])

  useLayoutEffect(() => {
    const el = subRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    if (r.bottom > window.innerHeight - 8) el.style.top = `${window.innerHeight - 8 - r.bottom - 5}px`
    if (r.right > window.innerWidth - 8) el.classList.add('ctx--sub-left')
  }, [alignOpen])

  useEffect(() => {
    const down = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) onClose()
    }
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('mousedown', down, true)
    window.addEventListener('keydown', key, true)
    window.addEventListener('blur', onClose)
    return () => {
      window.removeEventListener('mousedown', down, true)
      window.removeEventListener('keydown', key, true)
      window.removeEventListener('blur', onClose)
    }
  }, [onClose])

  useEffect(() => {
    ref.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus()
  }, [])

  const groups: Entry[][] = [
    [
      { key: 'cut', label: 'Cut', hint: `${MOD}X`, disabled: !has, run: () => cut(store) },
      { key: 'copy', label: 'Copy', hint: `${MOD}C`, disabled: !has, run: () => copy(store) },
      { key: 'paste', label: 'Paste', hint: `${MOD}V`, disabled: !hasClipboard(), run: () => paste(store, at) },
      { key: 'duplicate', label: 'Duplicate', hint: `${MOD}D`, disabled: !has, run: () => s.duplicateSelected() },
      { key: 'delete', label: 'Delete', hint: '⌫', disabled: !has, run: () => s.removeSelected() },
    ],
    [
      { key: 'forward', label: 'Bring forward', disabled: !has, run: () => s.bringTo(s.selectedIds, 'forward') },
      { key: 'backward', label: 'Send backward', disabled: !has, run: () => s.bringTo(s.selectedIds, 'backward') },
      { key: 'front', label: 'To front', disabled: !has, run: () => s.bringTo(s.selectedIds, 'front') },
      { key: 'back', label: 'To back', disabled: !has, run: () => s.bringTo(s.selectedIds, 'back') },
    ],
    [
      { key: 'group', label: 'Group', hint: `${MOD}G`, disabled: selected.length < 2, run: () => s.group() },
      { key: 'ungroup', label: 'Ungroup', hint: `⇧${MOD}G`, disabled: !grouped, run: () => s.ungroup() },
      { key: 'lock', label: allLocked ? 'Unlock' : 'Lock', hint: `${MOD}L`, disabled: !has, run: () => toggleLock(store) },
      { key: 'hide', label: 'Hide', disabled: !has, run: () => s.setHidden(s.selectedIds, true) },
      ...(flippable ? [{ key: 'flip', label: 'Flip', run: () => s.flipSelected() }] : []),
      ...(repositionId ? [{ key: 'reposition', label: 'Reposition photo', hint: '↵', run: () => s.setCropId(repositionId) }] : []),
    ],
  ]

  const to = unitCount > 1 ? 'selection' : 'slide'
  const item = (e: Entry, sub = false) => (
    <button
      key={e.key}
      type="button"
      role="menuitem"
      className="ctx__item"
      data-testid={`ctx-${e.key}`}
      disabled={e.disabled}
      onMouseEnter={sub ? undefined : () => setAlignOpen(false)}
      onClick={() => {
        e.run()
        onClose()
      }}
    >
      <span>{e.label}</span>
      {e.hint && <kbd className="ctx__hint">{e.hint}</kbd>}
    </button>
  )

  return (
    <div ref={ref} className="ctx" role="menu" aria-label="Item actions" style={{ left: pos.x, top: pos.y }} onContextMenu={(e) => e.preventDefault()}>
      {groups.map((g, i) => (
        <div key={i} className="ctx__group">
          {g.map((e) => item(e))}
        </div>
      ))}
      <div className="ctx__group">
        <div className="ctx__sub" onMouseEnter={() => free.length && setAlignOpen(true)} onMouseLeave={() => setAlignOpen(false)}>
          <button
            type="button"
            role="menuitem"
            className="ctx__item"
            data-testid="ctx-align"
            aria-haspopup="menu"
            aria-expanded={alignOpen}
            disabled={!free.length}
            onClick={() => setAlignOpen((o) => !o)}
            onKeyDown={(e) => e.key === 'ArrowRight' && setAlignOpen(true)}
          >
            <span>Align {to === 'slide' ? 'to slide' : ''}</span>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden />
          </button>
          {alignOpen && (
            <div ref={subRef} className="ctx ctx--sub" role="menu" aria-label="Align">
              <div className="ctx__group">
                {ALIGN.map((a) => item({ key: `align-${a.edge}`, label: a.label, run: () => s.align(a.edge, to) }, true))}
              </div>
              {unitCount > 2 && (
                <div className="ctx__group">
                  {item({ key: 'distribute-x', label: 'Distribute horizontally', run: () => s.distribute('x') }, true)}
                  {item({ key: 'distribute-y', label: 'Distribute vertically', run: () => s.distribute('y') }, true)}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
