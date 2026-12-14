import { useEffect, useRef, useState } from 'react'

/** Counts once on entry, with a stable accessible value and reduced-motion support. */
export function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const element = ref.current
    const match = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/)
    if (!element || !match) return
    const [, prefix, digits, suffix] = match
    const target = Number(digits.replaceAll(',', ''))
    if (!Number.isFinite(target)) return
    const decimals = digits.split('.')[1]?.length ?? 0
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let observer: IntersectionObserver | undefined
    const finish = () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      setDisplay(value)
    }
    const onMotionChange = () => { if (motion.matches) finish() }
    motion.addEventListener('change', onMotionChange)
    if (!motion.matches) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return
        observer?.disconnect()
        const start = performance.now()
        setDisplay(`${prefix}0${suffix}`)
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1400, 1)
          if (progress === 1) { setDisplay(value); return }
          const current = target * (1 - Math.pow(1 - progress, 3))
          const formatted = current.toLocaleString('en-GB', {
            useGrouping: digits.includes(','),
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
          setDisplay(`${prefix}${formatted}${suffix}`)
          frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      }, { threshold: .4 })
      observer.observe(element)
    }
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      motion.removeEventListener('change', onMotionChange)
    }
  }, [value])

  return <span ref={ref} className="animated-number"><span className="sr-only">{value}</span><span aria-hidden="true">{display}</span></span>
}
