# Rantau UK: restored design, whole-site refinement

The luxury master-prompt experiment has been undone in this active checkout. It is saved on `design/luxonn-rantau` if wanted later. The current branch is `design/rantau-all-pages`, based on the approved pre-luxury mockup at 1db02f4.

The homepage retains its navy copy panel, Malaysian skyline, woven seam, community introduction and festival ticket. All seven inner pages now follow the same visual identity, with layouts chosen for their content:

- About: introduction, story, chapter directory and shared facts.
- History: a readable chronological ledger with prominent years.
- Vision & Mission: two statements, commitments and a values band.
- Committee: profiles with hometowns, UK bases, biographies and native expandable quotes.
- Festival: date, hours, venue, countdown, event description, past figures and highlights; keyboard-operated programme tabs and the existing illustrated fictional venue.
- Tickets: comparable passes, selected-ticket mock reservations and actionable early-bird entry.
- Get Involved: working mock forms for membership, volunteering, association affiliation, partnerships and stall applications, plus the existing community stories.

The frontend-design skill was read and applied. The content data in `content.json` and `src/data/content.ts` remains unchanged. The work changes hierarchy, layout and interaction, without inventing new organisational facts. Content renders immediately; the luxury video, GSAP, Lenis and black/gold theme are absent from this branch.

Dialogs now contain keyboard focus, support Escape, prevent background scrolling and return focus to the opener. Submitted entries are not transmitted or stored. Page-to-page navigation is available below the content.

## Preview

Run `npm ci` and `npm run dev -- --host 127.0.0.1 --port 5173`, then open http://127.0.0.1:5173/web2026/ .

## Validation

Production build and lint; all seven routes at 1440px, 390px and 320px; light and dark themes; no horizontal overflow; committee quote expansion; keyboard programme changes; ticket demo submission; dialog focus trap, status focus, Escape and return focus. The shared content files were compared with the original master branch.

No changes have been pushed or deployed to GitHub.
