export const hero = {
  eyebrow: "The art of premium automobiles",
  heading: ["Beyond ordinary.", "Driven by trust."],
  description: "Discover a more considered way to experience premium pre-owned automobiles.",
  desktop: { src: "/images/hero/hero-desktop.webp", width: 767, height: 349 },
  mobile: { src: "/images/hero/hero-mobile.webp", width: 311, height: 349 },
};

export const trust = ["Carefully curated", "Transparency first", "Personalized experience"];

export const story = {
  eyebrow: "The story behind the name",
  heading: "A name behind every detail.",
  description: "Premium automobiles deserve more than an ordinary buying experience. At verfiedby’Basith, our philosophy is built around thoughtful selection, transparency and a personal approach to automotive ownership.",
  image: {
    src: "/images/showroom/showroom.webp", width: 453, height: 349,
    alt: "Illustrative luxury showroom with three cars beneath a ring light",
  },
};

export const standards = [
  ["Vehicle condition", "A considered approach to mechanical and cosmetic condition."],
  ["Vehicle history", "Clarity about available ownership and service records."],
  ["Documentation", "Guidance through relevant vehicle documentation."],
  ["Personal consultation", "A customer-focused approach to selecting the right vehicle."],
];

export const categories = [
  { id: "luxury-sedan", label: "Luxury Sedans", description: "Refinement in every journey.", width: 511, height: 322, alt: "Black executive sedan" },
  { id: "premium-suv", label: "Premium SUVs", description: "Presence without compromise.", width: 510, height: 322, alt: "Dark luxury SUV" },
  { id: "performance", label: "Performance Cars", description: "Engineering meets emotion.", width: 511, height: 322, alt: "Silver sports coupe" },
  { id: "electric", label: "Premium Electric", description: "A new perspective on luxury.", width: 511, height: 349, alt: "Dark electric grand tourer" },
] as const;

export const journey = [
  ["Discover", "Understand your preferences."],
  ["Consult", "Explore suitable vehicles."],
  ["Experience", "Discuss arranging a viewing."],
  ["Own", "Guidance through the applicable ownership process."],
];

export const gallery = [
  { ...hero.desktop, alt: "Dark sports coupe parked beneath a concrete overhang at dusk" },
  { src: "/images/gallery/interior.webp", width: 510, height: 349, alt: "Cognac leather cabin with a view of the hills at dusk" },
  { src: "/images/gallery/wheel.webp", width: 511, height: 349, alt: "Dark alloy wheel with a gold brake caliper" },
];

export const faqs = [
  ["What types of premium cars do you specialize in?", "Contact us to discuss your preferred premium vehicle category."],
  ["How can I enquire about a vehicle?", "Use the enquiry form or an available contact channel."],
  ["Can I arrange a vehicle viewing?", "Contact the team to discuss availability."],
  ["What vehicle history information is available?", "Ask about available records for a particular vehicle."],
];
