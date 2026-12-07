import { useEffect, useRef, useState } from 'react'

/** Animated counter that counts up to a target value when scrolled into view. */
export function StatCounter({ value, label, dark = false }: { value: string; label: string; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ''))
    if (Number.isNaN(numeric)) return // e.g. "100%" handled below, non-numeric left as-is

    const prefix = value.match(/^[^0-9]*/)?.[0] ?? ''
    const suffix = value.match(/[^0-9.]*$/)?.[0] ?? ''
    const hasComma = value.includes(',')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const duration = 1400
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = Math.round(numeric * eased)
          const formatted = hasComma ? current.toLocaleString('en-GB') : String(current)
          setDisplay(`${prefix}${formatted}${suffix}`)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={ref} className="text-center">
      <div className={`font-display text-4xl font-extrabold sm:text-5xl ${dark ? 'text-navy' : 'text-gold'}`}>
        {display}
      </div>
      <div className={`mt-2 text-sm font-medium ${dark ? 'text-navy/70' : 'text-mist'}`}>{label}</div>
    </div>
  )
}
