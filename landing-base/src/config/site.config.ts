import { FEATURE_PRESETS } from "@/config/tier-presets";
import { colors } from "@/config/colors";
import type { SiteConfig } from "@/types/tier";

export const siteConfig: SiteConfig = {
  client: {
    name: "ZEDD",
    slug: "zedd",
  },

  tier: "hyper",

  features: {
    ...FEATURE_PRESETS.hyper,
  },

  theme: {
    primaryColor: colors.purple500,
    secondaryColor: colors.purple300,
    tertiaryColor: colors.tertiary,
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
