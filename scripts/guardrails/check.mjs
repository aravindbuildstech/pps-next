#!/usr/bin/env node
/**
 * Website guardrails check (developer-only file).
 *
 * Reads a pull request's changes with git and reports, in plain words:
 *   - files outside marketing's scope, and blocked code (server code, keys, outside calls, third-party scripts)
 *   - pages removed without archiving, archived pages without a redirect, permanent deletions
 *   - large changes that need the "I confirm this large change" box ticked
 *   - images that are too big, in the wrong format, or carry hidden photo data (such as location)
 *   - numbers that changed (for the reviewer to check facts)
 *   - recent edits by someone else that this change replaces ("latest change wins")
 *
 * It never runs code from the pull request. Settings: .github/guardrails.json, always read from the base branch.
 *
 * Env: BASE_SHA (target branch), HEAD_SHA (pull request), PR_AUTHOR, PR_BODY, REPORT (output file), GITHUB_OUTPUT.
 * Local dry run: BASE_SHA=origin/main HEAD_SHA=HEAD node scripts/guardrails/check.mjs
 */
import { execFileSync } from "node:child_process";
import { appendFileSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE_SHA || "origin/main";
const HEAD = process.env.HEAD_SHA || "HEAD";
const AUTHOR = (process.env.PR_AUTHOR || "").toLowerCase();
const BODY = process.env.PR_BODY || "";
const REPORT = process.env.REPORT || "guardrails-report.md";

// core.quotePath=false: file names with accents or special spaces (Mac screenshots) come back as plain text.
const git = (args, opts = {}) => execFileSync("git", ["-c", "core.quotePath=false", ...args], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, ...opts });
const tryGit = (args, opts) => {
  try {
    return git(args, opts);
  } catch {
    return null;
  }
};

const config = JSON.parse(git(["show", `${BASE}:.github/guardrails.json`]));
const MB = git(["merge-base", BASE, HEAD]).trim();
const isDeveloper = config.developers.map((d) => d.toLowerCase()).includes(AUTHOR);

