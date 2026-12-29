# Ikjoo234 Photos

Public photo gallery backed by Cloudflare Worker and R2.

- Worker URL: https://ikjoo234-photos.zjaghkf0000.workers.dev
- R2 bucket: `ikjoo234-photos`
- 2 GiB application-level storage limit; no application-level per-image size limit.
- Multi-photo uploads with upload progress, virtual folders, single and bulk ZIP downloads, 500px JPEG low-quality downloads.
- Bulk original ZIP is limited to 100 MiB per batch to avoid excessive browser memory use.
- 🗑️ Trash bin: deleting a photo or folder moves it to `.trash/` (restorable, permanent delete available). Items in `.trash/` are auto-purged after 20 days (`TRASH_DAYS`) by the daily Cron Trigger (`0 3 * * *` UTC = 12:00 KST) and opportunistically on list/trash requests.
- Trash API: `GET /api/trash`, `POST /api/trash/restore` (`{key}` or `{keys}`), `DELETE /api/trash` (`{key}`, `{keys}`, or `{emptyAll:true}`), `DELETE /api/photo/:key` (moves to trash; permanently deletes if already under `.trash/`).

## Public site warning
This is intentionally public with no login. Anyone who can access the site can upload images, download them, create folders, and delete photos/folders. Do not store private or sensitive images.

## Deploy
`npx wrangler deploy`

This uploads `worker.js` and registers the `[triggers]` cron schedule from `wrangler.toml`. Until the updated Worker is deployed, the frontend shows a notice in the Trash panel and deletes fall back to the old permanent-delete behavior.
