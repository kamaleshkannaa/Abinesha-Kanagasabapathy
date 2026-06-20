# Abinesha Kanagasabapathy — Portfolio

A single-page React + Tailwind portfolio built from the resume content, with the navigation
styled as a CI/CD pipeline run — a nod to the automation/CI-CD work in the resume itself. Each
nav stage shows passed / active / pending status as you scroll, like a build pipeline.

## Stack

- **Build tool:** Vite (chosen over CRA — CRA is unmaintained; Vite gives a faster dev server and
  smaller bundles out of the box)
- **UI:** React 18 (function components + hooks, no class components)
- **Styling:** Tailwind CSS v3, utility-first, dark mode via the `class` strategy
- **Icons:** lucide-react
- **Routing:** none — single page with anchored sections (`#about`, `#experience`, etc.). A real
  router isn't needed for a one-page resume site; see "Phase 2" if you want individual case-study
  pages later.

## Run instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Production build (outputs to /dist)
npm run build

# 4. Preview the production build locally
npm run preview
```

Requires Node 18+. No environment variables or backend are required for the MVP.

## File structure

```
portfolio/
├── index.html                  # HTML shell, font links, meta tags
├── package.json
├── tailwind.config.js          # design tokens: colors, fonts, animations
├── postcss.config.js
├── vite.config.js
├── public/
│   └── resume/
│       └── Abinesha_Kanagasabapathy_Resume.pdf   # powers the "Download Resume" button
└── src/
    ├── main.jsx                 # React root
    ├── App.jsx                  # page composition + dark mode + scroll-spy wiring
    ├── index.css                 # Tailwind directives, focus rings, reduced-motion handling
    ├── data/
    │   └── resumeData.js         # single source of truth for all copy (edit this to update content)
    ├── hooks/
    │   ├── useDarkMode.js         # persists theme to localStorage
    │   └── useActiveSection.js    # IntersectionObserver-based scroll-spy for the nav
    └── components/
        ├── Navbar.jsx             # pipeline-style nav (signature element)
        ├── ThemeToggle.jsx
        ├── Hero.jsx               # headline + stat strip
        ├── AboutSection.jsx       # summary + core competencies chips
        ├── ExperienceSection.jsx  # groups engagements by employer
        ├── ExperienceCard.jsx     # one engagement, expandable via <details>
        ├── ProjectsSection.jsx    # case-study grid
        ├── ProjectCard.jsx
        ├── SkillsEducationSection.jsx  # certifications, education, achievements
        ├── ContactSection.jsx
        ├── ContactForm.jsx        # client-side validated, not wired to a backend yet
        └── Footer.jsx
```

## Design system

| Token | Value | Use |
|---|---|---|
| `paper` | `#FAFAF8` / `#11151C` dark | page background |
| `ink` | `#14181F` / `#E9ECF1` dark | text |
| `brand-500` | `#1F3A5F` | primary actions, links, headline accent |
| `pass` | `#2E7D5B` | "passed" status, checkmarks, positive metrics |
| `amber` | `#C9821B` | "active" status, highlights |
| `line` | `#DDD9CE` / `#283140` dark | hairline borders |

Typography: **Space Grotesk** for headings (display face), **Inter** for body copy,
**JetBrains Mono** for labels, stats and status tags — the monospace face is a deliberate nod to
the scripting/automation subject matter, used only for small structural labels, never for
paragraphs.

## Data model

`src/data/resumeData.js` is plain JS with JSDoc `@typedef` blocks documenting each shape
(`ExperienceBlock`, `ProjectEngagement`, `SkillGroup`, etc.). Every component imports from this
file — there is no copy hard-coded inside a component. If you migrate to TypeScript later, the
JSDoc typedefs convert almost directly into `interface` declarations.

## Accessibility

- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>` with `aria-labelledby`, `<footer>`
- Skip-to-content link, visible only on keyboard focus
- Visible focus rings on every interactive element (`:focus-visible`)
- Form fields have associated `<label>`, `aria-invalid` and `aria-describedby` error linking
- Experience cards use native `<details>/<summary>` for expand/collapse — keyboard and
  screen-reader support comes for free
- `prefers-reduced-motion` respected globally

## Known gaps to close before this is a finished MVP

1. Add your real LinkedIn URL in `personal.linkedin` (`src/data/resumeData.js`) — currently a
   placeholder `#`.
2. The contact form is front-end only: it validates input and shows a confirmation, but does not
   send an email yet (see Phase 2).
3. Run `npm install` once with network access — it wasn't possible to install or build inside the
   sandbox this was generated in, so double-check `npm run build` locally before deploying.

## Phased plan

**Phase 1 — MVP (this delivery)**
Responsive single-page site, all six resume sections, dark mode, downloadable resume PDF,
client-side-validated contact form, accessible by default.

**Phase 2 — Enhancements**
- Wire the contact form to a real send path (Formspree, Resend, or a small serverless function)
- Add scroll-reveal micro-animations on section entry (respecting reduced-motion)
- Move `resumeData.js` to a lightweight CMS or MDX file so non-developers can edit content
- Add per-case-study detail pages (would introduce React Router at that point)
- Add an OG image + structured data (JSON-LD `Person`) for richer link previews and SEO
- Swap JS for TypeScript using the existing JSDoc typedefs as the starting interfaces
