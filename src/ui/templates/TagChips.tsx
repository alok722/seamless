import { DESIGNED_TAGS } from '../../templates/catalog'

const label = (tag: string) => tag[0].toUpperCase() + tag.slice(1)

export function TagChips({ value, onChange, testPrefix }: { value: string | null; onChange(tag: string | null): void; testPrefix: string }) {
  return (
    <div className="chips chips--looks" role="group" aria-label="Filter by style">
      {[null, ...DESIGNED_TAGS].map((tag) => (
        <button key={tag ?? 'any'} className="chip" data-testid={`${testPrefix}-${tag ?? 'any'}`} aria-pressed={value === tag} onClick={() => onChange(tag)}>
          {tag ? label(tag) : 'Any style'}
        </button>
      ))}
    </div>
  )
}
