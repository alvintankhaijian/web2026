> Current version: the pre-luxury design is restored and refined across all pages on `design/rantau-all-pages`. See [WHOLE-SITE-MOCKUP.md](./WHOLE-SITE-MOCKUP.md).

# Rantau UK — separate design mockup

This checkout is the isolated `design/rantau-mock` branch. The original `master` checkout and published GitHub Pages site are unchanged. No remote branch has been pushed.

## Preview

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

Open http://127.0.0.1:5173/web2026/ . The preview runs locally on this computer.

## Design

A Malaysian skyline hero inspired by the image-led structure of Motionsite's Bali Adventure reference, refined with frontend-design into a navy copy panel, portrait skyline, woven colour seam, compact community facts and a festival ticket panel. Warm paper reading surfaces and the floating navigation remain. The homepage introduces the community and festival using the existing shared data.

`content.json` and `src/data/content.ts` are unchanged. All existing routes and page content remain available. The theme has a separate storage key so it does not share the original site's theme setting.

The skyline is a remotely served Unsplash stock image. It illustrates Kuala Lumpur, not an actual Rantau event. The page has a navy fallback if the image cannot load. Before publishing, consider a locally hosted, properly attributed image chosen by the team.

## Validation

- Production TypeScript/Vite build and oxlint.
- Desktop and mobile browser layout review.
- All seven inner routes render without horizontal overflow at 390px.
- Theme switch, mobile menu, community scroll link, and demo join submission checked.
- Shared content file verified unchanged against master.

## Later publication

Review the local mockup first. Once approved, transfer or merge the design branch into the intended repository and publish using the project's normal GitHub Pages workflow. This mockup does not deploy automatically.

Refinement validation: reviewed at 1440px, 390px and 320px; no horizontal overflow. Light/dark themes and community navigation checked.
