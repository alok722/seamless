import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalDistributeCenter,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalDistributeCenter,
} from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { units, type AlignEdge } from '../../model/arrange'
import { useEditor, useEditorContext } from './editorContext'

const EDGES: { edge: AlignEdge; label: string; Icon: typeof AlignStartVertical }[] = [
  { edge: 'left', label: 'Align left', Icon: AlignStartVertical },
  { edge: 'hcenter', label: 'Align centre', Icon: AlignCenterVertical },
  { edge: 'right', label: 'Align right', Icon: AlignEndVertical },
  { edge: 'top', label: 'Align top', Icon: AlignStartHorizontal },
  { edge: 'vcenter', label: 'Align middle', Icon: AlignCenterHorizontal },
  { edge: 'bottom', label: 'Align bottom', Icon: AlignEndHorizontal },
]

export function AlignBar() {
  const { store } = useEditorContext()
  const free = useEditor(useShallow((s) => s.doc.items.filter((i) => s.selectedIds.includes(i.id) && !i.locked)))
  const count = units(free).length
  if (!count) return null
  const to = count > 1 ? 'selection' : 'slide'
  const s = store.getState()
  return (
    <>
      <h3>{to === 'slide' ? 'Align to slide' : 'Align'}</h3>
      <div className="align-bar" role="group" aria-label={to === 'slide' ? 'Align to slide' : 'Align selection'}>
        {EDGES.map(({ edge, label, Icon }) => (
          <button key={edge} type="button" className="btn btn--icon" data-testid={`align-${edge}`} aria-label={label} title={label} onClick={() => s.align(edge, to)}>
            <Icon size={16} strokeWidth={1.75} />
          </button>
        ))}
        {count > 2 && (
          <>
            <button type="button" className="btn btn--icon" data-testid="distribute-x" aria-label="Distribute horizontally" title="Distribute horizontally" onClick={() => s.distribute('x')}>
              <AlignHorizontalDistributeCenter size={16} strokeWidth={1.75} />
            </button>
            <button type="button" className="btn btn--icon" data-testid="distribute-y" aria-label="Distribute vertically" title="Distribute vertically" onClick={() => s.distribute('y')}>
              <AlignVerticalDistributeCenter size={16} strokeWidth={1.75} />
            </button>
          </>
        )}
      </div>
    </>
  )
}
