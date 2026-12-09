import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

interface MockFormModalProps {
  open: boolean
  onClose: () => void
  title: string
  fields: { label: string; type?: 'text' | 'email' | 'textarea' }[]
  submitLabel: string
  successMessage: string
}

/**
 * Frontend-only mock form modal. Nothing is submitted or stored —
 * pressing submit simply shows a success state, per the hackathon rules.
 */
export function MockFormModal({ open, onClose, title, fields, submitLabel, successMessage }: MockFormModalProps) {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) setSubmitted(false)
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-gold/20 bg-navy-800 p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-off-white">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-full p-1.5 text-mist transition hover:bg-navy-700 hover:text-off-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-gold" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-4 text-off-white">{successMessage}</p>
            <p className="mt-2 text-sm text-mist">
              (Example only — no information was collected or stored.)
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-soft"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
          >
            {fields.map((field, idx) => {
              const autoComplete =
                field.type === 'email' ? 'email' : idx === 0 ? 'name' : 'off'
              return (
                <label key={field.label} className="block">
                  <span className="mb-1.5 block text-sm font-medium text-mist">{field.label}</span>
                  {field.type === 'textarea' ? (
                    <textarea
                      required
                      rows={3}
                      className="w-full rounded-lg border border-navy-700 bg-navy px-3 py-2.5 text-off-white placeholder:text-mist/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  ) : (
                    <input
                      type={field.type ?? 'text'}
                      required
                      autoComplete={autoComplete}
                      className="w-full rounded-lg border border-navy-700 bg-navy px-3 py-2.5 text-off-white placeholder:text-mist/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40"
                    />
                  )}
                </label>
              )
            })}
            <button
              type="submit"
              className="w-full rounded-full bg-gold py-3 text-sm font-bold text-navy transition hover:bg-gold-soft"
            >
              {submitLabel}
            </button>
            <p className="text-center text-xs text-mist/70">
              This is an example form — nothing is sent or stored.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
