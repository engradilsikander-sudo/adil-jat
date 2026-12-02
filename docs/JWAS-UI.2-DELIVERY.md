# JWAS UI.2 — Chairman Message & Homepage Leadership Redesign

Baseline archive label: 1999cc9. The archive is a working-tree snapshot, not a Git history proof.

- Desktop: leadership panel at inline-start (left in English, right in Urdu/Sindhi), welcome and membership at inline-end, then four existing program links.
- Tablet/mobile: membership first to keep account access easy; complete leadership message follows. No text is truncated.
- Original user-supplied RGBA WebP is preserved byte-for-byte; the portrait frame renders a soft sage gradient using CSS. No AI regeneration or facial alteration. Existing cutout edges remain as supplied.
- English message retained verbatim, including all six paragraphs, greeting and motto. Urdu and Sindhi translations and localized name spellings require organization review before publication.
- Static content only. No CMS, database, authentication, fee, storage, PWA, root route or dependency changes.

## Local validation

Run from the project root, with the existing supported Node/npm version and installed lockfile dependencies. Do not use a production URL or production credentials for browser tests.

```bash
npm run check
npm run test
npm run build
unset E2E_BASE_URL R1_LOCAL_INTEGRATION E2E_ALLOW_MUTATIONS
npm run test:e2e -- e2e/home-leadership.spec.ts e2e/public.spec.ts e2e/branding.spec.ts e2e/release-mobile.spec.ts
```

The new E2E suite checks full text, translation switching, RTL mirroring, portrait load, gradient, overflow, membership/program links, mobile/tablet order and public account routes. Manual review at desktop and mobile widths is still required (including the PWA prompt and portrait edges). Do not deploy before passing validation and reviewing translations.

## UI.2-r1 — Compact Homepage & Leadership UX Refinement

This correction supersedes UI.2's always-expanded message. On all devices the greeting and complete first paragraph remain visible, with a localized disclosure control. The remaining five paragraphs and closing motto expand below the preview at full card width. Both collapse controls work by keyboard; the bottom control returns focus to the first control. A fresh mount starts collapsed; language switching keeps the current expansion state. No message wording or portrait pixels changed.

Desktop (1024px and above): compact welcome typography, remove the redundant welcome description only at this breakpoint, move About/Contact below the membership card, tighten account spacing and preserve the full payment notice. The two membership actions are targeted to fit the initial viewport at 1024×768, 1280×720, 1440×900 and 1920×1080 in all languages. Smaller/shorter viewport heights and installation overlays may require scrolling. Mobile/tablet: retain UI.2's existing membership-first order, welcome content, link placement, centered mobile portrait and side-by-side tablet profile. Only message disclosure changes there.

Run the focused translation and component tests, the full unit suite using the previously accepted worker/timeout overrides, then production build and local browser regression. Browser checks include collapsed/expanded content, focus, reload, language, geometry and desktop CTA viewport visibility. Manual screenshot and translation approval remain required. No database, PWA, fee, root, dependency or authentication changes.
