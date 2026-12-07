"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Client island on /claim-kit/success. Cookies can only be set in a
 * Route Handler, so after Stripe redirects the buyer back here, this
 * calls /api/billing/confirm — which re-verifies the session with
 * Stripe server-side and only then grants the entitlement cookie.
 * Granting is idempotent per session, so a refresh never
 * double-grants. Mirrors RentalRights' GrantPack.
 */
type State =
  | { status: "working" }
  | { status: "done" }
  | { status: "failed"; message: string };

export function GrantKit({ sessionId }: { sessionId: string }) {
  const [state, setState] = useState<State>({ status: "working" });
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    fetch("/api/billing/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (res.ok && data?.ok) {
          setState({ status: "done" });
        } else {
          setState({
            status: "failed",
            message:
              typeof data?.error === "string"
                ? data.error
                : "We couldn't confirm your payment.",
          });
        }
      })
      .catch(() => {
        setState({
          status: "failed",
          message: "Couldn't reach the server to activate your purchase.",
        });
      });
  }, [sessionId]);

  if (state.status === "working") {
    return (
      <p className="mt-4 rounded-lg bg-deep-soft px-3 py-2 text-sm leading-snug text-deep">
        Unlocking the claim kit on this browser…
      </p>
    );
  }

  if (state.status === "failed") {
    return (
      <p
        role="alert"
        className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm leading-snug text-amber-900"
      >
        {state.message}
      </p>
    );
  }

  return (
    <div className="mt-4 rounded-lg bg-deep-soft px-3 py-2.5 text-sm leading-snug text-deep">
      <p>
        <b>The claim kit is unlocked on this browser.</b>
      </p>
      <p className="mt-1.5 text-[13px]">
        Heads-up: travelrights.ca has no accounts, so the kit lives in
        this browser — it doesn&apos;t follow you to another device, and
        clearing cookies clears it. There&apos;s no receipt-based way
        back in yet, so keep this browser if you can. Tip: every letter
        in the kit can be printed or saved as a PDF — save your finished
        letters and you keep them whatever happens to this browser.
      </p>
    </div>
  );
}
