# AZALEA — Corporate Website Concept

> **Independent website design concept. Not an official AZALEA website.**
> This project is not affiliated with, sponsored by or endorsed by AZALEA. It was prepared as a design proposal only.

**Author:** Fadel Abou Hamdan

## Overview

This repository contains a frontend-only corporate website concept for AZALEA, a home and lifestyle retailer in Lebanon. It is a design and content proposal that demonstrates layout, navigation, bilingual content and responsive behaviour.

The concept includes 15 pages, among them:

- Home, About, Our Story, Vision, Mission & Values
- Showrooms, Collections (with collection detail pages), Brands, Services
- Business (corporate and bulk enquiries), Careers (with role detail pages), News & Events
- Contact, Privacy and a custom 404 page

Key features:

- **English and Arabic** with full right-to-left (RTL) layout. Every piece of copy exists in both languages.
- **Demonstration forms only.** Contact, business and job application forms are not connected to a server. Nothing entered is sent or stored.
- **Clearly labelled sample content.** Statistics, partnerships, dates and openings that are not confirmed are shown as proposed or illustrative, or are omitted.

## Tech stack

- React 19 with TypeScript (strict mode)
- Vite 8
- Tailwind CSS v4 (design tokens in `src/styles/index.css`)
- React Router 7
- Motion (`motion/react`) for subtle, reduced-motion-aware animation
- Lucide icons
- Self-hosted Fontsource fonts (Instrument Serif, Manrope, IBM Plex Sans Arabic, Amiri)
- Sharp for the image pipeline, and Playwright for end-to-end tests

## Getting started

Requirements: Node.js 22 or later, and npm.

```bash
npm install
npm run dev        # runs the image pipeline, then starts the Vite dev server
npm run build      # image pipeline, type check, production build, static route entries
npm run preview    # serves the production build at http://localhost:4173/azalea-corporate-concept/
npm run test:e2e   # Playwright end-to-end tests
npm run lint       # oxlint
```

## Project structure

```
src/
  content/        All copy and data, bilingual. One file per page or domain.
  lib/            i18n, page metadata helper, asset paths, motion presets, utilities
  components/
    ui/           Shared UI: images, buttons, reveal animations, page hero, status labels
    forms/        Demonstration form components
    layout/       Header, mobile menu, footer, layout shell
    home/         Homepage sections
    careers/      Careers page sections
  pages/          One component per route (lazy-loaded except the homepage)
  services/       Integration seams for a future backend (inquiries, careers)
  styles/         Global styles and design tokens
public/
  images/         Photography masters (see IMAGE-ASSETS.md)
  robots.txt      Crawler directives
scripts/          Build helpers (image pipeline)
.github/workflows/ GitHub Pages deployment
```

## Content and localization

Each content file exports one bilingual object. The Arabic version is typed against the English one, so both languages always have the same shape:

```ts
const en = { title: '…', items: [{ … }] }
const ar: typeof en = { title: '…', items: [{ … }] }   // TypeScript enforces the same structure
export const about: Bilingual<typeof en> = { en, ar }
```

Pages read their copy with the `useContent` hook, which returns the strings for the current language. Layout uses logical CSS properties (`ms-`, `me-`, `start-`, `end-`, `text-start`), so the same markup works in both directions.

## Images

- Photography is currently temporary, licensed stock (Unsplash License). It is credited in [`docs/image-credits.json`](docs/image-credits.json). All of it will be replaced before launch.
- The image brief for final photography (filenames, sizes, crops, composition and alt text) is in [`IMAGE-ASSETS.md`](IMAGE-ASSETS.md).
- Images are produced in responsive sizes by `npm run images`, which also writes the intrinsic dimensions and blurred previews used by the `Img` component.
- Showrooms and people are labelled "Illustrative" on the site until real photography is supplied.

## Deployment (GitHub Pages)

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages on each push to `main`. It can also be run manually.

- **Base path:** the build sets `VITE_BASE=/azalea-corporate-concept/`, so the site is served from `https://<user>.github.io/azalea-corporate-concept/`. For a root domain, build with `VITE_BASE=/`.
- **Direct links and refreshes:** GitHub Pages has no rewrite rules, so the build writes an `index.html` entry for every known route, plus a `404.html` fallback that boots the app. Each route therefore loads correctly when opened directly.
- **Jekyll:** an empty `.nojekyll` file is written so that GitHub Pages serves the files as they are.
- **Enable Pages:** in the repository, open Settings → Pages and set Source to **GitHub Actions**.

## Search engine indexing

The concept is intentionally hidden from search engines until AZALEA approves it:

- `index.html` contains `<meta name="robots" content="noindex, nofollow, noarchive" />`.
- `public/robots.txt` disallows crawling.

To switch indexing on after approval, replace the contents of `public/robots.txt` with `Allow: /`, and remove the robots meta tag from `index.html`.

## Backend integration points

The frontend is designed so that a real backend can be connected without changing the pages:

- **`src/services/inquiries.ts`**: form submissions. In this build, `submitInquiry` resolves with `{ mode: 'demo' }` and nothing leaves the browser. A real endpoint replaces this function.
- **`src/services/careers.ts`**: job listings. It reads the local demonstration content asynchronously, so it can later call an applicant tracking system or a CMS.

## Accessibility and performance

- Semantic landmarks, one `h1` per page, labelled sections, and visible keyboard focus.
- External links open in a new tab with `rel="noopener noreferrer"` and a screen-reader notice.
- Animation respects the user's reduced-motion setting.
- Images have intrinsic dimensions to prevent layout shift, responsive variants, and blurred placeholders. Only the main hero image is loaded with priority.
- Fonts are self-hosted, so the site makes no third-party font requests.

## Photography credits

The temporary photographs are from Unsplash, under the Unsplash License. Each photographer and photo page is listed in [`docs/image-credits.json`](docs/image-credits.json). These images are placeholders only and will be replaced with final photography before any launch.

## Trademarks

The name AZALEA, the slogan "The Home that Loves you Back" / "البيت لبِحبَّك", and the names of all brands and businesses mentioned on the site (including NEW Home) belong to their respective owners. Brand names appear as plain text only; no logos are used. Their use here does not imply endorsement, partnership or any commercial relationship.
