import { Heading, Type } from 'lucide-react'
import type { TextStyle } from '../../model/types'
import { FONTS, fontHasBold, type FontCategory } from '../../text/fonts'
import { fontOf, measureTextHeight } from '../../text/layout'
import { BODY_STYLE, HEADING_STYLE, newTextItem, TEXT_PRESETS } from '../../text/presets'
import { useEditorContext } from './editorContext'
import { loadFont, loadLatestFont, useSelectedText } from './textSelection'
import { freeSpot, slideCenterNearView } from './placement'

const NEW_TEXT_WIDTH = 800
const CATEGORIES: { id: FontCategory; label: string }[] = [
  { id: 'sans', label: 'Sans' },
  { id: 'serif', label: 'Serif' },
  { id: 'display', label: 'Display' },
  { id: 'handwritten', label: 'Handwritten' },
  { id: 'mono', label: 'Mono' },
]

export function TextPanel() {
  const { store, viewport } = useEditorContext()
  const selected = useSelectedText()

  const add = async (text: string, style: TextStyle, width: number) => {
    await loadFont(style)
    const center = slideCenterNearView(store, viewport)
    const item = newTextItem(text, style, width, { x: center.x - width / 2, y: 0 })
    item.height = measureTextHeight(item)
    Object.assign(item, freeSpot(store, item.x, center.y - item.height / 2))
    store.getState().addText(item)
  }

  const setFont = async (family: string) => {
    if (!selected) return
    const fontWeight = fontHasBold(family) ? selected.style.fontWeight : 400
    if (!(await loadLatestFont({ fontFamily: family, fontWeight, italic: selected.style.italic }))) return
    store.getState().updateText(selected.id, { style: { fontFamily: family, fontWeight } })
  }

  return (
    <aside className="panel" data-testid="text-panel">
      <h2>Text</h2>
      <div className="text-add">
        <button className="btn btn--block" data-testid="text-add-heading" onClick={() => void add('Add a heading', HEADING_STYLE, NEW_TEXT_WIDTH)}>
          <Heading size={15} strokeWidth={1.75} /> Add heading
        </button>
        <button className="btn btn--block" data-testid="text-add-body" onClick={() => void add('Add some text', BODY_STYLE, NEW_TEXT_WIDTH)}>
          <Type size={15} strokeWidth={1.75} /> Add text
        </button>
      </div>
      <h3>Styles</h3>
      <div className="text-presets">
        {TEXT_PRESETS.map((p) => (
          <button
            key={p.id}
            className="text-preset"
            data-testid={`text-preset-${p.id}`}
            title={p.label}
            aria-label={`${p.label} style`}
            style={{
              fontFamily: `"${p.style.fontFamily}"`,
              fontWeight: p.style.fontWeight,
              letterSpacing: p.style.letterSpacing / 8,
              textTransform: p.style.uppercase ? 'uppercase' : 'none',
            }}
            onClick={() => void add(p.text, p.style, p.width)}
          >
            {p.text}
          </button>
        ))}
      </div>
      <h3>Fonts</h3>
      {!selected && <p className="panel__hint">Select a text to change its font.</p>}
      {CATEGORIES.map((c) => (
        <div key={c.id} className="font-group">
          <span className="font-group__label">{c.label}</span>
          {FONTS.filter((f) => f.category === c.id).map((f) => (
            <button
              key={f.family}
              className="font-option"
              data-testid={`text-font-${f.family}`}
              aria-pressed={selected?.style.fontFamily === f.family}
              disabled={!selected}
              style={{ font: fontOf({ fontFamily: f.family, fontWeight: 400, fontSize: 17 } as TextStyle) }}
              onClick={() => void setFont(f.family)}
            >
              {f.family}
            </button>
          ))}
        </div>
      ))}
    </aside>
  )
}
