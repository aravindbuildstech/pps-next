/** Commissioning bundle page copy (src/app/commissioning-bundle/page.tsx). Markup guide: src/content/README.md. */

export const commissioningBundle = {
  meta: { title: "Commissioning bundle" },
  hero: {
    breadcrumbs: ["Load bank rentals", "Commissioning bundle"],
    eyebrow: "Commissioning bundle",
    title: "Get the agent and the load from one call",
    lede: "Bravo Zulu Cx, our sister company at Overwatch, writes the commissioning plan. We bring the load to run it.",
    button: { label: "Request a quote", srSuffix: ": Commissioning bundle", href: "/contact?interest=commissioning_bundle" },
    link: { label: "How renting works", href: "/rentals" },
    equation: {
      label: "Bravo Zulu Cx plus Patriot Power Services equipment equals one plan",
      middle: "Patriot Power Services equipment",
      result: "One plan",
    },
  },
  covers: {
    eyebrow: "What the bundle covers",
    title: "One plan. One schedule",
    // icon: one of the names in LineIcon (src/components/interior.tsx)
    items: [
      { icon: "user", title: "One point of contact", text: "For the plan and the equipment." },
      { icon: "ruler", title: "Sized to the test", text: "Capacity sized to test requirements." },
      { icon: "calendarCheck", title: "No hand-off gaps", text: "One schedule from plan to load." },
    ],
  },
  close: {
    eyebrow: "Commissioning bundle",
    title: "Plan the test and the load together",
    sub: "Tell us about the project and the dates. We'll bring Bravo Zulu Cx in.",
  },
} as const;
