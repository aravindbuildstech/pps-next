"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HASH_ROUTES } from "@/lib/site";

/**
 * Small site-wide behaviors:
 * - Review mode: ?review=1 shows placeholders and Verify tags for the tab session (?review=0 turns it off).
 * - Old single-file links (/#rentals, /#equipment/lc20) redirect to the real routes.
 * - Reveal footer: the footer sits pinned under <main> when it fits the viewport and motion is allowed.
 */
export function ClientEffects() {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search).get("review");
      if (q === "1") sessionStorage.setItem("pps-review", "1");
      if (q === "0") sessionStorage.removeItem("pps-review");
      document.body.classList.toggle("review", sessionStorage.getItem("pps-review") === "1");
    } catch {}
  }, [path]);

  useEffect(() => {
    if (path !== "/") return;
    const h = decodeURIComponent(location.hash.slice(1)).split("?");
    const id = h[0];
    if (!id) return;
    const unit = id.match(/^equipment\/(.+)$/);
    if (unit) return router.replace(`/equipment/${unit[1]}`);
    const to = HASH_ROUTES[id];
    if (to && to !== "/") router.replace(to + (h[1] ? `?${h[1]}` : ""));
  }, [path, router]);

  useEffect(() => {
    const de = document.documentElement;
    const f = document.getElementById("site-footer");
    if (!f) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const check = () => de.classList.toggle("foot-reveal", !mq.matches && f.offsetHeight <= innerHeight - 80);
    check();
    addEventListener("resize", check, { passive: true });
    mq.addEventListener("change", check);
    const ro = new ResizeObserver(check);
    ro.observe(f);
    // Keyboard: focus in the footer while <main> still covers it scrolls to the end.
    const onFocus = () => {
      if (!de.classList.contains("foot-reveal")) return;
      const m = document.getElementById("main")!.getBoundingClientRect();
      if (m.bottom > f.getBoundingClientRect().top + 1) scrollTo(0, de.scrollHeight);
    };
    f.addEventListener("focusin", onFocus);
    return () => {
      removeEventListener("resize", check);
      mq.removeEventListener("change", check);
      ro.disconnect();
      f.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