// ---------- helpers ----------
const globRe = (g) =>
  new RegExp(
    "^" +
      g
        .replace(/[.+^${}()|[\]\\]/g, "\\$&")
        .replace(/\*\*\//g, "\u0000")
        .replace(/\*\*/g, "\u0001")
        .replace(/\*/g, "[^/]*")
        .replace(/\u0000/g, "(?:.*/)?")
        .replace(/\u0001/g, ".*") +
      "$",
    "i", // photo.JPG counts as .jpg
  );
const allowed = config.allowed.map(globRe);
const blocked = config.blocked.map(globRe);
const inScope = (p) => !blocked.some((r) => r.test(p)) && allowed.some((r) => r.test(p));

const ARCHIVE_APP = "src/app/_archive/";
const ARCHIVE_CONTENT = "src/content/_archive/";
const isArchivePath = (p) => p.startsWith(ARCHIVE_APP) || p.startsWith(ARCHIVE_CONTENT);

/** URL for a page file, or null if it isn't a live page. */
function routeOf(path, prefix = "src/app/") {
  if (!path.startsWith(prefix) || !/\/page\.(tsx|ts|jsx|js)$/.test("/" + path.split("/").pop())) return null;
  const segs = path.slice(prefix.length).split("/").slice(0, -1);
  if (segs.some((s) => s.startsWith("_") || s.startsWith("@"))) return null;
  const url = segs.filter((s) => !(s.startsWith("(") && s.endsWith(")"))).join("/");
  return "/" + url;
}
const archivedRouteOf = (path) => (path.startsWith(ARCHIVE_APP) ? routeOf("src/app/" + path.slice(ARCHIVE_APP.length)) : null);

const filesAt = (ref) => git(["ls-tree", "-r", "--name-only", ref]).split("\n").filter(Boolean);
const sizeAt = (ref, path) => Number(tryGit(["cat-file", "-s", `${ref}:${path}`]) ?? 0);
const showAt = (ref, path) => tryGit(["show", `${ref}:${path}`]) ?? "";

const pageName = (route) => (route === "/" ? "home" : route.split("/")[1]);

// ---------- what changed ----------
const changes = git(["diff", "--name-status", "-M", MB, HEAD])
  .split("\n")
  .filter(Boolean)
  .map((l) => {
    const [status, a, b] = l.split("\t");
    return status.startsWith("R") ? { status: "R", from: a, path: b } : { status, path: a };
  });

const mustFix = [];
const large = [];
const notes = [];
const pages = [];

// ---------- 1. scope ----------
for (const c of changes) {
  for (const p of c.status === "R" ? [c.from, c.path] : [c.path]) {
    if (!inScope(p)) {
      const msg = `\`${p}\` is a developer-only file (site setup, forms, server code, settings, checks or instructions).`;
      if (isDeveloper) notes.push(`Developer change: ${msg}`);
      else mustFix.push(`${msg} Undo this change, or ask a developer to make it.`);
    }
  }
  const permanentDelete = (c.status === "D" && isArchivePath(c.path)) || (c.status === "R" && isArchivePath(c.from) && !c.path.startsWith("src/"));
  if (permanentDelete) {
    const msg = `\`${c.from ?? c.path}\` was permanently deleted from the archive.`;
    if (isDeveloper) notes.push(`Developer change: ${msg}`);
    else mustFix.push(`${msg} Only a developer can empty the archive. Undo this deletion.`);
  }
}

// ---------- 2. blocked code in added lines ----------
const CODE = /\.(tsx?|jsx?|mjs|cjs|css)$/;
const codeFiles = changes.filter((c) => c.status !== "D" && CODE.test(c.path) && !isArchivePath(c.path)).map((c) => c.path);
if (codeFiles.length) {
  const diff = git(["diff", "-U0", MB, HEAD, "--", ...codeFiles]);
  let file = "";
  let line = 0;
  const patterns = config.blockedCode.map((b) => ({ re: new RegExp(b.pattern), why: b.why }));
  for (const raw of diff.split("\n")) {
    if (raw.startsWith("+++ ")) file = raw.slice(6);
    else if (raw.startsWith("@@")) line = Number(/\+(\d+)/.exec(raw)?.[1] ?? 0);
    else if (raw.startsWith("+")) {
      for (const p of patterns) {
        if (p.re.test(raw)) {
          const msg = `\`${file}\` line ${line} adds ${p.why}.`;
          if (isDeveloper) notes.push(`Developer change: ${msg}`);
          else mustFix.push(`${msg} That's outside marketing's scope. Remove it, or ask a developer.`);
        }
      }
      line++;
    }
  }
}

// ---------- 3. pages: archive, restore, delete ----------
const baseFiles = filesAt(MB);
const headFiles = filesAt(HEAD);
const routes = (files) => new Set(files.map((f) => routeOf(f)).filter(Boolean));
const archived = (files) => new Set(files.map(archivedRouteOf).filter(Boolean));
const [baseRoutes, headRoutes, baseArchived, headArchived] = [routes(baseFiles), routes(headFiles), archived(baseFiles), archived(headFiles)];
const redirectSrc = showAt(HEAD, "src/content/redirects.ts");
const redirectFrom = new Set([...redirectSrc.matchAll(/from:\s*["']([^"']+)["']/g)].map((m) => m[1]));
const logChanged = changes.some((c) => c.path === `${ARCHIVE_CONTENT}LOG.md`);

for (const r of baseRoutes) {
  if (headRoutes.has(r)) continue;
  if (headArchived.has(r)) {
    pages.push(`📦 Archived **${r}**`);
    large.push(`It archives the **${r}** page (takes it offline).`);
    if (!redirectFrom.has(r)) mustFix.push(`**${r}** was archived, but its old URL has no redirect. Add one in \`src/content/redirects.ts\` so old links don't break.`);
    if (!logChanged) notes.push(`Add a line for **${r}** to \`${ARCHIVE_CONTENT}LOG.md\`.`);
  } else {
    const msg = `The **${r}** page was deleted.`;
    if (isDeveloper) notes.push(`Developer change: ${msg}`);
    else mustFix.push(`${msg} Pages are never deleted; archive it instead (see \`docs/site-change.md\`).`);
  }
}
for (const r of headRoutes) {
  if (baseRoutes.has(r)) continue;
  if (baseArchived.has(r)) {
    pages.push(`♻️ Restored **${r}**`);
    large.push(`It restores the archived **${r}** page.`);
    if (redirectFrom.has(r)) mustFix.push(`**${r}** was restored, but \`src/content/redirects.ts\` still redirects it away. Remove that redirect.`);
    if (!logChanged) notes.push(`Add a line for **${r}** to \`${ARCHIVE_CONTENT}LOG.md\`.`);
  } else pages.push(`🆕 New page **${r}**`);
}

// ---------- 4. large change ----------
const lc = config.largeChange;
for (const c of changes) {
  const what = lc.siteWideFiles[c.path];
  if (what) large.push(`It changes ${what} (\`${c.path}\`).`);
}
const touched = new Set();
for (const c of changes) {
  if (isArchivePath(c.path)) continue;
  const content = /^src\/content\/([^/]+)\.ts$/.exec(c.path);
  if (content && !["shared", "redirects"].includes(content[1])) touched.add(content[1]);
  const r = routeOf(c.path);
  if (r) touched.add(pageName(r));
}
const contentNameToPage = { "case-study": "case-study", "lhb-one-pager": "lhb-one-pager", "liquid-heat-bank": "liquid-heat-bank" };
const pageCount = new Set([...touched].map((n) => contentNameToPage[n] ?? n)).size;
if (pageCount > lc.maxPages) large.push(`It changes ${pageCount} pages (more than ${lc.maxPages}).`);
for (const c of changes) {
  if (c.status !== "M" || !/^src\/content\/[^/]+\.ts$/.test(c.path)) continue;
  const before = sizeAt(MB, c.path);
  const after = sizeAt(HEAD, c.path);
  const lost = before ? Math.round((1 - after / before) * 100) : 0;
  if (lost >= lc.shrinkPercent) large.push(`\`${c.path}\` loses about ${lost}% of its text.`);
}
const confirmed = new RegExp(`\\[x\\]\\s*${lc.confirmText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(BODY);
if (large.length && !confirmed) mustFix.push(`This is a **large change** (see below). Tick **"${lc.confirmText}"** in the pull request description to go ahead.`);

// ---------- 5. images ----------
const img = config.images;
for (const c of changes) {
  if (c.status === "D" || !c.path.startsWith("public/")) continue;
  const ext = c.path.slice(c.path.lastIndexOf(".")).toLowerCase();
  const kb = Math.round(sizeAt(HEAD, c.path) / 1024);
  if (img.blockedExtensions.includes(ext)) {
    mustFix.push(`\`${c.path}\` is a ${ext} file, which browsers can't show well. Convert it with \`npm run images\`.`);
    continue;
  }
  if (img.videoExtensions.includes(ext)) {
    if (kb > img.videoMaxKB) mustFix.push(`\`${c.path}\` is ${kb} KB, over the ${img.videoMaxKB} KB limit for videos. Ask a developer to compress it.`);
    continue;
  }
  if (!img.extensions.includes(ext)) continue;
  if (kb > img.maxKB) mustFix.push(`\`${c.path}\` is ${kb} KB, over the ${img.maxKB} KB limit (big images slow the site on phones). Run \`npm run images\`.`);
  if ([".jpg", ".jpeg", ".png"].includes(ext)) notes.push(`\`${c.path}\` could be smaller as WebP. Run \`npm run images\`.`);
  if (ext === ".svg" && /<script|\bon[a-z]+\s*=|javascript:|<foreignObject/i.test(showAt(HEAD, c.path)))
    mustFix.push(`\`${c.path}\` is an SVG with code inside it, which could run on the website. Export it again as a plain SVG, or use a WebP image.`);
  if (ext !== ".svg") {
    const head = execFileSync("git", ["show", `${HEAD}:${c.path}`], { maxBuffer: 256 * 1024 * 1024 }).subarray(0, 256 * 1024).toString("latin1");
    if (/Exif\u0000\u0000|eXIf|EXIF/.test(head)) mustFix.push(`\`${c.path}\` contains hidden photo data, which can include where the photo was taken. Run \`npm run images\` to remove it.`);
  }
}

