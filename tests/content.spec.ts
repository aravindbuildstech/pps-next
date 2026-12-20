import { expect, test } from "@playwright/test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** House rules for the copy in src/content (see src/content/README.md). Runs without a browser. */
const DIR = join(__dirname, "..", "src", "content");
const files = readdirSync(DIR).filter((f) => f.endsWith(".ts"));

/** All string literals in a file, with their line numbers. */
function strings(src: string) {
  const out: { text: string; line: number }[] = [];
  const re = /"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'/g;
  for (const m of src.matchAll(re)) out.push({ text: m[1] ?? m[2], line: src.slice(0, m.index).split("\n").length });
  return out;
}

for (const file of files) {
  test(`content rules: ${file}`, () => {
    const src = readFileSync(join(DIR, file), "utf8");
    const problems: string[] = [];
    for (const { text, line } of strings(src)) {
      const at = `${file}:${line}`;
      if (/Liquid Heat Bank\s*®/.test(text)) problems.push(`${at} uses ®. The Liquid Heat Bank mark is always ™.`);
      if (/Liquid Heat Bank(?!™)/.test(text)) problems.push(`${at} writes "Liquid Heat Bank" without ™.`);
      if ((text.match(/==/g) ?? []).length % 2) problems.push(`${at} has an unclosed ==highlight==.`);
      if ((text.match(/{/g) ?? []).length !== (text.match(/}/g) ?? []).length) problems.push(`${at} has unbalanced { } braces.`);
      for (const m of text.matchAll(/{(\w+)(:|})/g)) if (!["verify", "review", "tag", "lhb"].includes(m[1])) problems.push(`${at} uses unknown {${m[1]}} markup.`);
      if (/\[[^\]]*\]\([^)]*\s[^)]*\)/.test(text)) problems.push(`${at} has a space inside a link URL.`);
      if (/<\/?[a-z][^>]*>/i.test(text)) problems.push(`${at} contains HTML. Use the markup in src/content/README.md instead.`);
    }
    expect(problems).toEqual([]);
  });
}
