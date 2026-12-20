/** Home page copy (src/app/page.tsx). Markup guide: src/content/README.md. */

export const home = {
  hero: {
    eyebrow: "Patriot Power Services",
    /** Each line is its own line on screen. ==text== is the red highlight. */
    title: ["Data center ==load testing==,", "Before ==the servers== depend on it."],
    lede: "As your data center load testing partner, we offer air- and liquid-cooled load banks, our Liquid Heat Bank™, and support from trained technicians. Find issues early, and protect your ready-for-service date.",
    primary: { label: "Explore our solutions", href: "#home-services" },
    secondary: "Talk to an expert",
  },

  lhb: {
    eyebrow: "Liquid Heat Bank™",
    /** Three lines on desktop. */
    title: ["Test the chiller", "plant before the", "data hall is ready"],
    imageAlt: "Concept render of the Liquid Heat Bank™, a white trailer-mounted container with the Liquid Heat Bank™ logo",
    bigNumber: "7",
    bigUnit: "MW",
    /** Read by screen readers in place of the big number. */
    statSr: "Up to 7 MW ",
    statText:
      "per unit, about the work of 14 load banks, in one pre-piped container. It connects on the facility-water side, so chiller startup doesn't wait for the data hall fit-out.",
    stats: [
      { value: "~24 MMBTU/h", label: "Per unit{verify}" },
      { value: "About 14 load banks", label: "equivalent work in one container" },
      { value: "18 to 20 weeks", label: "Lead time" },
    ],
    cta: "Scope a Liquid Heat Bank™ test",
    link: { label: "See the\u00a0Liquid Heat Bank™", href: "/liquid-heat-bank" },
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
        alt: "Cutaway of a data center under construction with a Liquid Heat Bank™ trailer outside, piped to the chiller plant, with fuel trailers, a generator and filtration beside it, and the hall left clear for interior work. Numbered callouts 1 to 8 match the key.",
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

  brief: {
    title: "Load testing, start to finish",
    items: [
      { title: "Who we are", text: "Specialized load testing equipment, engineered solutions, and trained on-site technicians in one accountable solution." },
      {
        title: "Who we serve",
        text: "Owners, developers, and general, electrical, and mechanical contractors building large-scale, high-density data centers on compressed schedules.",
      },
      { title: "What we do", text: "We put meaningful load on power and cooling early, so problems surface before critical IT equipment arrives." },
    ],
    button: { label: "About Patriot Power Services", href: "/about" },
  },

  pillars: {
    eyebrow: "Why teams bring us in",
    title: "Proven power and cooling, on your schedule",
    needLabel: "The need",
    answerLabel: "Our answer",
    /** Full-width dark card, shown only while the Liquid Heat Bank™ is live. */
    lhbCard: {
      title: "Liquid Heat Bank™",
      need: "The chiller plant needs load, but the data hall infrastructure won't be ready in time.",
      answer: "High-capacity, controllable heat load on the facility-water side, earlier.",
    },
    cards: [
      {
        title: "Protect your ready-for-service date",
        need: "RFS is fixed while early IT and GPU access pulls work forward.",
        answer: "Validate power and cooling earlier, without waiting on data hall completion.",
      },
      {
        title: "Solve for the load",
        need: "You don't just need equipment, you need the right load plan and the people to support it.",
        answer: "A turnkey load solution: equipment, expertise, and field execution, with engineered load plans and optional trained on-site technicians.",
      },
      {
        title: "De-risk the infrastructure",
        need: "Without another way to load the chiller plant, the first load it sees may be critical IT.",
        answer: "Give the chiller plant real load before critical IT arrives.",
      },
    ],
    /** Full-width card at the end. */
    wideCard: {
      title: "Complete commissioning solution",
      need: "Load equipment and commissioning are often bought separately.",
      answer: "We can package our load banks with commissioning from Bravo Zulu Cx in one proposal.",
    },
  },

  why: {
    eyebrow: "Why it matters",
    title: "Don't let servers be the first real load",
    columns: [
      {
        title: "Why do it",
        text: "Data center power and cooling must perform under meaningful load before critical IT depends on them. Finding problems late threatens RFS dates and revenue. Without a load plan, the first real load a chiller plant sees could be your servers.",
      },
      {
        title: "Why now",
        text: "High-density data centers are larger, more power-intensive, and built on tighter timelines than ever. With load testing equipment in short supply and lead times growing, planning load early in commissioning is essential to protecting the schedule.",
      },
    ],
    link: { label: "Talk to us about your schedule", href: "/contact" },
  },

  different: {
    eyebrow: "Built different",
    title: "A solution provider, not a rental company",
    lede: "We have the equipment on hand and the expertise to engineer the right load solution. Load testing is all we do.",
    them: {
      title: "A general rental company",
      items: [
        "Rents load banks alongside backhoes and excavators",
        "Load equipment pieced together one transaction at a time",
        "Drops off the equipment and leaves the plan to you",
      ],
    },
    us: {
      title: "Patriot Power Services",
      items: [
        "Specializes only in load testing",
        "Plans around large projects",
        "Helps develop the complete load plan",
        "Air- and liquid-cooled load banks{lhb:, the Liquid Heat Bank™}, and ancillary equipment such as external control power",
        "Trained on-site technicians when you need them",
      ],
    },
  },

  services: {
    eyebrow: "Services",
    title: "Load testing equipment and expertise for every phase",
    panels: [
      {
        id: "svc-liquid-heat-bank",
        lhb: true,
        tab: "Liquid Heat Bank™",
        title: "Commission the chiller plant before the data hall is ready",
        items: [
          "Up to 7 MW per unit, about the work of 14 load banks",
          "One pre-piped container that connects on the facility-water side",
          "Chiller plant testing and commissioning, independent of the data hall fit-out",
        ],
        link: { label: "See the\u00a0Liquid Heat Bank™", href: "/liquid-heat-bank" },
      },
      {
        id: "svc-load-banks",
        tab: "Load banks",
        title: "Load banks for air-cooled, liquid-cooled, and hybrid sites",
        items: [
          "Air- and liquid-cooled load banks built for large-scale data centers",
          "Ancillary equipment, such as external control power",
          "A rental scoped to your project and test phase",
        ],
        link: { label: "How renting works", href: "/rentals" },
      },
      {
        id: "svc-technicians",
        tab: "On-site technicians",
        title: "Trained technicians to support your team on site",
        items: ["Optional with any rental", "Extra hands for your team's labor on site", "One accountable partner for the equipment and the people"],
        link: { label: "Ask about on-site technicians", href: "/contact?interest=load_bank_rentals" },
      },
      {
        id: "svc-asset-management",
        tab: "Asset management",
        title: "Your fleet, stored, maintained, and deployed when you need it",
        items: [
          "We store, maintain, and deploy the units you own, when and where you need them",
          "Your units exclusively, never shared, so no fluid contamination risk",
          "Maintained, stored, and shipped from our Austin warehouse",
        ],
        link: { label: "See asset management", href: "/asset-management" },
      },
    ],
    howYouBuy: {
      title: "How you buy",
      items: [
        "A rental, scoped per project and test phase",
        "Optional on-site technician support",
        "Or packaged in a [Bravo Zulu Cx commissioning proposal](/commissioning-bundle)",
      ],
    },
  },

  caseStudy: {
    imageAlt: "Cutaway of a data center with a Liquid Heat Bank™ trailer outside the hall, piped to the chiller plant",
    eyebrow: "Case study",
    title: "Chiller commissioning under constraints",
    text: "How external thermal loading enabled earlier chiller testing at a data center development, while the RFS date stayed fixed.",
    button: { label: "Read the case study", href: "/case-study" },
  },

  overwatch: {
    eyebrow: "Part of Overwatch",
    title: "One proposal, two specialists",
    bravoZulu: {
      name: "Bravo Zulu Cx",
      text: "When your project needs [commissioning](/commissioning-bundle), we work with our sister company Bravo Zulu Cx. We bring the load, Bravo Zulu Cx proves the system, and you get one proposal.",
    },
    reactionForce: {
      name: "Overwatch Reaction Force",
      text: "Overwatch Reaction Force construction management teams are often on site when a project realizes it needs load banks. They can bring us in early.",
    },
    parent: { before: "Patriot Power Services is an", link: "Overwatch company", href: "https://weareoverwatch.com" },
  },

  close: {
    title: "When does your testing start?",
    sub: "Tell us the site, the load, and the dates. Leave blanks if you're not sure yet.",
  },
};
