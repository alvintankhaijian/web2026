# Rantau UK — WEB '26 Hackathon Submission

Static frontend website for **Rantau UK** (Malaysian Diaspora Network UK) — a *fictional* organisation created for the WEB '26 virtual hackathon.

**Live URL:** https://alvintankhaijian.github.io/web2026/

## Tech stack

Vite · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion (not currently used — native IntersectionObserver animations) · Lucide icons · GitHub Pages

## Project structure

```
web2026/
├── index.html
├── content.json               # Official hackathon content (source of truth)
├── public/
│   ├── favicon.svg            # Custom wau-kite favicon
│   └── images/                # branding / history / committee / festival
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar, Footer
│   │   └── ui/                # WauLogo, Reveal, StatCounter, SectionHeading, MockFormModal
│   ├── data/content.ts        # Typed access to content.json
│   ├── sections/              # Hero, About, History, VisionMission, Committee,
│   │                          # Festival, Programme, Venue, Tickets, GetInvolved, JoinSection
│   ├── App.tsx
│   └── index.css              # Tailwind theme + songket patterns + animations
└── .github/workflows/deploy.yml
```

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Requirements checklist

- [x] Required sections: About, History, Vision & Mission, Committee, Flagship event (Festival Rantau 2027)
- [x] Visible "Demo content — fictional organisation" label (hero badge + footer)
- [x] Social links use `#` only, handles displayed as text
- [x] No real map embed — illustrated fictional venue map
- [x] Custom Rantau UK wau-kite logo (no real BPN UK branding / Jata Negara)
- [x] Fully responsive (mobile-first Tailwind breakpoints)
- [x] Frontend only — mock forms with success states, nothing stored
- [x] UK timezone (Europe/London) for all event dates/times
- [ ] Deploy via GitHub Pages (workflow included — enable Pages in repo settings: **Settings → Pages → Source: GitHub Actions**)

## Submission reminder

- Deadline: **14 Dec, 11:59 PM UK time** (last commit is checked)
- Both team members follow @bpn.uke, @ames.officials, @swarif.ai on Instagram
- Submit via the official Google Form
