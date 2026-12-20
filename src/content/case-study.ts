/** Case study page copy (src/app/case-study/page.tsx). Source: the generic Liquid Heat Bank™ case study PDF only. Markup guide: src/content/README.md. */

const CUTAWAY_LHB_ALT =
  "Cutaway of a data center under construction with a Liquid Heat Bank™ trailer outside, piped to the chiller plant, with fuel trailers, a generator and filtration beside it, and the hall left clear for interior work. Numbered callouts 1 to 8 match the key.";

export const caseStudy = {
  meta: { title: "Case study: chiller commissioning under constraints" },
  hero: {
    breadcrumb: "Case study",
    eyebrow: "Case study",
    title: "Chiller commissioning under constraints",
    lede: "How external thermal loading enabled earlier chiller testing at a data center development.",
    quoteLink: "Scope a similar test",
    imageAlt: CUTAWAY_LHB_ALT,
  },
  what: {
    eyebrow: "Real-world commissioning",
    title: "What happened",
    steps: [
      { title: "The delay", text: "Air-side equipment required for chiller testing was not yet available. The indoor thermal-loading plan could not proceed." },
      { title: "The fixed date", text: "The ready-for-service milestone remained the priority while construction readiness slipped." },
      { title: "The alternative", text: "Patriot Power Services mobilized external Liquid Heat Bank™ equipment to provide controlled thermal load." },
      { title: "The execution", text: "Chiller commissioning proceeded using the external thermal load." },
      { title: "Caught early", text: "Startup issues surfaced during chiller testing." },
    ],
    result: {
      title: "The result",
      text: "Chiller commissioning advanced, and startup issues were identified during testing. Earlier testing helped the commissioning team identify equipment issues within a shortened commissioning window.",
    },
    meaning: {
      title: "What it means for your project",
      text: "External thermal loading offers an alternative when construction readiness or equipment availability creates constraints. It helps advance applicable chiller testing with less reliance on temporary electrical infrastructure for thermal loading.",
    },
    outcomes: [
      { title: "Earlier testing", text: "Chiller commissioning advanced during deployment." },
      { title: "Issues identified", text: "Startup issues surfaced during testing." },
    ],
  },
  compare: {
    eyebrow: "The operational difference",
    title: "Move the load. Protect the schedule",
    lede: "Equivalent thermal capacity. Less interference with interior construction.",
    cards: [
      {
        alt: "Cutaway of a data center under construction with rows of indoor load banks in the data hall, generators outside, and the chiller plant at the side. Numbered callouts 1 to 5 match the key.",
        title: "Conventional commissioning",
        eq: "14 × 500 kW = 7 MW",
        text: "Distributed indoor load banks occupy data hall space and compete with ongoing construction and fit-out.",
        key: ["Temporary electrical generation", "Indoor load banks", "Air-side equipment", "Chilled water plant", "Ongoing construction"],
      },
      {
        alt: CUTAWAY_LHB_ALT,
        title: "Liquid Heat Bank™",
        eq: "1 × 7 MW = 7 MW",
        text: "One Liquid Heat Bank™ delivers 7 MW of nominal thermal capacity outside the data hall, so testing and interior construction can progress in parallel.",
        key: [
          "Chilled water plant",
          "Liquid Heat Bank™",
          "Water filtration system",
          "Pressure reduction system (PRS)",
          "Active CNG supply{verify}",
          "Redundant CNG supply{verify}",
          "Temporary generator",
          "Ongoing interior construction",
        ],
      },
    ],
    footnote: "Representative nominal-load comparison, not to scale or actual site photography. Required chiller operating power still applies.",
  },
  site: {
    eyebrow: "How it works on site",
    title: "Self-contained and decoupled from the data hall",
    lede: "Dedicated fuel, auxiliary power, and external thermal loading minimize interference with ongoing interior construction.",
    imageAlt:
      "Overhead view of the site: the chilled water plant at the top, the Liquid Heat Bank™ trailer below it with cold water in and heated water back through the filtration system, a pressure reduction system, two fuel supply trailers and a temporary generator. Numbered callouts 1 to 7 match the key.",
    keyTitle: "Site equipment key",
    key: [
      { title: "Chilled water plant", text: "Facility water-side connection" },
      { title: "Liquid Heat Bank™", text: "7 MW, about 24 MMBTU/h, 8 × 40 ft" },
      { title: "Water filtration system", text: "Sized to flow, up to 3,000 GPM per trailer{verify}" },
      { title: "Pressure reduction system (PRS)", text: "8 × 16 ft enclosure" },
      { title: "Active CNG supply{verify}", text: "8 × 40 ft trailer" },
      { title: "Redundant CNG supply{verify}", text: "8 × 40 ft trailer" },
      { title: "Temporary generator", text: "480 V auxiliary power{verify}" },
    ],
    linesTitle: "Lines in the drawing",
    lines: [
      { color: "Blue", text: "Cold water supply" },
      { color: "Red", text: "Heated water return" },
      { color: "Orange, broken", text: "Natural gas supply" },
      { color: "Gray, broken", text: "Auxiliary electrical power" },
    ],
    footnote:
      "Illustrative CNG configuration. CNG and propane options are available, and supporting equipment is configured to project requirements. The illustration shows conceptual equipment relationships, not a complete engineering schematic or actual site photography.",
  },
  phases: {
    eyebrow: "A two-phase approach to commissioning",
    title: "Commission first. Hold the loop",
    lede: "A flexible approach to advancing chiller commissioning and maintaining facility water conditions when permanent utility power or IT load readiness creates constraints.",
    one: {
      label: "Phase one",
      title: "Commission the chillers",
      text: "Deploy the right number of Liquid Heat Bank™ units to provide controlled thermal load for chiller startup and commissioning. External deployment helps testing and interior construction progress in parallel.",
      imageAlt: "Four Liquid Heat Bank™ units joined to one line feeding a chiller plant.",
      captionTitle: "Capacity sized to test requirements",
      caption: "Four Liquid Heat Bank™ units feeding one chiller plant. Illustrative configuration; the final unit count is project-specific.",
    },
    two: {
      label: "Phase two",
      title: "Maintain the loop",
      paragraphs: [
        "After commissioning, appropriately sized Liquid Heat Bank™ capacity and external circulation equipment can maintain required facility water temperature and flow. Continued circulation and temperature control can matter in cold weather or during extended readiness delays.",
        "Dedicated auxiliary power and external pumps may reduce the need to run facility chillers and pumps continuously.",
      ],
    },
  },
  run: {
    eyebrow: "How a deployment runs",
    title: "From delay to commissioned",
    lede: "Share the commissioning plan early so we can configure the package around your requirements.",
    steps: [
      { title: "Plan", label: "Site configuration", text: "Configure thermal load, facility water connections, fuel supply, and auxiliary power." },
      { title: "Mobilize", label: "Package delivery", text: "Coordinate delivery of the Liquid Heat Bank™ and supporting equipment configured for the site." },
      { title: "Commission", label: "Startup under load", text: "Support applicable chiller startup and performance testing against controlled thermal load." },
      { title: "Hold", label: "Loop support", text: "Support required loop temperature and flow after commissioning, subject to engineering validation." },
    ],
  },
  close: {
    eyebrow: "Liquid Heat Bank™",
    title: "When does your testing start?",
    sub: "Tell us about the plant, the load, and the dates. Leave blanks if you're not sure yet.",
  },
};
