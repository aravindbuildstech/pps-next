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

const git = (args, opts = {}) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 256 * 1024 * 1024, ...opts });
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
