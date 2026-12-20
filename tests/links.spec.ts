import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";
import { redirects } from "../src/content/redirects";

/** Every internal link and image on every page must resolve. External links are not fetched. */
test("internal links and images resolve", async ({ page, request, baseURL }) => {
  test.setTimeout(180_000);
  const targets = new Map<string, string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll<HTMLAnchorElement>("a[href]")].filter((a) => !a.hasAttribute("data-placeholder-link")).map((a) => a.href),
      ...[...document.querySelectorAll<HTMLImageElement>("img[src]")].map((i) => i.currentSrc || i.src),
    ]);
    for (const u of urls) {
      const url = new URL(u);
      if (url.origin !== new URL(baseURL!).origin) continue;
      url.hash = "";
      if (!targets.has(url.href)) targets.set(url.href, route);
    }
  }
  const broken: string[] = [];
  for (const [url, from] of targets) {
    const res = await request.get(url, { maxRedirects: 5 });
    if (res.status() >= 400) broken.push(`${res.status()} ${url.replace(baseURL!, "")} (linked from ${from})`);
  }
  expect(broken).toEqual([]);
});

/** In-page anchors (#id) must point at an element that exists. */
test("in-page anchors point at real sections", async ({ page }) => {
  const missing: string[] = [];
  for (const route of ROUTES) {
    await page.goto(route);
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([data-placeholder-link])')]
        .map((a) => a.getAttribute("href")!.slice(1))
        .filter((id) => id && !document.getElementById(id)),
    );
    missing.push(...bad.map((id) => `${route}#${id}`));
  }
  expect(missing).toEqual([]);
});

/** Redirects (src/content/redirects.ts): from an offline URL to a live page. */
test("redirects go from an offline URL to a live page", async ({ request }) => {
  const problems: string[] = [];
  for (const r of redirects) {
    if (ROUTES.includes(r.from)) problems.push(`${r.from} is still a live page, so it can't redirect.`);
    if (!ROUTES.includes(r.to.split(/[?#]/)[0])) problems.push(`${r.from} redirects to ${r.to}, which isn't a live page.`);
    const res = await request.get(r.from, { maxRedirects: 0 });
    if (![307, 308].includes(res.status())) problems.push(`${r.from} returned ${res.status()}, not a redirect.`);
  }
  expect(problems).toEqual([]);
});
