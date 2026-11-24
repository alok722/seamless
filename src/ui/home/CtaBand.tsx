import { ArrowRight, ImagePlus } from 'lucide-react'
import { Link } from 'wouter'
import './marquee.css'

function choosePhotos() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector('.compose')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
  const target = document.querySelector<HTMLElement>('[data-testid="new-with-photos"], [data-testid="import-progress"]')
  target?.focus({ preventScroll: true })
  if (target?.dataset.testid === 'new-with-photos') target.click()
}

function Marks() {
  return (
    <svg className="cta__art" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="cta__wave" d="M-20 470 C 220 380, 420 520, 700 450 S 1180 360, 1460 440" />
      <path className="cta__spark cta__spark--yellow" d="M180 96 q6 34 40 40 q-34 6 -40 40 q-6 -34 -40 -40 q34 -6 40 -40 z" />
      <path className="cta__spark cta__spark--pink" d="M1268 330 q4 22 26 26 q-22 4 -26 26 q-4 -22 -26 -26 q22 -4 26 -26 z" />
      <path className="cta__squiggle" d="M1150 92 q14 -20 28 0 t28 0 t28 0 t28 0" />
      <circle className="cta__dot cta__dot--teal" cx="96" cy="380" r="12" />
      <circle className="cta__dot cta__dot--yellow" cx="1356" cy="200" r="8" />
      <rect className="cta__dot cta__dot--sky" x="300" y="300" width="16" height="16" rx="4" transform="rotate(24 308 308)" />
      <g className="cta__sticker" transform="translate(1210 210) rotate(-12)">
        <path d="M0 -62 L14 -44 L36 -52 L38 -29 L60 -20 L48 0 L60 20 L38 29 L36 52 L14 44 L0 62 L-14 44 L-36 52 L-38 29 L-60 20 L-48 0 L-60 -20 L-38 -29 L-36 -52 L-14 -44 Z" className="cta__burst" />
        <text className="cta__burst-text" textAnchor="middle" y="-4">SWIPE</text>
        <path className="cta__burst-arrow" d="M-18 16 h34 m-10 -9 l10 9 l-10 9" />
      </g>
      <g className="cta__slides" transform="translate(150 176) rotate(-8)">
        <rect x="0" y="0" width="64" height="80" rx="8" className="cta__slide cta__slide--a" />
        <rect x="64" y="0" width="64" height="80" rx="8" className="cta__slide cta__slide--b" />
        <rect x="128" y="0" width="64" height="80" rx="8" className="cta__slide cta__slide--c" />
        <path d="M-4 64 C 40 30, 120 90, 196 38" className="cta__slide-line" />
      </g>
    </svg>
  )
}

export function CtaBand() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <Marks />
      <div className="cta__inner">
        <p className="cta__kicker">No account. No uploads. Works offline.</p>
        <h2 className="cta__title" id="cta-title">
          Give them a reason to <span className="cta__mark">keep swiping.</span>
        </h2>
        <p className="cta__sub">Pick your photos, pick a design, export the slides. It all happens on your device.</p>
        <div className="cta__actions">
          <button type="button" className="cta__btn cta__btn--primary" data-testid="cta-photos" onClick={choosePhotos}>
            <ImagePlus size={18} strokeWidth={2.25} aria-hidden="true" />
            Choose photos
          </button>
          <Link href="/templates" className="cta__btn cta__btn--ghost" data-testid="cta-templates">
            Browse templates
            <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
