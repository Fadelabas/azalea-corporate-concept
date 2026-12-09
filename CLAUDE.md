# AZALEA — Corporate Website Concept

Independent, unofficial corporate website concept for **AZALEA** (Lebanon), built by **Fadel Abou Hamdan**
as a commercial proposal to AZALEA management. Frontend only. Repository name (future): `azalea-corporate-concept`.

## Non-negotiables

- **Never invent facts.** Statistics, partnerships, awards, dates, branches, job openings, opening hours: only if
  listed in `CONTENT-SOURCES.md` (private). Anything else is labeled with `<StatusLabel status="proposed|demo|illustrative|toConfirm" />` or omitted.
- Verified facts (summary): slogan "The Home that Loves you Back" / "البيت لبِحبَّك"; launched by the owners of NEW Home
  (est. 1970, 50+ years in the Lebanese market); 3 showrooms — Cascada Mall Taanayel (flagship), Baalbeck Highway,
  Jal Al Bahr Sour; furniture (ready-made + customizable), home appliances, outdoor living, carpets & rugs, home décor;
  delivery + installation services; online sales phone +961 70 828 044; store azaleaonline.com.
- **No dealership/partnership claims.** Brand names are text only (no logos) with a trademark disclaimer.
- **Forms never send, store or fake success.** Use `DemoForm` → `services/inquiries.ts` (returns `{mode:'demo'}`).
  No real file uploads.
- Photography is licensed stock: label showrooms/people as `illustrative`.
- Concept notice must stay visible: "Independent website design concept. Not an official AZALEA website."
- `noindex, nofollow` stays until AZALEA approves (index.html + public/robots.txt).
- Do not push, publish or create repositories without the owner's explicit approval. Do not touch other projects.
- `CONTENT-SOURCES.md`, `PROGRESS.md`, `docs/private/`, `qa/` are private and git-ignored.

## Stack

React 19 · TypeScript (strict) · Vite 8 · Tailwind CSS v4 (`@theme` tokens in `src/styles/index.css`) ·
`motion/react` · `lucide-react` · React Router 7 (`react-router`, BrowserRouter with `basename`) · self-hosted Fontsource fonts.

## Commands

```bash
npm run dev        # images pipeline + Vite dev server
npm run build      # images → tsc -b → vite build (base /azalea-corporate-concept/) → route entry HTML + 404.html
npm run preview    # serve dist at http://localhost:4173/azalea-corporate-concept/
npm run images     # regenerate responsive variants + src/content/image-manifest.json
npm run test:e2e   # Playwright suite in tests/
```

## Architecture

```
src/
  content/        All copy + data, bilingual. One file per page/domain. site.ts (facts, nav, footer, showrooms),
                  ui.ts (shared strings), collections.ts, careers.ts, home.ts, <page>.ts …
  lib/            i18n.tsx (LanguageProvider, useI18n, useContent), seo.ts (usePageMeta), paths.ts (asset, SHOP_URL,
                  mapsSearch), motion.ts (EASE, inView), cn.ts
  components/ui/  Img, Button, Reveal/RevealText/Parallax/ImageReveal, Section (Eyebrow, SectionIntro), PageHero,
                  StatusLabel, ShopOnlineBand, Logo, SocialIcon
  components/forms/DemoForm.tsx  DemoForm, TextField, TextArea, SelectField, ConsentField
  components/layout/ Header (mega menus, smart sticky), MobileMenu (dialog), Footer, Layout, HeaderTheme
  components/home/   Homepage sections
  pages/          One default-export component per route (lazy-loaded except Home)
  services/       Integration seams for a future backend/CMS/ATS (inquiries.ts, careers.ts)
```

### Bilingual content pattern (mandatory)

```ts
const en = { title: '…', items: [{ … }] }
const ar: typeof en = { title: '…', items: [{ … }] }   // TS enforces identical shape
export const about: Bilingual<typeof en> = { en, ar }
// in a page:  const c = useContent(about)
```
Arabic must be natural Modern Standard Arabic suited to a Lebanese premium retailer (AZALEA = أزاليا, NEW Home = "نيو هوم").
Never leave English in the Arabic object (brand/product names excepted).

### Layout & styling rules

- Use logical properties only: `ms-/me-/ps-/pe-/start-/end-/text-start/border-s`. Never `ml-/mr-/left-/right-`.
  Direction-dependent icons get `flip-rtl` (or `rtl:-scale-x-100`); gradients `bg-gradient-to-r … rtl:bg-gradient-to-l`.
- Tokens: colors `navy, navy-950, navy-800, blue, blue-deep, blue-soft, gold, gold-deep, gold-soft, paper, mist, sand,
  line, ink, slate, muted`; type `text-display, text-h1, text-h2, text-h3, text-lead`, `.eyebrow`; layout
  `.container-site`, `.section` (vertical rhythm), `var(--spacing-gutter)`.
- Headings use the display serif automatically (h1–h3). Body is Manrope / IBM Plex Sans Arabic.
- Blue and gold are accents. Most surfaces: `bg-paper`, `bg-mist`, white; one dark `bg-navy` block per page at most
  (plus the footer). Gold text only on dark backgrounds; on light use `text-blue-deep` for small accent text.
- Square corners (no rounded cards), hairline borders (`border-line`, `border-navy/15`), generous whitespace.
  No glassmorphism, no neon, no heavy gradients, no generic icon-card grids repeated section after section.
- Every page with a photographic hero uses `<PageHero>` (it switches the header to transparent mode).
- Each page calls `usePageMeta({ title, description })`.
- Images: `<Img name="file-without-ext" alt="…" sizes="…" fill? />`. Only the hero image gets `priority`.
  Available names are listed in IMAGE-ASSETS.md / `src/content/image-manifest.json`.
- Motion: `Reveal`, `RevealText`, `ImageReveal`, `Parallax` — subtle, once, `EASE` from lib/motion. Don't animate everything.
  `MotionConfig reducedMotion="user"` is global.
- Accessibility: semantic landmarks, one h1 per page, labelled sections (`aria-labelledby`), visible focus,
  external links `target=_blank rel="noopener noreferrer"` + sr-only "(opens in a new tab)" (`ui.opensInNewTab`).

## Model / effort policy (owner preference)

Opus: creative direction, architecture, hard debugging, critical reviews, final visual QA.
Sonnet subagents: page/component implementation, responsive work, animations, functional testing.
Haiku subagents: docs, asset inventory, filename checks, repetitive operations. Keep effort low for routine work.
Don't ask the owner for approval on routine implementation decisions.

## Images

Masters live in `public/images/<name>.webp` (delivered by Codex per IMAGE-ASSETS.md; temporary Unsplash-licensed
stand-ins until then — credits in `docs/image-credits.json`). `npm run images` builds `public/images/r/*` variants.
