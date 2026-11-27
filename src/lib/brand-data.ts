export const imagery = {
  hero: "/images/footwear-hero.webp",
  workshop: "/images/workshop.webp",
};

export const pageHeroes = {
  about: {
    image: "/images/about-hero.webp",
    alt: "Automated footwear manufacturing line illuminated by warm industrial light",
    detail: "OUR STORY / DESIGN WITH PURPOSE",
  },
  collections: {
    image: "/images/collections-hero.webp",
    alt: "Work boots and safety sneakers displayed under dramatic studio spotlights",
    detail: "THE COLLECTION / THREE DISTINCT SILHOUETTES",
  },
  technology: {
    image: "/images/technology-hero.webp",
    alt: "Safety boot secured in a precision footwear testing instrument",
    detail: "DESIGN PRINCIPLES / VERIFIED DETAILS ON ENQUIRY",
  },
  industries: {
    image: "/images/industries-hero.webp",
    alt: "Large construction site and crane silhouettes at dusk",
    detail: "FIVE INDUSTRY PERSPECTIVES / ONE SHARED BELIEF",
  },
  distributor: {
    image: "/images/distributor-hero.webp",
    alt: "International container terminal and procurement meeting room at dusk",
    detail: "PARTNERSHIPS / BUILT AROUND YOUR MARKET",
  },
  contact: {
    image: "/images/contact-hero.webp",
    alt: "Modern technical headquarters with warm illuminated windows",
    detail: "START A CONVERSATION / SKEEDO ENQUIRIES",
  },
  faq: {
    image: "/images/faq-hero.webp",
    alt: "Footwear components, engineering drawings and measuring tools in a design studio",
    detail: "QUICK ANSWERS / PRODUCT & PARTNERSHIP GUIDANCE",
  },
  blog: {
    image: "/images/blog-hero.webp",
    alt: "Safety boot, material samples and inspection notes in an editorial design studio",
    detail: "FIELD NOTES / DESIGN & THE WORKING WORLD",
  },
} as const;

export const products = [
  {
    id: "titan",
    name: "Titan",
    series: "THE HEAVY-DUTY SERIES",
    category: "Work boots",
    image: "/images/titan.webp",
    description:
      "A confident silhouette for demanding environments. Structured leather, a supportive high-cut profile and a substantial tread bring strength to every step.",
    material: "Leather & technical textile",
    profile: "High-cut / structured support",
    color: "Graphite black",
  },
  {
    id: "aero",
    name: "Aero",
    series: "THE EVERYDAY PERFORMANCE SERIES",
    category: "Safety sneakers",
    image: "/images/aero.webp",
    description:
      "An athletic approach to the working day. Breathable-looking technical mesh and a low-cut silhouette balance freedom of movement with a purposeful industrial design.",
    material: "Technical mesh & reinforced panels",
    profile: "Low-cut / athletic silhouette",
    color: "Charcoal & volt",
  },
  {
    id: "forge",
    name: "Forge",
    series: "THE ALL-TERRAIN SERIES",
    category: "Work boots",
    image: "/images/forge.webp",
    description:
      "Classic workwear character, reimagined. A tactile nubuck-inspired upper, reinforced toe profile and deep tread create a boot built around the spirit of hard work.",
    material: "Nubuck-inspired upper",
    profile: "Mid-cut / rugged silhouette",
    color: "Wheat & black",
  },
] as const;

export type Product = (typeof products)[number];

export const industries = [
  {
    number: "01",
    name: "Construction",
    label: "FOUNDATIONS OF PROGRESS",
    description: "For the people turning ambitious plans into the places we live and work.",
    image: "/images/construction.webp",
  },
  {
    number: "02",
    name: "Manufacturing",
    label: "PRECISION IN EVERY STEP",
    description: "Purposeful footwear for the rhythm and rigour of the production floor.",
    image: "/images/manufacturing.webp",
  },
  {
    number: "03",
    name: "Automotive",
    label: "DRIVING THINGS FORWARD",
    description: "Supporting the skilled hands and steady feet behind every moving part.",
    image: "/images/automotive.webp",
  },
  {
    number: "04",
    name: "Engineering",
    label: "BUILT AROUND INGENUITY",
    description: "Where problem-solving meets practical work, protection belongs at the foundation.",
    image: "/images/engineering.webp",
  },
  {
    number: "05",
    name: "Logistics",
    label: "ALWAYS MOVING FORWARD",
    description: "From warehouse floors to the final mile, made for people who keep the world moving.",
    image: "/images/logistics.webp",
  },
] as const;

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — SKEEDO` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — SKEEDO` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}