import { useEffect, useId, useState } from 'react'
import { Users, HeartHandshake, Handshake, Sprout, MapPin, CalendarDays, Clock, ArrowRight, UtensilsCrossed, Mic2, Wind, MessagesSquare, Sparkles } from 'lucide-react'
import { about, history, visionMission, committee, flagshipEvent, optionalExtras } from '../data/content'
import { PageIntro, Facts, TextLink } from '../components/ui/PageIntro'
import { MockFormModal } from '../components/ui/MockFormModal'

export function About() {
  return <section id="about" className="content-page"><div className="page-shell">
    <PageIntro label="About us" title="What is Rantau UK?" intro={about.summary} />
    <div className="about-story page-split"><div className="page-prose"><h2>{about.name}</h2><p className="organisation-name">{about.full_name}</p><p className="organisation-name">{about.full_name_malay}</p><p className="organisation-name">{about.based_in}</p><blockquote>{about.tagline}</blockquote><p>{about.description}</p><aside className="meaning-note"><h3>Did you know?</h3><p>{about.name_meaning}</p></aside><TextLink href="#/history">Read our story</TextLink></div>
      <aside className="chapter-directory"><p className="page-label">Across Britain</p><h2>7 regional chapters</h2><ul>{about.chapters.map(chapter => <li key={chapter}><MapPin size={16} aria-hidden="true" />{chapter}</li>)}</ul></aside></div>
    <Facts items={about.key_facts} />
  </div></section>
}

export function History() {
  return <section id="history" className="content-page"><div className="page-shell">
    <PageIntro label="Our story" title="From a mailing list to a nationwide network" intro={history.intro} />
    <ol className="history-ledger">{history.milestones.map(milestone => <li key={milestone.year}><span className="history-year">{milestone.year}</span><div><h2>{milestone.title}</h2><p>{milestone.body}</p></div></li>)}</ol>
  </div></section>
}

export function VisionMission() {
  const icons = [Users, HeartHandshake, Wind, Sprout]
  return <section id="vision-mission" className="content-page"><div className="page-shell">
    <PageIntro label="Vision & mission" title="What we stand for" />
    <div className="statement-grid"><article className="vision-statement"><h2>Our vision</h2><p>{visionMission.vision}</p></article><article><h2>Our mission</h2><p>{visionMission.mission}</p></article></div>
    <div className="page-subsection"><h2>Our commitments</h2><div className="commitment-grid">{visionMission.commitments.map((item, i) => { const Icon = icons[i % icons.length]; return <article key={item.title}><Icon size={26} strokeWidth={1.5} aria-hidden="true" /><h3>{item.title}</h3><p>{item.body}</p></article> })}</div></div>
    <div className="values-band"><h2>Our values</h2><div>{visionMission.values.map(item => <article key={item.name}><h3>{item.name}</h3><p>{item.meaning}</p></article>)}</div></div>
  </div></section>
}

export function Committee() {
  return <section id="committee" className="content-page"><div className="page-shell">
    <PageIntro label={`The team · Term ${committee.term}`} title="Meet the committee" intro={committee.intro} />
    <div className="committee-directory">{committee.members.map(member => <article className="member-profile" key={member.name}><div className="member-monogram" aria-hidden="true">{member.name.split(' ').slice(0,2).map(word=>word[0]).join('')}</div><div className="member-body"><p className="member-role">{member.role}</p><h2>{member.name}</h2><dl className="member-locations"><div><dt>From</dt><dd>{member.hometown}</dd></div><div><dt>Based in</dt><dd>{member.uk_base}</dd></div></dl><p>{member.bio}</p><details><summary>In their words</summary><blockquote>“{member.quote}”</blockquote></details></div></article>)}</div>
  </div></section>
}

function FestivalClock() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id) }, [])
  const difference = Math.max(0, new Date('2027-06-12T10:00:00Z').getTime()-now)
  const units = [{label:'Days',value:Math.floor(difference/86400000)},{label:'Hours',value:Math.floor(difference%86400000/3600000)},{label:'Min',value:Math.floor(difference%3600000/60000)},{label:'Sec',value:Math.floor(difference%60000/1000)}]
  return <div className="festival-clock" role="timer" aria-label="Countdown to Festival Rantau 2027">{units.map(unit=><div key={unit.label}><strong>{String(unit.value).padStart(2,'0')}</strong><span>{unit.label}</span></div>)}</div>
}

export function Festival() {
  const icons = [UtensilsCrossed, Mic2, Wind, MessagesSquare, Sparkles]
  return <section id="festival" className="content-page"><div className="page-shell">
    <div className="festival-opening"><PageIntro label={`Flagship event · ${flagshipEvent.edition}`} title="Festival Rantau 2027" intro={flagshipEvent.tagline} /><aside className="festival-date-card"><p><CalendarDays size={18} aria-hidden="true" />{flagshipEvent.dates.display}</p><p><Clock size={18} aria-hidden="true" />{flagshipEvent.hours}</p><p><MapPin size={18} aria-hidden="true" />{flagshipEvent.venue}</p><small>All times UK (Europe/London)</small><FestivalClock /><a href="#/tickets" className="page-button">Get Festival Rantau tickets<ArrowRight size={18} aria-hidden="true" /></a></aside></div>
    <p className="festival-description">{flagshipEvent.description}</p><Facts items={flagshipEvent.last_year} />
    <div className="page-subsection"><h2>Festival highlights</h2><div className="festival-highlight-list">{flagshipEvent.highlights.map((item,i)=>{const Icon=icons[i%icons.length];return <article key={item.title}><Icon size={27} strokeWidth={1.5} aria-hidden="true" /><h3>{item.title}</h3><p>{item.body}</p></article>})}</div></div>
  </div></section>
}

