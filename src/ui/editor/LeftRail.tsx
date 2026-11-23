import { Images, Layers, LayoutTemplate, Palette, Smile, Type } from 'lucide-react'

export type PanelKey = 'templates' | 'photos' | 'text' | 'elements' | 'background' | 'layers'

const ITEMS: { key: PanelKey; label: string; Icon: typeof Images }[] = [
  { key: 'templates', label: 'Templates', Icon: LayoutTemplate },
  { key: 'photos', label: 'Photos', Icon: Images },
  { key: 'text', label: 'Text', Icon: Type },
  { key: 'elements', label: 'Elements', Icon: Smile },
  { key: 'background', label: 'Background', Icon: Palette },
  { key: 'layers', label: 'Layers', Icon: Layers },
]

export function LeftRail({ open, onToggle }: { open: PanelKey | null; onToggle(key: PanelKey): void }) {
  return (
    <nav className="rail" aria-label="Panels">
      {ITEMS.map(({ key, label, Icon }) => (
        <button
          key={key}
          className={`rail__btn ${open === key ? 'rail__btn--on' : ''}`}
          data-testid={`rail-${key}`}
          aria-pressed={open === key}
          onClick={() => onToggle(key)}
        >
          <Icon size={20} strokeWidth={1.75} />
          {label}
        </button>
      ))}
    </nav>
  )
}
