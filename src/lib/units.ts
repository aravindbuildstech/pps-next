import { LHB_LIVE } from "@/lib/flags";

/** URL slug (kept from the original site) to card id. */
export const UNIT_SLUGS = { "liquid-heat-bank": "lhb", lc20: "lc20", "2805": "m2805" } as const;
export type UnitSlug = keyof typeof UNIT_SLUGS;
export type UnitId = (typeof UNIT_SLUGS)[UnitSlug];

export const UNIT_NAMES: Record<UnitId, string> = {
  lhb: "Liquid Heat Bank™",
  lc20: "500 kW Liquid-Cooled Load Bank",
  m2805: "500 kW Air-Cooled Load Bank",
};

export const liveUnitSlugs = (): UnitSlug[] =>
  (Object.keys(UNIT_SLUGS) as UnitSlug[]).filter((s) => LHB_LIVE || s !== "liquid-heat-bank");

export type Spec = [string, string];

export const LOAD_BANKS = [
  {
    id: "lc20" as const,
    name: "Liquid-Cooled",
    tags: ["Liquid-cooled", "Low voltage"],
    img: { src: "/img/unit-liquid-cooled.webp", w: 652, h: 800, alt: "500 kW Liquid-Cooled Load Bank on casters, with labeled outlet, air vent, and inlet valves" },
    ph: "500 kW Liquid-Cooled Load Bank photo, temp",
    kb: ["Up to 500 kW, in 5 kW steps", "415V, 3 phase, 50 or 60 Hz, with a 480V option", "Hooks to your water loop: 4 inch connections, 40 to 300 GPM", "Shuts its load off on low flow, high pressure, or high heat"],
    specs: [
      ["Capacity", "500 kW, 5 kW steps"],
      ["Voltage", "415V, 3 phase, 50/60 Hz. 480V available"],
      ["Water flow", "40 to 300 GPM"],
      ["Water out", "170°F max"],
      ["Connections", "4 inch NPT inlet and outlet"],
      ["Size (L × W × H)", "65 × 39.5 × 74.5 in"],
    ] as Spec[],
    pdf: "/docs/liquid-cooled-load-bank-data-sheet.pdf",
  },
  {
    id: "m2805" as const,
    name: "Air-Cooled",
    tags: ["Air-cooled", "Low voltage"],
    img: { src: "/img/unit-air-cooled.webp", w: 785, h: 800, alt: "500 kW Air-Cooled Load Bank, a gray cabinet on casters with cam-lock connectors" },
    ph: "500 kW Air-Cooled Load Bank photo, temp. Confirm it is our unit",
    kb: ["Up to 500 kW, in 5 kW steps", "240/480V or 300/600V, 3 phase, 60 Hz", "Built-in blower, so no water loop is needed", "Cam-lock connections, casters, and forklift pockets"],
    specs: [
      ["Capacity", "500 kW, 5 kW steps"],
      ["Voltage", "240/480V or 300/600V, 3 phase, 60 Hz"],
      ["Cooling", "Air, built-in blower"],
      ["Ambient", "-20°F to 120°F"],
      ["Size (L × W × H)", "59.19 × 34.19 × 53.12 in"],
      ["Weight", "About 950 lb"],
      ["Listing", "UL 508A"],
    ] as Spec[],
    pdf: "/docs/air-cooled-load-bank-data-sheet.pdf",
  },
];

export const LHB_SPECS: Spec[] = [
  ["Capacity", "7 MW nominal per trailer, about 24 MMBTU/h"],
  ["Scale", "1 to 4 trailers: 7, 14, 21, or 28 MW, one controller"],
  ["Trailer", "8 × 40 ft"],
  ["Aux power", "480 V, for controls, VFDs, and pumps"],
  ["Controls", "One controller or your BMS"],
  ["Replaces", "About 14 liquid-cooled load banks in the hall"],
  ["Built by", "Fulton, exclusively for Patriot Power Services"],
];
