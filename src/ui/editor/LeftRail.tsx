export type PanelKey = 'photos'

export function LeftRail({ open, onToggle }: { open: PanelKey | null; onToggle(key: PanelKey): void }) {
  return (
    <nav className="rail">
      <button className={`rail__btn ${open === 'photos' ? 'rail__btn--on' : ''}`} data-testid="rail-photos" onClick={() => onToggle('photos')}>
        <span className="rail__icon">▦</span>
        Photos
      </button>
    </nav>
  )
}
