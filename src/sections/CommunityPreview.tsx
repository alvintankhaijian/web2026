import { ArrowUpRight } from 'lucide-react'
import { about, flagshipEvent } from '../data/content'
import { Reveal } from '../components/ui/Reveal'

export function CommunityPreview() {
  return (
    <section id="community" className="community-preview">
      <div className="community-intro">
        <Reveal><p className="editorial-eyebrow">About us</p><h2>What is<br /><em>Rantau UK?</em></h2></Reveal>
        <Reveal delay={100}><p className="community-summary">{about.summary}</p><a className="text-link" href="#/about">About Rantau UK <ArrowUpRight size={19} aria-hidden="true" /></a></Reveal>
      </div>
      <div className="community-facts">{about.key_facts.map(fact => <div key={fact.label}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}</div>
      <Reveal><a href="#/festival" className="festival-preview"><div><p className="editorial-eyebrow">Flagship event</p><h3>Festival Rantau <em>2027</em></h3><p>{flagshipEvent.tagline}</p><span>{flagshipEvent.dates.display} · {flagshipEvent.venue}</span></div><span className="festival-arrow" aria-label="Explore the festival"><ArrowUpRight size={32} aria-hidden="true" /></span></a></Reveal>
    </section>
  )
}
