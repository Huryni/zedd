import { siteConfig } from "@/config/site.config";
import type { FeatureFlags } from "@/types/tier";

/**
 * Verifica se uma feature está habilitada para o cliente atual.
 * Use no topo de qualquer rota/componente de tier MEDIUM ou HYPER
 * antes de renderizar algo, para que clonar a base para um cliente
 * BASIC nunca exponha funcionalidade que ele não contratou.
 *
 * Exemplo:
 *   if (!hasFeature("adminPanel")) notFound();
 */
export function hasFeature(feature: keyof FeatureFlags): boolean {
  return siteConfig.features[feature] === true;
}
