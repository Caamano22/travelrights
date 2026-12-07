import { createKitCheckoutSession, getStripe } from "@/lib/stripe";

/**
 * POST /api/checkout — no body needed; there is one product. Creates a
 * Stripe Checkout Session for the $15 Claim Kit (inline price_data, no
 * pre-created price id) and returns { url } for the browser to
 * redirect to.
 *
 * When Stripe isn't configured yet (no STRIPE_SECRET_KEY), returns 503
 * with code "not_configured" so the buy button can show its
 * coming-soon notice instead of an error — the site behaves exactly as
 * before until the key lands. Same discipline as RentalRights.
 */
export async function POST() {
  const stripe = getStripe();
  if (!stripe) {
    return Response.json(
      {
        error:
          "Payments aren't configured yet — checkout is coming soon. Nothing has been charged.",
        code: "not_configured",
      },
      { status: 503 },
    );
  }

  try {
    const session = await createKitCheckoutSession(stripe);
    if (!session.url) {
      throw new Error("Stripe returned no checkout URL.");
    }
    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout session creation failed:", err);
    return Response.json(
      { error: "Stripe couldn't start checkout — please try again." },
      { status: 502 },
    );
  }
}
