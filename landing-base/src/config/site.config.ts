import { FEATURE_PRESETS } from "@/config/tier-presets";
import type { SiteConfig } from "@/types/tier";

export const siteConfig: SiteConfig = {
  client: {
    name: "Mutare Design Studio",
    slug: "mutare",
  },

  tier: "hyper",

  features: {
    ...FEATURE_PRESETS.hyper,
  },

  theme: {
    primaryColor: "#7C3AED",
    secondaryColor: "#C4B5FD",
    fontDisplay: "var(--font-display)",
    fontBody: "var(--font-body)",
  },

  sections: [
    "hero",
    "features",
    "stats",
    "about",
    "testimonials",
    "faq",
    "pricing",
    "cta",
    "footer",
  ],
};
