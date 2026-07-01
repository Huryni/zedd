import { NextResponse } from "next/server";
import { hasFeature } from "@/lib/feature-guard";
import { createCheckoutSession } from "@/features/payments/lib/stripe";

/**
 * POST /api/checkout
 * Cria uma sessão de checkout Stripe para um produto.
 * Retorna 404 se o cliente não contratou o módulo de pagamentos.
 */
export async function POST(request: Request) {
  if (!hasFeature("payments")) {
    return NextResponse.json(
      { error: "Recurso não disponível." },
      { status: 404 },
    );
  }

  const body = await request.json();
  const { productName, priceCents } = body as {
    productName: string;
    priceCents: number;
  };

  if (!productName || !priceCents) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }

  const origin = request.headers.get("origin") ?? "";

  const session = await createCheckoutSession({
    productName,
    priceCents,
    successUrl: `${origin}/checkout/success`,
    cancelUrl: `${origin}/checkout/cancel`,
  });

  return NextResponse.json({ url: session.url });
}
