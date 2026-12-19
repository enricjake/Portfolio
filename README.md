# Portfolio Website

Personal portfolio of Enric Esguerra — Systems Administrator (Edmonton, AB; open to Alberta & BC). IT operations, endpoints, ITAM, ticketing, and automation, plus personal projects.

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://enricjake.github.io/Portfolio)

## Project Structure

```
├── index.html          # Main HTML document
├── style.css           # Entry point (imports CSS modules)
├── script.js           # Vanilla JS — animations, interactions, project rendering
├── projects.json       # Project data (title, description, link, tech stack, image)
├── css/
│   ├── variables.css   # Design tokens (colors, spacing, radii, easing)
│   ├── reset.css       # Base styles, skip link, animated background
│   ├── layout.css      # Header, nav, section structure, typography
│   ├── components.css  # All UI components (hero, cards, forms, modal, etc.)
│   ├── animations.css  # Scroll reveal + section crossfade keyframes
│   └── responsive.css  # Breakpoints, reduced-motion, print styles
└── assets/             # Images, resume PDF
```

## Local Development

Serve the directory with any static server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then open `http://localhost:3000` (or the port shown).

> **Note:** `projects.json` is fetched via `fetch()`, so a local server is required — opening `index.html` directly via `file://` will block the request due to CORS.

## Deployment

Push to the `main` branch of `enricjake/Portfolio` — GitHub Pages serves from root automatically.

## Customization

- **Projects:** Edit `projects.json` — no code changes needed.
- **Colors/spacing:** Edit `css/variables.css`.
- **Add a section:** Add HTML to `index.html`, styles to `css/components.css`, any JS hooks to `script.js`.

## Author

**Enric Esguerra**
- [Website](https://enricjake.github.io/Portfolio)
- [Twitter/X](https://x.com/enricjake)
- [LinkedIn](https://www.linkedin.com/in/enricesguerra)