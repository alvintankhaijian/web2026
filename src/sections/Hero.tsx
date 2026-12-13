import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { about, heroCtas } from '../data/content'

export function Hero() {
  return (
    <section id="top" className="editorial-hero">
      <img className="hero-photograph" src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=2200&q=85" alt="Kuala Lumpur skyline and the Petronas Twin Towers at dusk" fetchPriority="high" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <p className="hero-kicker">{about.full_name} <span>Est. {about.founded}</span></p>
        <h1>Far from home,<br /><em>close at heart.</em></h1>
        <div className="hero-bottom">
          <p className="hero-description">{about.name_meaning}</p>
          <div className="hero-actions">
            {heroCtas.map((cta, i) => <a key={cta.href} href={cta.href} className={i === 0 ? 'editorial-button primary' : 'editorial-button secondary'}>{cta.label}<ArrowUpRight size={18} aria-hidden="true" /></a>)}
          </div>
        </div>
        <div className="hero-footnote"><p>Example content — for illustration only</p><a href="#community" onClick={(event) => { event.preventDefault(); document.getElementById('community')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }} aria-label="Explore the community"><ArrowDown size={20} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
