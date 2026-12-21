#!/usr/bin/env node
/**
 * npm run images [files…]
 *
 * Gets new images ready for the site:
 *   - converts JPG, PNG, TIFF, BMP and others to WebP (much smaller)
 *   - shrinks anything wider than 2400px
 *   - removes hidden photo data (camera details, and the location where the photo was taken)
 *   - updates references to the old file name in src/
 *
 * With no files given, it handles images added or edited on this branch, committed or not.
 * Images that are already fine (WebP, no hidden data, not too wide or too big) are skipped, and a file is
 * never replaced by a bigger one. SVG files and videos are left alone.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 2400;
const QUALITY = 80;
const RASTER = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif", ".tif", ".tiff", ".bmp", ".heic", ".heif"]);

const git = (args) => {
  try {
    return execFileSync("git", ["-c", "core.quotePath=false", ...args], { encoding: "utf8" });
  } catch {
    return "";
  }
};

function changedImages() {
  const files = new Set([
    // Images added since this branch started (committed or not). Images that are already fine get skipped.
    ...git(["diff", "--name-only", "--diff-filter=AM", git(["merge-base", "origin/main", "HEAD"]).trim() || "HEAD", "--", "public"]).split("\n"),
    ...git(["ls-files", "--others", "--exclude-standard", "--", "public"]).split("\n"),
  ]);
  return [...files].filter((f) => f && RASTER.has(extname(f).toLowerCase()));
}

function textFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) textFiles(full, out);
    else if (/\.(tsx?|css|md)$/.test(name)) out.push(full);
  }
  return out;
}

const targets = process.argv.slice(2).length ? process.argv.slice(2) : changedImages();
if (!targets.length) {
  console.log("No new images to prepare.");
  process.exit(0);
}

let failed = 0;
for (const file of targets) {
  if (!existsSync(file)) {
    console.log(`✗ ${file}: not found`);
    failed++;
    continue;
  }
  const ext = extname(file).toLowerCase();
  const out = file.slice(0, -ext.length) + ".webp";
  const before = statSync(file).size;
  try {
    const img = sharp(file, { animated: ext === ".gif" || ext === ".webp" }).rotate();
    const { width = 0, exif, xmp, iptc } = await img.metadata();
    const hidden = !!(exif || xmp || iptc);
    if (ext === ".webp" && !hidden && width <= MAX_WIDTH && before <= 500 * 1024) {
      console.log(`– ${file}: already fine, skipped`);
      continue;
    }
    // sharp drops all metadata (EXIF, GPS, XMP) unless told to keep it.
    // Lower the quality step by step until the image fits the 500 KB limit (down to 50).
    let buf;
    for (const q of [QUALITY, 70, 60, 50]) {
      buf = await img.clone().resize({ width: Math.min(width, MAX_WIDTH), withoutEnlargement: true }).webp({ quality: q }).toBuffer();
      if (buf.length <= 500 * 1024) break;
    }
    if (ext === ".webp" && buf.length >= before && !hidden) {
      console.log(`– ${file}: can't be made smaller, kept as is`);
      continue;
    }
    writeFileSync(out, buf);
    if (out !== file) unlinkSync(file);
    console.log(`✓ ${file} → ${out}: ${Math.round(before / 1024)} KB → ${Math.round(buf.length / 1024)} KB, hidden data removed`);
    if (out !== file) {
      const oldUrl = "/" + file.replace(/^public\//, "");
      const newUrl = "/" + out.replace(/^public\//, "");
      for (const f of textFiles("src")) {
        const s = readFileSync(f, "utf8");
        if (s.includes(oldUrl)) {
          writeFileSync(f, s.split(oldUrl).join(newUrl));
          console.log(`  updated the reference in ${f}`);
        }
      }
    }
    if (buf.length > 500 * 1024) console.log(`  ⚠ still over 500 KB. Use a smaller or simpler image.`);
  } catch (e) {
    failed++;
    const hint = [".heic", ".heif"].includes(ext) ? " Export it from Photos as JPEG first, then run this again." : "";
    console.log(`✗ ${file}: couldn't convert (${e.message}).${hint}`);
  }
}
process.exit(failed ? 1 : 0);
