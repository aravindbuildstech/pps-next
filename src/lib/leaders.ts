/** Bios: unchanged text from the live Who We Are page. LinkedIn: empty until a public URL is confirmed (do not guess). */
export type Leader = { slug: string; name: string; role: string; img: string; linkedin: string; bio: string[] };

export const LEADERS: Leader[] = [
  {
    slug: "doug-kindig",
    name: "Doug Kindig",
    role: "President",
    img: "/img/leader-1.webp",
    linkedin: "",
    bio: [
      "Doug Kindig leads Patriot Power Services with 17+ years of experience in power infrastructure and commissioning. He is scaling operations to meet the future of data center reliability through liquid cooling, fleet innovation, and operational excellence.",
    ],
  },
  {
    slug: "brian-tepesch",
    name: "Brian Tepesch",
    role: "VP of Operations",
    img: "/img/leader-2.webp",
    linkedin: "",
    bio: [
      "Brian Tepesch leads operations at Patriot Power Services, bringing nearly 12 years of experience in operations, fleet management, and logistics from Sunbelt Rentals.",
      "A load bank and temporary power systems subject matter expert, he has led operations development, project management, and team development across complex service environments. Brian also brings hands-on experience in wind energy construction and a master\u2019s degree in Project and Change Management.",
    ],
  },
  {
    slug: "shane-erdmann",
    name: "Shane Erdmann",
    role: "Director of Project Management",
    img: "/img/leader-3.webp",
    linkedin: "",
    bio: [
      "Shane Erdmann brings more than 30 years of experience in electrical power generation and testing, including his work at Sunbelt Rentals.",
      "He has led complex load-bank projects across a range of industries, with a focus on solving challenging problems and delivering projects on time and within budget.",
    ],
  },
];
