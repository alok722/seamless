import type { ReactNode } from 'react'
import { IDEAS } from '../../templates/ideas'
import { HeroArt, HeroStickers } from './HeroArt'
import './hero.css'

export function Hero({ children }: { children: ReactNode }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroArt />
      <div className="hero__intro">
        <p className="hero__badge">
          <span className="hero__badge-count">{IDEAS.length}</span> designs · free · private
        </p>
        <h1 className="hero__title" id="hero-title">
          Carousels that <span className="hero__mark hero__mark--yellow">swipe</span> like <span className="hero__mark hero__mark--pink">one photo</span>.
        </h1>
        <p className="hero__sub">Drop your photo dump, pick a look, and every swipe carries the picture onto the next slide. Free, private, and it runs right in your browser.</p>
      </div>
      <div className="hero__stage">
        <HeroStickers />
        {children}
      </div>
    </section>
  )
}
