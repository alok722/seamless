import { useLiveQuery } from 'dexie-react-hooks'
import { AlignCenter, AlignLeft, AlignRight, Bold, CaseUpper, Italic, Upload } from 'lucide-react'
import { useRef } from 'react'
import type { ProjectDoc, TextItem, TextStyle } from '../../model/types'
import { listFonts } from '../../storage/assetsRepo'
import { FONTS, fontHasBold, fontHasItalic } from '../../text/fonts'
import { MAX_FONT_SIZE, MIN_FONT_SIZE } from '../../text/style'
import { addUserFont, FONT_ACCEPT } from '../../text/userFonts'
import { notifyFailures } from '../notices'
import { useEditorContext } from './editorContext'
import { ColorField } from './fields/ColorField'
import { SliderField } from './fields/SliderField'
import { loadFont, loadLatestFont } from './textSelection'

function withText(d: ProjectDoc, id: string, f: (style: TextStyle, it: TextItem) => void) {
  const it = d.items.find((i) => i.id === id)
  if (it?.kind === 'text') f(it.style, it)
}

const ALIGNS = [
  { id: 'left', label: 'Align left', Icon: AlignLeft },
  { id: 'center', label: 'Align centre', Icon: AlignCenter },
  { id: 'right', label: 'Align right', Icon: AlignRight },
] as const

