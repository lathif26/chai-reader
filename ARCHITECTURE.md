# Chai Reader architecture

## Runtime boundaries

- `app/page.tsx` is the interactive browse experience. It owns transient search,
  carousel, mobile-menu, and hash-navigation state.
- `app/book/[source]/page.tsx` and `app/author/[slug]/page.tsx` are server-rendered
  route components. They resolve URL parameters from the shared domain layer and
  render stable, refresh-safe detail pages.
- Small interactive controls such as favorites are isolated client components.
  This avoids turning complete detail routes into client-rendered bundles.

## Domain layer

- `lib/catalog.ts` is the canonical source for book metadata, shelf composition,
  cover resolution, and recommendations.
- `lib/authors.ts` is the canonical source for author profiles, author shelves,
  and author-to-book relationships.
- `lib/navigation.ts` defines the shared information architecture used by browse
  and detail navigation.

The domain layer contains no React or browser dependencies. It can later be
replaced by API/repository implementations without rewriting presentation code.

## Presentation layer

- `components/icons.tsx` owns the icon vocabulary.
- `components/favorite-button.tsx` owns accessible favorite-toggle behavior.
- `components/detail-shell.tsx` owns the shared detail-page chrome and navigation.
- Route-local components compose these primitives for browse, book, and author
  views.

## Data flow

1. A route or shelf receives stable IDs from the URL or a domain definition.
2. It resolves those IDs through `getBook` or `getAuthor`.
3. Shared asset resolvers produce local image paths.
4. Server routes render domain data directly; client controls hydrate only where
   interaction is required.
5. Links carry stable IDs/slugs between browse, book, and author routes, so direct
   navigation and refresh do not depend on client memory.

## Extension points

- Replace `BOOKS` and `AUTHORS` with repository calls while retaining their
  exported domain types and selectors.
- Add persistent favorites behind `FavoriteButton` without changing route markup.
- Split `globals.css` into route/component CSS modules when visual behavior is
  covered by screenshot regression tests.
- Add schema validation at the repository boundary before introducing remote data.
