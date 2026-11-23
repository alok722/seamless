import { Bookmark, ChevronLeft, ChevronRight, Heart, MessageCircle, Send, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { canvasSize, SLIDE_WIDTH } from '../../model/formats'
import { assetsOf, backgroundCanvas } from '../../render/assets'
import { renderSlide } from '../../render/renderSlide'
import { BrandMark } from '../BrandMark'
import { useEditorContext } from './editorContext'

const MEDIA_WIDTH = 375
const SWIPE_THRESHOLD = 0.15

function Slide({ canvas }: { canvas: HTMLCanvasElement }) {
  const holder = useRef<HTMLDivElement>(null)
  useEffect(() => {
    holder.current?.replaceChildren(canvas)
  }, [canvas])
  return <div ref={holder} className="phone__slide" data-testid="preview-slide" />
}

export function PreviewDialog({ onClose }: { onClose(): void }) {
  const { store, images, stickers, backgroundImage } = useEditorContext()
  const [doc] = useState(() => store.getState().doc)
  const [index, setIndex] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; scroll: number; id: number } | null>(null)
  const { height } = canvasSize(doc)
  const mediaHeight = (MEDIA_WIDTH * height) / SLIDE_WIDTH

  const slides = useMemo(() => {
    const scale = (MEDIA_WIDTH * window.devicePixelRatio) / SLIDE_WIDTH
    const assets = assetsOf(images, backgroundCanvas(doc, images, Infinity, backgroundImage), stickers)
    return Array.from({ length: doc.slides }, (_, i) => {
      const c = renderSlide(doc, assets, i, scale)
      c.className = 'phone__canvas'
      return c
    })
  }, [doc, images, stickers, backgroundImage])

  const moving = useRef(false)

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(doc.slides - 1, i))
    const left = next * el.clientWidth
    setIndex(next)
    if (Math.abs(el.scrollLeft - left) < 1) {
      el.classList.remove('phone__track--dragging')
      return
    }
    moving.current = true
    el.addEventListener(
      'scrollend',
      () => {
        moving.current = false
        el.classList.remove('phone__track--dragging')
      },
      { once: true },
    )
    el.scrollTo({ left, behavior: 'smooth' })
  }

  const indexRef = useRef(index)
  useEffect(() => {
    indexRef.current = index
  }, [index])

  const goRef = useRef(go)
  useEffect(() => {
    goRef.current = go
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') goRef.current(indexRef.current + 1)
      else if (e.key === 'ArrowLeft') goRef.current(indexRef.current - 1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const onScroll = () => {
    const el = track.current
    if (!el || drag.current || moving.current) return
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = e.currentTarget
    moving.current = false
    drag.current = { x: e.clientX, scroll: el.scrollLeft, id: e.pointerId }
    el.setPointerCapture(e.pointerId)
    el.classList.add('phone__track--dragging')
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    e.currentTarget.scrollLeft = d.scroll - (e.clientX - d.x)
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    const el = e.currentTarget
    const dx = e.clientX - d.x
    const from = indexRef.current
    go(Math.abs(dx) > el.clientWidth * SWIPE_THRESHOLD ? from - Math.sign(dx) : from)
  }

  return (
    <div className="modal-backdrop preview-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="preview" role="dialog" aria-modal="true" aria-label="Phone preview" data-testid="preview-dialog">
        <button className="btn btn--icon preview__close" aria-label="Close preview" onClick={onClose} autoFocus>
          <X size={18} strokeWidth={1.75} />
        </button>
        <div className="phone" style={{ width: MEDIA_WIDTH }}>
          <div className="phone__notch" />
          <div className="phone__post">
            <div className="phone__head">
              <span className="phone__avatar">
                <BrandMark size={22} />
              </span>
              <span className="phone__user">{doc.name || 'Untitled'}</span>
            </div>
            <div className="phone__media" style={{ height: mediaHeight }}>
              <div
                ref={track}
                className="phone__track"
                data-testid="preview-track"
                onScroll={onScroll}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
              >
                {slides.map((c, i) => (
                  <Slide key={i} canvas={c} />
                ))}
              </div>
              <span className="phone__counter" data-testid="preview-counter">
                {index + 1}/{doc.slides}
              </span>
              {index > 0 && (
                <button className="phone__arrow phone__arrow--prev" data-testid="preview-prev" aria-label="Previous slide" onClick={() => go(index - 1)}>
                  <ChevronLeft size={18} strokeWidth={2.25} />
                </button>
              )}
              {index < doc.slides - 1 && (
                <button className="phone__arrow phone__arrow--next" data-testid="preview-next" aria-label="Next slide" onClick={() => go(index + 1)}>
                  <ChevronRight size={18} strokeWidth={2.25} />
                </button>
              )}
            </div>
            <div className="phone__actions">
              <Heart size={22} strokeWidth={1.75} />
              <MessageCircle size={22} strokeWidth={1.75} />
              <Send size={22} strokeWidth={1.75} />
              <span className="phone__dots" aria-label={`Slide ${index + 1} of ${doc.slides}`}>
                {Array.from({ length: doc.slides }, (_, i) => (
                  <span key={i} className="phone__dot" data-testid="preview-dot" aria-current={i === index} />
                ))}
              </span>
              <Bookmark size={22} strokeWidth={1.75} className="phone__save" />
            </div>
            <div className="phone__caption">
              <span className="phone__line phone__line--long" />
              <span className="phone__line" />
            </div>
          </div>
        </div>
        <p className="preview__hint">Drag, scroll or use ← → to swipe</p>
      </div>
    </div>
  )
}
