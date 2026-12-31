# Portfolio Website

Personal portfolio of Enric Esguerra, Systems Administrator (Edmonton, AB; open to Alberta and BC). IT operations, endpoints, ITAM, ticketing, automation, homelab notes, and personal projects.

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://enricjake.github.io/Portfolio)

## Project Structure

```
├── index.html          # Semantic one-page markup (hero, about, experience, skills, homelab, education, projects, contact)
├── style.css           # Entry point (imports CSS modules)
├── script.js           # Nav, scrollspy, Edmonton clock, project rendering, contact form, modal
├── projects.json       # Project data (title, description, link, stack, preview)
├── scripts/check.py    # Stdlib data-layer validation (run locally or via CI)
├── css/
│   ├── variables.css   # Design tokens (paper, ink, accent, type, spacing)
│   ├── reset.css       # Base styles, focus states, skip link
│   ├── layout.css      # Header, nav, sections, footer
│   ├── components.css  # Hero, work record, homelab band, project gallery, form, modal
│   ├── animations.css  # Modal transition and reduced-motion overrides
│   └── responsive.css  # Breakpoints and print styles
└── assets/
    ├── enric.jpg           # Portrait
    ├── portfolio-hero.jpg  # 1200×630 Open Graph image
    ├── resume.pdf          # One-page résumé
    └── projects/           # 1200×750 WebP project previews
```

## Local Development

Serve the directory with any static server:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open the port shown (for example `http://localhost:8000`).

> **Note:** The page loads `projects.json` with `fetch()`, so you need a local server. Opening `index.html` directly via `file://` will block the request.

## Deployment

Push to the `main` branch of `enricjake/Portfolio`. GitHub Pages serves from the repository root automatically. Bump the `?v=` query string on `style.css` and `script.js` in `index.html` when deploying CSS or JS changes so browsers pick up the new files. The `check` workflow (`.github/workflows/check.yml`) runs `scripts/check.py` and `node --check script.js` on every push and pull request; run `python3 scripts/check.py` locally before pushing data changes. The page ships a meta Content-Security-Policy and referrer policy because GitHub Pages can't set response headers.

## Customization

- **Projects:** Edit `projects.json`, no code changes needed. Each entry needs `title`, `description`, `link`, `technologies`, and `category`. Add either `shot` + `alt` (a preview image in `assets/projects/`) or a `plate` object (`name`, `desc`, `facts`) for a code-built spec panel when no screenshot exists. Set `"featured": true` for the wide dark feature card. The script gives the first two remaining cards a 7/5 split and the rest 4-column spans, and image load failures fall back to a spec plate.
- **Colors and type:** Edit `css/variables.css`. The page uses Archivo for display type, Instrument Sans for body text, and IBM Plex Mono for dates and stacks.
- **Content:** Edit sections in `index.html`; section styles live in `css/components.css`.
- **Contact form:** Uses Formspree (`action` on `#contactForm` in `index.html`). Validation runs in `script.js`; without JS the form still submits natively.
- **Behavior:** `script.js` handles the mobile menu, header rule on scroll, scrollspy (`aria-current`), Edmonton clock, project rendering, form validation, and the thank-you modal (focus trap, Escape, scroll lock).
- **Social preview:** `assets/portfolio-hero.jpg` is a 1200×630 card matching the page palette.

## Conventions

- Paper ground (`#f4f1e9`), ink type, and one signal red accent (`#bf3418`). No terminal readout panels, glow effects, pulsing badges, gradients, or card grids.
- One type-led opening (large name, portrait, one paragraph, two actions), followed by eight sections with different forms: reading column, dated work log, three-column skill index, dark full-bleed homelab band, education row, project gallery, and contact form.
- Motion: one hero entrance on load, one-shot scroll reveals per section (project cards included, added after `projects.json` renders), an accent segment that draws under each section heading on reveal, plus hover/focus control-state transitions and the modal. `prefers-reduced-motion` disables animation, reveals, and smooth scrolling; without JavaScript content is fully visible.
- Content stays visible without JavaScript except the project gallery and live Edmonton clock; a `<noscript>` note points to GitHub.

## Author

**Enric Esguerra**
- [Website](https://enricjake.github.io/Portfolio)
- [Twitter/X](https://x.com/enricjake)
- [LinkedIn](https://www.linkedin.com/in/enricesguerra)
