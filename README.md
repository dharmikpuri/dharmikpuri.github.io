# Dharmik Puri Goswami — Portfolio

Personal portfolio built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, **Framer Motion** and **Lenis**. Exported as a static site and hosted on GitHub Pages at https://dharmikpuri.github.io.

## Getting started

```sh
npm install
cp .env.example .env   # add EmailJS keys for the contact form
npm run dev            # http://localhost:3000
```

## Scripts

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `npm run dev`    | Start the dev server                                     |
| `npm run build`  | Static export to `out/`                                  |
| `npm start`      | Serve the `out/` folder locally                          |
| `npm run lint`   | ESLint (Next.js core-web-vitals + TypeScript rules)      |
| `npm run deploy` | Build and publish `out/` to the `gh-pages` branch        |

## Where things live

- `src/data/portfolio.ts` — **all content** (profile, experience, skills, projects). Edit this to update the site.
- `src/app/` — root layout, metadata, global styles / design tokens (`globals.css`).
- `src/components/sections/` — page sections (Hero, Experience, Projects, Stack, About, Contact).
- `src/components/SystemDiagram.tsx` — animated architecture sketches for the professional work.
- `src/components/IsoStack.tsx` — the isometric SVG stack used as the skills selector.
- `src/components/motion/` — reusable animation primitives (reveal, split-text headline).
- `public/images/` — optimised WebP images; `public/resume/` — the downloadable resume.
