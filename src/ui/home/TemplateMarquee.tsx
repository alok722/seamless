import { ArrowRight, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'wouter'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import { ideaOptions } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { OCCASIONS } from '../../templates/ideas/occasions'
import { ideaPreviewUrl } from '../../templates/ideas/preview'
import type { TemplateOption } from '../../templates/types'
import './marquee.css'
import { whenIdle } from './DeckHooks'

const PICKS = [
  'afterglow-blocks',
  'tidepool-pop',
  'big-number-energy',
  'wedding-chapel-bells',
  'diwali-blockbuster',
  'food-brunch-club',
  'pets-good-boy-gazette',
  'concert-headliner-poster',
  'road-trip-highway-lines',
  'halloween-pumpkin-riot',
]

const OPTIONS = ideaOptions(
  PICKS.flatMap((id) => IDEAS.filter((d) => d.id === id)),
  'portrait',
)

const HUES = ['pink', 'yellow', 'teal', 'violet', 'orange', 'sky']

const CHIPS = OCCASIONS.map((o, i) => ({ ...o, hue: HUES[i % HUES.length], count: IDEAS.filter((d) => d.occasion === o.id).length })).filter((o) => o.count > 0)

const SPEED = 28

function useReducedMotion() {
  const [reduce, setReduce] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

function PostCard({ option, load, tilt }: { option: TemplateOption; load: boolean; tilt: number }) {
  const [url, setUrl] = useState<string | null>(null)
  const slides = option.slides ?? 1

  useEffect(() => {
    if (!load) return
    let live = true
    ideaPreviewUrl(option, 'portrait').then(
      (u) => live && setUrl(u),
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [load, option])

  return (
    <Link href="/templates" className="mq-card" draggable={false} style={{ '--tilt': `${tilt}deg` } as React.CSSProperties} aria-label={`${option.name}, ${slides} slides`}>
      <span className="mq-card__frame">
        <span className="mq-card__strip" style={{ aspectRatio: `${slides * SLIDE_WIDTH} / ${FORMATS.portrait.height}` }}>
          {url && <img src={url} alt="" draggable={false} />}
          <span className="mq-card__cuts" style={{ '--slides': slides } as React.CSSProperties} aria-hidden="true" />
        </span>
      </span>
      <span className="mq-card__meta" aria-hidden="true">
        <span className="mq-card__name">{option.name}</span>
        <span className="mq-card__info">{slides} slides</span>
      </span>
    </Link>
  )
}

function Ribbon() {
  return (
    <svg className="mq__art" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="mq__ribbon mq__ribbon--pink" d="M-40 420 C 180 300, 360 560, 620 430 S 1040 250, 1220 380 S 1420 520, 1500 440" />
      <path className="mq__ribbon mq__ribbon--violet" d="M-40 470 C 200 360, 380 610, 640 480 S 1060 300, 1240 430 S 1430 560, 1500 490" />
    </svg>
  )
}

function Confetti() {
  return (
    <svg className="mq__confetti" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <circle cx="90" cy="60" r="9" className="mq-c mq-c--yellow" />
      <rect x="1290" y="40" width="18" height="18" rx="4" transform="rotate(20 1299 49)" className="mq-c mq-c--teal" />
      <path d="M1180 150 l10 -22 l10 22 l-22 -14 h24 z" className="mq-c mq-c--pink" />
      <path d="M210 160 q12 -16 24 0 t24 0 t24 0" className="mq-s mq-s--violet" />
      <path d="M1340 140 q10 -14 20 0 t20 0" className="mq-s mq-s--orange" />
      <circle cx="1380" cy="90" r="6" className="mq-c mq-c--sky" />
      <rect x="40" y="130" width="14" height="14" rx="3" transform="rotate(-18 47 137)" className="mq-c mq-c--orange" />
    </svg>
  )
}

export function TemplateMarquee() {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [load, setLoad] = useState(false)
  const [visible, setVisible] = useState(false)
  const section = useRef<HTMLElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const hold = useRef(false)
  const pos = useRef(0)
  const span = useRef(0)
  const dragged = useRef(false)
  const release = useRef<(() => void) | null>(null)

  useEffect(() => () => release.current?.(), [])
  const moving = !reduce && !paused

  useEffect(() => {
    const el = section.current
    if (!el) return
    let cancel: (() => void) | undefined
    const io = new IntersectionObserver(
      (entries) => {
        const on = entries.some((e) => e.isIntersecting)
        setVisible(on)
        if (on && !cancel) cancel = whenIdle(() => setLoad(true))
      },
      { rootMargin: '300px 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancel?.()
    }
  }, [])

  useEffect(() => {
    const el = strip.current
    const set = el?.firstElementChild as HTMLElement | null
    if (!el || !set || reduce) return
    const ro = new ResizeObserver(() => (span.current = set.offsetWidth))
    ro.observe(set)
    return () => {
      ro.disconnect()
      span.current = 0
    }
  }, [reduce])

  useEffect(() => {
    const el = strip.current
    if (!el || !moving || !visible) return
    pos.current = el.scrollLeft
    let last = performance.now()
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(now - last, 64) / 1000
      last = now
      if (hold.current || !span.current) pos.current = el.scrollLeft
      else {
        pos.current = (pos.current + SPEED * dt) % span.current
        el.scrollLeft = pos.current
      }
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [moving, visible])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = e.currentTarget
    const startX = e.clientX
    const startScroll = el.scrollLeft
    const loop = span.current
    dragged.current = false
    hold.current = true
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - startX
      if (Math.abs(dx) > 4) dragged.current = true
      const next = startScroll - dx
      el.scrollLeft = loop ? ((next % loop) + loop) % loop : next
    }
    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      release.current = null
    }
    const up = () => {
      stop()
      hold.current = el.matches(':hover, :focus-within')
      pos.current = el.scrollLeft
      setTimeout(() => (dragged.current = false))
    }
    release.current = stop
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const sets = reduce ? [false] : [false, true]

  return (
    <section ref={section} className="mq" aria-labelledby="mq-title" data-testid="template-marquee">
      <Ribbon />
      <div className="mq__head">
        <h2 className="mq__title" id="mq-title">
          {IDEAS.length} designs. <span className="mq__mark">Just add your photos.</span>
        </h2>
        <p className="mq__sub">
          Finished carousels for {CHIPS.length} occasions, with the type, colour and stickers already in place. Drop in your shots and they fill the frames.
        </p>
      </div>

      <div className="mq-chips" data-paused={!moving}>
        <div className="mq-chips__track">
          {sets.map((dup) => (
            <ul key={String(dup)} className="mq-chips__set" aria-label={dup ? undefined : 'Occasions'} aria-hidden={dup || undefined}>
              {CHIPS.map((c) => (
                <li key={c.id} className={`mq-chip mq-chip--${c.hue}`}>
                  {c.name}
                  <span className="mq-chip__count">{c.count}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mq-stage">
        <Confetti />
        <div
          ref={strip}
          className="mq-strip"
          data-moving={moving}
          role="group"
          aria-label="Featured designs"
          onPointerDown={onPointerDown}
          onPointerEnter={() => (hold.current = true)}
          onPointerLeave={() => (hold.current = strip.current?.matches(':focus-within') ?? false)}
          onFocus={() => (hold.current = true)}
          onBlur={(e) => (hold.current = e.currentTarget.contains(e.relatedTarget) || e.currentTarget.matches(':hover'))}
          onClickCapture={(e) => {
            if (!dragged.current) return
            e.preventDefault()
            e.stopPropagation()
            dragged.current = false
          }}
        >
          {sets.map((dup) => (
            <div key={String(dup)} className="mq-strip__set" inert={dup}>
              {OPTIONS.map((o, i) => (
                <PostCard key={o.id} option={o} load={load} tilt={[-2, 1.5, -1, 2, -1.5][i % 5]} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mq__foot">
        <Link href="/templates" className="mq__all" data-testid="marquee-browse">
          Browse all {IDEAS.length} designs <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
        </Link>
        {!reduce && (
          <button type="button" className="mq__pause" onClick={() => setPaused((p) => !p)}>
            {paused ? <Play size={14} strokeWidth={2.25} aria-hidden="true" /> : <Pause size={14} strokeWidth={2.25} aria-hidden="true" />}
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        )}
      </div>
    </section>
  )
}
