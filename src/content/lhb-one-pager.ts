/** Liquid Heat Bank™ one-pager copy (src/app/lhb-one-pager/page.tsx). Markup guide: src/content/README.md. */

export const lhbOnePager = {
  meta: { title: "Liquid Heat Bank™ one-pager" },
  hero: {
    breadcrumbs: ["Liquid Heat Bank™", "One-pager"],
    eyebrow: "Liquid Heat Bank™ one-pager",
    title: "The Liquid Heat Bank™, on one page",
    button: { label: "Request a quote", srSuffix: ": Liquid Heat Bank™", href: "/contact?interest=lhb" },
    imageAlt: "Concept render of the Liquid Heat Bank™ trailer, a white container with the Liquid Heat Bank™ logo",
  },
  summary: {
    eyebrow: "In short",
    title: "What it is, why it matters, what it does",
    what: {
      title: "What it is",
      paragraphs: [
        "External thermal loading for data center chiller commissioning. One trailer provides 7 MW of nominal thermal capacity outside the data hall and connects to the facility water side.",
        "Built by Fulton, exclusively for Patriot Power Services. Required chiller startup and operating power still apply.",
      ],
    },
    why: { title: "Why it matters", items: ["Start Level 3 startup earlier", "Less risk to the GPUs", "Keep the hall clear for fit-out crews"] },
    figures: {
      title: "Key figures",
      items: [
        { value: "7 MW", label: "nominal thermal capacity per trailer" },
        { value: "28 MW", label: "up to 4 trailers in parallel (7, 14, 21, or 28 MW)" },
        { value: "14", label: "liquid-cooled load banks one trailer replaces{verify}" },
        { value: "96.2%", label: "AHRI efficiency{verify}" },
      ],
    },
  },
  close: {
    eyebrow: "Liquid Heat Bank™",
    title: "Ready to scope a test?",
    sub: "Tell us about the plant, the load, and the dates. Leave blanks if you're not sure yet.",
  },
};
