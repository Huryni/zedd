import type { ComponentType } from "react";
import type { SectionKey } from "@/types/tier";

import { Hero } from "@/components/sections/hero";
import { Logos } from "@/components/sections/logos";
import { Features } from "@/components/sections/features";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export const SECTION_REGISTRY: Partial<Record<SectionKey, ComponentType>> = {
  hero: Hero,
  logos: Logos,
  features: Features,
  stats: Stats,
  about: About,
  pricing: Pricing,
  testimonials: Testimonials,
  faq: Faq,
  cta: Cta,
  footer: Footer,
};
