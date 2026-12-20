"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cmp, cmpA, cmpB } from "@/components/lhb/art";
import { Reg } from "@/components/ui";
import { cn } from "@/lib/cn";

const DATA = {
  7: { step: 1, aCount: "1 trailer", aCtl: "One controller or your BMS", bCount: "14 load banks", bEq: "14 liquid-cooled load banks", sum: "7 MW: 1 trailer outside replaces 14 load banks inside." },
  28: { step: 4, aCount: "4 trailers", aCtl: "4 trailers, one controller", bCount: "56 load banks", bEq: "56 liquid-cooled load banks", sum: "28 MW: 4 trailers outside replace 56 load banks inside." },
} as const;
type MW = keyof typeof DATA;
const OPTS: MW[] = [7, 28];

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="m-0 list-none p-0">
      {rows.map(([k, v]) => (
        <li key={k} className="flex items-baseline justify-between gap-3.5 border-t border-line-lt py-2.5 text-[15px] leading-6">
          <span className="flex-none text-muted">{k}</span>
          <b className="min-w-0 text-right [overflow-wrap:anywhere]">{v}</b>
        </li>
      ))}
    </ul>
  );
}

/** "Heat load to test" segmented radio group plus the hall vs trailer drawing. Stage 1 = 7 MW, stage 4 = 28 MW. */
export function Compare({ intro }: { intro: React.ReactNode }) {
  const [mw, setMw] = useState<MW>(7);
  const prev = useRef(1);
  const root = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const x = DATA[mw];

  /* Size the hall and the viewBoxes for the stage, then show the stage groups (staggered on the way up). */
  useEffect(() => {
    const c = root.current;
    if (!c) return;
    const n = x.step;
    const h = 46 + 84 * n;
    const q = <T extends Element>(s: string) => c.querySelector<T>(s);
    q("#cmpHall")?.setAttribute("height", String(h));
    q("#cmpHallA")?.setAttribute("height", String(h));
    q("[data-cmp=wide]")?.setAttribute("viewBox", `0 0 1000 ${h + 3}`);
    q("[data-cmp=a]")?.setAttribute("viewBox", `0 0 580 ${h + 3}`);
    q("[data-cmp=b]")?.setAttribute("viewBox", `0 0 360 ${36 + 60 * n + 16 * (n - 1) + 3}`);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = prev.current;
    c.querySelectorAll<SVGGElement>(".st").forEach((g) => {
      const s = Number(g.getAttribute("data-step"));
      g.style.transitionDelay = !reduce && s > p && s <= n ? `${(s - p - 1) * 280}ms` : "0ms";
      g.classList.toggle("on", s <= n);
    });
    prev.current = n;
  }, [x.step]);

  function pick(i: number, focus: boolean) {
    setMw(OPTS[i]);
    if (focus) btns.current[i]?.focus();
  }
  function onKey(e: KeyboardEvent, i: number) {
    const k = e.key;
    const len = OPTS.length;
    const n = k === "ArrowRight" || k === "ArrowDown" ? (i + 1) % len : k === "ArrowLeft" || k === "ArrowUp" ? (i - 1 + len) % len : k === "Home" ? 0 : k === "End" ? len - 1 : null;
    if (n !== null) {
      e.preventDefault();
      pick(n, true);
    }
  }
  const sel = OPTS.indexOf(mw);
  const leg = "mb-2.5 flex min-w-0 flex-col gap-0.5 font-cond text-sm font-semibold tracking-[.02em] text-muted [&_b]:font-display [&_b]:text-[1.4rem] [&_b]:leading-none [&_b]:font-normal [&_b]:tracking-normal [&_b]:text-ink min-[600px]:[&_b]:text-[1.75rem]";

  return (
    <>
      <div className="mb-7 grid items-end gap-5 md:grid-cols-[1fr_auto]">
        <div className="rv">{intro}</div>
        <div className="rv">
          <span id="segLabel" className="mb-2 block font-cond text-sm leading-[1.6] font-semibold tracking-[.02em] text-muted">
            Heat load to test
          </span>
          <div role="radiogroup" aria-labelledby="segLabel" className="relative isolate inline-grid auto-cols-fr grid-flow-col gap-1 rounded-card border border-red bg-white p-1">
            <span
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 z-0 w-[calc((100%-12px)/2)] rounded-[8px] bg-red shadow-[0_2px_6px_rgba(171,37,38,.28)] transition-transform duration-[220ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
              style={{ transform: sel ? "translateX(calc(100% + 4px))" : "none" }}
            />
            {OPTS.map((o, i) => (
              <button
                key={o}
                ref={(el) => {
                  btns.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={o === mw}
                tabIndex={o === mw ? 0 : -1}
                onClick={() => o !== mw && pick(i, false)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "relative z-[1] min-h-11 min-w-24 rounded-btn px-[18px] font-cond text-base font-semibold tracking-[.02em] transition-[color,background-color,transform] duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none",
                  o === mw ? "cursor-default text-white" : "cursor-pointer text-ink hover:bg-[#f7e4e4] hover:text-red active:scale-[.96] motion-reduce:active:scale-100",
                )}
              >
                {o} MW
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={root}
        className="rv mt-2 grid grid-cols-[minmax(0,1fr)] [grid-template-areas:'la''pa''ta''lb''pb''tb'] min-[600px]:grid-cols-[58%_36%] min-[600px]:gap-x-[6%] min-[600px]:[grid-template-areas:'la_lb''svg_svg''ta_tb']"
      >
        <div aria-hidden="true" className={cn(leg, "[grid-area:la]")}>
          Inside the data hall<b>{x.bCount}</b>
        </div>
        <div aria-hidden="true" className={cn(leg, "[grid-area:lb]")}>
          Outside<b>{x.aCount}</b>
        </div>
        <svg
          data-cmp="wide"
          className="cmp3-svg hidden h-auto w-full overflow-visible [grid-area:svg] min-[600px]:block"
          viewBox="0 0 1000 133"
          role="img"
          aria-labelledby="cmp3-t"
          dangerouslySetInnerHTML={{ __html: cmp }}
        />
        <svg data-cmp="a" className="cmp3-svg block h-auto w-full overflow-visible [grid-area:pa] min-[600px]:hidden" viewBox="0 0 580 133" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: cmpA }} />
        <div className="mt-4 mb-7 min-w-0 [grid-area:ta] min-[600px]:mt-6 min-[600px]:mb-0">
          <h3 className="mb-2 text-[1.495rem] min-[600px]:text-h3">Load banks in the hall</h3>
          <Facts
            rows={[
              ["Where it sits", "Inside the data hall"],
              ["Equipment", x.bEq],
              ["Space", "Competes with fit-out crews"],
            ]}
          />
        </div>
        <svg data-cmp="b" className="cmp3-svg block h-auto w-full max-w-[360px] overflow-visible [grid-area:pb] min-[600px]:hidden" viewBox="0 0 360 99" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: cmpB }} />
        <div className="mt-4 min-w-0 [grid-area:tb] min-[600px]:mt-6">
          <h3 className="mb-2 text-[1.495rem] min-[600px]:text-h3">
            <Reg />
          </h3>
          <Facts
            rows={[
              ["Where it sits", "Outside the data hall"],
              ["Heat source", "Gas-fired hot water"],
              ["Control", x.aCtl],
            ]}
          />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {x.sum}
      </p>
    </>
  );
}
