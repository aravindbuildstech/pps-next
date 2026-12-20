/** Copy used on more than one page. Edit here and every page that uses it changes. */

export const company = {
  name: "Patriot Power Services",
  email: "info@patriotpowerservice.com",
  address: ["8606 Wall Street, Building 16", "Austin, Texas 78733"],
};

/** "Related pages" cards at the bottom of interior pages. */
export const related = {
  equipment: { href: "/equipment", title: "Equipment library", sub: "Filter the fleet and get spec sheets" },
  rentals: { href: "/rentals", title: "Load bank rentals", sub: "How renting works, terms, and what is included" },
  assetManagement: { href: "/asset-management", title: "Asset management", sub: "Storage, upkeep, and shipping for units you own" },
  lhb: { href: "/liquid-heat-bank", title: "Liquid Heat Bank™", sub: "7 MW of heat per trailer for chiller plant testing", lhb: true },
};

export const footer = {
  careers: {
    title: "Looking for a job?",
    text: "Hiring for Patriot Power Services runs through Overwatch.",
    button: "Careers at Overwatch",
    href: "https://example.com/overwatch-careers",
  },
  servicesTitle: "Equipment and services",
  services: [
    { href: "/liquid-heat-bank", label: "Liquid Heat Bank™", lhb: true },
    { href: "/equipment", label: "Equipment library" },
    { href: "/rentals", label: "Load bank rentals" },
    { href: "/asset-management", label: "Asset management" },
    { href: "/commissioning-bundle", label: "Commissioning bundle" },
  ],
  companyTitle: "Company",
  company: [
    { href: "/about", label: "About" },
    { href: "/case-study", label: "Case study", lhb: true },
    { href: "/contact", label: "Contact" },
  ],
  overwatchTitle: "An Overwatch company",
  overwatch: [{ href: "/commissioning-bundle", label: "Bravo Zulu Cx" }],
  copyright: "© 2026 Patriot Power Services",
  privacy: { label: "Privacy", href: "https://patriotpowerservice.com/privacy-policy/" },
  accessibility: "Accessibility",
};

export const notFound = {
  title: "Page not found",
  text: "That page has moved or never existed.",
  button: "Back to home",
};