// ---------- 6. numbers changed ----------
const facts = [];
const factFiles = changes
  .filter((c) => c.status !== "D" && !(c.status === "R" && isArchivePath(c.from)) && !isArchivePath(c.path) && ((/^src\/content\/[^/]+\.ts$/.test(c.path) && c.path !== "src/content/redirects.ts") || ["src/lib/units.ts", "src/lib/leaders.ts"].includes(c.path)))
  .map((c) => c.path);
if (factFiles.length) {
  const byFile = {};
  let file = "";
  for (const raw of git(["diff", "-U0", MB, HEAD, "--", ...factFiles]).split("\n")) {
    if (raw.startsWith("+++ ")) file = raw.slice(6);
    else if (/^[+-](?![+-])/.test(raw)) {
      const nums = raw.slice(1).match(/\d[\d,]*(?:\.\d+)?/g) ?? [];
      const f = (byFile[file] ??= { "+": [], "-": [] });
      f[raw[0]].push(...nums);
    }
  }
  for (const [f, { "+": add, "-": del }] of Object.entries(byFile)) {
    const count = (arr) => arr.reduce((m, n) => m.set(n, (m.get(n) ?? 0) + 1), new Map());
    const [a, d] = [count(add), count(del)];
    const added = [...a].filter(([n, k]) => k > (d.get(n) ?? 0)).map(([n]) => n);
    const removed = [...d].filter(([n, k]) => k > (a.get(n) ?? 0)).map(([n]) => n);
    if (added.length || removed.length) facts.push(`\`${f}\`: ${removed.length ? `removed ${removed.join(", ")}` : ""}${removed.length && added.length ? "; " : ""}${added.length ? `added ${added.join(", ")}` : ""}`);
  }
}

