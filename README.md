# Rantau UK — WEB '26 Hackathon Submission

Static frontend website for **Rantau UK** (Malaysian Diaspora Network UK) — a *fictional* organisation created for the WEB '26 virtual hackathon.

## Project structure

```
web2026/
├── index.html          # Main page (all sections)
├── assets/
│   ├── css/            # Stylesheets
│   ├── js/             # Scripts
│   └── images/         # Logo, hero art, gallery images
├── content.json        # Provided hackathon content (source of truth)
├── image*.jpg          # Hackathon briefing slides (not part of the site)
└── README.md
```

## Requirements checklist

- [ ] Required sections: About, History, Vision & Mission, Committee, Flagship event (Festival Rantau 2027)
- [ ] Visible "Demo content — fictional organisation" label
- [ ] Social links use `#` only
- [ ] No real map embed (fictional venue — illustration/placeholder only)
- [ ] Custom Rantau UK logo (no real BPN UK branding / Jata Negara)
- [ ] Fully responsive (desktop + mobile)
- [ ] Frontend only — no backend; buttons scroll to sections / mock forms
- [ ] Deployed live and submitted via form before **14 Dec, 11:59 PM UK**

## Development

Plain HTML/CSS/JS — open `index.html` in a browser, or serve locally:

```bash
python -m http.server 8000
# or
npx serve .
```

## Deployment

GitHub Pages: repo Settings → Pages → deploy from `main` branch root.
