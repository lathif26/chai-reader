# Chai Reader — Frontend Assessment

A production-oriented implementation of the Ailaysa Technologies July 2026
frontend assessment. The application recreates the supplied Chai Reader designs
as a responsive book-discovery experience with browse, book-detail, and
author-detail flows.

Design source:
[FE Assessment July 2026](https://www.figma.com/design/3I6D3lDCgBdySbMTmoNRD1/FE-Assessment-July-2026?node-id=295-1043)

## Technology

- Next.js 14 App Router
- React 18
- Strict TypeScript
- Plain CSS with shared design tokens and responsive breakpoints
- Local, repository-owned image assets

No runtime UI, state-management, animation, or carousel dependency is required.
This keeps the client bundle small and avoids unnecessary native-wrapper
compatibility risks.

## Requirements

- Node.js 18.17 or newer
- npm 9 or newer

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev        # Local development server
npm run typecheck  # Strict TypeScript validation
npm run build      # Optimized production build
npm run start      # Run the production build
npm run check      # Typecheck followed by production build
```

Do not run `next dev` and `next build` concurrently in the same working tree.
Both commands write to `.next`, which can create stale development chunks.

## Implemented flows

- Responsive browse screen
- Search by book title or author
- Shelf navigation and smooth horizontal scrolling
- Keyboard-operable recommendation carousel
- Favorite toggles with accessible pressed state
- Dynamic book-detail pages
- Dynamic author-detail pages
- Book-to-author and author-to-book navigation
- Desktop, tablet, and mobile navigation modes
- Loading, empty, error, and not-found states
- Reduced-motion support
- Visible keyboard focus treatment

Example routes:

- `/`
- `/book/59`
- `/author/jk-rowling`

## Architecture

```text
app/
  page.tsx                 Browse route and browse interactions
  book/[source]/page.tsx   Book detail composition
  author/[slug]/page.tsx   Author detail composition
  loading.tsx              Route loading feedback
  error.tsx                Recoverable route error boundary
  not-found.tsx            Invalid route feedback
components/
  detail-shell.tsx         Shared detail-page navigation/chrome
  favorite-button.tsx      Isolated client interaction
  icons.tsx                Shared icon vocabulary
lib/
  catalog.ts               Canonical books, shelves, covers, recommendations
  authors.ts               Canonical author profiles and relationships
  navigation.ts            Shared information architecture
public/assets/              All application imagery
```

Book and author pages are server components. Only controls that require browser
state, such as favorite buttons, hydrate on the client. Route parameters resolve
through a single domain registry, so links remain refresh-safe and can later be
backed by an API without changing presentation components.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the complete data flow and extension
points.

## Responsive behavior

- Desktop: persistent sidebar and multi-column shelves
- Tablet: compact navigation with horizontally scrollable shelves
- Mobile: off-canvas navigation, touch-friendly controls, snap scrolling, and
  stacked detail layouts
- `viewport-fit=cover` is enabled for future iOS safe-area/native-wrapper use
- Motion is disabled when the operating system requests reduced motion

## Capacitor readiness

Capacitor is intentionally not installed because it is outside the requested
scope. The codebase avoids assumptions that make future packaging difficult:

- No external image hotlinks
- No Node-only APIs in interactive components
- Stable ID/slug-based routes
- Static parameters generated for every current book and author
- Browser state isolated behind client-component boundaries
- Touch-sized controls and responsive layouts
- Viewport metadata suitable for edge-to-edge mobile shells

For a fully offline native package, the next step would be enabling a static
export or introducing a Capacitor-compatible API/cache layer.

## Assets

All application images live under `public/assets`:

- `public/assets/pdf-originals` — source book covers and portraits
- `public/assets/best-sellers` — corrected best-seller covers
- `public/assets/hero` — layered hero artwork

There are no application images outside the asset directory and no runtime image
hotlinks.

## Assumptions

- No backend or API contract was supplied, so catalog and author data are local
  typed registries.
- Login, cart, reading, chat, and genre-filter backend workflows are represented
  as presentation controls because their product behavior was not specified.
- Favorite state is intentionally session-local because persistence and account
  behavior were not defined.
- Tablet and mobile layouts follow the assessment's responsive requirement and
  preserve the desktop design hierarchy where explicit device frames are absent.
- Existing local artwork is treated as the licensed source of truth.

## Accessibility and UX decisions

- Semantic navigation landmarks and headings
- Descriptive image alternative text
- `aria-pressed` and state-aware labels on favorite controls
- Polite search-result announcements
- Keyboard carousel support
- Focus-visible outlines
- Minimum mobile touch targets
- Empty search results, loading feedback, recoverable errors, and 404 feedback
- Reduced-motion fallback

## Trade-offs

- Plain CSS keeps the dependency surface small, but the current global stylesheet
  should eventually be split into route-level CSS modules once screenshot
  regression coverage is available.
- Static local data gives deterministic assessment behavior but does not
  demonstrate remote caching, pagination, or optimistic mutations.
- Native `<img>` elements preserve the supplied artwork exactly and work in a
  future static/native wrapper. A hosted production deployment could adopt
  `next/image` after defining image sizing and CDN policy.
- Favorites are deliberately not persisted because doing so would invent an
  unspecified product rule.

## Improvements with more time

- Add Playwright visual regression tests at desktop, tablet, and mobile widths
- Add component interaction tests with Testing Library
- Add ESLint, Stylelint, and automated accessibility checks in CI
- Add persistent account-backed favorites
- Add API pagination, caching, and skeletons scoped to individual shelves
- Add analytics and performance monitoring
- Add a service worker and offline asset strategy
- Validate a static export and package it with Capacitor for Android and iOS
- Replace placeholder product copy when final editorial content is supplied

## Production verification

Before submission:

```bash
npm ci
npm run check
npm start
```

Then verify `/`, a book route, an author route, keyboard navigation, and responsive
layouts in browser device emulation.
