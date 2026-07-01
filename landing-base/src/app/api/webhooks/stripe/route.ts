import { NextResponse } from "next/server";
import { stripe } from "@/features/payments/lib/stripe";

/**
 * POST /api/webhooks/stripe
 * Recebe eventos do Stripe (ex: checkout.session.completed) e deve
 * persistir o pedido como pago. A persistência real (banco de dados)
 * fica a cargo de `features/admin/lib` — aqui só validamos e
 * roteamos o evento.
 */
export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature") ?? "";
  const rawBody = await request.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? "",
    );
  } catch (err) {
    return NextResponse.json(
      { error: `Webhook inválido: ${err}` },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    // TODO: marcar pedido como pago no banco (ver features/admin/lib).
  }

  return NextResponse.json({ received: true });
}
