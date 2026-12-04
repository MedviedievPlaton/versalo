# Versalo

Marketing site for Versalo (a fictional product): one-click translation of Shopify stores into 30 languages.

Live: https://medviedievplaton.github.io/versalo/

## Stack

Astro (static output, zero client framework), TypeScript, Vitest, Playwright, GitHub Actions → GitHub Pages.

## Structure

```
src/
  config/      site-wide settings: title, meta, OG
  data/        content: benefits, pricing plans, languages
  types/       shared types
  lib/         pure logic: lead validation, analytics (dataLayer)
  scripts/     browser controllers that wire lib/ to the DOM
  styles/      design tokens and global styles
  components/  UI sections, each with scoped styles
  layouts/     HTML shell and SEO head
  pages/       routes
tests/
  unit/        Vitest: validation and tracking
  e2e/         Playwright at 390px: content, SEO, form, dataLayer, layout
```

Copy and prices live in `src/data`, so they can change without touching components. Validation and tracking are plain functions in `src/lib`, covered by unit tests and kept apart from the DOM code.

## Tracking

A successful signup runs `window.dataLayer.push({event: "generate_lead", plan: "starter"})` exactly once, without a page reload.

## Commands

```
npm ci
npm run dev        # local dev server
npm run build      # type check + static build to dist/
npm run preview    # serve dist/ at http://localhost:4329/versalo/
npm run test:unit
npx playwright install chromium
npm run test:e2e
```

Every push to `main` runs the tests, builds and deploys to GitHub Pages.
