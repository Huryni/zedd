# Landing Base — boilerplate multi-tier

Base de código única para gerar landing pages em 3 níveis de pacote
(**Básico**, **Médio**, **Hyper**) sem duplicar projeto a cada cliente.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** para estilo
- **Framer Motion** para animação (uso opcional, sob demanda)
- **React Hook Form + Zod** para formulários validados
- **Stripe** para pagamentos (tier Médio+)
- **Prisma + Postgres** para persistência (tier Médio+, a configurar)
- **lucide-react** para ícones

## Como funciona o sistema de tiers

Tudo gira em torno de **um único arquivo de config por cliente**:
`src/config/site.config.ts`.

```ts
export const siteConfig: SiteConfig = {
  client: { name: "...", slug: "..." },
  tier: "medium",
  features: { adminPanel: true, payments: true, ...resto false },
  theme: { primaryColor: "#...", secondaryColor: "#..." },
  sections: ["hero", "features", "pricing", "faq", "cta", "footer"],
};
```

A partir disso:

- `src/components/page-builder.tsx` monta a home na ordem definida em `sections`.
- `src/lib/feature-guard.ts` (`hasFeature("adminPanel")`) bloqueia rotas/features não contratadas — em vez de apagar código, ele só não aparece.
- `src/config/tier-presets.ts` tem os 3 conjuntos padrão de features, usados como ponto de partida.

## Estrutura de pastas

```
src/
├── app/                    # Rotas (App Router)
│   ├── admin/               # Painel admin — tier MEDIUM+
│   └── api/
│       ├── checkout/        # Stripe checkout — tier MEDIUM+
│       └── webhooks/stripe/
│
├── components/
│   ├── ui/                  # Primitivos (Button, Container, SectionHeading)
│   ├── sections/             # Blocos de página (Hero, Features, Pricing...)
│   │   └── registry.ts       # Liga SectionKey -> componente
│   └── page-builder.tsx      # Monta a home a partir do siteConfig
│
├── features/                # Tudo que NÃO é tier básico, isolado por domínio
│   ├── admin/                # CRUD de produtos/pedidos
│   ├── payments/             # Integração Stripe (trocável)
│   └── hyper/                 # Catálogo de módulos avulsos do pacote Hyper
│       ├── blog/
│       ├── multistep-funnel/
│       ├── chat-widget/
│       └── booking/
│
├── config/
│   ├── site.config.ts        # ⚙️ ÚNICO arquivo que muda por cliente
│   ├── tier-presets.ts        # Presets de feature flags por tier
│   └── pricing.ts             # Tabela de preços (planos + add-ons)
│
├── lib/                      # Utilitários puros (cn, feature-guard, db)
├── hooks/                    # Hooks compartilhados
└── types/                    # Tipos centrais (Tier, FeatureFlags, etc.)
```

## Como criar uma nova landing page a partir desta base

1. Clone/copie este repositório.
2. Edite `src/config/site.config.ts`: dados do cliente, `tier`, `features`, `theme`, ordem de `sections`.
3. Se `tier` for `medium` ou `hyper`, preencha `.env.local` a partir de `.env.example`.
4. Troque textos placeholder nas seções usadas (ou crie um arquivo de copy separado, se preferir não misturar texto e componente).
5. `npm run dev` para conferir, depois deploy normal (Vercel recomendado).

## Regra de ouro da arquitetura

> Seções e componentes em `components/` são genéricos e nunca sabem o
> tier do cliente. Tudo que é específico de Médio/Hyper mora em
> `features/`, atrás de uma checagem `hasFeature(...)`. Isso garante
> que clonar a base para um cliente Básico nunca carregue ou exponha
> código de pagamento, admin ou módulos extras por engano.

## Preços de referência

Ver `docs/precificacao.md` para a tabela completa de planos e add-ons,
e `src/config/pricing.ts` para os mesmos dados usados na seção de
Pricing da própria landing page.
