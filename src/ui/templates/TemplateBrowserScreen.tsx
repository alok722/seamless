import { ArrowLeft } from 'lucide-react'
import { Link } from 'wouter'
import { BrandMark } from '../BrandMark'
import { useTitle } from '../useTitle'

export function TemplateBrowserScreen() {
  useTitle('Templates')
  return (
    <div className="page">
      <header className="topnav">
        <div className="topnav__inner">
          <Link href="/" className="brand" aria-label="Seamless home">
            <BrandMark />
            <span className="brand__name">Seamless</span>
          </Link>
          <Link href="/" className="topnav__link">
            <ArrowLeft size={15} strokeWidth={2} /> All projects
          </Link>
        </div>
      </header>
      <main className="home__main">
        <h1 className="compose__title">Templates</h1>
      </main>
    </div>
  )
}
