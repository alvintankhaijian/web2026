import { ArrowDown, Ticket } from 'lucide-react'
import { about, heroCtas } from '../data/content'
import { WauLogo } from '../components/ui/WauLogo'

export function Hero() {
  return (
    <section id="top" className="editorial-hero">
      <div className="hero-inner">
        <p className="hero-kicker">{about.full_name}</p>
        <h1>Far from home,<br />close at heart.</h1>
        <p className="hero-description">{about.name_meaning}</p>
        <div className="hero-actions">
          {heroCtas.map((cta, i) => (
            <a key={cta.href} href={cta.href} className={i === 0 ? 'editorial-button primary' : 'editorial-button secondary'}>
              {i === 0 && <Ticket size={18} aria-hidden="true" />}
              {cta.label}
            </a>
          ))}
        </div>
        <div className="hero-footnote">
          <p>Example content — for illustration only</p>
          <a href="#community" onClick={(event) => {
            event.preventDefault()
            document.getElementById('community')?.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }} aria-label="Explore the community"><ArrowDown size={20} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="hero-picture">
        <img className="hero-photograph" src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1400&q=85" alt="Kuala Lumpur skyline and the Petronas Twin Towers at dusk" fetchPriority="high" />
        <div className="hero-stamp" aria-label={`Rantau UK, established ${about.founded}`}><WauLogo className="h-9 w-9" /><span>Rantau UK<strong>Est. {about.founded}</strong></span></div>
      </figure>
    </section>
  )
}
