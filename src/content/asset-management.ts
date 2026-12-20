/** Asset management page copy (src/app/asset-management/page.tsx). Markup guide: src/content/README.md. */

export const assetManagement = {
  meta: { title: "Asset management" },
  hero: {
    breadcrumbs: ["Services", "Asset management"],
    eyebrow: "Asset management",
    title: "Own the fleet.\nHand us the upkeep",
    lede: "Keep ownership of your load banks. We store them in Austin, keep them maintained, and ship them to your next site.",
    button: { label: "Request a quote", href: "/contact?interest=asset_management" },
    link: { label: "What we handle", href: "#handle" },
  },
  fits: {
    eyebrow: "Who it's for",
    title: "You bought the load banks. Now what?",
    lede: "Owning test equipment means storing it, servicing it, and moving it between jobs. That's the part we take on.",
    // icon: one of the names in LineIcon (src/components/interior.tsx)
    items: [
      { icon: "warehouse", title: "Owners between projects", text: "Your units sit idle between jobs and need a secure, dry place to wait." },
      { icon: "wrench", title: "Teams without a shop", text: "You don't have the warehouse space or technicians to service units in house." },
      { icon: "calendarClock", title: "Fleets with a schedule", text: "You need units tested, packed, and on site when the next project starts." },
    ],
    rentInstead: { before: "Don't own equipment?", link: "Rent from our fleet instead", href: "/rentals" },
  },
  handle: {
    eyebrow: "What we handle",
    title: "Four jobs off your list",
    lede: "Pick one or all four. You keep ownership, and we give you end-to-end support.",
    items: [
      { title: "Preventive maintenance and repairs", text: "Our technicians service your units on a schedule and fix what breaks.", note: "{review:{tag:Service intervals and checklist to confirm with PPS}}" },
      { title: "Secure warehousing", text: "Your units stay in our Austin warehouse, with the same care as our own fleet.", note: "Approx. 50,000 sq ft{verify}" },
      { title: "Logistics", text: "We pack, ship, and receive your units, to and from each site.", note: "Nationwide{verify}" },
      { title: "Extra equipment and technicians", text: "Short on units for a big test? Add from our fleet and our team.", note: "[See the Equipment library](/equipment)" },
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "From your site to our shelf, and back",
    yourSite: "Your site",
    warehouse: "Our Austin warehouse",
    youGetLabel: "You get",
    steps: [
      { title: "Intake", text: "We pick up your units, log each one, and check its condition.", youGet: "A record of what we hold{verify}" },
      { title: "Store and service", text: "Units sit in our warehouse and get maintained on schedule.", youGet: "Units kept ready to ship" },
      { title: "Ship", text: "Tell us the site and date. We test, pack, and deliver.", youGet: "Units on site, on time" },
      { title: "Return", text: "After the job we bring units back, check them, and restock.", youGet: "A fleet ready for the next job" },
    ],
  },
  warehouse: {
    eyebrow: "Our Austin facility",
    title: "See where your fleet would live",
    text: "Our fleet and our technicians work out of one warehouse in Austin. Yours would sit alongside it. Ask us about a site visit.",
    link: { label: "Ask about a site visit", href: "/contact?interest=asset_management" },
    factsLabel: "Facility facts",
    facts: [
      { value: "50,000", label: "Sq ft warehouse (approx.){verify}" },
      { value: "Nationwide", label: "Shipping to and from each site{verify}" },
      { value: "Austin", label: "8606 Wall Street, Building 16, Austin, Texas 78733" },
    ],
  },
  close: {
    eyebrow: "Asset management",
    title: "Tell us about your fleet",
    sub: "A few details help us plan storage, service, and shipping. Leave blanks if you're not sure yet.",
  },
} as const;
