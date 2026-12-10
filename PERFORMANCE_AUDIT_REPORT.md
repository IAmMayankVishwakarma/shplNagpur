# SHPL Performance Audit Report

## Severity summary

| Severity | Area | Finding | Status | Verification |
|---|---|---|---|---|
| Medium | Migrated page banner | CSS/banner implementation replaced with Next.js `Image` fill | Fixed | Build passed |
| Medium | Blog cards | Native image elements are lazy-loaded | Acceptable; could use Next.js `Image` for fixed dimensions | Source reviewed |
| Medium | Migrated HTML galleries | Native lazy-loaded images are used | Build passed | Source/asset audit |
| Low | Client components | Existing navbar, footer, homepage animations and form require client JavaScript | No unnecessary framework introduced | Source review |
| Low | Fonts | Next font loading is used for Inter and Fraunces | Build passed | Source review |

## Build and bundle observations

- Next.js 16.5.1 build completes with Turbopack.
- 53 static/dynamic page outputs generate.
- Bootstrap CSS remains in use.
- Custom CSS remains the secondary design system.
- No Tailwind or alternate framework was added.

## Cache behavior

The production smoke server reports static caching and prerender headers for public pages. Final host cache rules must be verified after VPS deployment.

## Manual performance tasks

- Run Lighthouse against deployed HTTPS URLs.
- Verify Next.js image optimization disk cache and Nginx proxy settings.
- Remove unused original upload assets where confirmed safe.
- Verify CLS for page banners and blog cards in real browser testing.

