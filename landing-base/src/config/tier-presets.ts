import type { FeatureFlags, Tier } from "@/types/tier";

/**
 * Presets de features por tier.
 *
 * BASIC  -> tudo desligado, só seções institucionais estáticas.
 * MEDIUM -> herda BASIC + painel admin + pagamentos.
 * HYPER  -> ponto de partida com tudo disponível; o dev desliga o que
 *           o cliente não comprou em `site.config.ts` (campo `features`).
 *
 * Importante: estes presets são apenas o PONTO DE PARTIDA sugerido.
 * O valor que realmente vale é o que está em `site.config.ts` de cada
 * projeto-cliente — isso aqui existe só para não começar do zero toda vez.
 */

export const BASIC_FEATURES: FeatureFlags = {
  adminPanel: false,
  payments: false,
  blog: false,
  multiStepFunnel: false,
  liveChat: false,
  booking: false,
  multiLanguage: false,
  abTesting: false,
  memberArea: false,
  analyticsAdvanced: false,
};

export const MEDIUM_FEATURES: FeatureFlags = {
  ...BASIC_FEATURES,
  adminPanel: true,
  payments: true,
};

export const HYPER_FEATURES: FeatureFlags = {
  ...MEDIUM_FEATURES,
  blog: true,
  multiStepFunnel: true,
  liveChat: true,
  booking: true,
  multiLanguage: true,
  abTesting: true,
  memberArea: true,
  analyticsAdvanced: true,
};

export const FEATURE_PRESETS: Record<Tier, FeatureFlags> = {
  basic: BASIC_FEATURES,
  medium: MEDIUM_FEATURES,
  hyper: HYPER_FEATURES,
};
