"use client";

import { useState } from "react";

/**
 * Claim Kit buy button. POSTs /api/checkout and redirects to the
 * Stripe Checkout URL it returns.
 *
 * Until STRIPE_SECRET_KEY is configured the route answers 503
 * "not_configured" and the button falls back to an honest coming-soon
 * notice — nothing about the page changes for visitors until the key
 * lands. Same discipline as RentalRights' BuyPackButton.
 */
export function BuyKitButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function buy() {
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json().catch(() => null);
      if (res.ok && typeof data?.url === "string") {
        window.location.href = data.url;
        return;
      }
      if (data?.code === "not_configured") {
        setNotice(
          "Checkout is coming soon — payments aren't wired up yet (Stripe is still to be connected). Nothing has been charged.",
        );
      } else {
        setNotice(
          typeof data?.error === "string"
            ? data.error
            : "Stripe couldn't start checkout — please try again.",
        );
      }
    } catch {
      setNotice("Couldn't reach the server to start checkout — please try again.");
    }
    setBusy(false);
  }

  return (
    <span className="block">
      <button
        type="button"
        onClick={buy}
        disabled={busy}
        className={`cursor-pointer rounded-full bg-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-deep-dark disabled:cursor-wait disabled:opacity-70 ${className}`}
      >
        {busy ? "Taking you to checkout…" : children}
      </button>
      {notice && (
        <span className="mt-2 block rounded-lg bg-amber-50 px-3 py-2 text-[13px] leading-snug text-amber-900">
          {notice}
        </span>
      )}
    </span>
  );
}