export function Programme() {
  const [activeDay, setActiveDay] = useState(0)
  const uid = useId()
  const days = flagshipEvent.programme
  return <section id="programme" className="content-page programme-section"><div className="page-shell">
    <div className="programme-intro"><div><p className="page-label">Programme</p><h2>Two days, one big kampung</h2></div><p>All times UK (Europe/London)</p></div>
    <div className="programme-tabs" role="tablist" aria-label="Festival programme days">{days.map((day,i)=><button key={day.day} id={`${uid}-tab-${i}`} role="tab" tabIndex={activeDay===i?0:-1} aria-selected={activeDay===i} aria-controls={`${uid}-panel-${i}`} onClick={()=>setActiveDay(i)} onKeyDown={event=>{let next=i;if(event.key==='ArrowRight')next=(i+1)%days.length;else if(event.key==='ArrowLeft')next=(i-1+days.length)%days.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=days.length-1;else return;event.preventDefault();setActiveDay(next);document.getElementById(`${uid}-tab-${next}`)?.focus()}}>{day.day}</button>)}</div>
    <div id={`${uid}-panel-${activeDay}`} role="tabpanel" tabIndex={0} aria-labelledby={`${uid}-tab-${activeDay}`}><ol className="programme-list">{days[activeDay].items.map(item=><li key={`${item.time}-${item.title}`}><time>{item.time}</time><span>{item.title}</span></li>)}</ol></div>
  </div></section>
}

export function Tickets() {
  const [selected, setSelected] = useState<string|null>(null)
  return <section id="tickets" className="content-page"><div className="page-shell">
    <PageIntro label="Tickets" title="Join us at Riverside Fields" intro="Everyone is welcome, Malaysian or not. Under 12s go free." />
    <p className="ticket-event-details">{flagshipEvent.dates.display}<span>{flagshipEvent.hours} · All times UK (Europe/London)</span><span>{flagshipEvent.venue}</span></p>
    <div className="ticket-options">{flagshipEvent.tickets.map((ticket,i)=><article className={`ticket-pass ${i===0?'ticket-featured':''}`} key={ticket.type}><p className="ticket-type">{ticket.type}</p><h2>{ticket.price}</h2>{i===0 && <p className="ticket-badge">Best value</p>}<div className="ticket-perforation" aria-hidden="true" /><button className="page-button" onClick={()=>setSelected(ticket.type)}>{ticket.price==='Free'?'Reserve free entry':'Get tickets'}<ArrowRight size={18} aria-hidden="true" /></button></article>)}</div>
    <div className="ticket-other-actions">{flagshipEvent.ctas.map(cta=>cta.href==='#tickets'?<button key={cta.label} className="page-link" onClick={()=>setSelected(flagshipEvent.tickets[0].type)}>{cta.label}<ArrowRight size={18} aria-hidden="true" /></button>:<TextLink key={cta.label} href="#/get-involved">{cta.label}</TextLink>)}</div>
    <MockFormModal open={selected!==null} onClose={()=>setSelected(null)} title={`Get Festival Rantau tickets${selected?` — ${selected}`:''}`} fields={[{label:'Full name',type:'text'},{label:'Email address',type:'email'},{label:'Number of tickets',type:'text'}]} submitLabel="Reserve tickets" successMessage="Terima kasih! Your tickets are reserved (example only)." />
  </div></section>
}

export function GetInvolved() {
  const [selected,setSelected]=useState<number|null>(null)
  const icons=[Users,HeartHandshake,Handshake,Sprout]
  const actions=['Join Rantau UK','Volunteer with us','Affiliate your association','Partner with us','Apply for a stall']
  return <section id="get-involved" className="content-page"><div className="page-shell">
    <PageIntro label="Get involved" title="There's a place for you here" />
    <div className="involvement-list">{optionalExtras.get_involved.map((item,i)=>{const Icon=icons[i];return <article key={item.title}><Icon size={28} strokeWidth={1.5} aria-hidden="true" /><div><h2>{item.title}</h2><p>{item.body}</p></div><button className="page-button" onClick={()=>setSelected(i)}>{actions[i]}<ArrowRight size={18} aria-hidden="true" /></button></article>})}</div>
    <aside className="involvement-stall"><div><p className="page-label">Festival Rantau 2027</p><h2>Jalan Makan</h2><p>{flagshipEvent.highlights[0].body}</p></div><button className="page-button" onClick={()=>setSelected(4)}>Apply for a stall<ArrowRight size={18} aria-hidden="true" /></button></aside>
    <div className="community-stories"><h2>Close at heart.</h2><div>{optionalExtras.testimonials.map(item=><figure key={item.name}><blockquote>“{item.quote}”</blockquote><figcaption><strong>{item.name}</strong><span>{item.context}</span></figcaption></figure>)}</div></div>
    <MockFormModal open={selected!==null} onClose={()=>setSelected(null)} title={selected===null?'':actions[selected]} fields={selected===4?[{label:'Business / association name',type:'text'},{label:'Contact email',type:'email'},{label:'What would you sell or showcase?',type:'textarea'}]:[{label:'Full name',type:'text'},{label:'Email address',type:'email'},selected===0?{label:'Where do you live in the UK?',type:'text'}:{label:selected===2?'Association name':selected===3?'Organisation name':'How would you like to help?',type:selected===1?'textarea':'text'}]} submitLabel={selected===null?'':actions[selected]} successMessage={selected===4?'Application received (example only). Jumpa di Jalan Makan!':selected===0?'Selamat datang! Welcome to Rantau UK (example only).':'Terima kasih! We’ll be in touch (example only).'} />
  </div></section>
}
