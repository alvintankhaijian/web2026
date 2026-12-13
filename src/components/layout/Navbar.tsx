import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { WauLogo } from '../ui/WauLogo'
import { ThemeToggle } from '../ui/ThemeToggle'

const NAV_LINKS = [
  { label: 'About', href: '#/about' },
  { label: 'History', href: '#/history' },
  { label: 'Vision & Mission', href: '#/vision-mission' },
  { label: 'Committee', href: '#/committee' },
  { label: 'Festival', href: '#/festival' },
  { label: 'Tickets', href: '#/tickets' },
  { label: 'Get Involved', href: '#/get-involved' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) => href === `#${pathname}`

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-navy/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main navigation">
        <a href="#/" onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }} className="flex items-center gap-2.5">
          <WauLogo className="h-9 w-9" />
          <span className="font-display text-lg font-extrabold tracking-tight text-off-white">
            Rantau <span className="text-gold">UK</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  active
                    ? 'bg-gold/15 font-bold text-gold'
                    : 'text-mist hover:bg-white/10 hover:text-off-white'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                )}
              </a>
            )
          })}
          <ThemeToggle />
          <a
            href="#/tickets"
            className="ml-1 rounded-full bg-gold px-5 py-2 text-sm font-bold text-navy transition hover:bg-gold-soft"
          >
            Get tickets
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            className="rounded-lg p-2 text-off-white"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy/95 backdrop-blur-md lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition ${
                    active
                      ? 'bg-gold/15 font-bold text-gold'
                      : 'text-mist hover:bg-white/10 hover:text-off-white'
                  }`}
                >
                  {link.label}
                  {active && <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />}
                </a>
              )
            })}
            <a
              href="#/tickets"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-navy"
            >
              Get tickets
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
