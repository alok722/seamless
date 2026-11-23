import { LayoutGrid, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { IDEAS } from '../../templates/ideas'
import { TEMPLATE_KINDS, type TemplateKind } from './templateKind'
import './templates.css'

const TABS: Record<TemplateKind, { label: string; short: string; long: string; Icon: typeof Sparkles }> = {
  design: { label: 'Design', short: `${IDEAS.length} styled`, long: `${IDEAS.length} ready-made carousels with colour, text and stickers`, Icon: Sparkles },
  classic: { label: 'Classic', short: 'Layouts', long: 'Clean photo layouts for any number of photos', Icon: LayoutGrid },
}

export function TemplateTabs({ value, onChange, testPrefix, wide = false }: { value: TemplateKind; onChange(v: TemplateKind): void; testPrefix: string; wide?: boolean }) {
  const refs = useRef<Partial<Record<TemplateKind, HTMLButtonElement | null>>>({})
  const move = (e: React.KeyboardEvent, k: TemplateKind) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = TEMPLATE_KINDS[(TEMPLATE_KINDS.indexOf(k) + step + TEMPLATE_KINDS.length) % TEMPLATE_KINDS.length]
    onChange(next)
    refs.current[next]?.focus()
  }
  return (
    <div className={wide ? 'kind-tabs kind-tabs--wide' : 'kind-tabs'} role="tablist" aria-label="Template kind">
      {TEMPLATE_KINDS.map((k) => {
        const { label, short, long, Icon } = TABS[k]
        return (
          <button
            key={k}
            ref={(el) => {
              refs.current[k] = el
            }}
            role="tab"
            aria-selected={value === k}
            tabIndex={value === k ? 0 : -1}
            className={`kind-tab kind-tab--${k}`}
            data-testid={`${testPrefix}-tab-${k}`}
            onClick={() => onChange(k)}
            onKeyDown={(e) => move(e, k)}
          >
            <span className="kind-tab__icon" aria-hidden="true">
              <Icon size={wide ? 18 : 15} strokeWidth={2} />
            </span>
            <span className="kind-tab__text">
              <span className="kind-tab__label">{label}</span>
              <span className="kind-tab__sub">{wide ? long : short}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
