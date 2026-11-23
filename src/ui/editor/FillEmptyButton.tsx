import { canvasSize } from '../../model/formats'
import { isParked } from '../../model/geometry'
import { usedPhotoIds } from '../../model/project'
import { useEditor, useEditorContext } from './editorContext'

function useFillEmpty() {
  const { store, photos, hiddenPhotoIds } = useEditorContext()
  const doc = useEditor((s) => s.doc)
  const width = canvasSize(doc).width
  const empty = doc.items.filter((i) => i.kind === 'photo' && !i.photoId && !isParked(i, width)).length
  const used = usedPhotoIds(doc)
  const unused = photos.filter((p) => !hiddenPhotoIds.has(p.id) && !used.has(p.id)).map((p) => p.id)
  return empty > 0 && unused.length > 0 ? () => store.getState().fillEmpty(unused) : null
}

export function FillEmptyButton() {
  const fill = useFillEmpty()
  if (!fill) return null
  return (
    <button className="btn btn--block" data-testid="prop-fill-empty" onClick={fill}>
      Fill empty frames
    </button>
  )
}
