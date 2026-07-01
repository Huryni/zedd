# Feature: Payments (Tier MEDIUM+)

Integração de checkout simples via Stripe. Trocar por Mercado Pago ou
Pagar.me é uma troca isolada nesta pasta — nenhum componente público
importa Stripe diretamente.

## Pré-requisitos

1. `siteConfig.features.payments = true`.
2. `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET` no `.env`.

## Fluxo

```
Botão "Comprar" (client)
  -> POST /api/checkout            (cria sessão de checkout)
  -> redireciona pro Stripe Checkout
  -> Stripe chama /api/webhooks/stripe ao confirmar pagamento
  -> webhook marca pedido como pago (lib/orders.ts)
```

## Trocar de gateway

Edite apenas `features/payments/lib/stripe.ts` e os dois route
handlers em `app/api/checkout` e `app/api/webhooks/stripe`. O resto do
app não conhece o gateway.
