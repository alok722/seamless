import { ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'wouter'
import { FORMATS, MAX_SLIDES } from '../../model/formats'
import { BUILTIN_STICKERS } from '../../stickers/builtin'
import { EMOJI_COUNT } from '../../stickers/emojiCount'
import { ideaOptions } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { renderIdea } from '../../templates/ideas/preview'
import type { TemplateOption } from '../../templates/types'
import { FONTS } from '../../text/fonts'
import { useArmed } from './DeckHooks'
import { DeckSlider, type DeckCard } from './DeckSlider'
import { useDeckShots, type DeckShots } from './DeckShots'
import { DesignsVisual, ExportVisual, PhoneVisual, SeamlessVisual, StickersVisual, TypeVisual } from './DeckVisuals'
import './deck.css'

const SHOW_IDEA = 'photo-dump-far-out'
const SHOW_HEIGHT = 360

function showcaseOption(): TemplateOption {
  const d = IDEAS.find((t) => t.id === SHOW_IDEA) ?? IDEAS.find((t) => t.slides === 3) ?? IDEAS[0]
  return ideaOptions([d], 'portrait')[0]
}

function Showcase({ option }: { option: TemplateOption }) {
  const holder = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const slides = option.slides ?? 1

  const armed = useArmed(holder)

  useEffect(() => {
    if (!armed) return
    let live = true
    renderIdea(option, 'portrait', Math.round(SHOW_HEIGHT * Math.min(2, window.devicePixelRatio || 1))).then(
      (canvas) => {
        if (!live || !holder.current) return
        canvas.className = 'showcase__canvas'
        holder.current.replaceChildren(canvas)
        setReady(true)
      },
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [armed, option])

  return (
    <figure className="showcase deck-showcase" data-testid="showcase" data-ready={ready}>
      <div className="showcase__frame" style={{ aspectRatio: `${slides * 1080} / ${FORMATS.portrait.height}` }}>
        <div ref={holder} className="showcase__strip" />
        <div className="showcase__cuts" aria-hidden="true">
          {Array.from({ length: slides - 1 }, (_, i) => (
            <span key={i} style={{ left: `${((i + 1) / slides) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="deck-showcase__labels" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${slides}, 1fr)` }}>
        {Array.from({ length: slides }, (_, i) => (
          <span key={i}>
            <span className="deck-showcase__chip" style={{ '--i': i } as CSSProperties}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </span>
        ))}
      </div>
      <figcaption className="deck-showcase__caption">
        “{option.name}”, one of the Design templates, rendered live in your browser.
      </figcaption>
    </figure>
  )
}

const STICKER_COUNT = (EMOJI_COUNT + BUILTIN_STICKERS.length).toLocaleString('en')
const OCCASION_COUNT = new Set(IDEAS.map((d) => d.occasion)).size
const FORMAT_COUNT = Object.keys(FORMATS).length

interface Feature {
  id: string
  label: string
  tone: string
  title: string
  stat: string
  statLabel: string
  body: string
  link?: { href: string; text: string }
  Visual: (props: { shots: DeckShots }) => ReactNode
}

const FEATURES: Feature[] = [
  {
    id: 'seamless',
    label: 'Seamless',
    tone: 'var(--pop-sky)',
    title: 'One picture across every slide',
    stat: `1–${MAX_SLIDES}`,
    statLabel: `slides, in ${FORMAT_COUNT} formats`,
    body: 'Photos cross the slide edges on purpose, so the post swipes as one panorama. Cut lines stay visible while you edit.',
    Visual: () => <SeamlessVisual />,
  },
  {
    id: 'layouts',
    label: 'Designs',
    tone: 'var(--pop-pink)',
    title: 'Designs for every occasion',
    stat: String(IDEAS.length),
    statLabel: `designs for ${OCCASION_COUNT} occasions`,
    body: 'Colour, type, stickers and frames, ready for your photos. Classic layouts are also generated to fit your photo and slide count.',
    link: { href: '/templates', text: 'Browse all designs' },
    Visual: DesignsVisual,
  },
  {
    id: 'text',
    label: 'Text',
    tone: 'var(--pop-yellow)',
    title: 'Type with personality',
    stat: String(FONTS.length),
    statLabel: 'fonts built in',
    body: 'Headlines, captions and handwritten notes with outline, shadow and pill styles.',
    Visual: () => <TypeVisual />,
  },
  {
    id: 'stickers',
    label: 'Stickers',
    tone: 'var(--pop-teal)',
    title: 'Stickers for everything',
    stat: STICKER_COUNT,
    statLabel: 'emoji and stickers',
    body: 'Twemoji, Fluent illustrations and Phosphor icons, all searchable, plus hand-drawn tape, scribbles and speech bubbles.',
    Visual: () => <StickersVisual count={STICKER_COUNT} />,
  },
  {
    id: 'preview',
    label: 'Preview',
    tone: 'color-mix(in srgb, var(--pop-violet) 48%, #fff)',
    title: 'Swipe it before you post',
    stat: '0',
    statLabel: 'uploads, ever',
    body: 'Swipe through the carousel in a phone frame before anything leaves your computer.',
    Visual: PhoneVisual,
  },
  {
    id: 'export',
    label: 'Export',
    tone: 'var(--pop-orange)',
    title: 'Instagram-ready export',
    stat: '1080',
    statLabel: 'px wide, in sRGB',
    body: 'A ZIP of numbered slides, each kept under the 8 MB upload limit, ready to post in order.',
    Visual: ExportVisual,
  },
]

function FeatureDeck() {
  const holder = useRef<HTMLDivElement>(null)
  const shots = useDeckShots(useArmed(holder))
  const cards: DeckCard[] = FEATURES.map((f, i) => ({
    id: f.id,
    label: f.label,
    tone: f.tone,
    content: (
      <>
        <div className="deck-card__text">
          <p className="deck-card__kicker">
            {String(i + 1).padStart(2, '0')} · {f.label}
          </p>
          <h3 className="deck-card__title">{f.title}</h3>
          <p className="deck-card__stat">
            <strong>{f.stat}</strong> {f.statLabel}
          </p>
          <p className="deck-card__body">{f.body}</p>
          {f.link && (
            <Link href={f.link.href} className="deck-card__link" draggable={false}>
              {f.link.text} →
            </Link>
          )}
        </div>
        <f.Visual shots={shots} />
      </>
    ),
  }))

  return (
    <div ref={holder} className="deck-panel">
      <svg className="deck-panel__blobs" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="690" cy="90" r="150" fill="var(--pop-pink)" />
        <circle cx="560" cy="560" r="170" fill="var(--pop-sky)" />
        <circle cx="90" cy="600" r="120" fill="var(--pop-yellow)" />
      </svg>
      <DeckSlider
        cards={cards}
        labelledBy="features-title"
        testId="features"
        intro={
          <>
            <p className="deck-eyebrow">What’s inside</p>
            <h2 className="deck-title" id="features-title">
              Everything a carousel <mark className="deck-mark">needs</mark>
            </h2>
            <p className="deck-sub">Six tools, one canvas. Swipe the deck, or use the arrow keys.</p>
          </>
        }
      />
    </div>
  )
}

const STEPS = [
  { title: 'Add your photos', body: 'JPG, PNG, WebP or HEIC. Drop a whole folder at once.', tone: 'var(--pop-pink)' },
  { title: 'Pick a design', body: 'Browse designs and layouts, shuffle the order, crop, add text and stickers.', tone: 'var(--pop-yellow)' },
  { title: 'Export and post', body: 'Upload the numbered slides to Instagram in order.', tone: 'var(--pop-teal)' },
]

export function ProductSections() {
  const [option] = useState(showcaseOption)
  return (
    <>
      <section className="deck-show" aria-labelledby="showcase-title">
        <svg className="deck-show__glow" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="80" cy="40" r="200" fill="var(--pop-violet)" />
          <circle cx="960" cy="80" r="180" fill="var(--pop-pink)" />
          <circle cx="760" cy="520" r="200" fill="var(--pop-teal)" />
        </svg>
        <div className="deck-show__head">
          <p className="deck-eyebrow deck-eyebrow--light">Live from the template library</p>
          <h2 className="deck-show__title" id="showcase-title">
            Built for the <mark className="deck-mark">photo dump</mark>
          </h2>
          <p className="deck-show__sub">Drop your photos into a design and every swipe continues the picture.</p>
        </div>
        <Showcase option={option} />
        <svg className="deck-show__arrow" viewBox="0 0 120 60" aria-hidden="true">
          <path d="M6 40 C 30 6, 70 4, 104 30" fill="none" stroke="var(--pop-yellow)" strokeWidth="4" strokeLinecap="round" />
          <path d="M90 34 L 106 32 L 100 16" fill="none" stroke="var(--pop-yellow)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </section>

      <FeatureDeck />

      <section className="deck-steps" aria-labelledby="steps-title">
        <p className="deck-eyebrow">How it works</p>
        <h2 className="deck-title" id="steps-title">
          Three steps to <mark className="deck-mark deck-mark--pink">posted</mark>
        </h2>
        <div className="deck-steps__wrap">
          <svg className="deck-steps__path" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M160 58 C 260 4, 360 112, 500 58 S 740 4, 840 58"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="2.5"
              strokeDasharray="1 10"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="deck-steps__list">
            {STEPS.map((s, i) => (
              <li key={s.title} className="deck-step" data-testid={`step-${i + 1}`} style={{ '--tone': s.tone, '--i': i } as CSSProperties}>
                <span className="deck-step__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="deck-step__title">{s.title}</h3>
                <p className="deck-step__body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="deck-privacy" aria-label="Privacy">
        <div className="deck-note">
          <span className="deck-note__tape" aria-hidden="true" />
          <ShieldCheck className="deck-note__icon" size={30} strokeWidth={2} aria-hidden="true" />
          <div>
            <p className="deck-note__text">
              <strong>Private by design.</strong> Photos are processed and stored in your browser. Nothing is uploaded, and the app works offline once installed.
            </p>
            <ul className="deck-note__chips">
              <li>No account</li>
              <li>No uploads</li>
              <li>Works offline</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
