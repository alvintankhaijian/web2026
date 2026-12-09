import { Camera, Mail, MapPin, Phone } from 'lucide-react'
import { contact, footer } from '../../data/content'
import { WauLogo } from '../ui/WauLogo'

export function Footer() {
  return (
    <footer className="songket-pattern border-t border-white/10 bg-navy">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <WauLogo className="h-10 w-10" />
              <span className="font-display text-xl font-extrabold text-off-white">
                Rantau <span className="text-gold">UK</span>
              </span>
            </div>
            <p className="mt-1 text-sm text-mist">Malaysian Diaspora Network UK</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              Far from home, close at heart. A volunteer-run network connecting Malaysians across Britain since 1998.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-mist">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.festival_email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.helpline}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gold">Follow us</h3>
            {/* Handles displayed as text; all links point to '#' per the brief. */}
            <ul className="mt-4 space-y-3 text-sm text-mist">
              <li>
                <a href="#" className="flex items-center gap-2.5 transition hover:text-gold">
                  <Camera className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  Instagram: {contact.social.instagram}
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2.5 transition hover:text-gold">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.57-4.96v-.34h-3.45v13.09a2.59 2.59 0 1 1-4.36-1.9 2.58 2.58 0 0 1 1.55-.72v-3.5a6.37 6.37 0 0 0-5.11 6.25 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V6.05a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.51-.08Z" />
                  </svg>
                  TikTok: {contact.social.tiktok}
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2.5 transition hover:text-gold">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.6-.1-1.4-.2-2.3-.2-2.3 0-3.9 1.4-3.9 4v2.3H7.8v3h2.4v7h3.3Z" />
                  </svg>
                  Facebook: {contact.social.facebook}
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-2.5 transition hover:text-gold">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="currentColor" aria-hidden="true">
                    <path d="M6.5 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4ZM4.8 20h3.4V10H4.8v10Zm6-10v10h3.4v-5c0-1.4.5-2.3 1.9-2.3 1.3 0 1.7 1 1.7 2.3v5h3.4v-5.6c0-3-1.6-4.4-3.8-4.4-1.8 0-2.7 1-3.2 1.7V10h-3.4Z" />
                  </svg>
                  LinkedIn: {contact.social.linkedin}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs leading-relaxed text-mist/80">
          <p>© 2027 Rantau UK — an example organisation created for the WEB '26 hackathon. Example content only.</p>
          <p className="mt-2 font-semibold text-gold">Rantau UK (example)</p>
        </div>
      </div>
    </footer>
  )
}
