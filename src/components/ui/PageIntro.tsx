import { AnimatedNumber } from './AnimatedNumber'
import { ArrowRight } from 'lucide-react'

export function PageIntro({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <header className="page-intro"><p className="page-label">{label}</p><h1>{title}</h1>{intro && <p className="page-lead">{intro}</p>}</header>
}

export function Facts({ items }: { items: {value: string; label: string}[] }) {
  return <dl className="page-facts">{items.map(item => <div key={item.label}><dt>{item.label}</dt><dd><AnimatedNumber value={item.value} /></dd></div>)}</dl>
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="page-link" href={href}>{children}<ArrowRight size={18} aria-hidden="true" /></a>
}
