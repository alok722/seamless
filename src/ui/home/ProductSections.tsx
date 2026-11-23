import { Download, GalleryHorizontal, LayoutTemplate, ShieldCheck, Smartphone, Smile, Type } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createProject } from '../../model/project'
import type { ProjectDoc } from '../../model/types'
import { assetsOf } from '../../render/assets'
import { renderStrip } from '../../render/renderSlide'
import { BUILTIN_STICKERS } from '../../stickers/builtin'
import { EMOJI } from '../../stickers/emoji'
import { applyTemplate } from '../../templates/apply'
import { listTemplates } from '../../templates/catalog'
import { ensureFonts, FONTS } from '../../text/fonts'
import { measureTextHeight } from '../../text/layout'
import { newTextItem, TEXT_PRESETS } from '../../text/presets'
import { loadSamples } from '../samples'

const SHOW_SLIDES = 3
const SHOW_PHOTOS = 8
const SHOW_TEMPLATE = 'panorama:1'

async function showcaseDoc(): Promise<ProjectDoc> {
  const base = createProject({ slides: SHOW_SLIDES, format: 'portrait' })
  const options = listTemplates(SHOW_PHOTOS, SHOW_SLIDES, 'portrait')
  const option = options.find((o) => o.id === SHOW_TEMPLATE) ?? options[0]
  const doc = applyTemplate(
    base,
    option,
    Array.from({ length: SHOW_PHOTOS }, (_, i) => `s${i}`),
  )
  const headline = TEXT_PRESETS.find((p) => p.id === 'headline')!
  const label = newTextItem('Weekend dump', { ...headline.style, fontSize: 150 }, 1100, { x: 1080 - 550, y: 0 })
  await ensureFonts({ ...doc, items: [label] })
  label.height = measureTextHeight(label)
  label.y = (1350 - label.height) / 2
  return { ...doc, items: [...doc.items, label] }
}

function Showcase() {
  const holder = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let live = true
    void (async () => {
      try {
        const samples = await loadSamples()
        const doc = await showcaseDoc()
        if (!live || !holder.current) return
        const photos = new Map(Array.from({ length: SHOW_PHOTOS }, (_, i) => [`s${i}`, samples[(i + 4) % samples.length]]))
        const canvas = renderStrip(doc, assetsOf(photos), Math.round(420 * window.devicePixelRatio))
        canvas.className = 'showcase__canvas'
        holder.current.replaceChildren(canvas)
        setReady(true)
      } catch {
        return
      }
    })()
    return () => {
      live = false
    }
  }, [])

  return (
    <figure className="showcase" data-testid="showcase" data-ready={ready}>
      <div className="showcase__frame">
        <div ref={holder} className="showcase__strip" />
        <div className="showcase__cuts" aria-hidden="true">
          {Array.from({ length: SHOW_SLIDES - 1 }, (_, i) => (
            <span key={i} style={{ left: `${((i + 1) / SHOW_SLIDES) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="showcase__labels" aria-hidden="true">
        {Array.from({ length: SHOW_SLIDES }, (_, i) => (
          <span key={i}>{String(i + 1).padStart(2, '0')}</span>
        ))}
      </div>
      <figcaption className="showcase__caption">One layout, three slides. Each swipe continues the picture.</figcaption>
    </figure>
  )
}

const FEATURES = [
  {
    id: 'seamless',
    Icon: GalleryHorizontal,
    title: 'Seamless across slides',
    body: 'Photos cross the slide edges on purpose, so the post swipes as one panorama. Cut lines stay visible while you edit.',
  },
  {
    id: 'layouts',
    Icon: LayoutTemplate,
    title: 'Layouts for any dump',
    body: 'Seven layout styles generate 30 or more options for a typical dump, fitted to your photo and slide count.',
  },
  {
    id: 'text',
    Icon: Type,
    title: `Text in ${FONTS.length} fonts`,
    body: 'Headlines, captions and handwritten notes with outline, shadow and pill styles.',
  },
  {
    id: 'stickers',
    Icon: Smile,
    title: `${(EMOJI.length + BUILTIN_STICKERS.length).toLocaleString('en')} emoji and stickers`,
    body: 'Twemoji, Fluent illustrations and Phosphor icons, all searchable, plus hand-drawn tape, scribbles and speech bubbles.',
  },
  {
    id: 'preview',
    Icon: Smartphone,
    title: 'Preview before posting',
    body: 'Swipe through the carousel in a phone frame before anything leaves your computer.',
  },
  {
    id: 'export',
    Icon: Download,
    title: 'Instagram-ready export',
    body: 'A ZIP of numbered 1080 px slides in sRGB, each kept under the 8 MB upload limit.',
  },
]

const STEPS = [
  { title: 'Add your photos', body: 'JPG, PNG, WebP or HEIC. Drop a whole folder at once.' },
  { title: 'Pick a layout', body: 'Browse layouts, shuffle the order, crop, add text and stickers.' },
  { title: 'Export and post', body: 'Upload the numbered slides to Instagram in order.' },
]

export function ProductSections() {
  return (
    <>
      <section className="landing landing--showcase" aria-labelledby="showcase-title">
        <h2 className="landing__title" id="showcase-title">
          Built for the photo dump
        </h2>
        <p className="landing__sub">Drop your photos and get a layout that runs across every slide, then make it yours.</p>
        <Showcase />
      </section>

      <section className="landing" aria-labelledby="features-title" data-testid="features">
        <h2 className="landing__title" id="features-title">
          Everything a carousel needs
        </h2>
        <div className="features">
          {FEATURES.map(({ id, Icon, title, body }) => (
            <article key={id} className="feature" data-testid={`feature-${id}`}>
              <span className="feature__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={1.75} />
              </span>
              <h3 className="feature__title">{title}</h3>
              <p className="feature__body">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing" aria-labelledby="steps-title">
        <h2 className="landing__title" id="steps-title">
          How it works
        </h2>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step" data-testid={`step-${i + 1}`}>
              <span className="step__num">{i + 1}</span>
              <div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="privacy" aria-label="Privacy">
        <ShieldCheck size={18} strokeWidth={1.75} aria-hidden="true" />
        <p>
          <strong>Private by design.</strong> Photos are processed and stored in your browser. Nothing is uploaded, and the app works offline once installed.
        </p>
      </section>
    </>
  )
}
