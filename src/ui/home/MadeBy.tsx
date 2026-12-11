import { Heart } from 'lucide-react'

export function MadeBy() {
  return (
    <span className="made-by" data-testid="home-made-by">
      Made with <Heart className="made-by__heart" size={12} strokeWidth={0} fill="currentColor" aria-label="love" role="img" /> by Alok Raj
      <span aria-hidden="true">·</span>
      <a className="home__foot-link" href="https://github.com/alok722/seamless" target="_blank" rel="noopener noreferrer">GitHub</a>
      <span aria-hidden="true">·</span>
      <a className="home__foot-link" href="https://www.linkedin.com/in/alok722/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </span>
  )
}
