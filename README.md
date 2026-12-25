# Raj Saini — Pocket Portfolio

A minimal, card-stacked React (JSX) + Tailwind CSS v4 portfolio website for **Raj Saini**, adapted from the [Pocket Portfolio](https://kedhar-components.pages.dev/#pocket-portfolio) design by Kedhareswer Naidu (MIT License).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview production build
```

## Features

- **Exact Pocket Portfolio layout** — soft grey canvas (`#e7e7e7`), white `22px` rounded cards, sticky pill navigation (`Info`, `Work`, `Contact`) with `⊕ / ⊖` fold toggles, and `#f65ee3` accent color.
- **Responsive two-column split** — single-column phone stack below `880px`, sticky left column (nav + info + marquee) and right column (projects + contact) on desktop.
- **Interactive Info card** — drawn greyscale portrait with pointer-tracking eyes and hover glint (easily replaced with a real photo), **EN / HI** language switcher that re-types the bio word by word, light/dark theme toggle, live IST (`Asia/Kolkata`) clock (click for 12/24h format).
- **Skills, Experience, Education, Achievements & Certifications** — filterable skills chips, expandable experience rows, and compact accordion sections for education, achievements (Google Cloud Arcade 2025 & GSSoC), and all 9 certifications.
- **Marquee strip** — continuous scrolling wordmarks that pause on hover and spotlight in the accent color.
- **5 Featured Projects with bespoke SVG covers** — BhoomiShield AI, Vijay Shree Complex & Resort, Resort Staff Management ERP, Employee Management System, and Cyberfiction Website Clone. Click any project to expand in place (Escape closes it) with role, category/client, key features, Vijay Shree Resort pricing packages (`₹11,000` / `₹11,000` / `₹31,000`), and tech tags.
- **Contact card** — live pulsing availability dot, GitHub / LinkedIn / Devfolio links, click-to-copy toast, and a frontend-only message draft form.

## Add your missing assets

Edit [src/data/raj.js](src/data/raj.js):

- `email` — enables copy-email toast, Email link row, and `mailto:` prefill on the contact form.
- `phone` — adds a clickable Phone row in the Contact card.
- `portrait` — path to your profile photo in `public/` (e.g. `"/profile.jpg"`), rendered in matching greyscale.
- `resumeUrl` — path or URL to your updated resume PDF (e.g. `"/Raj_Saini_Resume.pdf"`).
- `projects[].liveUrl`, `projects[].repoUrl`, `projects[].image` — add live deployment links, GitHub repos, and screenshots for each project.
- `certifications[].url` — add verification links if desired.

## Deploy to Vercel

Push this repository to GitHub and import it on Vercel — Vite builds `dist/` automatically with zero extra configuration.
