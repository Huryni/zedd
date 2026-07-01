# Módulo: Funil multi-etapas (HYPER)

Para captação de lead qualificado (ex: "calcule seu orçamento em 4
passos"). Implementado como state machine simples com React Hook Form
+ Zod, sem biblioteca de terceiros pesada.

## Ativar
`siteConfig.features.multiStepFunnel = true`.

## Estrutura sugerida
- `funnel-context.tsx` — estado global do funil (Context API)
- `steps/step-1.tsx`, `steps/step-2.tsx`, ... — cada etapa isolada
- `funnel.schema.ts` — validação Zod de cada etapa
