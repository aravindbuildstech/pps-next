"use client";

import { useEffect, useRef } from "react";
import { loopH, loopV } from "@/components/lhb/art";
import { Reg } from "@/components/ui";
import { cn } from "@/lib/cn";

const STEPS = [
  { n: 1, h: "Cold water out", p: "The chiller plant sends its chilled water to the trailer outside.", pos: "min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:mb-[22px] min-[900px]:ml-[3.571cqw] min-[900px]:mr-7 min-[900px]:self-end" },
  { n: 2, h: "Heated like a GPU load", p: "Boilers inside the trailer heat the water to the setpoint you choose, the way a hall full of GPUs would.", pos: "min-[900px]:col-start-3 min-[900px]:row-start-3 min-[900px]:mt-7" },
  { n: 3, h: "Warm water back", p: "The heated water returns to the plant, so the chillers have real load to start up and test against.", pos: "min-[900px]:col-start-2 min-[900px]:row-start-3 min-[900px]:mt-7 min-[900px]:ml-[3.571cqw] min-[900px]:mr-7" },
];

/** Water loop drawing. The water flows once (about 5 s) when it scrolls into view; off under reduced motion or a saved video pause. */
export function Loop() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const l = ref.current;
    if (!l) return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("vid-motion");
    } catch {}
    if (saved === "paused" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          l.classList.remove("is-flowing");
          void l.offsetWidth;
          l.classList.add("is-flowing");
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(l);
    return () => io.disconnect();
  }, []);

  const tag = "font-cond text-sm leading-[1.2] font-semibold tracking-[.02em] text-gray";
  return (
    <div
      ref={ref}
      className="rv mt-11 min-[600px]:@container min-[900px]:grid min-[900px]:grid-cols-[23.214%_47.857%_28.929%] min-[900px]:grid-rows-[auto_auto_auto]"
    >
      <div aria-hidden="true" className="mb-2.5 hidden justify-between gap-4 min-[600px]:flex min-[900px]:contents">
        <span className={cn(tag, "min-[600px]:ml-[2.143cqw] min-[900px]:relative min-[900px]:z-[1] min-[900px]:col-start-1 min-[900px]:row-start-2 min-[900px]:mt-[calc(3.393cqw-10px)] min-[900px]:-translate-y-full min-[900px]:self-start")}>
          Chiller plant
        </span>
        <span className={cn(tag, "min-[600px]:mr-[1.786cqw] min-[900px]:relative min-[900px]:z-[1] min-[900px]:col-start-3 min-[900px]:row-start-2 min-[900px]:mt-[calc(1.429cqw-10px)] min-[900px]:mr-0 min-[900px]:-translate-y-full min-[900px]:self-start")}>
          <Reg /> trailer, outside
        </span>
      </div>
      <svg
        className="loop-svg hidden h-auto w-full overflow-visible min-[600px]:block min-[900px]:col-span-full min-[900px]:row-start-2"
        viewBox="0 80 1120 262"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: loopH }}
      />
      <svg
        className="loop-svg mx-auto block h-auto w-full max-w-[420px] overflow-visible min-[600px]:hidden"
        viewBox="0 0 360 532"
        aria-hidden="true"
        focusable="false"
        dangerouslySetInnerHTML={{ __html: loopV }}
      />
      <ol className="mt-7 mb-0 grid list-none gap-[22px] p-0 min-[900px]:contents">
        {STEPS.map((s) => (
          <li key={s.n} className={s.pos}>
            <h3 className="mb-1.5 flex items-center gap-2.5 text-h3 text-white">
              <span
                aria-hidden="true"
                className={cn("grid size-7 flex-none place-items-center rounded-full font-cond text-sm leading-none font-bold text-white", s.n === 1 ? "bg-step-blue" : "bg-red")}
              >
                {s.n}
              </span>
              {s.h}
            </h3>
            <p className="m-0 max-w-[36ch] text-[15px] leading-normal text-soft min-[900px]:max-w-[40ch]">{s.p}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
