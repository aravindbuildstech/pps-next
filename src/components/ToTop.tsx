"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Back to top: shows after 90% of a screen of scroll. Also marks html.foot-in while the footer is on screen (hides the header quote button). */
export function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let tick = false;
    const de = document.documentElement;
    const upd = () => {
      tick = false;
      setShow(window.scrollY > window.innerHeight * 0.9);
      const f = document.getElementById("site-footer");
      const m = document.getElementById("main");
      if (f && m) {
        const top = Math.max(f.getBoundingClientRect().top, m.getBoundingClientRect().bottom);
        de.classList.toggle("foot-in", top < window.innerHeight - 24);
      }
    };
    const req = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(upd);
      }
    };
    upd();
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req, { passive: true });
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
    };
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={cn(
        "group fixed right-3 bottom-3 z-[150] inline-flex h-11 min-w-11 cursor-pointer items-center gap-1.5 rounded-btn border border-white/72 bg-ink/82 pr-4 pl-3 font-cond text-[15px] leading-none font-semibold tracking-[.02em] text-white shadow-[0_6px_18px_rgba(0,0,0,.28)] backdrop-blur-md md:right-5 md:bottom-5",
        "transition-[opacity,transform,visibility,background-color,border-color] duration-250 hover:border-white hover:bg-ink/96 focus-visible:bg-ink/96 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none",
        show ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0 motion-reduce:translate-y-0",
      )}
    >
      <svg className="size-5 flex-none group-hover:animate-[flick_.38s_ease] group-focus-visible:animate-[flick_.38s_ease] motion-reduce:!animate-none" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
      <span aria-hidden="true">Top</span>
    </button>
  );
}
