/**
 * Tipos centrais do sistema de tiers.
 *
 * Toda landing page construída a partir desta base declara o seu nível
 * (BASIC | MEDIUM | HYPER) em `src/config/site.config.ts`. Esse nível
 * controla quais seções, features e rotas ficam ativas — sem precisar
 * apagar código, apenas configurar.
 */

export type Tier = "basic" | "medium" | "hyper";

/**
 * Cada feature opcional do catálogo HYPER pode ser ligada/desligada
 * individualmente. Nos tiers basic/medium elas ficam sempre `false`.
 */
export interface FeatureFlags {
  // Disponível a partir do nível MEDIUM
  adminPanel: boolean;
  payments: boolean;

  // Exclusivas do nível HYPER (catálogo "monte sua landing")
  blog: boolean;
  multiStepFunnel: boolean;
  liveChat: boolean;
  booking: boolean;
  multiLanguage: boolean;
  abTesting: boolean;
  memberArea: boolean;
  analyticsAdvanced: boolean;
}

export interface SiteConfig {
  client: {
    name: string;
    slug: string;
  };
  tier: Tier;
  features: FeatureFlags;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    tertiaryColor: string;
    fontDisplay: string;
    fontBody: string;
  };
  sections: SectionKey[];
}

/**
 * Catálogo de seções de página disponíveis. A ordem do array em
 * `site.config.ts` define a ordem de renderização na home.
 */
export type SectionKey =
  | "hero"
  | "logos"
  | "features"
  | "stats"
  | "about"
  | "pricing"
  | "testimonials"
  | "faq"
  | "blogPreview"
  | "booking"
  | "cta"
  | "footer";