// ---------- 7. recent edits this change replaces ----------
const replaced = [];
const myEmails = new Set(git(["log", "--format=%ae", `${MB}..${HEAD}`]).split("\n").filter(Boolean));
const since = Date.now() / 1000 - 30 * 86400;
for (const c of changes.filter((x) => x.status === "M" && !isArchivePath(x.path) && !/^public\//.test(x.path) && x.path !== "src/content/redirects.ts")) {
  const ranges = [...git(["diff", "-U0", MB, HEAD, "--", c.path]).matchAll(/^@@ -(\d+)(?:,(\d+))? /gm)]
    .map((m) => [Number(m[1]), m[2] === undefined ? 1 : Number(m[2])])
    .filter(([, n]) => n > 0);
  if (!ranges.length) continue;
  const args = ["blame", "--line-porcelain", ...ranges.flatMap(([s, n]) => ["-L", `${s},+${n}`]), MB, "--", c.path];
  const who = new Map();
  let author = "";
  let mail = "";
  for (const l of (tryGit(args) ?? "").split("\n")) {
    if (l.startsWith("author ")) author = l.slice(7);
    else if (l.startsWith("author-mail ")) mail = l.slice(13, -1);
    else if (l.startsWith("author-time ")) {
      const t = Number(l.slice(12));
      if (t > since && !myEmails.has(mail)) who.set(author, Math.max(who.get(author) ?? 0, t));
    }
  }
  for (const [name, t] of who) replaced.push(`\`${c.path}\`: replaces text **${name}** changed on ${new Date(t * 1000).toISOString().slice(0, 10)}`);
}

// ---------- 8. coding standards (suggestions, never blocks) ----------
// docs/coding-standards.md. Only lines this change adds, so older code doesn't produce noise.
const suggestions = [];
// Tokens from the @theme block in src/app/globals.css, by size in px.
const SIZE_TOKENS = {
  text: { 27.6: "text-h3", 20: "text-lede", 17: "text-body", 15: "text-card", 14: "text-label" },
  rounded: { 10: "rounded-card", 4: "rounded-btn" },
};
const suggest = (file, line, rule, text) => suggestions.push(`\`${file}\`${line ? ` line ${line}` : ""}: ${text} _(rule ${rule})_`);
const stdFiles = changes
  .filter((c) => c.status !== "D" && c.path.startsWith("src/") && !isArchivePath(c.path) && /\.(tsx?|css)$/.test(c.path))
  .map((c) => c.path);
if (stdFiles.length) {
  let file = "";
  let line = 0;
  const added = [];
  for (const raw of git(["diff", "-U0", MB, HEAD, "--", ...stdFiles]).split("\n")) {
    if (raw.startsWith("+++ ")) file = raw.slice(6);
    else if (raw.startsWith("@@")) line = Number(/\+(\d+)/.exec(raw)?.[1] ?? 0);
    else if (raw.startsWith("+")) added.push({ file, line: line++, text: raw.slice(1) });
  }
  const headText = new Map();
  const fileAt = (f) => (headText.has(f) ? headText.get(f) : headText.set(f, showAt(HEAD, f)).get(f));
  const isComment = (t) => /^\s*(\/\/|\/?\*|\{\/\*)/.test(t);
  const prevHeading = new Map();

  for (const { file: f, line: n, text: t } of added) {
    const tsx = f.endsWith(".tsx");
    const isContent = /^src\/content\//.test(f);
    const isPage = /\/(page|layout)\.tsx$/.test(f);
    if (isComment(t)) {
      if (/eslint-disable/.test(t) && !/ -- \S/.test(t)) suggest(f, n, "8.2", "turns off a lint rule without saying why. Avoid it, or add `-- reason`.");
      if (/@ts-(ignore|expect-error)/.test(t)) suggest(f, n, "8.1", "hides a type error. Fix the type instead.");
      continue;
    }
    if (isContent) {
      if (/^\s*import\s/.test(t) && !/import type/.test(t)) suggest(f, n, "3.3", "imports code into a content file. Content files hold plain text and data only.");
      continue;
    }
    if (/"use client"|'use client'/.test(t)) {
      if (isPage) suggest(f, n, "2.2", "makes a whole page client code. Move the interactive part into a small component instead.");
      else if (!/use(State|Effect|Ref|Reducer|LayoutEffect|Transition)\b|\bon[A-Z]\w*=|\bwindow\.|\bdocument\.|matchMedia|localStorage/.test(fileAt(f)))
        suggest(f, n, "2.1", 'adds "use client" but the component has no clicks, state or browser code. It can probably stay on the server.');
    }
    if (/\[(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\()/.test(t)) suggest(f, n, "4.1", "uses a one-off color. Use a design token such as `red`, `ink`, `paper` or `slate`.");
    // Sizes: only when an existing token has the same value (other one-off sizes are part of the design).
    for (const m of t.matchAll(/\b(text|rounded)-\[([\d.]+)(px|rem)\]/g)) {
      const px = m[3] === "rem" ? Number(m[2]) * 16 : Number(m[2]);
      const token = (m[1] === "text" ? SIZE_TOKENS.text : SIZE_TOKENS.rounded)[px];
      if (token) suggest(f, n, "4.1", `uses \`${m[0]}\`, which is the \`${token}\` token. Use \`${token}\`.`);
    }
    if (/\bstyle=\{/.test(t) && !/style=\{\{\s*["']--/.test(t) && !/<(path|rect|circle|text|line|g|ellipse|polygon|polyline|svg)\b/.test(t))
      suggest(f, n, "4.3", "uses an inline style. Use Tailwind classes instead.");
    if (/\b(transition|animate-|duration-)/.test(t) && /className/.test(t) && !/motion-reduce:/.test(t) && !/motion-safe:/.test(t))
      suggest(f, n, "4.5", "adds an animation without a `motion-reduce:` version.");
    if (/\b(?:className|class)=\{?\s*["'`][^"'`]*["'`]\s*\+|\+\s*["'`]\s[\w-]/.test(t) && /className/.test(t))
      suggest(f, n, "4.2", "joins class names by hand. Use `cn()` from `@/lib/cn`.");
    if (/<a\s[^>]*href=["']\/(?!\/)/.test(t)) suggest(f, n, "1.4", "uses a plain `<a>` for an internal link. Use `TextLink`, `BtnLink` or `Link`.");
    if (/<img\b/.test(t)) suggest(f, n, "6.1", "uses `<img>`. Use `HeroPhoto` or `next/image`.");
    if (/<Image\b/.test(t)) {
      const rest = fileAt(f).split("\n").slice(n - 1).join("\n");
      const tag = rest.slice(0, rest.indexOf("/>") + 2);
      if (!/\bsizes=/.test(tag)) suggest(f, n, "6.1", "adds an image without `sizes`, so phones may download a large file.");
    }
    if (/<(div|span|li|p)\b[^>]*\bonClick=/.test(t)) suggest(f, n, "7.3", "puts a click on a non-button element. Use `<button>` (or a link for navigation).");
    if (/:\s*any\b|\bas any\b|<any>/.test(t)) suggest(f, n, "8.1", "uses `any`. Give it a real type.");
    if (/\bconsole\.(log|debug|info)\(/.test(t)) suggest(f, n, "8.4", "leaves a `console.log` in.");
    if (/from\s+["']\.\.\//.test(t)) suggest(f, n, "8.3", "imports with `../`. Use an `@/` path.");
    if (tsx) {
      const words = [...t.matchAll(/>([^<>{}]*)</g)].map((m) => m[1].trim()).filter((x) => /[A-Za-z]{3,}/.test(x) && !/^[\w.]+(\s*[=&|]{1,2}\s*[\w.]+)+$/.test(x));
      if (words.length) suggest(f, n, "3.1", `has words written into the code ("${words[0].slice(0, 40)}"). Move them to the page's content file.`);
      const alt = /\balt=["']([^"']+)["']/.exec(t);
      if (alt && /[A-Za-z]{3,}/.test(alt[1])) suggest(f, n, "3.2", "has alt text written into the code. Move it to the page's content file.");
      const h = /<h([1-6])\b/.exec(t);
      if (h) {
        const lines = fileAt(f).split("\n").slice(0, n - 1).join("\n");
        const before = [...lines.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
        const prev = before.length ? before[before.length - 1] : prevHeading.get(f);
        if (prev && Number(h[1]) > prev + 1) suggest(f, n, "7.1", `jumps from an h${prev} to an h${h[1]}. Keep headings in order.`);
        prevHeading.set(f, Number(h[1]));
      }
    }
  }
  for (const c of changes) {
    if (c.status !== "A" || isArchivePath(c.path)) continue;
    if (/^src\/app\/.*\/page\.tsx$/.test(c.path) && !/export (const metadata|async function generateMetadata|function generateMetadata)/.test(fileAt(c.path)))
      suggest(c.path, 0, "1.2", "is a new page without a title (`metadata`).");
    if (/^src\/components\/.+\.tsx$/.test(c.path)) {
      const name = c.path.split("/").pop().replace(/\.tsx$/, "");
      if (!/^[A-Z][A-Za-z0-9]*$/.test(name)) suggest(c.path, 0, "5.3", "is a new component file. Name it in PascalCase, like `RateCard.tsx`.");
      if (/export default/.test(fileAt(c.path))) suggest(c.path, 0, "5.3", "uses `export default`. Use a named export: `export function RateCard`.");
    }
  }
}
for (const c of changes) {
  if (c.status === "A" && c.path.startsWith("public/") && !/^[a-z0-9]+(-[a-z0-9]+)*(\.[a-z0-9]+)+$/.test(c.path.split("/").pop()))
    suggest(c.path, 0, "6.2", "Name image files in lowercase words with dashes, like `rentals-crew-on-site.webp`.");
}

// ---------- report ----------
// Most important first: the verdict, then what to fix (numbered), then what to do next. Details below.
const out = ["<!-- guardrails-report -->", "## 🛡️ Website guardrails", ""];
if (mustFix.length) {
  out.push(`❌ **${mustFix.length} thing${mustFix.length > 1 ? "s" : ""} to fix before this can go to staging:**`, "");
  mustFix.forEach((m, i) => out.push(`${i + 1}. ${m}`));
  out.push("", '**Next:** fix these and push again. Or ask your AI: _"Fix the problems in the guardrails report and update my submission."_');
} else {
  out.push(`✅ **All guardrails passed.**${large.length ? " Large change confirmed." : ""}`);
}
if (suggestions.length) {
  const MAX = 15;
  out.push("", `💡 **${suggestions.length} suggestion${suggestions.length > 1 ? "s" : ""} to match the site's coding standards** (won't stop your submission):`, "");
  suggestions.slice(0, MAX).forEach((x, i) => out.push(`${i + 1}. ${x}`));
  if (suggestions.length > MAX) out.push(`…and ${suggestions.length - MAX} more.`);
  out.push("", 'Ask your AI: _"Apply the coding-standards suggestions in the guardrails report."_ The rules are in `docs/coding-standards.md`.');
}
const section = (title, items) => items.length && out.push("", `#### ${title}`, ...items.map((i) => `- ${i}`));
if (large.length) {
  section(`⚠️ Why this is a large change${confirmed ? " (confirmed ✅)" : ""}`, large);
  if (!confirmed) out.push("", `To confirm, edit the description and tick: \`- [x] ${lc.confirmText}\``);
}
section("📄 Pages", pages);
section("🔢 Numbers changed (reviewer: check these facts)", facts);
section("ℹ️ Replaces recent edits by someone else (latest change wins)", replaced);
section("📝 Notes", notes);
if (isDeveloper) out.push("", `_Submitted by a developer (${AUTHOR}): scope rules are shown as notes, not blocks._`);
writeFileSync(REPORT, out.join("\n") + "\n");
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `large=${large.length > 0}\n`);
console.log(out.join("\n"));
process.exit(mustFix.length ? 1 : 0);
