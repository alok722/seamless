import type { ReactNode } from 'react'
import './brand.css'

type Art = 'photos' | 'stickers' | 'backgrounds' | 'layers'

const SPARKLE = 'M0 -7C1 -2 2 -1 7 0C2 1 1 2 0 7C-1 2 -2 1 -7 0C-2 -1 -1 -2 0 -7Z'

function Sparkle({ x, y, s = 1, hue }: { x: number; y: number; s?: number; hue: string }) {
  return <path d={SPARKLE} transform={`translate(${x} ${y}) scale(${s})`} className={`ea-${hue} ea-line`} />
}

function Drawing({ art }: { art: Art }) {
  if (art === 'photos')
    return (
      <>
        <g transform="rotate(-9 32 38)">
          <rect x="12" y="15" width="40" height="46" rx="4" className="ea-paper ea-line" />
          <rect x="17" y="20" width="30" height="28" rx="2" className="ea-sky" />
          <circle cx="39" cy="28" r="4.5" className="ea-yellow" />
          <path d="M17 48L27 36L34 43L39 38L47 48Z" className="ea-teal" />
        </g>
        <g transform="rotate(8 63 36)">
          <rect x="44" y="11" width="38" height="44" rx="4" className="ea-paper ea-line" />
          <rect x="49" y="16" width="28" height="26" rx="2" className="ea-pink" />
          <path d="M49 42C56 33 63 33 77 37V42Z" className="ea-violet" />
        </g>
        <Sparkle x={86} y={60} hue="yellow" />
        <Sparkle x={10} y={12} s={0.7} hue="violet" />
      </>
    )
  if (art === 'stickers')
    return (
      <>
        <circle cx="40" cy="37" r="22" className="ea-yellow ea-line" />
        <circle cx="33" cy="33" r="2.6" className="ea-dot" />
        <circle cx="47" cy="33" r="2.6" className="ea-dot" />
        <path d="M31 42Q40 51 49 42" className="ea-stroke" />
        <path d="M76 27C67 21 69 13 76 17C83 13 85 21 76 27Z" className="ea-pink ea-line" />
        <Sparkle x={80} y={54} hue="violet" />
        <Sparkle x={12} y={16} s={0.7} hue="teal" />
      </>
    )
  if (art === 'backgrounds')
    return (
      <>
        <rect x="14" y="20" width="42" height="34" rx="6" transform="rotate(-10 35 37)" className="ea-teal ea-line" />
        <rect x="27" y="15" width="42" height="34" rx="6" transform="rotate(3 48 32)" className="ea-yellow ea-line" />
        <g transform="rotate(13 61 39)">
          <rect x="40" y="22" width="42" height="34" rx="6" className="ea-pink ea-line" />
          <path d="M41 46C50 38 58 41 64 45S76 47 81 41V50Q81 55 76 55H46Q41 55 41 50Z" className="ea-violet" />
        </g>
        <Sparkle x={12} y={60} s={0.8} hue="yellow" />
      </>
    )
  return (
    <>
      <path d="M48 32L78 45L48 58L18 45Z" className="ea-teal ea-line" />
      <path d="M48 23L78 36L48 49L18 36Z" className="ea-yellow ea-line" />
      <path d="M48 14L78 27L48 40L18 27Z" className="ea-pink ea-line" />
      <Sparkle x={84} y={14} hue="violet" />
      <Sparkle x={12} y={58} s={0.7} hue="sky" />
    </>
  )
}

export function EmptyState({ art, title, children, compact }: { art: Art; title: string; children?: ReactNode; compact?: boolean }) {
  return (
    <div className={`empty-state${compact ? ' empty-state--compact' : ''}`}>
      <svg className="empty-state__art" viewBox="0 0 96 72" aria-hidden="true">
        <Drawing art={art} />
      </svg>
      <div className="empty-state__copy">
        <p className="empty-state__title">{title}</p>
        {children && <p className="empty-state__hint">{children}</p>}
      </div>
    </div>
  )
}
