import { Minus, Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'wouter'
import { FORMATS, MAX_SLIDES } from '../../model/formats'
import { createProject } from '../../model/project'
import type { Format } from '../../model/types'
import { assetsOf, type ImageSource } from '../../render/assets'
import { saveProject } from '../../storage/projectsRepo'
import { applyTemplate } from '../../templates/apply'
import { familyName, listDesigned, listTemplates } from '../../templates/catalog'
import { IDEAS } from '../../templates/ideas'
import { OCCASIONS } from '../../templates/ideas/occasions'
import type { TemplateOption } from '../../templates/types'
import { useNotices } from '../notices'
import { PillNav } from '../PillNav'
import { loadSamples } from '../samples'
import { useTitle } from '../useTitle'
import { IdeaGallery } from './IdeaGallery'
import { TemplateThumb } from './TemplateThumb'
import { TEMPLATE_KINDS } from './templateKind'
import { TemplateTabs } from './TemplateTabs'
import { TagChips } from './TagChips'
import { ThemeChips } from './ThemeChips'
import { activeFamily, familyChips, isShown, type Look } from './themeFilter'
import { useStoredChoice } from './useStoredChoice'
import './templates.css'

const MAX_PHOTOS = 40
const placeholderId = (i: number) => `placeholder-${i}`

const SHADES = ['#d4d4d8', '#bfbfc7', '#e3e3e8', '#c9c9d0']

function greyTiles(): ImageSource[] {
  return SHADES.map((shade) => {
    const c = document.createElement('canvas')
    c.width = 8
    c.height = 8
    const ctx = c.getContext('2d')!
    ctx.fillStyle = shade
    ctx.fillRect(0, 0, 8, 8)
    return c
  })
}

function useSamples(): { tiles: ImageSource[]; state: 'loading' | 'ready' | 'failed' } {
  const [grey] = useState(greyTiles)
  const [loaded, setLoaded] = useState<{ tiles: ImageSource[]; state: 'ready' | 'failed' } | null>(null)
  useEffect(() => {
    let live = true
    loadSamples().then(
      (tiles) => live && setLoaded({ tiles, state: 'ready' }),
      () => live && setLoaded({ tiles: grey, state: 'failed' }),
    )
    return () => {
      live = false
    }
  }, [grey])
  return loaded ?? { tiles: grey, state: 'loading' }
}

function Stepper({ label, value, min, max, onChange, testId }: { label: string; value: number; min: number; max: number; onChange(v: number): void; testId: string }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <span className="stepper__label">{label}</span>
      <button className="btn btn--ghost btn--icon" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus size={15} strokeWidth={2} />
      </button>
      <span className="stepper__value" data-testid={testId}>
        {value}
      </span>
      <button className="btn btn--ghost btn--icon" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={15} strokeWidth={2} />
      </button>
    </div>
  )
}

export function TemplateBrowserScreen() {
  useTitle('Templates', {
    description: 'Browse 216+ Instagram carousel design templates across 24 occasions plus classic panorama layouts. Free, editable, and ready for your photos.',
    path: '/templates',
  })
  const [, navigate] = useLocation()
  const [format, setFormat] = useState<Format>('portrait')
  const [slides, setSlides] = useState(4)
  const [count, setCount] = useState(10)
  const [filter, setFilter] = useState<TemplateOption['family'] | 'all'>('all')
  const [look, setLook] = useState<Look>('all')
  const [tag, setTag] = useState<string | null>(null)
  const [kind, setKind] = useStoredChoice('seamless.templateKind', TEMPLATE_KINDS, 'design')
  const samples = useSamples()
  const assets = useMemo(
    () => assetsOf(new Map(Array.from({ length: MAX_PHOTOS }, (_, i) => [placeholderId(i), samples.tiles[i % samples.tiles.length]]))),
    [samples.tiles],
  )
  const [creating, setCreating] = useState(false)
  const base = useMemo(() => createProject({ format, slides }), [format, slides])
  const options = useMemo(() => [...listDesigned(count, slides, format), ...listTemplates(count, slides, format)], [count, slides, format])
  const families = familyChips(options)
  const active = activeFamily(filter, families)
  const shown = options.filter((o) => isShown(o, { family: active, look, tag, count }))
  const ids = useMemo(() => Array.from({ length: count }, (_, i) => placeholderId(i)), [count])

  const start = async (option: TemplateOption) => {
    if (creating) return
    setCreating(true)
    const doc = applyTemplate(createProject({ format, slides: option.slides ?? slides }), option, [])
    try {
      await saveProject(doc)
      navigate(`/p/${doc.id}?panel=photos`)
    } catch (err) {
      setCreating(false)
      useNotices.getState().push(`Could not create project: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  return (
    <div className="page tb">
      <PillNav active="templates" />
      <main className="home__main">
        <header className="tb-head">
          <h1 className="tb-head__title">
            Pick a look. <span className="tb-mark">Add your photos.</span>
          </h1>
          <p className="tb-head__sub">
            <span className="tb-head__count">{IDEAS.length}</span> designs for {OCCASIONS.length} occasions, plus hundreds of classic layouts. Swap in your photos; text and stickers stay editable.
          </p>
        </header>
        <div className="tpl-kind">
          <TemplateTabs value={kind} onChange={setKind} testPrefix="tb" wide />
        </div>
        <div className="tpl-controls">
          <div className="segmented" role="radiogroup" aria-label="Slide format">
            {(Object.keys(FORMATS) as Format[]).map((f) => (
              <button key={f} role="radio" aria-checked={format === f} className="segmented__item" data-testid={`tb-format-${f}`} onClick={() => setFormat(f)}>
                {FORMATS[f].label}
              </button>
            ))}
          </div>
          {kind === 'classic' && (
            <>
              <Stepper label="Slides" value={slides} min={1} max={MAX_SLIDES} onChange={setSlides} testId="tb-slides" />
              <Stepper label="Photos" value={count} min={1} max={MAX_PHOTOS} onChange={setCount} testId="tb-photos" />
            </>
          )}
        </div>
        {kind === 'design' ? (
          <IdeaGallery format={format} onPick={(o) => void start(o)} testPrefix="tb-idea" wide disabled={creating} />
        ) : (
          <>
            <div className="chips" role="group" aria-label="Filter templates">
              {(['all', 'designed', ...families] as const).map((key) => (
                <button key={key} className="chip" data-testid={`tb-filter-${key}`} aria-pressed={active === key} onClick={() => setFilter(key)}>
                  {familyName(key)}
                </button>
              ))}
            </div>
            {active === 'designed' ? <TagChips value={tag} onChange={setTag} testPrefix="tb-tag" /> : <ThemeChips value={look} onChange={setLook} testPrefix="tb-theme" />}
            <p className="tpl-count">{shown.length} layouts{samples.state === 'ready' ? ' · shown with sample photos' : ''}</p>
            <div className="tpl-grid" data-testid="tpl-grid" data-samples={samples.state}>
              {shown.map((o) => (
                <button key={o.id} className="tpl tpl--card" data-testid={`tb-${o.id}`} disabled={creating} onClick={() => void start(o)}>
                  <TemplateThumb option={o} doc={base} photoIds={ids} assets={assets} width={326} />
                  <span className="tpl__name">{o.name}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
