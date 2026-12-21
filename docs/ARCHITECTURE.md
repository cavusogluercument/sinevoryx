# Architecture v0.3.0

## Layering

Browser (public/app.html, ES modules & CSS) → Vinext Worker API → Cloudflare D1 (metadata) and R2 (video bodies).
The root route redirects to the preserved original application. The browser uses native HTML5 video and original static demo assets. Sites dispatch authenticates visitors; the app does not implement OAuth, login cookies or passwords.

## Persistence and APIs

- GET /api/health: database schema health, version, service name.
- GET /api/state: requires signed-in user, returns only that account's validated preferences plus its site-scoped identity.
- PUT /api/state: requires signed-in user and accepts only {key,value}; validates content type, origin, payload length (64 KiB max), keys and per-key values. The account ID is not accepted from request data. Uses bound SQL parameters.
- viewer_preferences has composite key (user_id, key). Each key updates atomically. Cross-device conflicts use last write per key; no granular merge or optimistic concurrency.

Supported keys: profile, plan, studio:drafts, and e/g/f:list/history/autoplay. The user ID is provided by Sites-authenticated headers, not by browser JSON. The local browser cache is scoped after identity is confirmed, while unsigned preview uses its own legacy keyspace. First signed-in connection migrates valid existing demo data into the account. Pending writes are stored in browser storage and retried on reconnection. Do not treat a browser profile or demo plan as an authorization boundary.

The first migration creates viewer_preferences and the second creates media_items; schema changes are versioned in drizzle/ and applied before hosted Worker deployment. Production and local DBs are separate.

## Application behavior

- Four sample plan tiers, no actual pricing guarantee or payment.
- Drafts are personal preparation records and never add unlicensed media to the viewer catalogue.
- All static clips are fictional silent animations. HLS is enabled for the bundled demo; no commercial streaming entitlement or DRM.
- Native playback and visual media preserved from v0.1.

## Media library

GET /api/media lists owned metadata, GET with id and action=file streams private R2 objects and handles a single byte range (206/416), and action=caption serves normalized WebVTT. POST accepts a bounded raw MP4/WebM body with filename/title query metadata. PATCH handles private status and caption updates; DELETE removes the object and metadata. All operations use the authenticated account and parameter-bound SQL, never accept a user ID from the client, and reject mismatched Origin on mutations. The SQL insert enforces the count/storage quota atomically. Uploads remain private and are not transcoded. Local unsigned mode uses IndexedDB; it is not a substitute for a hosted account.

HLS.js loads the packaged master playlist with 360p and 480p VOD variants, matching TS segments, and Turkish captions; browsers without MSE can use native HLS or explicit MP4 fallback. R2/D1 are independent services: production deployment needs monitoring and cleanup of any orphan objects after partial failures.

## Verification

Local preview ran the real D1 binding and /api/health showed database:true, mediaDatabase:true and mediaStorage:true. The private signed-in path requires the owner's session; unauthenticated GET rejection was verified. The SQLite repository tests exercise the same parameterized statements and migration. No third-party identity or billing credentials are stored.

## Production roadmap

Secure multi-user studio roles; commercial-scale transcode pipeline; immutable media assets and authorized access tokens; CDN, DRM and license metadata; payment sandbox then verified webhooks; session security, audit, backups, observability, integration and browser automation.
