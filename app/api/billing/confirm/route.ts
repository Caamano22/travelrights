import {
  getEntitlements,
  grantKit,
  setEntitlements,
} from "@/lib/entitlements";
import { getStripe, verifyKitCheckoutSession } from "@/lib/stripe";

/**
 * POST /api/billing/confirm — body { sessionId }. Called by the
 * /claim-kit/success page (cookies can only be set in a Route Handler
 * or Server Function, never while a Server Component renders).
 *
 * Verifies the Checkout Session with Stripe server-side and, only if
 * it is complete, paid, and a Claim Kit purchase for this site, grants
 * the kit into the signed tr_ent cookie. Granting is idempotent per
 * session id, so refreshes never double-grant.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const sessionId = (body as { sessionId?: unknown })?.sessionId;
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    return Response.json(
      { error: "Missing or invalid checkout session." },
      { status: 400 },
    );
  }

  if (!getStripe()) {
    return Response.json(
      {
        error:
          "Payments aren't configured yet — we can't confirm purchases. Nothing has been charged by this page.",
        code: "not_configured",
      },
      { status: 503 },
    );
  }

  const verified = await verifyKitCheckoutSession(sessionId);
  if (!verified) {
    return Response.json(
      {
        error:
          "We couldn't confirm your payment with Stripe. If you completed checkout, wait a moment and refresh this page.",
      },
      { status: 422 },
    );
  }

  const ent = await getEntitlements();
  const granted = grantKit(ent, sessionId);
  if (granted) {
    await setEntitlements(ent);
  }

  return Response.json({ ok: true, granted, kit: ent.kit });
}
