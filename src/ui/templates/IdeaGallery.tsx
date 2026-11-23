import { useEffect, useMemo, useRef, useState } from 'react'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { Format } from '../../model/types'
import { ideaOptions } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { inOccasion, OCCASION_FILTERS } from '../../templates/ideas/occasions'
import { ideaPreviewUrl } from '../../templates/ideas/preview'
import type { TemplateOption } from '../../templates/types'
import { useStoredChoice } from './useStoredChoice'
import './templates.css'

const OCCASION_KEYS = OCCASION_FILTERS.map((o) => o.id)

function IdeaPreview({ option, format }: { option: TemplateOption; format: Format }) {
  const holder = useRef<HTMLSpanElement>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = holder.current
    if (!el) return
    let live = true
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        ideaPreviewUrl(option, format).then(
          (u) => live && setUrl(u),
          () => live && setFailed(true),
        )
      },
      { root: el.closest('.panel'), rootMargin: '300px' },
    )
    io.observe(el)
    return () => {
      live = false
      io.disconnect()
    }
  }, [option, format])

  return (
    <span ref={holder} className="idea__strip" style={{ aspectRatio: `${(option.slides ?? 1) * SLIDE_WIDTH} / ${FORMATS[format].height}` }}>
      {url ? <img src={url} alt="" draggable={false} /> : failed && <span className="idea__fail">Preview unavailable</span>}
    </span>
  )
}

export function IdeaGallery({
  format,
  activeId,
  onPick,
  testPrefix,
  wide = false,
  disabled = false,
}: {
  format: Format
  activeId?: string | null
  onPick(option: TemplateOption): void
  testPrefix: string
  wide?: boolean
  disabled?: boolean
}) {
  const options = useMemo(() => ideaOptions(IDEAS, format), [format])
  const [occasion, setOccasion] = useStoredChoice('seamless.ideaOccasion', OCCASION_KEYS, 'all')
  const present = OCCASION_FILTERS.filter((f) => options.some((x) => inOccasion(x.occasion ?? '', f.id)))
  const shown = options.filter((o) => inOccasion(o.occasion ?? '', occasion))
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = row.current
    if (wide || !el) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || el.scrollWidth <= el.clientWidth) return
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }
    const edges = () => {
      el.dataset.start = String(el.scrollLeft <= 1)
      el.dataset.end = String(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1)
    }
    edges()
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', edges)
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', edges)
    }
  }, [wide])

  useEffect(() => {
    const el = row.current
    const chip = el?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!el || !chip) return
    el.scrollLeft = chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2
  }, [occasion])

  return (
    <>
      <div ref={row} className={wide ? 'chips chips--occasions' : 'chips chips--occasions chips--tight chips--scroll'} role="group" aria-label="Filter by occasion">
        {present.map((o) => (
          <button key={o.id} className="chip" data-hue={OCCASION_KEYS.indexOf(o.id) % 5} data-testid={`${testPrefix}-occasion-${o.id}`} aria-pressed={occasion === o.id} onClick={() => setOccasion(o.id)}>
            {o.name}
          </button>
        ))}
      </div>
      <p className="tpl-count" aria-live="polite">
        {shown.length} design{shown.length === 1 ? '' : 's'} · previews use sample photos, yours replace them
      </p>
      <div className={wide ? 'idea-grid' : 'tpl-list'}>
        {shown.map((o) => {
          const id = o.id.slice('idea:'.length)
          return (
            <button
              key={o.id}
              className={wide ? 'tpl tpl--card idea' : 'tpl idea'}
              data-testid={`${testPrefix}-${id}`}
              aria-pressed={activeId === o.id}
              aria-label={`${o.name}, ${o.slides} slides, ${o.layout.slots.length} photos`}
              title={o.name}
              disabled={disabled}
              onClick={() => onPick(o)}
            >
              <IdeaPreview key={format} option={o} format={format} />
              <span className="idea__meta">
                <span className="idea__name">{o.name}</span>
                <span className="idea__info">
                  {o.slides} slides · {o.layout.slots.length} photos
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
