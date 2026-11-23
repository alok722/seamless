import { Images } from 'lucide-react'

export type PanelKey = 'photos'

export function LeftRail({ open, onToggle }: { open: PanelKey | null; onToggle(key: PanelKey): void }) {
  return (
    <nav className="rail">
      <button className={`rail__btn ${open === 'photos' ? 'rail__btn--on' : ''}`} data-testid="rail-photos" onClick={() => onToggle('photos')}>
        <Images size={20} strokeWidth={1.75} />
        Photos
      </button>
    </nav>
  )
}
