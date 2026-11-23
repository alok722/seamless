import { THEMES } from '../../templates/themes'
import type { Look } from './themeFilter'

const LOOKS: { id: Look; name: string }[] = [{ id: 'all', name: 'Any look' }, { id: 'plain', name: 'Plain' }, ...THEMES.map((t) => ({ id: t.id, name: t.name }))]

export function ThemeChips({ value, onChange, testPrefix }: { value: Look; onChange(look: Look): void; testPrefix: string }) {
  return (
    <div className="chips chips--looks" role="group" aria-label="Filter by look">
      {LOOKS.map((l) => (
        <button key={l.id} className="chip" data-testid={`${testPrefix}-${l.id}`} aria-pressed={value === l.id} onClick={() => onChange(l.id)}>
          {l.name}
        </button>
      ))}
    </div>
  )
}
