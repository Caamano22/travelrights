import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BuyKitButton } from "@/components/BuyKitButton";
import { ClaimKitTool } from "@/components/ClaimKitTool";
import { getEntitlements } from "@/lib/entitlements";
import { KIT_PARTS } from "@/lib/kit";

export const metadata: Metadata = {
  title: "Flight & baggage claim letters for Canadians ($15) — travelrights.ca",
  alternates: { canonical: "/claim-kit" },
  description:
    "The paperwork, filled in: a flight claim letter for the APPR, EU261, UK261 or US DOT rules, a Montreal Convention baggage claim letter with your deadline computed, an insurance denial appeal, and the evidence and escalation pack. $15 one-time. The checkers stay free. General information, not legal advice.",
};

const DOORS = [
  {
    title: "Do it yourself — free",
    body: "The checkers on this site give you the amount you're owed, the deadline you're on and the steps, free, and they always will. If you're happy writing the letter yourself, you need nothing else.",
  },
  {
    title: "The claim kit — $15",
    body: "The same rules, with the paperwork done: the letters written with your flight, your dates and your amount filled in, your baggage deadline computed, and the evidence and escalation pack beside them. One payment, no subscription.",
  },
  {
    title: "A claims firm — about a third of what you win",
    body: "A firm will file everything for you and keep roughly a third or more of whatever you recover — about 35%, and up to half if the claim goes to court. Some people prefer it. Know the price before you choose it.",
  },
];

export default function ClaimKitPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        The claim kit
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The checkers tell you what you&apos;re owed. The kit writes the
        paperwork: three letter generators that fill in your details,
        plus the evidence and escalation pack for when the airline or
        insurer pushes back. One payment of $15 — no subscription.
      </p>
      <p className="mt-3 max-w-2xl text-muted">
        Everything in the kit is built in your browser from what you
        type, using the same verified rule tables as the free checkers.
        Nothing you type is sent or stored anywhere. Every letter is
        draft wording you check against your own documents before
        sending.
      </p>

      <h2 className="mt-10 font-display text-2xl font-bold tracking-tight text-deep">
        Three ways to claim — the honest prices
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {DOORS.map((d) => (
          <div
            key={d.title}
            className="rounded-2xl border border-line bg-white p-6"
          >
            <h3 className="font-bold text-deep">{d.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              {d.body}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold tracking-tight text-deep">
        What&apos;s inside
      </h2>
      <div className="mt-4 grid gap-4">
        {KIT_PARTS.map((part) => (
          <div
            key={part.id}
            className="rounded-2xl border border-line bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-display text-xl font-bold tracking-tight text-deep">
                {part.title}
              </h3>
              <span className="rounded-full bg-deep px-2.5 py-0.5 text-xs font-bold text-white">
                Kit only — the checkers stay free
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
              {part.blurb}
            </p>
          </div>
        ))}
      </div>

      <Suspense
        fallback={
          <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <p className="text-[15px] text-muted">Checking the kit…</p>
          </div>
        }
      >
        <KitPanel />
      </Suspense>

      <p className="mt-8 max-w-2xl text-sm text-muted">
        Not sure what you&apos;re owed yet? Start with the free tools —
        the{" "}
        <Link
          href="/flight-compensation"
          className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
        >
          flight compensation checker
        </Link>
        , the{" "}
        <Link
          href="/baggage"
          className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
        >
          baggage rights checker
        </Link>{" "}
        and the{" "}
        <Link
          href="/travel-insurance"
          className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
        >
          insurance verdict
        </Link>{" "}
        all stay free. General information, not legal advice.
      </p>
    </div>
  );
}

/**
 * The buy / owned panel. Reads the signed entitlement cookie on the
 * server (Cache Components: runtime data, so it sits behind the
 * Suspense boundary above) and renders the kit generators ONLY for
 * visitors who own the kit — the unlock is checked here, server-side,
 * never in the browser.
 */
async function KitPanel() {
  const ent = await getEntitlements();

  if (ent.kit) {
    return (
      <div className="mt-8">
        <div className="rounded-2xl border-2 border-deep bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            You own the claim kit
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            It&apos;s unlocked on this browser. Pick a letter below and
            fill in your details — the amounts, citations and deadlines
            come from the same verified rules as the free checkers.
            Nothing you type is sent or stored anywhere.
          </p>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            <b className="text-deep">Keeping your kit:</b> it stays
            saved in this browser, so you can close this tab and come
            back any time — no account, no password. It won&apos;t
            appear on another browser or device, and clearing this
            browser&apos;s cookies removes it. Every letter can be
            copied or saved as a PDF, so save the letters you finish
            and they&apos;re yours to keep for good.
          </p>
        </div>
        <ClaimKitTool />
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-deep">
          Who it&apos;s for
        </h2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
          <li className="border-t border-line pt-2">
            A traveller the checker says is owed money, who wants the
            claim letter written properly — the right regulation, the
            right amount, the airline&apos;s response deadline stated.
          </li>
          <li className="border-t border-line pt-2">
            Anyone with a damaged, delayed or lost bag, where the claim
            lives or dies on a 7-day or 21-day written-notice deadline.
          </li>
          <li className="border-t border-line pt-2">
            A traveller whose insurance claim was denied and who needs
            the appeal structured — facts, policy point, requested
            outcome, escalation.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border-2 border-deep bg-bg p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-deep">
          Get the kit
        </h2>
        <p className="mt-2">
          <span className="font-display text-4xl font-bold text-deep">
            $15
          </span>{" "}
          <span className="text-sm text-muted">one-time, CAD</span>
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li className="border-t border-line pt-2">
            Flight claim letter — APPR, EU261, UK261 or US DOT refund
          </li>
          <li className="border-t border-line pt-2">
            Baggage claim letter with your notice deadline computed
          </li>
          <li className="border-t border-line pt-2">
            Insurance denial appeal letter
          </li>
          <li className="border-t border-line pt-2">
            Evidence checklist, escalation routes and the 30-day chase
            letter
          </li>
          <li className="border-t border-line pt-2">
            Copy, print or save every letter as a PDF from your browser
          </li>
        </ul>
        <div className="mt-5">
          <BuyKitButton>Get the claim kit</BuyKitButton>
        </div>
        <p className="mt-4 text-sm text-muted">
          Heads-up: there are no accounts, so the kit unlocks in this
          browser only — it doesn&apos;t follow you to another device,
          and clearing cookies clears it. Every letter you make can be
          saved as a PDF, so your finished paperwork is yours to keep.
          General information, not legal advice.
        </p>
      </div>
    </div>
  );
}
