# Eliaza Rochelle Gilay — Portfolio Site

A single-page portfolio built with plain HTML, CSS, and JavaScript (no build tools,
no frameworks) — ready to deploy on GitHub Pages.

## Project structure

```
portfolio/
├── index.html          Page content & structure
├── css/
│   └── style.css       Design tokens, layout, components, responsive rules
├── js/
│   └── script.js       Scroll reveals, role rotator, badge wall + filters, nav
├── assets/
│   └── (add eliaza-gilay.jpg here — see assets/README.md)
└── README.md
```

## Adding the photo

Drop a portrait photo into `assets/` named exactly `eliaza-gilay.jpg`. The hero
section will pick it up automatically — no code edits needed. Until then, it
shows an "ERG" monogram placeholder so the layout still looks intentional.

## Run it locally

Just open `index.html` in a browser — no build step needed. For live-reload while
editing, you can optionally serve it:

```bash
cd portfolio
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub, e.g. `rochelle-portfolio`.
2. Push this folder's contents to the repo root:
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/rochelle-portfolio.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. Your site will publish at:
   `https://<your-username>.github.io/rochelle-portfolio/`
   (GitHub shows a live status/link on the same Pages settings screen once it's built.)

If you'd rather publish at `https://<your-username>.github.io/` directly, name the
repository `<your-username>.github.io` instead and push there.

## Customizing

- **Colors, type, spacing** — all defined as CSS variables at the top of
  `css/style.css` under `:root`.
- **Copy** — edit directly in `index.html`; sections are labeled with HTML comments
  (`<!-- ===== HERO ===== -->`, etc.).
- **Certifications** — the badge wall is generated from the `BADGES` array near the
  top of `js/script.js`; add, remove, or recategorize entries there.
- **Rotating hero role text** — edit the `roles` array in `js/script.js`.

## Notes

- No external JS libraries or build step — just Google Fonts loaded via `<link>`.
- Respects `prefers-reduced-motion` (disables scroll reveals, typing effect, etc.).
- Responsive down to ~360px wide screens.
