import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Check } from 'lucide-react'

interface MockFormModalProps {
  open: boolean
  onClose: () => void
  title: string
  fields: { label: string; type?: 'text' | 'email' | 'textarea' }[]
  submitLabel: string
  successMessage: string
}

export function MockFormModal({ open, onClose, title, fields, submitLabel, successMessage }: MockFormModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const success = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose }, [onClose])
  useEffect(() => {
    if (!open) { setSubmitted(false); return }
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('button')?.focus())
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); close.current(); return }
      if (event.key !== 'Tab') return
      const nodes = panel.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex="0"]')
      if (!nodes?.length) return
      const first = nodes[0], last = nodes[nodes.length-1]
      if (event.shiftKey && (document.activeElement === first || document.activeElement === success.current)) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { cancelAnimationFrame(frame); document.removeEventListener('keydown', onKey); document.body.style.overflow = previousOverflow; previous?.focus() }
  }, [open])
  useEffect(() => { if (submitted) success.current?.focus() }, [submitted])
  if (!open) return null
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm" onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby={titleId} className="mock-dialog w-full max-w-md rounded-2xl border border-gold/20 bg-navy-800 p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4"><h3 id={titleId} className="text-xl font-bold text-off-white">{title}</h3><button onClick={onClose} aria-label="Close dialog" className="rounded-full p-1.5 text-mist"><X className="h-5 w-5" aria-hidden="true" /></button></div>
        {submitted ? <div ref={success} tabIndex={-1} role="status" className="mt-6 text-center"><Check size={40} className="mx-auto text-gold" aria-hidden="true" /><p className="mt-4 text-off-white">{successMessage}</p><p className="mt-2 text-sm text-mist">(Example only — no information was collected or stored.)</p><button onClick={onClose} className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-navy">Done</button></div> : <form className="mt-6 space-y-4" onSubmit={event=>{event.preventDefault();event.currentTarget.reset();setSubmitted(true)}}>
          {fields.map(field=><label key={field.label} className="block"><span className="mb-1.5 block text-sm font-medium text-mist">{field.label}</span>{field.type==='textarea'?<textarea required rows={3} className="w-full rounded-lg border border-navy-700 bg-navy px-3 py-2.5 text-off-white" />:<input type={field.type??'text'} required autoComplete="off" className="w-full rounded-lg border border-navy-700 bg-navy px-3 py-2.5 text-off-white" />}</label>)}
          <button type="submit" className="w-full rounded-full bg-gold py-3 text-sm font-bold text-navy">{submitLabel}</button><p className="text-center text-xs text-mist/70">This is an example form — nothing is sent or stored.</p>
        </form>}
      </div>
    </div>, document.body,
  )
}
