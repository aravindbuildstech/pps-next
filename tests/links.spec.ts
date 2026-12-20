import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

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
