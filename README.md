# Portfolio

Personal portfolio of Helen, Team Lead & Frontend Engineer: about me, projects and contacts.

**Live site:** [lenayork.github.io/portfolio](https://lenayork.github.io/portfolio)

<!-- ![Portfolio screenshot](./docs/screenshot.png) -->

## Features

- Light and dark theme
- Responsive layout, from phone to desktop
- Project cards driven by a typed data file (`src/data/projects.ts`), so adding a project means adding one object
- Subtle animations that switch off for users who prefer reduced motion

## Built with

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool and dev server |
| SCSS | Styling with variables and mixins |
| Framer Motion | Animations |
| Lucide React | Icons |

## Run locally

```bash
npm install
npm run dev
```

Production build: `npm run build`. The site is deployed on GitHub Pages, so `base` in `vite.config.ts` must match the repository name.