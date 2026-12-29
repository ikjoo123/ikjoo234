# Ikjoo234 Photos

Public photo gallery backed by Cloudflare Worker and R2.

- Worker URL: https://ikjoo234-photos.zjaghkf0000.workers.dev
- R2 bucket: `ikjoo234-photos`
- 2 GiB application-level storage limit; no application-level per-image size limit.
- Multi-photo uploads with upload progress, virtual folders, single and bulk ZIP downloads, 500px JPEG low-quality downloads.
- Bulk original ZIP is limited to 100 MiB per batch to avoid excessive browser memory use.
- 🗑️ Trash bin: deleting a photo or folder moves it to `.trash/` (restorable, permanent delete available). Items in `.trash/` are auto-purged after 20 days (`TRASH_DAYS`) by the daily Cron Trigger (`0 3 * * *` UTC = 12:00 KST) and opportunistically on list/trash requests.
- Trash API: `GET /api/trash`, `POST /api/trash/restore` (`{key}` or `{keys}`), `DELETE /api/trash` (`{key}`, `{keys}`, or `{emptyAll:true}`), `DELETE /api/photo/:key` (moves to trash; permanently deletes if already under `.trash/`).
- ⚡ 400px thumbnails: the browser generates a 400px-wide JPEG (`~0.72` quality) on upload and sends it as the optional `thumb` form field of `POST /api/upload`; the Worker stores it at `.thumbs/<photoKey>.jpg` and returns `hasThumb`.
  - `GET /api/thumb/:key` serves the thumbnail (`image/jpeg` or `image/webp`, `Cache-Control: public, max-age=31536000, immutable`) or `404` if missing; the frontend falls back to `/api/photo/:key`.
  - `GET /api/photo/:key` and `GET /api/thumb/:key` both use immutable one-year cache headers (keys are UUID-based and never change).
  - `GET /api/list` includes `hasThumb` per photo; `GET /api/trash` includes `hasThumb` per item; `GET /api/usage` reports `thumbsUsed`/`thumbsCount` (already counted inside `used`).
  - `POST /api/thumb/:key` (multipart `thumb`, JPEG/WebP, ≤500KB) backfills a thumbnail for an existing photo; the gallery shows a `⚡ 썸네일 일괄 생성 (N장)` button only when the Worker reports `hasThumb` and some photos in the current folder lack one.
  - `.thumbs/` is reserved: hidden from `/api/list`, stripped by `cleanFolder`, rejected as a folder name, and blocked on `/api/photo/` routes. Thumbnails move with photos to `.trash/` and back on restore, and are deleted on permanent delete / auto-purge.
  - 400px downloads (`400px` button and `400px 일괄 다운로드` ZIP) fetch `/api/thumb/:key` directly when `hasThumb` is true instead of resizing the full original in the browser.

## Public site warning
This is intentionally public with no login. Anyone who can access the site can upload images, download them, create folders, and delete photos/folders. Do not store private or sensitive images.

## Deploy
`npx wrangler deploy`

This uploads `worker.js` and registers the `[triggers]` cron schedule from `wrangler.toml`. Until the updated Worker is deployed, the frontend shows a notice in the Trash panel and deletes fall back to the old permanent-delete behavior. The current `worker.js` contains both the 20-day Trash bin and the 400px thumbnail endpoints, and the frontend stays compatible with older Workers (no `hasThumb` field → original photos are used and the backfill button stays hidden).
