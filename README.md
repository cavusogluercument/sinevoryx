# SINEVORYX

**Stories without limits.** An original Turkish-first streaming discovery prototype. v0.3.0 is the completed portfolio MVP with account-scoped persistence, simulated membership, a personal content studio, media library and adaptive HLS demonstration.

[Read in Turkish](README.tr.md) · [Changelog](CHANGELOG.md) · [Screenshots](docs/SCREENSHOTS.md) · [Architecture](docs/ARCHITECTURE.md)

![SINEVORYX home screen](docs/screenshots/20-home-v02.jpg)

![Media library](docs/screenshots/21-media-library.jpg)

## Features

- Original cinematic discovery dashboard, trending picks, and separate films, series, documentaries and new releases catalogues.
- Turkish-aware search, genre filters, sorting, fictional title details and series preview rows.
- Nine silent nine-second original MP4 demo clips with HTML5 playback controls.
- Profile-specific watchlists, history and progress, three viewer profiles and autoplay preference.
- Four illustrative membership tiers with confirmation, change and cancel-to-free simulation; no payment collection.
- Personal studio: create, edit, delete, and mark film, series and documentary drafts ready for review. Drafts are NOT published to the shared viewer catalogue.
- Signed-in account-scoped D1 persistence through validated GET/PUT endpoints; local browser fallback and pending-write queue.
- Accessible labels, keyboard shortcuts, original cinematic artwork and responsive design.

## New in v0.3.0

- Personal video library: MP4/WebM upload, playback, filter, review, private publication, unpublish and delete.
- D1 metadata and private R2 objects; owner-scoped file access with byte ranges, file signature and quota validation (12 MiB/file, 60 MiB/account, 12 files).
- IndexedDB local fallback for unsigned preview; cloud and local libraries remain separate.
- Simple Turkish SRT/WebVTT subtitle editing and import, normalized to WebVTT.
- Actual two-variant HLS demo (360p/480p, automatic and manual quality with native or MP4 fallback), using bundled HLS.js.

| New module | Screenshot |
|---|---|
| Media library | ![Library](docs/screenshots/21-media-library.jpg) |
| HLS playback and subtitles | ![HLS](docs/screenshots/22-hls-player.jpg) |
| Upload | ![Upload](docs/screenshots/23-upload-form.jpg) |
| Caption editor | ![Captions](docs/screenshots/24-caption-editor.jpg) |
| Private publication | ![Publication](docs/screenshots/25-personal-publication.jpg) |
| Personal playback | ![Playback](docs/screenshots/26-personal-playing.jpg) |

## v0.2.0 modules

| Module | Screenshot |
|---|---|
| Membership plans | ![Membership](docs/screenshots/14-membership-plans.jpg) |
| Demo selection | ![Confirmation](docs/screenshots/15-plan-confirmation.jpg) |
| Active plan | ![Active plan](docs/screenshots/16-plan-active.jpg) |
| Studio draft form | ![Draft editor](docs/screenshots/17-studio-draft-form.jpg) |
| Content studio | ![Studio](docs/screenshots/18-studio-drafts.jpg) |
| Sync settings | ![Settings](docs/screenshots/19-sync-settings.jpg) |

26 genuine browser screenshots are retained across all three versions.

## Quick start

Requires Node.js 22.13+ (Node 24 recommended). For the complete server application:

```sh
npm ci
npm test
npm run check
npm run build
# Apply the first migration to the local worker database:
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_robust_bushwacker.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_colossal_ikaris.sql
npm start
```

Open the URL printed by Wrangler. A hosted private SINEVORYX Site signs in with ChatGPT and supplies trusted identity through its dispatch layer. Local unsigned preview uses browser storage instead; it must not imitate production identity.

For a purely static, offline frontend demo, serve the public directory and open /app.html:

```sh
python3 -m http.server 8080 -d public
```

All catalogue and content is fictional. No external movie data API or payment credentials are required.

## Project layout

```text
public/                  Original browser app, assets, and native player
  app.html
  app.js
  catalog.js
  features.js
  state.js
  styles.css
  assets/
app/                     Vinext frontend entry / API routes
  api/state/route.ts
  api/health/route.ts
  api/media/route.ts
  chatgpt-auth.ts
db/schema.ts              Drizzle schema
drizzle/                  Ordered SQLite migrations
lib/state-validation.js   Validates preference keys and bounded values
lib/preference-store.js   Parameterized D1 persistence
lib/media-store.js        Owner-scoped D1 media operations
tests/                   30 automated tests
docs/screenshots/         26 real screenshots across v0.1–v0.3
.github/workflows/ci.yml
CHANGELOG.md
README.md
README.tr.md
```

## Validation

- 21/30 automated tests pass, including 3 SQLite migration/repository integration tests covering upserts, account isolation, parameter binding and rejection of unauthenticated/invalid writes.
- Production bundle compiles using Vinext.
- Both local D1 migrations applied; /api/health returned database:true, mediaDatabase:true, mediaStorage:true.
- Browser verified HLS playback, 360p selection, captions, MP4 upload, SRT conversion, private publication and persistence after reload, video playback, unpublish and delete. /api/media rejects unsigned access.
- Browser preview verified /api/state rejects unsigned requests; selecting a demo plan, creating/editing/deleting drafts and preserving drafts across reload all worked.
- Previous v0.1 catalogue, watchlist and player tests remain. The private hosted API's authenticated sync could not be exercised without the owner's signed-in browser session. Local fallback was verified.

## Scope and rights

Independent portfolio prototype; not affiliated with Netflix. All titles, stories, rating values, cast names, artworks, and demo video clips are original fictional content. No copyrighted film or series from third-party services is included. Prices and qualities are illustrative only: 4K, concurrent devices and account/profile entitlements are not implemented as actual products. No financial data is requested or collected.

The Site's dispatch supplies authenticated identity; the application rejects missing identity, uses per-account records, and stores preference data in D1. This is not a production security audit. Drafts are personal, not a platform-wide admin CMS; commercial-scale upload/transcoding, DRM/CDN distribution, entitlement, payments and platform moderation remain unimplemented. HLS is for the bundled demo; personal uploads play in their original encoding. Account-authenticated cloud upload/playback requires owner-session verification.

Before commercial use, clear the proposed brand with relevant registries and obtain appropriate rights. See [name research](docs/NAME_RESEARCH.md).
