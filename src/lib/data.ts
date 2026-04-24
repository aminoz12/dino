/**
 * Central product + marketing copy for DinoCosplay.
 */

export const product = {
  name: "Realistic Dinosaur Skeleton Costume Set",
  tagline: "Unleash the roar. Pure comfort for the whole family.",
  stockRemaining: 158,
} as const;

export const siteIconPath = "/img.png" as const;

export type PricingTierId = "kids" | "adult";

export type PricingTier = {
  id: PricingTierId;
  label: string;
  size: string;
  price: number;
  compareAt?: number;
  badge?: string;
  highlight?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "kids",
    label: "Little Raptor",
    size: "75 cm (Kids)",
    price: 49.99,
    compareAt: 69.99,
  },
  {
    id: "adult",
    label: "Apex Predator",
    size: "115 cm (Adult)",
    price: 69.99,
    badge: "Most Popular",
    highlight: true,
  },
];

export type ShowcaseSlide = {
  src: string;
  alt: string;
  caption: string;
};

export const showcaseSlides: ShowcaseSlide[] = [
  {
    src: "/img.png",
    alt: "DinoCosplay Forest Green signature onesie",
    caption: "The ultimate transformation starts here",
  },
  {
    src: "https://images.unsplash.com/photo-1581557991964-125469da3b8a?auto=format&fit=crop&q=80&w=1000",
    alt: "DinoCosplay detail view",
    caption: "Cloud-soft fleece and reinforced spikes",
  },
];

export const benefits = [
  "Cloud-Soft Hypoallergenic Fleece",
  "Reinforced Adventure-Ready Stitching",
  "Dynamic Easy-Zip Transformation",
  "Tailored Fit for Kids & Adults",
] as const;

export const reviews = [
  {
    name: "Thomas D.",
    location: "Seattle, WA",
    rating: 5,
    text: "Ordered the 115cm for myself and a 75cm for my kid. We've spent the whole weekend as dinosaurs. Best purchase ever.",
  },
  {
    name: "Elena S.",
    location: "London, UK",
    rating: 5,
    text: "The quality is outstanding. It's actually warm and the spikes are soft but they stand up! My daughter loves it.",
  },
] as const;

export type FaqItem = { q: string; a: string };

export const faqItems: FaqItem[] = [
  {
    q: "Is the 115cm size for adults?",
    a: "Yes! The 115cm size is designed to fit adults up to 6ft, perfect for parent-child matching sets.",
  },
  {
    q: "How do I wash my DinoCosplay?",
    a: "Machine wash on cold, gentle cycle. Air dry is recommended to keep the spikes looking sharp and the fleece ultra-soft.",
  },
  {
    q: "Wait, is it okay for sensitive skin?",
    a: "Absolutely. We use premium, hypoallergenic micro-fleece that feels like a warm hug.",
  },
];

export const social = {
  tiktok: "https://www.tiktok.com/@dinocosplay",
  instagram: "https://www.instagram.com/dinocosplay",
  email: "hello@dinocosplay.com",
} as const;

export type ProductSizeOption = {
  id: string;
  label: string;
  sizeCm: number;
  priceUsd: number;
};

export const singleProductOffer = {
  id: "dinocosplay-signature",
  name: "Realistic Dinosaur Skeleton Costume Set",
  slug: "signature-onesie",
  categoryName: "Cosplay",
  categoryImage: "/img.png",
  description:
    "Authentic dinosaur skeleton costume with realistic bone detailing. Perfect for Halloween, cosplay events, or imaginative play. Premium quality materials ensure comfort while the striking skeleton design makes you stand out.",
  deliveryUsd: 12,
  images: ["/img.png", "/img2.png", "/img3.png"],
  details: [
    "Premium Ultra-Soft Micro-Fleece fabric.",
    "Integrated 3D soft dinosaur spikes and tail.",
    "Reinforced double-stitched seams for durability.",
    "Continuous easy-zip technology for fast transformation.",
    "Available in Kids (75cm) and Adult (115cm) sizes.",
  ],
  specs: [
    { label: "Material", value: "Premium Micro-Fleece" },
    { label: "Theme", value: "Jurassic Adventure" },
    { label: "Fit", value: "Relaxed / Oversized" },
    { label: "Care", value: "Machine Wash Cold" },
  ],
  options: [
    {
      id: "size-75",
      label: "75 cm (Kids)",
      sizeCm: 75,
      priceUsd: 49.99,
    },
    {
      id: "size-115",
      label: "115 cm (Adult)",
      sizeCm: 115,
      priceUsd: 69.99,
    },
  ] as ProductSizeOption[],
} as const;

export const products = [singleProductOffer];

export const buzzReelVideos = [] as const;
