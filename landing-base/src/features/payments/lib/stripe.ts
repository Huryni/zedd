import Stripe from "stripe";

/**
 * Cliente Stripe centralizado. Toda a integração de pagamento desta
 * base passa por aqui — se um cliente preferir Mercado Pago/Pagar.me,
 * troque a implementação deste arquivo mantendo a mesma assinatura
 * de `createCheckoutSession`.
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2026-06-24.dahlia",
});

export async function createCheckoutSession(params: {
  productName: string;
  priceCents: number;
  successUrl: string;
  cancelUrl: string;
}) {
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "brl",
          product_data: { name: params.productName },
          unit_amount: params.priceCents,
        },
        quantity: 1,
      },
    ],
    success_url: params.successUrl,
    cancel_url: params.cancelUrl,
  });
}
