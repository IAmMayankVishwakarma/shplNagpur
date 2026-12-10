# SHPL Migration Notes

## Source audit

- Architecture: Next.js App Router, Bootstrap 5, custom CSS, and the existing SHPL design system.
- Migration content source: `shplcarenetwork.WordPress.2026-12-10.xml`.
- Published WordPress pages, posts, services, and projects were inventory-mapped to canonical Next.js routes.
- Original upload assets are available in `public/uploads`.

## Implementation status

- All required main, service, project, and blog URLs are implemented.
- Homepage implementation and design remain intact.
- Shared header and footer navigation now use Next.js routes.
- Metadata, canonical URLs, sitemap, and robots directives have been implemented.
- WordPress image URLs are rewritten to local `/uploads` paths where a matching local path is available.

## Unresolved items

- The original Contact Form 7 submission endpoint is WordPress-only. It was removed from migrated output rather than presented as functional.
- The WordPress XML/Elementor export may contain builder-only sections or shortcodes that cannot be reproduced without the original plugin. Available page text and original assets are preserved.
- The real business email and phone used by the contact page are migrated from the source content: `feedback@shplnagpur.com` and `+91 98233 84548`.
