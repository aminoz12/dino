import type { Metadata } from "next";
import { siteIconPath } from "@/lib/data";

export const SITE_NAME = "DinoCosplay";
export const SITE_TAGLINE =
  "Premium dinosaur onesies for kids and adults. Ultra-soft fleece, adventure-ready spikes. Grab yours today!";

export function getSiteUrl(): string {
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return "https://www.dinocosplay.com";
}

export function rootMetadataExtras(): Metadata {
  return {
    title: {
      default: `${SITE_NAME} | Premium Dinosaur Onesies for Kids & Adults`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_TAGLINE,
    keywords: ["dinosaur onesie", "dino cosplay", "kids dinosaur costume", "adult dinosaur onesie", "DinoCosplay"],
    icons: {
      icon: siteIconPath,
      apple: siteIconPath,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": SITE_NAME,
    "url": getSiteUrl(),
    "logo": `${getSiteUrl()}${siteIconPath}`,
  };
}
