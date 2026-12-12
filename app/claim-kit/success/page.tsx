import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GrantKit } from "@/components/GrantKit";
import { getStripe, verifyKitCheckoutSession } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Thanks for your purchase — travelrights.ca",
  description: "Your Claim Kit purchase confirmation.",
  robots: { index: false, follow: false },
};

/**
 * Stripe Checkout lands here with ?session_id=… The session is
 * verified with Stripe on the server before anything is shown as
 * confirmed; the grant itself (a cookie write) happens in
 * /api/billing/confirm, called by the GrantKit island, because Server
 * Components can't set cookies. If the session can't be verified,
 * this page grants nothing and says so.
 *
 * Cache Components are on in this app, so the part that reads
 * searchParams and calls Stripe lives behind a <Suspense> boundary
 * and streams in; the shell around it is static. Mirrors RentalRights'
 * document-pack success page.
 */
export default function ClaimKitSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-line bg-white p-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-deep">
              Confirming your purchase…
            </h1>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Checking the result with Stripe — one moment.
            </p>
          </div>
        }
      >
        <KitSuccessResult searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function KitSuccessResult({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId =
    typeof params.session_id === "string" ? params.session_id : null;

  const verified =
    sessionId && getStripe()
      ? await verifyKitCheckoutSession(sessionId)
      : false;

  return (
    <div className="rounded-2xl border border-line bg-white p-6">
      {verified && sessionId ? (
        <>
          <h1 className="font-display text-2xl font-bold tracking-tight text-deep">
            Payment confirmed — the claim kit is yours
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Stripe confirmed your purchase of the{" "}
            <b className="text-ink">TravelRights Claim Kit</b>. It is
            being unlocked for this browser now.
          </p>
          <GrantKit sessionId={sessionId} />
        </>
      ) : (
        <>
          <h1 className="font-display text-2xl font-bold tracking-tight text-deep">
            We couldn&apos;t confirm your payment
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            {sessionId
              ? "Stripe didn't confirm a completed payment for this checkout, so nothing has been activated. If you did complete checkout, wait a moment and refresh — confirmations can lag a few seconds. If you were charged and this keeps showing, your payment is safe with Stripe and can be sorted out from the receipt it emailed you."
              : "This page needs the checkout reference Stripe sends back after a purchase, and it wasn't in the link. If you just bought the kit, use the link from the checkout completion page or your Stripe receipt."}
          </p>
        </>
      )}

      <div className="mt-6">
        <Link
          href="/claim-kit"
          className="inline-block rounded-full bg-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-deep-dark"
        >
          Open the claim kit →
        </Link>{" "}
        <Link
          href="/flight-compensation"
          className="ml-2 inline-block rounded-full border border-deep/30 bg-white px-5 py-2.5 text-sm font-bold text-deep hover:border-deep"
        >
          Back to the flight checker
        </Link>
      </div>
    </div>
  );
}
