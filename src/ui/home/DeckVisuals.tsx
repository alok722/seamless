import { FileArchive, Search } from 'lucide-react'
import type { CSSProperties } from 'react'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { Format } from '../../model/types'
import { findSticker, stickerUrl } from '../../stickers/builtin'
import { FAN_IDS, PHONE_ID, type DeckShot, type DeckShots } from './DeckShots'

function Slide({ shot, index, className }: { shot?: DeckShot; index: number; className: string }) {
  return (
    <span
      className={`${className}${shot ? '' : ' deck-loading'}`}
      style={shot ? ({ '--img': `url("${shot.url}")`, '--slides': shot.slides, '--at': index } as CSSProperties) : undefined}
    />
  )
}

export function SeamlessVisual() {
  const formats = Object.entries(FORMATS) as [Format, (typeof FORMATS)[Format]][]
  return (
    <div className="deck-vis deck-vis--seamless" aria-hidden="true">
      <svg className="deck-strip" viewBox="0 0 300 150">
        <defs>
          <clipPath id="deck-strip-clip">
            <rect x="6" y="6" width="288" height="132" rx="10" />
          </clipPath>
        </defs>
        <g clipPath="url(#deck-strip-clip)">
          <rect x="6" y="6" width="288" height="132" fill="#fff" />
          <circle cx="104" cy="62" r="34" fill="var(--pop-yellow)" />
          <path d="M6 112 C 60 70, 110 80, 150 104 S 240 120, 294 78 V 140 H 6 Z" fill="var(--pop-pink)" />
          <path d="M6 128 C 70 104, 130 112, 180 126 S 260 120, 294 108 V 140 H 6 Z" fill="var(--pop-violet)" />
          <path d="M210 40 l10 -12 l10 12 M228 52 l8 -9 l8 9" fill="none" stroke="var(--pop-ink)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <rect x="6" y="6" width="288" height="132" rx="10" fill="none" stroke="var(--pop-ink)" strokeWidth="3" />
        <path d="M102 6 V 138 M198 6 V 138" stroke="var(--pop-ink)" strokeWidth="2" strokeDasharray="6 5" />
      </svg>
      <ol className="deck-strip__nums">
        <li>01</li>
        <li>02</li>
        <li>03</li>
      </ol>
      <ul className="deck-formats">
        {formats.map(([id, f]) => (
          <li key={id}>
            <span className="deck-formats__box" style={{ aspectRatio: `${SLIDE_WIDTH} / ${f.height}` }} />
            {f.label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DesignsVisual({ shots }: { shots: DeckShots }) {
  return (
    <div className="deck-vis deck-vis--designs" aria-hidden="true">
      {FAN_IDS.map((id, i) => (
        <span key={id} className="deck-polaroid" style={{ '--i': i } as CSSProperties}>
          <Slide shot={shots[id]} index={0} className="deck-polaroid__img" />
        </span>
      ))}
    </div>
  )
}

export function TypeVisual() {
  return (
    <div className="deck-vis deck-vis--type" aria-hidden="true">
      <div className="deck-paper">
        <span className="deck-type deck-type--script">Weekend</span>
        <span className="deck-type deck-type--poster">DUMP</span>
        <span className="deck-type deck-type--serif">golden hour</span>
        <span className="deck-type deck-type--row">
          <span className="deck-type deck-type--pill">no. 07</span>
          <span className="deck-type deck-type--outline">LOUD</span>
        </span>
        <span className="deck-type deck-type--hand">with my people</span>
      </div>
    </div>
  )
}

const STICKERS: { src: string; x: number; y: number; r: number; s: number }[] = [
  { src: stickerUrl({ set: 'emoji', code: '1f389' }), x: 8, y: 6, r: -12, s: 26 },
  { src: findSticker('fl-1f60e')?.url ?? '', x: 38, y: 2, r: 8, s: 30 },
  { src: findSticker('retro-daisy')?.url ?? '', x: 70, y: 10, r: 14, s: 22 },
  { src: findSticker('fl-1f355')?.url ?? '', x: 6, y: 38, r: 10, s: 22 },
  { src: findSticker('heart-sparkle')?.url ?? '', x: 38, y: 40, r: -6, s: 20 },
  { src: findSticker('fl-1f973')?.url ?? '', x: 64, y: 36, r: -10, s: 28 },
  { src: findSticker('camera')?.url ?? '', x: 16, y: 63, r: -4, s: 18 },
  { src: stickerUrl({ set: 'emoji', code: '2728' }), x: 74, y: 63, r: 12, s: 15 },
]

export function StickersVisual({ count }: { count: string }) {
  return (
    <div className="deck-vis deck-vis--stickers" aria-hidden="true">
      <div className="deck-board">
        {STICKERS.filter((s) => s.src).map((s) => (
          <img
            key={s.src}
            src={s.src}
            alt=""
            loading="lazy"
            draggable={false}
            className="deck-board__sticker"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.s}%`, rotate: `${s.r}deg` }}
          />
        ))}
        <span className="deck-board__search">
          <Search size={14} strokeWidth={2.5} />
          Search {count}
        </span>
      </div>
    </div>
  )
}

export function PhoneVisual({ shots }: { shots: DeckShots }) {
  const shot = shots[PHONE_ID]
  const slides = Math.min(shot?.slides ?? 4, 4)
  return (
    <div className="deck-vis deck-vis--phone" aria-hidden="true">
      <div className="deck-phone">
        <div className="deck-phone__bar">
          <span className="deck-phone__avatar" />
          <span className="deck-phone__name" />
        </div>
        <div className="deck-phone__screen">
          {shot ? (
            <img className="deck-phone__strip" src={shot.url} alt="" draggable={false} style={{ '--slides': shot.slides } as CSSProperties} />
          ) : (
            <span className="deck-phone__empty" />
          )}
        </div>
        <div className="deck-phone__dots" style={{ '--slides': slides } as CSSProperties}>
          {Array.from({ length: slides }, (_, i) => (
            <span key={i} style={{ '--i': i } as CSSProperties} />
          ))}
        </div>
      </div>
    </div>
  )
}

export function ExportVisual({ shots }: { shots: DeckShots }) {
  const shot = shots[FAN_IDS[1]]
  const rows = Math.min(shot?.slides ?? 4, 4)
  return (
    <div className="deck-vis deck-vis--export" aria-hidden="true">
      <div className="deck-zip">
        <div className="deck-zip__head">
          <FileArchive size={18} strokeWidth={2.25} />
          <span>my-carousel.zip</span>
        </div>
        <ul className="deck-zip__rows">
          {Array.from({ length: rows }, (_, i) => (
            <li key={i}>
              <Slide shot={shot} index={i} className="deck-zip__thumb" />
              <span className="deck-zip__file">{String(i + 1).padStart(2, '0')}.jpg</span>
              <span className="deck-zip__meta">
                {SLIDE_WIDTH} × {FORMATS.portrait.height}
              </span>
            </li>
          ))}
        </ul>
        <span className="deck-zip__badge">sRGB · under 8 MB each</span>
      </div>
    </div>
  )
}
