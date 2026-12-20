# Portfolio Website

Personal portfolio of Enric Esguerra — Systems Administrator (Edmonton, AB; open to Alberta & BC). IT operations, endpoints, ITAM, ticketing, and automation, plus personal projects.

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://enricjake.github.io/Portfolio)

## Project Structure

```
├── index.html          # Semantic one-page markup
├── style.css           # Entry point (imports CSS modules)
├── script.js           # Nav, scrollspy, Edmonton clock, projects, contact form, modal
├── projects.json       # Project data (title, description, link, stack, preview)
├── css/
│   ├── variables.css   # Design tokens (colors, spacing, radii, type, motion)
│   ├── reset.css       # Base styles, focus states, skip link, LED mark
│   ├── layout.css      # Header, nav, sections, footer
│   ├── components.css  # Hero readout, cards, experience log, form, modal
│   ├── animations.css  # Single entrance animation + reduced-motion overrides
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

> **Note:** The page loads `projects.json` with `fetch()`, so you need a local server — opening `index.html` directly via `file://` will block the request.

## Deployment

Push to the `main` branch of `enricjake/Portfolio` — GitHub Pages serves from the repository root automatically. Bump the `?v=` query string on `style.css` and `script.js` in `index.html` when deploying CSS/JS changes so browsers pick up the new files.

## Customization

- **Projects:** Edit `projects.json` — no code changes needed. Each entry needs `title`, `description`, `link`, `technologies`, and `category`. Add either `shot` + `alt` (a preview image in `assets/projects/`) or a `plate` object (`name`, `desc`, `facts`) for a code-built spec plate when no screenshot exists. Set `"featured": true` for the wide card. Image load failures fall back to a spec plate automatically.
- **Colors/type/spacing:** Edit `css/variables.css`.
- **Content:** Edit sections in `index.html`; section styles live in `css/components.css`.
- **Contact form:** Uses Formspree (`action` on `#contactForm` in `index.html`). Validation runs in `script.js`; without JS the form still submits natively.
- **Behavior:** `script.js` handles the mobile menu, header hairline on scroll, scrollspy (`aria-current`), Edmonton clock, project rendering, form validation, and the thank-you modal (focus trap, Escape, scroll lock).

## Conventions

- One accent color (amber `#e9b04a`) against a neutral ink ramp; no gradients, glows, pulsing badges, scroll-driven fades, or tilt effects.
- Motion stays limited to a short hero entrance and small control-state transitions; `prefers-reduced-motion` disables animation and smooth scrolling.
- Content stays visible without JavaScript; the project list and live Edmonton clock rely on it.

## Author

**Enric Esguerra**
- [Website](https://enricjake.github.io/Portfolio)
- [Twitter/X](https://x.com/enricjake)
- [LinkedIn](https://www.linkedin.com/in/enricesguerra)
