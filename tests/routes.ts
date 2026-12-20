import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { liveUnitSlugs } from "../src/lib/units";

/**
 * Every public page, found from the folders in src/app, so new pages are covered automatically.
 * Skipped: private folders (_archive and other names starting with _). Route groups like (marketing) don't add to the URL.
 * Dynamic segments like [unit] are filled from DYNAMIC below.
 */
const DYNAMIC: Record<string, () => string[]> = {
  "/equipment/[unit]": () => liveUnitSlugs(),
};

const APP = join(__dirname, "..", "src", "app");

function walk(dir: string, url: string, out: string[]) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) {
      if (name === "page.tsx" || name === "page.ts") out.push(url || "/");
      continue;
    }
    if (name.startsWith("_") || name.startsWith("@")) continue;
    const seg = name.startsWith("(") && name.endsWith(")") ? "" : `/${name}`;
    walk(full, url + seg, out);
  }
}

function discover() {
  const found: string[] = [];
  walk(APP, "", found);
  return found.flatMap((r) => {
    if (!r.includes("[")) return [r];
    const fill = DYNAMIC[r];
    if (!fill) throw new Error(`tests/routes.ts: add the dynamic route ${r} to DYNAMIC so it can be tested.`);
    const param = r.match(/\[[^\]]+\]/)![0];
    return fill().map((v) => r.replace(param, v));
  });
}

export const ROUTES = discover().sort();
