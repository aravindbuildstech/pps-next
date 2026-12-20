import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { LHB_LIVE } from "@/lib/flags";
import { Reg, Verify } from "@/components/ui";

/**
 * Renders copy from src/content. Plain text works as is. The small markup below covers what the design needs:
 *
 *   Liquid Heat Bank™   the product name, styled automatically (always ™, never ®)
 *   ™                   any other trademark sign becomes a superscript
 *   [label](/path)      a link (http links open in a new tab)
 *   ==text==            highlighted text (red in headlines)
 *   ~x~                 subscript, as in NO~x~
 *   \n                  a line break
 *   {verify}            a "Verify" tag, visible only in review mode (?review=1)
 *   {review:text}       text shown only in review mode
 *   {tag:text}          a placeholder tag, visible only in review mode
 *   {lhb:text}          text shown only while the Liquid Heat Bank™ is live (LHB_LIVE)
 *
 * See src/content/README.md.
 */
export type RichOpts = { linkClassName?: string; hlClassName?: string };

const DEFAULT_LINK = "underline underline-offset-2 hover:text-red";
const PRODUCT = "Liquid Heat Bank™";

export function rich(text: string, opts: RichOpts = {}): ReactNode {
  const out: ReactNode[] = [];
  let buf = "";
  let i = 0;
  const flush = () => {
    if (buf) out.push(buf);
    buf = "";
  };
  const push = (node: ReactNode) => {
    flush();
    out.push(<Fragment key={out.length}>{node}</Fragment>);
  };

  while (i < text.length) {
    const rest = text.slice(i);
    const c = text[i];

    if (rest.startsWith(PRODUCT)) {
      push(<Reg />);
      i += PRODUCT.length;
    } else if (c === "™") {
      push(<sup className="reg">™</sup>);
      i += 1;
    } else if (c === "\n") {
      push(<br />);
      i += 1;
    } else if (c === "{") {
      const end = matchClose(text, i, "{", "}");
      const body = end > 0 ? text.slice(i + 1, end) : "";
      const colon = body.indexOf(":");
      const name = colon < 0 ? body : body.slice(0, colon);
      const inner = colon < 0 ? "" : body.slice(colon + 1);
      if (end > 0 && name === "verify" && colon < 0) push(<Verify />);
      else if (end > 0 && name === "review") push(<span className="review-only">{rich(inner, opts)}</span>);
      else if (end > 0 && name === "tag") push(<span className="ph-tag">{rich(inner, opts)}</span>);
      else if (end > 0 && name === "lhb") {
        if (LHB_LIVE) push(rich(inner, opts));
      } else {
        buf += c;
        i += 1;
        continue;
      }
      i = end + 1;
    } else if (c === "[") {
      const close = matchClose(text, i, "[", "]");
      const m = close > 0 ? /^\(([^)\s]+)\)/.exec(text.slice(close + 1)) : null;
      if (!m) {
        buf += c;
        i += 1;
        continue;
      }
      const label = rich(text.slice(i + 1, close), opts);
      const href = m[1];
      const cls = opts.linkClassName ?? DEFAULT_LINK;
      push(
        /^https?:/.test(href) ? (
          <a href={href} target="_blank" rel="noopener" className={cls}>
            {label}
          </a>
        ) : (
          <Link href={href} className={cls}>
            {label}
          </Link>
        ),
      );
      i = close + 1 + m[0].length;
    } else if (rest.startsWith("==")) {
      const end = text.indexOf("==", i + 2);
      if (end < 0) {
        buf += c;
        i += 1;
        continue;
      }
      push(<span className={opts.hlClassName ?? "text-red"}>{rich(text.slice(i + 2, end), opts)}</span>);
      i = end + 2;
    } else if (c === "~") {
      const end = text.indexOf("~", i + 1);
      if (end < 0) {
        buf += c;
        i += 1;
        continue;
      }
      push(<sub>{text.slice(i + 1, end)}</sub>);
      i = end + 1;
    } else {
      buf += c;
      i += 1;
    }
  }
  flush();
  return out.length === 1 && typeof out[0] === "string" ? out[0] : <>{out}</>;
}

/** Component form of rich(). */
export function Rich({ text, ...opts }: { text: string } & RichOpts) {
  return rich(text, opts);
}

function matchClose(s: string, from: number, open: string, close: string) {
  let depth = 0;
  for (let j = from; j < s.length; j++) {
    if (s[j] === open) depth++;
    else if (s[j] === close && --depth === 0) return j;
  }
  return -1;
}

/** Drops items marked lhb: true while the Liquid Heat Bank™ is not live. */
export function live<T extends { lhb?: boolean }>(items: readonly T[]): T[] {
  return items.filter((it) => LHB_LIVE || !it.lhb);
}

/** Related-page cards (src/content/shared.ts) with their text rendered. */
export function relatedItems(items: readonly { href: string; title: string; sub: string; lhb?: boolean }[]) {
  return live(items).map((it) => ({ href: it.href, title: rich(it.title), sub: rich(it.sub) }));
}
