import { Pipette } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ProjectDoc } from '../../../model/types'
import { useEditorContext } from '../editorContext'

const HEX = /^#[0-9a-f]{6}$/i

function normalizeHex(raw: string): string | null {
  const t = raw.trim().replace(/^#?/, '#').toLowerCase()
  const full = /^#[0-9a-f]{3}$/.test(t) ? `#${[...t.slice(1)].map((c) => c + c).join('')}` : t
  return HEX.test(full) ? full : null
}

interface EyeDropperResult {
  sRGBHex: string
}

export function ColorField({ label, testId, value, mutate }: { label: string; testId: string; value: string; mutate(d: ProjectDoc, color: string): void }) {
  const { store } = useEditorContext()
  const [draft, setDraft] = useState<string | null>(null)
  const apply = (c: string) =>
    store.getState().commit((d) => {
      mutate(d, c)
    })
  const hasDropper = 'EyeDropper' in window
  const picker = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const el = picker.current
    if (!el) return
    const close = () => store.getState().endGesture()
    el.addEventListener('change', close)
    return () => el.removeEventListener('change', close)
  }, [store])
  return (
    <div className="colorfield">
      <span className="colorfield__label">{label}</span>
      <div className="colorfield__row">
        <input
          ref={picker}
          type="color"
          className="colorfield__swatch"
          data-testid={testId}
          aria-label={label}
          value={HEX.test(value) ? value : '#000000'}
          onChange={(e) => {
            const c = e.target.value
            store.getState().updateGesture((d) => {
              mutate(d, c)
            })
          }}
          onBlur={() => store.getState().endGesture()}
        />
        <input
          className="colorfield__hex"
          aria-label={`${label} hex`}
          value={draft ?? value}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            const c = draft === null ? null : normalizeHex(draft)
            if (c) apply(c)
            setDraft(null)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur()
            if (e.key === 'Escape') setDraft(null)
          }}
        />
        {hasDropper && (
          <button
            className="btn btn--ghost btn--icon"
            aria-label="Pick a colour from the screen"
            title="Pick from screen"
            onClick={async () => {
              const Dropper = (window as unknown as { EyeDropper: new () => { open(): Promise<EyeDropperResult> } }).EyeDropper
              try {
                apply((await new Dropper().open()).sRGBHex)
              } catch {
                return
              }
            }}
          >
            <Pipette size={15} strokeWidth={1.75} />
          </button>
        )}
      </div>
    </div>
  )
}
