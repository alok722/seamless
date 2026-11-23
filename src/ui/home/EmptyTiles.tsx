import { Download, ImagePlus, LayoutTemplate } from 'lucide-react'

const TILES = [
  { Icon: ImagePlus, title: 'Drop your photos', text: '8–15 shots from the trip or the party.' },
  { Icon: LayoutTemplate, title: 'Pick a layout', text: 'Photos flow across slides into a seamless panorama.' },
  { Icon: Download, title: 'Export the ZIP', text: 'Upload the slides to Instagram in order.' },
]

export function EmptyTiles() {
  return (
    <div className="tiles">
      {TILES.map(({ Icon, title, text }) => (
        <div className="tile" data-testid="empty-tile" key={title}>
          <span className="tile__icon">
            <Icon size={18} strokeWidth={1.75} />
          </span>
          <h3 className="tile__title">{title}</h3>
          <p className="tile__text">{text}</p>
        </div>
      ))}
    </div>
  )
}
