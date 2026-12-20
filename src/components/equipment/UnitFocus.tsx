"use client";

import { useEffect } from "react";

/** On /equipment/[unit]: scroll to the card and focus its heading, like the original #equipment/<unit> links. */
export function UnitFocus({ cardId }: { cardId: string }) {
  useEffect(() => {
    const card = document.getElementById(cardId);
    if (!card) return;
    const place = () => card.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
    place();
    const r = requestAnimationFrame(place);
    const t = setTimeout(place, 60);
    const h = card.querySelector<HTMLElement>("h3");
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t);
    };
  }, [cardId]);
  return null;
}
