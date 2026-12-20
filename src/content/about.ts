/** About page copy (src/app/about/page.tsx). Markup guide: src/content/README.md. */

export const about = {
  meta: { title: "About" },
  hero: {
    breadcrumb: "About",
    eyebrow: "Who we are",
    title: "Veteran-owned, with Overwatch behind us",
    lede: "Patriot Power Services rents {lhb:heat and }load banks for data center commissioning, from our home base in Austin, Texas. We are a Service-Disabled Veteran-Owned Business and an Overwatch company, with 35+ years of combined experience in power infrastructure and commissioning.",
    button: { label: "Talk to us", href: "/contact" },
  },
  leadership: {
    eyebrow: "Our leadership",
    title: "Built by Overwatch leadership",
    lede: "While Patriot Power Services is a new name in the industry, our leadership brings years of experience in power infrastructure, load bank rentals, and mission-critical commissioning.",
    // Leader names, roles and bios live in src/lib/leaders.ts.
    story:
      "We were built by the leadership team behind Overwatch Mission Critical. Today we're part of Overwatch, alongside Bravo Zulu Cx, our commissioning sister company. For setup, support, and removal, you can add our factory-trained technicians.",
    factsLabel: "Company facts",
    facts: [
      { value: "SDVOSB", label: "Service-Disabled Veteran-Owned Business{verify}" },
      { value: "50,000", label: "Sq ft Austin warehouse (approx.){verify}" },
      { value: "35+", label: "Years of combined experience{verify}" },
    ],
  },
  close: {
    eyebrow: "Talk to us",
    title: "Tell us about your project",
    sub: "Tell us what you're testing and when. We'll get your request to the right person.",
    button: { label: "Talk to us", href: "/contact" },
  },
};
