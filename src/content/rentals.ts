/** Load bank rentals page copy (src/app/rentals/page.tsx). Markup guide: src/content/README.md. */

export const rentals = {
  meta: { title: "Load bank rentals" },
  hero: {
    breadcrumbs: ["Services", "Load bank rentals"],
    eyebrow: "Load bank rentals",
    title: "Rent the load for your test window",
    lede: "Tell us the megawatts, the site, and the dates. We scope the equipment, deliver it, support the test, and take it back.",
    button: { label: "Request a quote", href: "/contact?interest=load_bank_rentals" },
    link: { label: "Browse the equipment", href: "/equipment" },
    aside: {
      title: "Have these ready",
      text: "Five answers get you a scoped quote. Rough numbers are fine.",
      items: ["Load needed, in MW", "Cooling type, if you know it", "Site location", "Start date", "How long you need it"],
    },
  },
  how: {
    eyebrow: "How renting works",
    title: "Four steps, one team",
    lede: "The same Patriot Power Services team stays with the rental from the first call to pickup.",
    stepLabel: "Step",
    youProvideLabel: "You provide",
    // icon: one of the names in LineIcon (src/components/interior.tsx)
    steps: [
      { icon: "clipboard", title: "Scope", text: "We match units to your test plan, load, and schedule, then send a quote.", youProvide: "MW, cooling, site, and dates" },
      { icon: "truck", title: "Deploy", text: "We ship from Austin and set the equipment up at your site.", youProvide: "Site access and a set-down area" },
      { icon: "gauge", title: "Test", text: "Optional factory-trained technicians support the equipment while your team runs the test.", youProvide: "The commissioning plan, shared early" },
      { icon: "box", title: "Pick up", text: "We disconnect, load out, and take the equipment back to Austin.", youProvide: "A release date" },
    ],
  },
  terms: {
    title: "Rental terms",
    lede: "Rent for one test or a whole program, with no ownership costs. Pick the term that matches your schedule.",
    typicalLengthLabel: "Typical length",
    items: [
      { label: "Short-term", title: "One test window", text: "Good for a single phase, like chiller plant startup or one integrated test." },
      { label: "Medium-term", title: "Several phases", text: "Good when one building moves through startup and testing in stages." },
      { label: "Long-term", title: "A full program", text: "Good for campuses with several buildings commissioning one after another." },
    ],
  },
  /** Shown only while the Liquid Heat Bank™ is live. */
  which: {
    eyebrow: "Which equipment fits",
    title: "Heat bank or load banks?",
    lede: "It depends on what you're testing and where. Here's the short version.",
    lhb: {
      title: "Liquid Heat Bank™",
      sub: "Configurable from 7 to 28 MW nominal capacity, parked outside",
      items: [
        "You need to start the chiller plant before the hall is ready",
        "You'd otherwise fill the hall with liquid-cooled load banks",
        "You want one person running several trailers, or control from your BMS",
      ],
      button: { label: "See the Liquid Heat Bank™", href: "/liquid-heat-bank" },
      link: { label: "In the library", href: "/equipment/liquid-heat-bank" },
    },
    standard: {
      title: "Standard load banks",
      sub: "Liquid-cooled and air-cooled units",
      items: [
        "You're testing inside the data hall",
        "You're testing electrical gear, like generators or UPS{verify}",
        "You need smaller loads, up to 500 kW per unit{verify}",
      ],
      links: [
        { label: "Liquid-cooled units", href: "/equipment/lc20" },
        { label: "Air-cooled units", href: "/equipment/2805" },
      ],
    },
  },
  included: {
    eyebrow: "What's included",
    title: "Our team, when you want\u00a0it",
    lede: "You get the equipment and the people who know it. On-site technicians are optional and factory-trained.",
    items: [
      { title: "Delivery to your site", text: "Shipped from our Austin warehouse, nationwide{verify}" },
      { title: "Setup by our technicians", text: "Optional. Factory-trained technicians place, connect, and check the equipment before your test starts" },
      { title: "Support during testing", text: "Optional factory-trained technicians on site while the load runs{verify}" },
      { title: "Pickup and removal", text: "We disconnect and take everything back" },
      { title: "Cables and distribution", text: "{review:{tag:Scope to confirm with PPS}{verify}}" },
      { title: "Remote monitoring", text: "Remote-capable units{verify}" },
    ],
    aside: {
      title: "We support your commissioning",
      text: "We support applicable chiller startup and performance testing. Share your commissioning plan early so we can configure the package around your requirements. Don't have an agent yet? Our sister company can write and run the plan.",
      link: { label: "See the Commissioning bundle", href: "/commissioning-bundle" },
    },
  },
  bundle: {
    eyebrow: "Commissioning bundle",
    title: "Get the agent and the load from one call",
    equation: {
      label: "Bravo Zulu Cx plus Patriot Power Services equipment equals one plan",
      parts: ["Bravo Zulu Cx", "Patriot Power Services equipment", "One plan"],
    },
    text: "Bravo Zulu Cx, our sister company at Overwatch, writes the commissioning plan. We bring the load to run it.",
    button: { label: "See the Commissioning bundle", href: "/commissioning-bundle" },
  },
  close: {
    eyebrow: "Rental request",
    title: "Scope your rental",
    sub: "Share what you know. We'll come back with a unit mix and a quote, so leave blanks if you're not sure.",
  },
} as const;
