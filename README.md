# Raju Kumar Pandey — Portfolio

Premium personal portfolio for a Java Backend & Android Developer.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 + Shadcn UI primitives
- Framer Motion + GSAP + Lenis
- Lucide icons + custom social icons
- Vercel-ready

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Turbopack dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |
| `npm run typecheck` | TypeScript check |

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_GITHUB_URL` → `https://github.com/Pandeyraju07`
- `NEXT_PUBLIC_LINKEDIN_URL` → `https://www.linkedin.com/in/raju-kumar-pandey/`
- `NEXT_PUBLIC_GITHUB_USERNAME` → `Pandeyraju07`

## Deploy on Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com/new)
3. Add the env vars above
4. Deploy — framework preset: **Next.js**

Or with CLI:

```bash
npx vercel
```

## Architecture

```
src/
  app/                 # App Router pages, SEO, sitemap
  components/
    ui/                # Shadcn / primitive UI
    layout/            # Navbar, shell, loader, scroll
    shared/            # Reveal, tilt, magnetic, glass
    providers/         # Lenis smooth scroll
    seo/               # JSON-LD
  features/            # Section modules
  constants/           # Resume-derived content
  config/ hooks/ lib/ types/ utils/
```

## Content source

All profile content is sourced from `public/resume/Raju_Kumar_Pandey_Resume.pdf`
and mirrored in `src/constants/`.
