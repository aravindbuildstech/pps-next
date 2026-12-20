import { company } from "@/content/shared";

export const SITE_NAME = company.name;
export const SITE_EMAIL = company.email;

export type NavItem = { href: string; label: string; lhb?: boolean };

export const SERVICES: (NavItem & { blurb: string })[] = [
  { href: "/rentals", label: "Load bank rentals", blurb: "Load banks, with optional on-site technicians" },
  { href: "/asset-management", label: "Asset management", blurb: "Storage, upkeep, and shipping for owned units" },
  { href: "/commissioning-bundle", label: "Commissioning bundle ", blurb: "One proposal with Bravo Zulu Cx" },
];

/** Old single-file hash routes, redirected to real paths (see components/HashRedirect.tsx). */
export const HASH_ROUTES: Record<string, string> = {
  home: "/",
  services: "/rentals",
  "liquid-heat-bank": "/liquid-heat-bank",
  "lhb-one-pager": "/lhb-one-pager",
  rentals: "/rentals",
  "commissioning-bundle": "/commissioning-bundle",
  "asset-management": "/asset-management",
  equipment: "/equipment",
  about: "/about",
  contact: "/contact",
  "case-study": "/case-study",
  accessibility: "/accessibility",
  specs: "/liquid-heat-bank#specs",
  "how-it-works": "/liquid-heat-bank#how-it-works",
  faq: "/about",
  handle: "/asset-management#handle",
  helper: "/equipment#helper",
  library: "/equipment#library",
};

export const QUOTE_INTERESTS = [
  { value: "lhb", label: "Liquid Heat Bank™", lhb: true },
  { value: "load_bank_rentals", label: "Load bank rentals" },
  { value: "asset_management", label: "Asset management" },
  { value: "commissioning_bundle", label: "Commissioning bundle" },
  { value: "other", label: "Something else" },
] as const;
