import { loadBackground, loadStickers } from '../../export/exportZip'
import { canvasSize } from '../../model/formats'
import { createProject } from '../../model/project'
import type { Format, ProjectDoc } from '../../model/types'
import { assetsOf, type ImageSource } from '../../render/assets'
import { renderStrip } from '../../render/renderSlide'
import { ensureFonts } from '../../text/fonts'
import { applyTemplate } from '../apply'
import type { TemplateOption } from '../types'
import { previewQueue } from './previewQueue'

const samples = new Map<string, Promise<ImageBitmap>>()

export const sampleUrl = (path: string) => `/samples/themes/${path}`

export function loadSample(path: string): Promise<ImageBitmap> {
  let p = samples.get(path)
  if (!p) {
    p = fetch(sampleUrl(path)).then(async (res) => {
      if (!res.ok) throw new Error(`Sample ${path} ${res.status}`)
      return createImageBitmap(await res.blob())
    })
    samples.set(path, p)
    p.catch(() => samples.delete(path))
  }
  return p
}

export function ideaDoc(option: TemplateOption, format: Format): ProjectDoc {
  const base = createProject({ format, slides: option.slides ?? 1 })
  return applyTemplate(base, option, option.samples ?? [])
}

export async function renderIdea(option: TemplateOption, format: Format, height: number): Promise<HTMLCanvasElement> {
  const doc = ideaDoc(option, format)
  const paths = option.samples ?? []
  const [photos, background, stickers] = await Promise.all([
    Promise.all(paths.map(async (p) => [p, await loadSample(p)] as const)).then((list) => new Map<string, ImageSource>(list)),
    loadBackground(doc, loadSample, canvasSize(doc).width, canvasSize(doc).height),
    loadStickers(doc.items),
    ensureFonts(doc),
  ])
  return renderStrip(doc, assetsOf(photos, background, stickers), height)
}


const PREVIEW_HEIGHT = 400
const previews = previewQueue<string>(2)

export function ideaPreviewUrl(option: TemplateOption, format: Format): Promise<string> {
  return previews(`${option.id}|${format}`, async () => {
    const canvas = await renderIdea(option, format, PREVIEW_HEIGHT)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.86))
    if (!blob) throw new Error('Could not encode preview')
    return URL.createObjectURL(blob)
  })
}
