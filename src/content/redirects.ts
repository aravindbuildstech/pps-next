/**
 * Redirects: old URL → new URL. Marketing may edit this file.
 *
 * - Archived page: add { from: "/old-page", to: "/best-related-page", permanent: false, reason: "Archived …" }.
 *   permanent: false, because the page may come back. Remove the entry when the page is restored.
 * - Renamed URL: { from: "/old-name", to: "/new-name", permanent: true, reason: "Renamed …" }.
 *
 * `from` must not be a live page. `to` must be a live page. The checks enforce both.
 */
export type Redirect = { from: string; to: string; permanent: boolean; reason: string };

export const redirects: Redirect[] = [];
