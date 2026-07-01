import type { Tier } from "@/types/tier";

export interface PricingPlan {
  tier: Tier;
  name: string;
  tagline: string;
  setupPrice: string;
  monthlyPrice?: string;
  highlight?: boolean;
  features: string[];
}

/**
 * Tabela de referência dos 3 pacotes que esta base de código suporta.
 * Os valores são preço de DESENVOLVIMENTO (setup), não de venda do
 * produto do cliente. Use como ponto de partida comercial — ajuste
 * conforme escopo real de cada projeto.
 */
export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "basic",
    name: "Básico",
    tagline: "Landing page institucional, rápida e direta ao ponto.",
    setupPrice: "R$ 1.500 – R$ 2.500",
    monthlyPrice: "Hospedagem a partir de R$ 0–30/mês",
    features: [
      "Até 6 seções (hero, sobre, recursos, depoimentos, FAQ, contato)",
      "Design responsivo (mobile, tablet, desktop)",
      "Formulário de contato (e-mail ou WhatsApp)",
      "SEO básico (meta tags, sitemap, performance)",
      "1 idioma",
      "Deploy em domínio próprio",
      "Sem painel administrativo",
    ],
  },
  {
    tier: "medium",
    name: "Médio",
    tagline: "Tudo do Básico + venda online e gestão pelo cliente.",
    setupPrice: "R$ 4.000 – R$ 7.000",
    monthlyPrice: "Hospedagem + banco de dados a partir de R$ 50–150/mês",
    highlight: true,
    features: [
      "Tudo do plano Básico",
      "Painel administrativo (login protegido)",
      "Cadastro/edição de produtos ou serviços",
      "Integração de pagamento (Stripe / Mercado Pago)",
      "Checkout simples (e-commerce enxuto)",
      "Dashboard de pedidos/vendas",
      "Banco de dados (Postgres) + autenticação",
    ],
  },
  {
    tier: "hyper",
    name: "Hyper",
    tagline: "Sistema sob medida — escolha os módulos que precisar.",
    setupPrice: "R$ 8.000 – R$ 20.000+ (depende dos módulos escolhidos)",
    monthlyPrice: "Infraestrutura dimensionada por demanda",
    features: [
      "Tudo do plano Médio",
      "Catálogo de módulos avulsos (ver tabela de add-ons)",
      "Blog/CMS interno",
      "Funil multi-etapas (quiz, formulário longo, etc.)",
      "Chat ao vivo / atendimento",
      "Agendamento (booking) integrado",
      "Multilíngue",
      "Área de membros / login de usuário final",
      "A/B testing e analytics avançado",
    ],
  },
];

export interface AddonPrice {
  key: string;
  label: string;
  price: string;
}

/**
 * Catálogo de módulos avulsos do nível HYPER. Cada um corresponde a
 * uma pasta em `src/features/hyper/*`. Precificados individualmente
 * porque no Hyper o cliente "monta" o pacote.
 */
export const HYPER_ADDONS: AddonPrice[] = [
  { key: "blog", label: "Blog / CMS interno", price: "R$ 1.500 – R$ 2.500" },
  {
    key: "multiStepFunnel",
    label: "Funil multi-etapas / quiz",
    price: "R$ 1.200 – R$ 2.000",
  },
  { key: "liveChat", label: "Chat ao vivo", price: "R$ 800 – R$ 1.500" },
  {
    key: "booking",
    label: "Agendamento (booking)",
    price: "R$ 1.500 – R$ 2.500",
  },
  {
    key: "multiLanguage",
    label: "Multilíngue (i18n)",
    price: "R$ 1.000 – R$ 1.800",
  },
  { key: "abTesting", label: "A/B testing", price: "R$ 1.200 – R$ 2.000" },
  {
    key: "memberArea",
    label: "Área de membros / login",
    price: "R$ 2.000 – R$ 3.500",
  },
  {
    key: "analyticsAdvanced",
    label: "Analytics avançado / eventos",
    price: "R$ 800 – R$ 1.500",
  },
];
