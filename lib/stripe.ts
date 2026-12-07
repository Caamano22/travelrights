import Stripe from "stripe";

/**
 * Server-side Stripe wiring for the $15 Claim Kit.
 *
 * One environment variable configures everything:
 *   STRIPE_SECRET_KEY — secret key (sandbox sk_test_… or live sk_live_…)
 *
 * There are no pre-created Stripe products or price ids: the Checkout
 * Session carries inline price_data, so the only setup step is pasting
 * the secret key into the host's environment.
 *
 * When STRIPE_SECRET_KEY is absent the site runs exactly as before:
 * getStripe() returns null and the checkout route reports
 * "not configured" so the buy button can fall back to its coming-soon
 * notice. Same discipline as RentalRights' lib/stripe.ts.
 */

export const KIT_METADATA = {
  product: "claim_kit",
  site: "travelrights",
} as const;

/** The Stripe client, or null when payments aren't configured yet. */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key);
}

/**
 * Canonical site origin for success/cancel URLs. NEXT_PUBLIC_SITE_URL
 * may override it; www.travelrights.ca is the canonical host (the apex
 * redirects to it), so normalize an apex value to www — same approach
 * as RentalRights.
 */
export function siteOrigin(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.travelrights.ca";
  return raw
    .replace("://travelrights.ca", "://www.travelrights.ca")
    .replace(/\/+$/, "");
}

/** Create a Checkout Session for the Claim Kit. Caller checks config first. */
export async function createKitCheckoutSession(
  stripe: Stripe,
): Promise<Stripe.Checkout.Session> {
  const origin = siteOrigin();
  return stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "cad",
          unit_amount: 1500,
          product_data: { name: "TravelRights Claim Kit" },
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/claim-kit/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/claim-kit`,
    metadata: { ...KIT_METADATA },
  });
}

/**
 * Retrieve a Checkout Session and confirm it is a completed, paid
 * Claim Kit purchase for THIS site. Returns true only for that;
 * anything else — unknown session, still open, unpaid, or a session
 * minted by another Caamo Labs site sharing the Stripe account —
 * returns false. This is the ONLY path that grants the kit.
 */
export async function verifyKitCheckoutSession(
  sessionId: string,
): Promise<boolean> {
  const stripe = getStripe();
  if (!stripe) return false;

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch {
    return false;
  }

  if (session.status !== "complete") return false;
  if (session.payment_status !== "paid") return false;
  if (session.metadata?.product !== KIT_METADATA.product) return false;
  if (session.metadata?.site !== KIT_METADATA.site) return false;
  return true;
}
