import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { ROUTES } from "./routes";

const WIDTHS = { phone: 375, tablet: 768, desktop: 1440 };

for (const route of ROUTES) {
  test.describe(`page ${route}`, () => {
    test("loads with one h1 and no errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(route);
      expect(res?.status(), "HTTP status").toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Patriot Power Services/);
      expect(errors, "browser errors").toEqual([]);
    });

    for (const [name, width] of Object.entries(WIDTHS)) {
      test(`no sideways scrolling on ${name} (${width}px)`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(route);
        const { scroll, view } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, view: document.documentElement.clientWidth }));
        expect(scroll, "page is wider than the screen").toBeLessThanOrEqual(view);
      });
    }

    test("no serious accessibility problems", async ({ page }) => {
      // Reduced motion: the site then skips fades, so axe never measures an element mid-animation.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.help} (${v.nodes.length}x) ${v.nodes[0]?.target}`), "axe violations").toEqual([]);
    });
  });
}
