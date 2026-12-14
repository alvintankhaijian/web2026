import { AnimatedNumber } from './AnimatedNumber'

export function StatCounter({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  return <div className="text-center"><div className={`font-display text-4xl font-extrabold sm:text-5xl ${dark ? 'text-navy' : 'text-gold'}`}><AnimatedNumber value={value} /></div><div className={`mt-2 text-sm font-medium ${dark ? 'text-navy/70' : 'text-mist'}`}>{label}</div></div>
}
