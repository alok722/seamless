import { ArrowRight, FolderOpen, LayoutTemplate } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'wouter'
import { IDEAS } from '../templates/ideas'
import { BrandMark } from './BrandMark'
import { ThemeToggle } from './ThemeToggle'
import './pill-nav.css'

export type NavPage = 'home' | 'templates'

let startPending = false

function focusStart() {
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
  document.querySelector('.compose')?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' })
  document.querySelector<HTMLElement>('[data-testid="new-with-photos"], [data-testid="import-progress"]')?.focus({ preventScroll: true })
}

export function PillNav({ active, children }: { active: NavPage; children?: ReactNode }) {
  const [, navigate] = useLocation()

  useEffect(() => {
    if (active !== 'home' || !startPending) return
    startPending = false
    focusStart()
  }, [active])

  const start = () => {
    if (active === 'home') return focusStart()
    startPending = true
    navigate('/')
  }

  return (
    <header className="topnav pillnav">
      <div className="topnav__inner">
        <Link href="/" className="brand" aria-label="Seamless home">
          <BrandMark size={28} />
          <span className="brand__name">Seamless</span>
        </Link>
        <nav className="topnav__nav">
          {active !== 'home' && (
            <Link href="/" className="topnav__link">
              <FolderOpen size={16} strokeWidth={2} aria-hidden="true" />
              <span className="topnav__label">Projects</span>
            </Link>
          )}
          <Link href="/templates" className="topnav__link" aria-current={active === 'templates' ? 'page' : undefined}>
            <LayoutTemplate size={16} strokeWidth={2} aria-hidden="true" />
            <span className="topnav__label">Templates</span>
            <span className="topnav__count">{IDEAS.length}</span>
          </Link>
          {children}
          <ThemeToggle />
          <button className="topnav__cta" data-testid="start-creating" onClick={start}>
            Start<span className="topnav__cta-more"> creating</span> <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </header>
  )
}
