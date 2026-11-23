import { useEffect, useRef, useState } from 'react'
import { canvasSize } from '../../model/formats'
import type { ProjectDoc } from '../../model/types'
import type { Assets } from '../../render/assets'
import { renderStrip } from '../../render/renderSlide'
import { applyTemplate } from '../../templates/apply'
import type { TemplateOption } from '../../templates/types'

const MIN_HEIGHT = 48

const queue: (() => void)[] = []
let scheduled = false

function drain() {
  scheduled = false
  queue.shift()?.()
  if (queue.length) schedule()
}

function schedule() {
  if (scheduled) return
  scheduled = true
  requestAnimationFrame(drain)
}

function enqueue(job: () => void): () => void {
  queue.push(job)
  schedule()
  return () => {
    const i = queue.indexOf(job)
    if (i >= 0) queue.splice(i, 1)
  }
}

export function TemplateThumb({
  option,
  doc,
  photoIds,
  assets,
  width,
}: {
  option: TemplateOption
  doc: ProjectDoc
  photoIds: (string | null)[]
  assets: Assets
  width: number
}) {
  const holder = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)
  const size = canvasSize(doc)
  const height = Math.max(MIN_HEIGHT, (width * size.height) / size.width)

  useEffect(() => {
    const el = holder.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { root: el.closest('.panel'), rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = holder.current
    if (!visible || !el) return
    return enqueue(() => {
      const h = Math.max(MIN_HEIGHT, ((el.clientWidth || width) * size.height) / size.width)
      const canvas = renderStrip(applyTemplate(doc, option, photoIds), assets, Math.ceil(h * window.devicePixelRatio))
      canvas.className = 'tpl__canvas'
      canvas.style.height = `${h}px`
      el.style.height = `${h}px`
      el.replaceChildren(canvas)
    })
  }, [visible, doc, option, photoIds, assets, width, size.width, size.height])

  return <span ref={holder} className="tpl__strip" style={{ height }} />
}
