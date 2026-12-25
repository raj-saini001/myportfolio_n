# Raj Saini — Pocket Portfolio

A minimal, responsive, card-stacked personal portfolio website built with **React (JSX)**, **Vite**, and **Tailwind CSS v4**, adapted from the [Pocket Portfolio](https://kedhar-components.pages.dev/#pocket-portfolio) design by Kedhareswer Naidu (MIT License).

---

## Live Links

- **Portfolio:** https://raj-saini-devfolio.vercel.app/
- **GitHub:** https://github.com/raj-saini001
- **LinkedIn:** https://www.linkedin.com/in/raj-saini-166236326/
- **Email:** rajsaini9727@gmail.com

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Library | React 18 (`.jsx`) |
| Styling | Tailwind CSS v4 + scoped custom CSS tokens |
| Build Tool | Vite 6 |
| Typography | Inter + Noto Sans Devanagari (Google Fonts) |
| Graphics | Inline custom SVG icons, marquee marks & project covers |
| Hosting | Vercel (static frontend) |

Zero heavy UI libraries or backend servers required — 100% frontend-only and fast to load.

---

## Features

- **Card-Stacked Pocket Layout**
  - Soft grey canvas (`#e7e7e7`), white `22px` rounded cards, subtle borders, and `#f65ee3` accent color.
  - Responsive container-query layout: single-column mobile stack below `880px`, sticky two-column split (`Info + Marquee` left, `Work + Contact` right) on desktop.
- **Sticky Pill Navigation**
  - `Info`, `Work`, and `Contact` pills with smooth `⊕ / ⊖` fold animations.
  - Rotating logo mark button to scroll back to the top.
- **Interactive Info Card**
  - Portrait display (`public/profile.jpg`) with automatic SVG fallback (`DrawnPortrait` with pointer-tracking eyes and glasses glint).
  - **EN / HI Language Switcher** — smoothly re-animates the bio word-by-word and translates all UI labels between English and हिंदी.
  - **Light / Dark Theme Toggle** — switches between `#e7e7e7 / #ffffff` light mode and `#0c0c0c / #181818` dark mode.
  - **Live Local Clock** — real-time `Asia/Kolkata` (IST) clock; click to toggle 12/24-hour format.
  - **Resume PDF Button** — quick-access download/view button right under the name and title (and inside the Contact card).
- **Rich Profile Sections**
  - **Skills** — category filter pills (`All`, `Languages`, `Frontend`, `Backend`, `Databases`, `Tools`, `Core`).
  - **Experience** — expandable 3-column timeline rows (Syntexhub, Vijay Shree Resort ×2, Cognify Tech).
  - **Education** — B.Tech CSE (AI) at Mandsaur University (CGPA 7.2), Class 12th PCM (73.6%), Class 10th (80%) + career objective.
  - **Achievements** — Google Cloud Arcade 2025 (Trooper Tier, 40 points) and GirlScript Summer of Code (GSSoC, May 2026).
  - **Certifications** — all 9 certificates (Infosys Dec 2026 ×3, Cisco, Coursera, ThriveUP × MU, Udemy, Infosys 2024 ×2).
- **Infinite Marquee Strip**
  - Smooth horizontal loop of organizations & programs (`Google Cloud`, `Vijay Shree`, `GSSoC`, `Syntexhub`, `Cognify Tech`, `Cisco`, `Infosys`, `Mandsaur Univ`). Pauses on hover and spotlights each mark in the accent color.
- **Featured Projects (Expandable In-Place)**
  - Custom flat editorial SVG covers tailored to each project.
  - Click any card to expand details (`Escape` closes it), including role, client/year, key features, Vijay Shree Resort pricing packages (`₹11,000` / `₹11,000` / `₹31,000`), tech tags, and **View project ↗** button linking directly to GitHub:
    1. **BhoomiShield AI** — AI/ML land record verification & GIS risk platform
    2. **Vijay Shree Complex & Resort** — [`VijayShree_resort`](https://github.com/raj-saini001/VijayShree_resort)
    3. **Resort Staff Management ERP** — [`hotel-management-erp`](https://github.com/raj-saini001/hotel-management-erp)
    4. **Employee Management System** — [`EMS`](https://github.com/raj-saini001/EMS)
    5. **Cyberfiction Website Clone** — [`CYBERFICTION_CLONE`](https://github.com/raj-saini001/CYBERFICTION_CLONE)
- **Contact Card**
  - Pulsing green availability status dot.
  - Email, Phone, GitHub, LinkedIn, and Devfolio links with hairline dividers and gliding hover arrows.
  - Click-to-copy email address with animated toast feedback.
  - Frontend-only enquiry form that pre-fills `mailto:` with the visitor's message.
- **Accessibility & Motion**
  - `inert` management on collapsed folds, keyboard-friendly focus outlines, `Escape` to collapse projects, and full `prefers-reduced-motion` support.

---

## Project Structure

```text
.
├── public/
│   ├── profile.jpg               # Profile portrait shown in Info card
│   └── Raj_Saini_Resume.pdf      # Resume PDF linked by Resume buttons
├── src/
│   ├── components/
│   │   └── ui/
│   │       ├── artwork.jsx       # Icons, marquee marks, fallback portrait & SVG project covers
│   │       └── pocket-portfolio.jsx  # Main Pocket Portfolio layout, styles & interactions
│   ├── data/
│   │   └── raj.js                # Single source of truth for all portfolio content
│   ├── App.jsx                   # Root component & accent color configuration
│   ├── index.css                 # Tailwind v4 setup & base theme styles
│   └── main.jsx                  # React entry point
├── .gitignore                    # Blocks node_modules, build output, secrets, logs & IDE files
├── index.html                    # HTML shell, SEO meta tags & Google Fonts
├── jsconfig.json                 # Path alias (@/* -> ./src/*)
├── LICENSE                       # MIT License & template attribution
├── package.json                  # Scripts & dependencies
├── README.md                     # Project documentation
└── vite.config.js                # Vite + Tailwind v4 + React plugin config
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 18`
- **npm** `>= 9`

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Build

```bash
# Create optimized production bundle in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Customization

All personal content lives in [src/data/raj.js](src/data/raj.js):

- **Personal Info & Links:** `name`, `title`, `handle`, `location`, `timeZone`, `email`, `phone`, `githubUrl`, `linkedInUrl`, `portfolioUrl`.
- **Portrait & Resume:** Replace `public/profile.jpg` or `public/Raj_Saini_Resume.pdf` (or update `portrait` / `resumeUrl` paths in `src/data/raj.js`).
- **Accent Color:** Change the `accent` prop in [src/App.jsx](src/App.jsx) (default: `"#f65ee3"`).
- **Initial Visible Projects:** Adjust `collapsedProjects` in [src/App.jsx](src/App.jsx) (default: `3`).
- **Project Links & Screenshots:** Update `repoUrl`, `liveUrl`, or add `image` inside any item of `RAJ_DATA.projects`.
- **BhoomiShield AI Repo:** Currently points to the GitHub repositories tab — replace it with the exact repository URL when public.

---

## Deployment (Vercel)

1. Push the repository to GitHub (make sure `.gitignore` keeps `node_modules/`, `dist/`, `.env*`, and local files excluded).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import this repository.
3. Vercel auto-detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

---

## Privacy & Git Hygiene

- `.gitignore` excludes `node_modules/`, `dist/`, `.env` / `.env.*`, certificates/keys (`*.pem`, `*.key`, `*.crt`), `secrets/`, logs, temporary files, editor/OS metadata, and hosting caches (`.vercel/`, `.netlify/`).
- No API keys, tokens, passwords, or backend secrets exist in this codebase — it is strictly static frontend code.
- **Note on public contact assets:** `email`, `phone`, `public/profile.jpg`, and `public/Raj_Saini_Resume.pdf` are intentionally visible on a public portfolio. If you ever prefer not to store your PDF or photo inside the GitHub repo, uncomment the last two lines in `.gitignore` and host them externally.

---

## License & Attribution

Released under the [MIT License](LICENSE).

- **Owner:** Raj Saini ([@raj-saini001](https://github.com/raj-saini001))
- **Design Inspiration:** Pocket Portfolio template by Kedhareswer Naidu (MIT License)
