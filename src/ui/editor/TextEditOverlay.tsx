import { useLayoutEffect, useRef } from 'react'
import type { TextItem } from '../../model/types'
import { fontOf, pillPadding } from '../../text/layout'
import { useEditorContext } from './editorContext'

export function TextEditOverlay({ item, view, onDone }: { item: TextItem; view: { x: number; y: number; scale: number }; onDone(): void }) {
  const { store } = useEditorContext()
  const ref = useRef<HTMLTextAreaElement>(null)
  const done = useRef(false)
  const { style } = item
  const k = view.scale
  const pad = pillPadding(style) * k

  const fit = () => {
    const el = ref.current
    if (!el) return
    el.style.height = '0px'
    el.style.height = `${el.scrollHeight}px`
  }

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.focus()
    el.select()
    fit()
  }, [])

  const commit = () => {
    if (done.current) return
    done.current = true
    const text = ref.current?.value ?? item.text
    const s = store.getState()
    if (!text.trim()) {
      s.select([item.id])
      s.removeSelected()
    } else if (text !== item.text) s.updateText(item.id, { text })
    onDone()
  }

  return (
    <textarea
      ref={ref}
      className="text-editor"
      data-testid="text-editor"
      aria-label="Edit text"
      defaultValue={item.text}
      spellCheck={false}
      onInput={fit}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || (e.key === 'Enter' && (e.metaKey || e.ctrlKey))) {
          e.preventDefault()
          commit()
        }
      }}
      style={{
        left: view.x + item.x * k,
        top: view.y + item.y * k,
        width: item.width * k,
        minHeight: item.height * k,
        transform: `rotate(${item.rotation}deg)`,
        transformOrigin: `${(item.width * k) / 2}px ${(item.height * k) / 2}px`,
        padding: pad,
        font: fontOf({ ...style, fontSize: style.fontSize * k }),
        lineHeight: style.lineHeight,
        letterSpacing: `${style.letterSpacing * k}px`,
        textAlign: style.align,
        textTransform: style.uppercase ? 'uppercase' : 'none',
        color: style.color,
        background: style.pill?.color ?? 'transparent',
        borderRadius: style.pill ? style.fontSize * 0.35 * k : 0,
      }}
    />
  )
}
