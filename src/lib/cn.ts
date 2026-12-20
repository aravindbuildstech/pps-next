import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom theme scales so overrides like `text-h3` vs `text-white` are not merged away.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["h1", "h2", "h3", "h3f", "stat", "lede", "body", "card", "label"],
      radius: ["card", "btn", "field"],
    },
  },
});

export function cn(...parts: (string | false | null | undefined)[]) {
  return twMerge(parts.filter(Boolean).join(" "));
}
