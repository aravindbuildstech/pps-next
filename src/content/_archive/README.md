# Archived pages (the recycle bin)

Pages are never deleted. "Removing" a page moves it here, and it can be restored any time.

- Page layout: `src/app/_archive/<page>/` (Next.js ignores folders that start with `_`, so the page is offline)
- Page text: `src/content/_archive/<page>.ts`
- Its old URL redirects somewhere useful while it's archived: `src/content/redirects.ts`

The steps for archiving and restoring are in `docs/site-change.md`. Permanently deleting anything in this folder is developer-only.

The archive log is in `LOG.md`.
