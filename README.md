# Tebera

Landing page for Tebera hotel reservations, built with Astro, TypeScript and Tailwind CSS.

## Requirements

- Node (version in `.nvmrc`)
- Bun

## Getting started

```sh
bun install
cp .env.example .env
bun run dev
```

Open http://localhost:4321.

## Scripts

| Command           | What it does                    |
| ----------------- | ------------------------------- |
| `bun run dev`     | Start the dev server            |
| `bun run build`   | Type check and build to `dist/` |
| `bun run preview` | Preview the production build    |
| `bun run check`   | Type check with `astro check`   |
| `bun run lint`    | Lint with ESLint                |
| `bun run format`  | Format with Prettier            |

## Project structure

```
src/
  assets/images/        images processed by Astro
  components/
    sections/           landing page sections (hero, rooms, ...)
    ui/                 small reusable pieces
    Seo.astro           meta tags
  config/site.ts        site name, description, url
  layouts/BaseLayout.astro
  pages/                routes (index, 404, robots.txt)
  styles/global.css     Tailwind and theme tokens
```
