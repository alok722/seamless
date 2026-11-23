import { ArrowLeft } from 'lucide-react'
import { Link } from 'wouter'

export function TemplateBrowserScreen() {
  return (
    <div className="page">
      <header className="home__bar">
        <Link href="/" className="btn btn--ghost">
          <ArrowLeft size={16} strokeWidth={1.75} /> Back
        </Link>
      </header>
      <h1 className="home__title">Templates</h1>
    </div>
  )
}
