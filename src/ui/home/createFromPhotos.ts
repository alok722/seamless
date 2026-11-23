import { importFiles, type ImportProgress } from '../../import/importPhotos'
import { createProject, stripLayout, suggestSlides } from '../../model/project'
import type { Format } from '../../model/types'
import { createProjectWithPhotos } from '../../storage/projectsRepo'
import { applyTemplate } from '../../templates/apply'
import { listTemplates } from '../../templates/catalog'
import { notifyFailures } from '../notices'

export async function createProjectFromFiles(
  files: File[],
  format: Format = 'portrait',
  onProgress?: (p: ImportProgress) => void,
): Promise<string | null> {
  const draft = createProject({ format })
  const { photos, failed } = await importFiles(files, draft.id, onProgress)
  notifyFailures(failed)
  if (photos.length === 0) return null
  const sized = { ...draft, slides: suggestSlides(photos.length) }
  const [first] = listTemplates(photos.length, sized.slides, format)
  const doc = first ? applyTemplate(sized, first, photos.map((p) => p.id)) : { ...sized, items: stripLayout(photos, sized) }
  await createProjectWithPhotos(doc, photos)
  return doc.id
}
