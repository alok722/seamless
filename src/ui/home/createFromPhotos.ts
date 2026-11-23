import { importFiles } from '../../import/importPhotos'
import { createProject, stripLayout, suggestSlides } from '../../model/project'
import { createProjectWithPhotos } from '../../storage/projectsRepo'
import { notifyFailures } from '../notices'

export async function createProjectFromFiles(files: File[]): Promise<string | null> {
  const draft = createProject()
  const { photos, failed } = await importFiles(files, draft.id)
  notifyFailures(failed)
  if (photos.length === 0) return null
  const sized = { ...draft, slides: suggestSlides(photos.length) }
  const doc = { ...sized, items: stripLayout(photos, sized) }
  await createProjectWithPhotos(doc, photos)
  return doc.id
}