export function TextProps({ item }: { item: TextItem }) {
  const { store } = useEditorContext()
  const { style } = item
  const set = (patch: Partial<TextStyle>) => store.getState().updateText(item.id, { style: patch })
  const hasBold = fontHasBold(style.fontFamily)
  const userFonts = useLiveQuery(listFonts)
  const fontInput = useRef<HTMLInputElement>(null)

  const setFont = async (fontFamily: string) => {
    const fontWeight = fontHasBold(fontFamily) ? style.fontWeight : 400
    if (await loadLatestFont({ fontFamily, fontWeight, italic: style.italic })) set({ fontFamily, fontWeight })
  }

  const upload = async (file: File) => {
    try {
      await setFont((await addUserFont(file)).family)
    } catch (err) {
      notifyFailures([{ name: file.name, reason: (err as Error).message }])
    }
  }

  return (
    <>
      <h2>Text</h2>
      <p className="panel__hint">Double-click the text on the canvas to edit it.</p>
      <label className="field field--stack">
        <span>Font</span>
        <select className="select select--full" data-testid="prop-font" value={style.fontFamily} onChange={(e) => void setFont(e.target.value)}>
          <optgroup label="Built-in">
            {FONTS.map((f) => (
              <option key={f.family} value={f.family} style={{ fontFamily: `"${f.family}"` }}>
                {f.family}
              </option>
            ))}
          </optgroup>
          {!!userFonts?.length && (
            <optgroup label="My fonts">
              {userFonts.map((f) => (
                <option key={f.id} value={f.family} style={{ fontFamily: `"${f.family}"` }}>
                  {f.family}
                </option>
              ))}
            </optgroup>
          )}
        </select>
      </label>
      <input
        ref={fontInput}
        type="file"
        hidden
        accept={FONT_ACCEPT}
        data-testid="font-upload-input"
        onChange={(e) => {
          const file = e.target.files?.[0]
          e.target.value = ''
          if (file) void upload(file)
        }}
      />
      <button className="btn btn--block" data-testid="font-upload" onClick={() => fontInput.current?.click()} title="TTF, OTF, WOFF or WOFF2, up to 10 MB">
        <Upload size={15} strokeWidth={1.75} /> Upload font
      </button>
      <SliderField
        label="Size"
        testId="prop-font-size"
        min={MIN_FONT_SIZE}
        max={MAX_FONT_SIZE}
        value={style.fontSize}
        mutate={(d, v) => withText(d, item.id, (s) => (s.fontSize = v))}
      />
      <div className="icon-row">
        <button
          className="btn btn--icon"
          data-testid="prop-bold"
          aria-label="Bold"
          aria-pressed={style.fontWeight === 700}
          disabled={!hasBold}
          title={hasBold ? 'Bold' : 'This font has no bold'}
          onClick={async () => {
            const fontWeight = style.fontWeight === 700 ? 400 : 700
            await loadFont({ fontFamily: style.fontFamily, fontWeight })
            set({ fontWeight })
          }}
        >
          <Bold size={15} strokeWidth={2} />
        </button>
        <button
          className="btn btn--icon"
          data-testid="prop-italic"
          aria-label="Italic"
          aria-pressed={!!style.italic}
          title={fontHasItalic(style.fontFamily) ? 'Italic' : 'Italic (slanted, this font has no italic)'}
          onClick={async () => {
            const italic = !style.italic
            await loadFont({ fontFamily: style.fontFamily, fontWeight: style.fontWeight, italic })
            set({ italic })
          }}
        >
          <Italic size={15} strokeWidth={2} />
        </button>
        <button className="btn btn--icon" data-testid="prop-uppercase" aria-label="Uppercase" aria-pressed={style.uppercase} onClick={() => set({ uppercase: !style.uppercase })}>
          <CaseUpper size={16} strokeWidth={1.75} />
        </button>
        <span className="icon-row__group">
          {ALIGNS.map(({ id, label, Icon }) => (
            <button key={id} className="btn btn--icon" data-testid={`prop-align-${id}`} aria-label={label} aria-pressed={style.align === id} onClick={() => set({ align: id })}>
              <Icon size={15} strokeWidth={1.75} />
            </button>
          ))}
        </span>
      </div>
      <ColorField label="Colour" testId="prop-text-color" value={style.color} mutate={(d, c) => withText(d, item.id, (s) => (s.color = c))} />
      <SliderField
        label="Letter spacing"
        testId="prop-letter-spacing"
        min={-10}
        max={60}
        value={style.letterSpacing}
        mutate={(d, v) => withText(d, item.id, (s) => (s.letterSpacing = v))}
      />
      <SliderField
        label="Line height"
        testId="prop-line-height"
        min={80}
        max={240}
        scale={100}
        unit="%"
        value={style.lineHeight}
        mutate={(d, v) => withText(d, item.id, (s) => (s.lineHeight = v))}
      />
      <SliderField
        label="Opacity"
        testId="prop-opacity"
        min={0}
        max={100}
        scale={100}
        unit="%"
        value={item.opacity}
        mutate={(d, v) => withText(d, item.id, (_, it) => (it.opacity = v))}
      />
      <h3>Effects</h3>
      <label className="toggle">
        <input
          type="checkbox"
          data-testid="prop-outline"
          checked={!!style.stroke}
          onChange={(e) => set({ stroke: e.target.checked ? { color: '#000000', width: Math.max(2, Math.round(style.fontSize / 20)) } : null })}
        />
        Outline
      </label>
      {style.stroke && (
        <>
          <ColorField label="Outline colour" testId="prop-outline-color" value={style.stroke.color} mutate={(d, c) => withText(d, item.id, (s) => s.stroke && (s.stroke.color = c))} />
          <SliderField
            label="Outline width"
            testId="prop-outline-width"
            min={1}
            max={40}
            value={style.stroke.width}
            mutate={(d, v) => withText(d, item.id, (s) => s.stroke && (s.stroke.width = v))}
          />
        </>
      )}
      <label className="toggle">
        <input
          type="checkbox"
          data-testid="prop-shadow"
          checked={!!style.shadow}
          onChange={(e) => set({ shadow: e.target.checked ? { color: '#000000', blur: 20, offsetX: 0, offsetY: 6 } : null })}
        />
        Shadow
      </label>
      {style.shadow && (
        <>
          <ColorField label="Shadow colour" testId="prop-shadow-color" value={style.shadow.color} mutate={(d, c) => withText(d, item.id, (s) => s.shadow && (s.shadow.color = c))} />
          <SliderField label="Blur" testId="prop-shadow-blur" min={0} max={60} value={style.shadow.blur} mutate={(d, v) => withText(d, item.id, (s) => s.shadow && (s.shadow.blur = v))} />
          <SliderField
            label="Offset"
            testId="prop-shadow-offset"
            min={-60}
            max={60}
            value={style.shadow.offsetY}
            mutate={(d, v) => withText(d, item.id, (s) => s.shadow && (s.shadow.offsetY = v))}
          />
        </>
      )}
      <label className="toggle">
        <input
          type="checkbox"
          data-testid="prop-pill"
          checked={!!style.pill}
          onChange={(e) => set({ pill: e.target.checked ? { color: '#ffffff', padding: Math.round(style.fontSize * 0.5) } : null })}
        />
        Background pill
      </label>
      {style.pill && (
        <>
          <ColorField label="Pill colour" testId="prop-pill-color" value={style.pill.color} mutate={(d, c) => withText(d, item.id, (s) => s.pill && (s.pill.color = c))} />
          <SliderField label="Padding" testId="prop-pill-padding" min={0} max={120} value={style.pill.padding} mutate={(d, v) => withText(d, item.id, (s) => s.pill && (s.pill.padding = v))} />
        </>
      )}
    </>
  )
}
