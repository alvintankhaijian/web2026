import { AnimatedNumber } from '../components/ui/AnimatedNumber'
import { ArrowRight, Ticket } from 'lucide-react'
import { about, flagshipEvent } from '../data/content'

export function CommunityPreview() {
  return (
    <section id="community" className="community-preview">
      <div className="community-intro">
        <h2>What is <br />Rantau UK?</h2>
        <div>
          <p className="community-summary">{about.summary}</p>
          <a className="text-link" href="#/about">About Rantau UK <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <dl className="community-facts">
        {about.key_facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd><AnimatedNumber value={fact.value} /></dd></div>)}
      </dl>
      <article className="festival-preview">
        <div className="festival-story">
          <p className="editorial-eyebrow">Flagship event</p>
          <h3>Festival Rantau 2027</h3>
          <p>{flagshipEvent.tagline}</p>
          <a className="festival-link" href="#/festival">Explore the festival <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
        <div className="festival-date">
          <Ticket size={30} strokeWidth={1.4} aria-hidden="true" />
          <p>{flagshipEvent.dates.display}</p>
          <span>{flagshipEvent.venue}</span>
          <span>All times UK (Europe/London)</span>
        </div>
      </article>
    </section>
  )
}
