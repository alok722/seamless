import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { useInView, useMedia, useReducedMotion } from './DeckHooks'

export interface DeckCard {
  id: string
  label: string
  tone: string
  content: ReactNode
}

interface Motion {
  card: number
  kind: 'throw' | 'return'
  side: number
  fromX: number
}

const AUTO_MS = 5000
const SWIPE_PX = 56
const MOVE_PX = 6
const STACKED = '(max-width: 900px)'

export function DeckSlider({ cards, intro, labelledBy, testId }: { cards: DeckCard[]; intro: ReactNode; labelledBy: string; testId?: string }) {
  const n = cards.length
  const [active, setActive] = useState(0)
  const [motion, setMotion] = useState<Motion | null>(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [drag, setDrag] = useState<number | null>(null)
  const root = useRef<HTMLElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const start = useRef<{ x: number; y: number; captured: boolean } | null>(null)
  const moved = useRef(false)
  const inView = useInView(root)
  const reduced = useReducedMotion()
  const stacked = useMedia(STACKED)
  const rotating = !reduced && !stopped && !hovered && !focused && inView && drag === null

  const go = (to: number, kind: 'throw' | 'return', side: number, fromX = 0) => {
    const next = ((to % n) + n) % n
    if (next === active) return
    setMotion({ card: kind === 'throw' ? active : next, kind, side, fromX })
    setActive(next)
  }
  const next = () => go(active + 1, 'throw', -1)
  const prev = () => go(active - 1, 'return', -1)
  const pick = (i: number) => go(i, 'throw', -1)

  const advance = useRef(next)
  useEffect(() => {
    advance.current = next
  })
  useEffect(() => {
    if (!rotating) return
    const t = window.setTimeout(() => advance.current(), AUTO_MS)
    return () => window.clearTimeout(t)
  }, [rotating, active])

  const onKeyDown = (e: KeyboardEvent) => {
    const onTab = (e.target as HTMLElement).getAttribute('role') === 'tab'
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }
    if (onTab && !stacked) Object.assign(keys, { ArrowDown: active + 1, ArrowUp: active - 1 })
    if (!(e.key in keys)) return
    e.preventDefault()
    const to = ((keys[e.key] % n) + n) % n
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev()
    else pick(to)
    if (onTab) tabs.current[to]?.focus()
  }

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return
    start.current = { x: e.clientX, y: e.clientY, captured: false }
    moved.current = false
  }
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const s = start.current
    if (!s) return
    const dx = e.clientX - s.x
    if (!s.captured) {
      if (Math.abs(dx) < MOVE_PX || Math.abs(dx) < Math.abs(e.clientY - s.y)) return
      s.captured = true
      moved.current = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    setDrag(dx)
  }
  const onPointerEnd = (e: PointerEvent<HTMLElement>) => {
    const s = start.current
    start.current = null
    if (!s?.captured) return
    const dx = e.clientX - s.x
    setDrag(null)
    if (e.type !== 'pointerup' || Math.abs(dx) < SWIPE_PX) return
    if (dx < 0) go(active + 1, 'throw', -1, dx)
    else prev()
  }

  return (
    <section
      ref={root}
      className={stopped ? 'deck is-paused' : 'deck'}
      aria-roledescription="carousel"
      aria-labelledby={labelledBy}
      data-testid={testId}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
    >
      <div className="deck__side">
        <div className="deck__intro">{intro}</div>
        <div className="deck__tabs" role="tablist" aria-label="Features" aria-orientation={stacked ? 'horizontal' : 'vertical'}>
          {cards.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`deck-tab-${c.id}`}
              aria-selected={i === active}
              aria-controls={`deck-card-${c.id}`}
              tabIndex={i === active ? 0 : -1}
              className="deck__tab"
              style={{ '--tone': c.tone } as CSSProperties}
              onClick={() => pick(i)}
            >
              <span className="deck__tab-dot" aria-hidden="true" />
              <span className="deck__tab-label">{c.label}</span>
            </button>
          ))}
        </div>
        <div className="deck__controls">
          <button type="button" className="deck__btn" aria-label="Previous feature" onClick={prev}>
            <ArrowLeft size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
          <p className="deck__count" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
            <span className="deck__count-now">{String(active + 1).padStart(2, '0')}</span>
            <span className="deck__count-of"> of {String(n).padStart(2, '0')}</span>
            <span className="deck-sr">: {cards[active].label}</span>
          </p>
          <button type="button" className="deck__btn" aria-label="Next feature" onClick={next}>
            <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
          </button>
          {!reduced && (
            <button
              type="button"
              className="deck__btn deck__btn--ghost"
              aria-label="Pause slideshow"
              aria-pressed={stopped}
              onClick={() => setStopped((s) => !s)}
            >
              {stopped ? <Play size={16} strokeWidth={2.25} aria-hidden="true" /> : <Pause size={16} strokeWidth={2.25} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
      <div className="deck__stage">
        {cards.map((c, i) => {
          const pos = (i - active + n) % n
          const front = pos === 0
          const moving = motion?.card === i ? motion : null
          return (
            <article
              key={c.id}
              id={`deck-card-${c.id}`}
              role="tabpanel"
              aria-labelledby={`deck-tab-${c.id}`}
              aria-roledescription="slide"
              aria-hidden={!front}
              inert={!front}
              tabIndex={front ? 0 : undefined}
              data-testid={`feature-${c.id}`}
              className={[
                'deck-card',
                front && 'is-front',
                front && drag !== null && 'is-dragging',
                moving && `is-${moving.kind}`,
              ]
                .filter(Boolean)
                .join(' ')}
              style={
                {
                  '--pos': pos,
                  '--tone': c.tone,
                  '--drag': `${front && drag !== null ? drag : 0}px`,
                  '--drag-r': `${front && drag !== null ? drag / 24 : 0}deg`,
                  '--side': moving?.side ?? -1,
                  '--from-x': `${moving?.fromX ?? 0}px`,
                } as CSSProperties
              }
              onPointerDown={front ? onPointerDown : undefined}
              onPointerMove={front ? onPointerMove : undefined}
              onPointerUp={front ? onPointerEnd : undefined}
              onPointerCancel={front ? onPointerEnd : undefined}
              onClickCapture={(e) => {
                if (!moved.current) return
                moved.current = false
                e.preventDefault()
                e.stopPropagation()
              }}
              onAnimationEnd={(e) => e.target === e.currentTarget && setMotion((m) => (m?.card === i ? null : m))}
            >
              {c.content}
            </article>
          )
        })}
      </div>
    </section>
  )
}
