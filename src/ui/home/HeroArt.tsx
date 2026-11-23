import { useEffect, useRef, useState } from 'react'
import { ideaOptions } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { ideaPreviewUrl } from '../../templates/ideas/preview'
import type { TemplateOption } from '../../templates/types'
import { whenIdle } from './DeckHooks'

const SPARKLE = 'M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z'
const BURST = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 ? 23 : 30
  const a = (i * Math.PI) / 12
  return `${(32 + r * Math.sin(a)).toFixed(1)},${(32 - r * Math.cos(a)).toFixed(1)}`
}).join(' ')

const POSTS = ideaOptions(
  ['summer-popsicle-blocks', 'party-confetti-cannon'].flatMap((id) => IDEAS.filter((d) => d.id === id)),
  'portrait',
)

const SPARKLES = [
  { key: 1, tone: 'yellow', x: '17%', y: '30%', size: 26 },
  { key: 2, tone: 'violet', x: '83%', y: '9%', size: 20 },
  { key: 3, tone: 'teal', x: '6%', y: '62%', size: 18 },
  { key: 4, tone: 'pink', x: '93%', y: '56%', size: 22 },
]

const CUTS = [12, 37, 63, 88]

function Post({ option, index }: { option: TemplateOption; index: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [url, setUrl] = useState<string | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let live = true
    let cancelIdle = () => {}
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      io.disconnect()
      cancelIdle = whenIdle(() =>
        ideaPreviewUrl(option, 'portrait').then(
          (u) => live && setUrl(u),
          () => undefined,
        ),
      )
    })
    io.observe(el)
    return () => {
      live = false
      io.disconnect()
      cancelIdle()
    }
  }, [option])

  return (
    <span ref={ref} className={`hero__post hero__post--${index + 1}`}>
      <span className="hero__post-shot">{url && <img src={url} alt="" draggable={false} />}</span>
    </span>
  )
}

export function HeroArt() {
  return (
    <div className="hero__art" aria-hidden="true">
      {CUTS.map((x) => (
        <span key={x} className="hero__cut" style={{ left: `${x}%` }} />
      ))}
      <svg className="hero__ribbon" viewBox="0 0 1440 300" preserveAspectRatio="none">
        <defs>
          <linearGradient id="hero-ribbon">
            <stop offset="0" style={{ stopColor: 'var(--pop-violet)' }} />
            <stop offset="0.35" style={{ stopColor: 'var(--pop-pink)' }} />
            <stop offset="0.7" style={{ stopColor: 'var(--pop-orange)' }} />
            <stop offset="1" style={{ stopColor: 'var(--pop-yellow)' }} />
          </linearGradient>
        </defs>
        <path className="hero__ribbon-band" d="M-40 210C180 40 400 290 640 160S1010 0 1210 130S1420 250 1480 100" stroke="url(#hero-ribbon)" />
        <path className="hero__ribbon-line" d="M-40 210C180 40 400 290 640 160S1010 0 1210 130S1420 250 1480 100" />
      </svg>
      {POSTS.map((o, i) => (
        <Post key={o.id} option={o} index={i} />
      ))}
      {SPARKLES.map((s) => (
        <svg
          key={s.key}
          className={`hero__sparkle hero__sparkle--${s.tone}`}
          viewBox="0 0 24 24"
          style={{ left: s.x, top: s.y, width: s.size, height: s.size, animationDelay: `${s.key * -0.9}s` }}
        >
          <path d={SPARKLE} />
        </svg>
      ))}
    </div>
  )
}

export function HeroStickers() {
  return (
    <div className="hero__stickers" aria-hidden="true">
      <span className="hero__tape" />
      <span className="hero__sticker hero__sticker--swipe">swipe →</span>
      <svg className="hero__sticker hero__sticker--burst" viewBox="0 0 64 64">
        <polygon points={BURST} />
        <circle cx="25" cy="28" r="3" />
        <circle cx="39" cy="28" r="3" />
        <path d="M23 37C27 43 37 43 41 37" />
      </svg>
    </div>
  )
}

export function StartHere() {
  return (
    <span className="compose__nudge" aria-hidden="true">
      <span className="compose__nudge-note">start here</span>
      <svg viewBox="0 0 140 90">
        <path d="M14 30C26 70 78 84 126 66" />
        <path d="M112 55L127 66L111 76" />
      </svg>
    </span>
  )
}
