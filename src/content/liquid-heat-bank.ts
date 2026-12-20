/** Liquid Heat Bank™ page copy (src/app/liquid-heat-bank/page.tsx). Markup guide: src/content/README.md. */

export const liquidHeatBank = {
  meta: { title: "Liquid Heat Bank™" },
  hero: {
    breadcrumb: "Liquid Heat Bank™",
    eyebrow: "Liquid Heat Bank™",
    /** Three lines on desktop. */
    title: ["Test the chiller", "plant before the", "data hall is ready"],
    imageAlt: "Liquid Heat Bank™ container, a white trailer-mounted unit with the Liquid Heat Bank™ logo",
    /** The red box counts up to this number. */
    bigNumber: 7,
    bigUnit: "MW",
    /** Read by screen readers in place of the big number. */
    statSr: "Up to 7 MW ",
    statText:
      "per unit, about the work of 14 load banks, in one pre-piped container. It connects on the facility-water side, so chiller startup doesn't wait for the data hall fit-out.",
    /** value: one entry per line. */
    stats: [
      { value: ["~24", "MMBTU/h"], label: "Per unit{verify}" },
      { value: ["About 14", "Load banks"], label: "equivalent work in one container" },
      { value: ["18 to 20 weeks"], label: "Lead time" },
    ],
    /** Two lines on desktop. */
    cta: ["Scope a Liquid", "Heat Bank™ test"],
    link: { label: "See the\u00a0Liquid Heat Bank™", href: "#specs" },
  },
  phases: {
    eyebrow: "How you use it",
    title: "Two phase solution",
    label: "Phase",
    items: [
      {
        title: "Commission the chillers",
        text: "Test earlier with controlled thermal loading outside the data hall, while interior construction continues. Reduce reliance on temporary electrical power for thermal loading.",
      },
      { title: "Maintain the loop", text: "Maintain required water temperature and flow after commissioning with sized thermal capacity and external circulation equipment." },
    ],
  },
  advantages: {
    eyebrow: "Why it matters",
    title: "The advantages",
    // Icons follow the order of src/components/lhb/art.ts.
    items: [
      { title: "Advance commissioning", text: "Support earlier chiller testing when site readiness creates constraints." },
      { title: "Minimize construction interference", text: "Keep thermal-loading equipment outside the data hall." },
      { title: "Preserve temporary power", text: "Reduce reliance on temporary electrical infrastructure for thermal loading." },
      { title: "Scale to project requirements", text: "Configure parallel units around the required thermal capacity." },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "A giant water heater\nfor your chiller plant",
    lede: "Chillers need heat to remove before they can prove they work. We bring that heat in a trailer parked outside.",
  },
  compare: {
    eyebrow: "Compared with load banks",
    title: "==1== trailer outside replaces ==14=={verify} load banks inside",
    intro:
      "Until now, that heat came from rows of liquid-cooled load banks inside the data hall, at the end of the schedule. The Liquid Heat Bank™ provides the load outside the data hall, so testing and interior construction can progress in parallel.",
    footnote: "Required chiller startup and operating power still apply.",
  },
  capacity: {
    eyebrow: "Capacity",
    title: "Modular capacity",
    listLabel: "Capacity by number of units",
    unit: "unit",
    units: "units",
  },
  specs: {
    eyebrow: "Specs and deployment",
    title: "Tech specs",
    lede: "Per trailer. Run up to 4 in parallel.",
    tableCaption: "Liquid Heat Bank™ tech specs, per unit",
    rows: [
      { label: "Heat output per unit", value: "~24 MMBTU/h{verify}" },
      { label: "Trailer dimensions", value: "8 × 40 ft" },
      { label: "Fuel", value: "Natural gas or propane{verify}" },
      { label: "Auxiliary power", value: "Dedicated external 480 V supply{verify}" },
      { label: "Facility integration", value: "Chilled water system" },
      { label: "Water filtration", value: "Up to 3,000 GPM per filtration trailer{verify}" },
    ],
    compliance: {
      title: "Compliance",
      items: [
        "cETLus listed and labeled to UL-795",
        'ASME Section IV pressure vessel "H Stamp"',
        "CSD-1 compliant controls and fuel train",
        "CSA compliant controls and fuel train",
        "AXA XL compliant",
        "AHRI certified to AHRI-1500",
        "Low to ultra-low NO~x~ emission",
      ],
    },
    deploy: {
      title: "Built to deploy",
      items: [
        "Not a steam boiler: low-temperature hydronic condensing boilers, with no 24/7 operator and no steam permits.",
        "Each 8 × 40 ft trailer arrives as four boiler units already piped together, with pumps, VFDs (variable frequency drives), and controls.",
        "Network up to 4 trailers on a common manifold, and one person runs them as one system.",
        "Ties into your building management system (BMS).",
        "Built exclusively for Patriot Power Services by Fulton.",
      ],
    },
  },
  close: {
    eyebrow: "Liquid Heat Bank™",
    title: "Scope your Liquid Heat Bank™ test",
    sub: "Tell us about the plant, the load, and the dates. Leave blanks if you're not sure yet.",
  },
};
