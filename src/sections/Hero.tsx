import { ArrowDown, Ticket } from 'lucide-react'
import { about, heroCtas } from '../data/content'
import { WauLogo } from '../components/ui/WauLogo'

const imageBase = `${import.meta.env.BASE_URL}images/`
const imageSizes = '(max-width: 700px) calc(100vw - 24px), 44vw'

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
        <picture>
          <source type="image/avif" srcSet={`${imageBase}kuala-lumpur-480.avif 480w, ${imageBase}kuala-lumpur-768.avif 768w, ${imageBase}kuala-lumpur-1440.avif 1440w`} sizes={imageSizes} />
          <img className="hero-photograph" src={`${imageBase}kuala-lumpur-768.webp`} srcSet={`${imageBase}kuala-lumpur-480.webp 480w, ${imageBase}kuala-lumpur-768.webp 768w, ${imageBase}kuala-lumpur-1440.webp 1440w`} sizes={imageSizes} width="1440" height="1112" alt="Kuala Lumpur skyline and the Petronas Twin Towers at dusk" fetchPriority="high" decoding="async" />
        </picture>
        <div className="hero-stamp" aria-label={`Rantau UK, established ${about.founded}`}><WauLogo className="h-9 w-9" /><span>Rantau UK<strong>Est. {about.founded}</strong></span></div>
      </figure>
    </section>
  )
}
