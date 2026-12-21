# Changelog

## [0.3.0] - 2026-12-21

- Added account-scoped media library, private R2 video storage, D1 media schema and range-serving API.
- Added IndexedDB demo upload/playback, review and private publication workflow, captions, hard bounds and file-signature checks.
- Added adaptive HLS demo (360p/480p), bundled HLS.js with license, and Turkish subtitles.
- Preserved all existing app features; added six actual browser screenshots and refreshed bilingual documentation.
- 30/30 automated tests pass; production build and local D1/R2 health passed. Browser verified local upload, subtitles, private publication, reload persistence, playback, unpublish, delete. Hosted authenticated cloud operations not verified.


## [0.2.0] - 2026-12-20

### Added
- Four explicitly simulated membership tiers; selection confirmation and switching.
- Private per-account content drafting studio, status workflow and CRUD.
- Vinext/Cloudflare Worker server API and D1 persistence.
- Drizzle migration, schema, parameterized read/upsert module, bounded validation and identity-based record isolation.
- Controlled local fallback, pending write queue and sync status.
- Seven actual v0.2 browser screenshots, updated bilingual READMEs and documentation.
- 14 additional automated tests, including three real SQLite persistence and isolation tests.

### Changed
- Static app assets moved from dist/ to public/; root routes to app.html.
- Sidebar includes Studio and Membership; Settings includes sync status.
- Modal accessibility labels reflect content.
- Retained fictional catalog and nine original preview clips.

### Verification and limitations
- 21/21 automated tests and production build passed.
- Local D1 migration and health reported database:true.
- Browser verified demo plan change, draft CRUD and persistence after reload, and unauthenticated state endpoint rejection.
- Private hosted signed-in sync not end-to-end verified. No real payment, global publication, HLS/DRM or commercial media entitlement.

## [0.1.0] - 2026-12-20
- Original cinematic streaming UI, nine fictional titles and videos, search, catalog types, favorites, profiles, playback history, seven passing tests, thirteen screenshots.
