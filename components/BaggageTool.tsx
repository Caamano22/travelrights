"use client";

import { useState } from "react";
import Link from "next/link";
import { VideoPlayer } from "@/components/VideoPlayer";
import { BAGGAGE } from "@/lib/travel";

type Situation = "damaged" | "delayed" | "lost";

const SITUATIONS: { id: Situation; label: string; hint: string }[] = [
  {
    id: "damaged",
    label: "My bag arrived damaged",
    hint: "The bag or its contents were damaged when you got it back.",
  },
  {
    id: "delayed",
    label: "My bag was delayed",
    hint: "Your bag didn't arrive with you — it came later, or it still hasn't.",
  },
  {
    id: "lost",
    label: "My bag is lost",
    hint: "The airline has declared it lost, or it has been missing for weeks.",
  },
];

/** Parse a yyyy-mm-dd date input at midday UTC to avoid timezone drift. */
function parseDate(v: string): Date | null {
  if (!v) return null;
  const d = new Date(`${v}T12:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function addDays(d: Date, days: number): Date {
  const out = new Date(d);
  out.setUTCDate(out.getUTCDate() + days);
  return out;
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

function fmt(d: Date): string {
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BaggageTool() {
  const [situation, setSituation] = useState<Situation>("delayed");
  const [flightDate, setFlightDate] = useState("");
  const [eventDate, setEventDate] = useState(""); // received (damaged) or returned (delayed)
  const [returned, setReturned] = useState<"yes" | "no">("no");

  // "Today" is captured on the client at the traveller's first input:
  // reading the current date during prerender is blocked by Cache
  // Components, and the deadline math only matters once dates are in.
  const [today, setToday] = useState<Date | null>(null);
  const captureToday = () => {
    if (!today) {
      const t = new Date();
      t.setUTCHours(12, 0, 0, 0);
      setToday(t);
    }
  };
  const flight = parseDate(flightDate);
  const event = parseDate(eventDate);

  let deadlineBlock: React.ReactNode = null;

  if (today && situation === "damaged" && event) {
    const deadline = addDays(event, BAGGAGE.damageNoticeDays);
    const left = daysBetween(today, deadline);
    deadlineBlock = (
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
        <p className="text-sm font-bold text-amber-900">
          {left >= 0
            ? `Your written-notice deadline is ${fmt(deadline)} — ${left} day${left === 1 ? "" : "s"} left.`
            : `The 7-day written-notice deadline was ${fmt(deadline)} — it has passed. Send the claim anyway and explain the delay; airlines sometimes accept late notice, and the 2-year limit to bring an action still applies.`}
        </p>
      </div>
    );
  }

  if (today && situation === "delayed" && flight) {
    const sinceFlight = daysBetween(flight, today);
    if (returned === "yes" && event) {
      const deadline = addDays(event, BAGGAGE.delayNoticeDays);
      const left = daysBetween(today, deadline);
      deadlineBlock = (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-bold text-amber-900">
            {left >= 0
              ? `Your written-notice deadline is ${fmt(deadline)} — ${left} day${left === 1 ? "" : "s"} left to claim for the delay.`
              : `The 21-day written-notice deadline was ${fmt(deadline)} — it has passed. Send the claim anyway; the 2-year limit to bring an action still applies.`}
          </p>
        </div>
      );
    } else if (returned === "no") {
      const lostDate = addDays(flight, BAGGAGE.lostAfterDays);
      deadlineBlock = (
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-bold text-amber-900">
            {sinceFlight >= BAGGAGE.lostAfterDays
              ? `It has been ${sinceFlight} days since your flight. A bag delayed 21 days or more can be treated as lost — you can claim for a lost bag now.`
              : `It has been ${sinceFlight} day${sinceFlight === 1 ? "" : "s"} since your flight. If the bag still hasn't arrived by ${fmt(lostDate)} (day 21), you can treat it as lost and claim accordingly.`}
          </p>
        </div>
      );
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Baggage rights checker
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        On international trips, the Montreal Convention gives you rights
        when a checked bag is damaged, delayed or lost — and the deadlines
        are short. Tell us what happened and we&apos;ll show the clock
        you&apos;re on.
      </p>

      {/* Watch: the 40-second version */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Watch: Your bag is missing? These deadlines decide your claim
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/baggage-rights.mp4"
            poster="/videos/baggage-rights-poster.jpg"
            label="Video: Your bag is missing? These deadlines decide your claim"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Under the Montreal Convention, you have 7 days to complain in
          writing about a damaged bag and 21 days for a delayed one — and a
          bag still missing after 21 days can be treated as lost. The
          airline&apos;s liability is capped at 1,519 SDR per passenger,
          roughly $2,800 CAD. Tell the checker below what happened and see
          the clock you&apos;re on.
        </p>
        <p className="mt-2 text-sm">
          <Link
            href="/videos"
            className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
          >
            See all videos →
          </Link>
        </p>
      </section>

      <div className="mt-8 grid gap-2 sm:grid-cols-3" role="group" aria-label="What happened">
        {SITUATIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSituation(s.id)}
            aria-pressed={situation === s.id}
            className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
              situation === s.id
                ? "border-2 border-deep bg-deep-soft/50"
                : "border-line bg-white hover:border-deep"
            }`}
          >
            <span className="block font-bold text-deep">{s.label}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">
              {s.hint}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Date of the flight
            </span>
            <input
              type="date"
              value={flightDate}
              onChange={(e) => { captureToday(); setFlightDate(e.target.value); }}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink"
            />
          </label>
          {situation === "damaged" && (
            <label className="block">
              <span className="mb-2 block text-[13px] font-bold text-muted">
                Date you received the damaged bag
              </span>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => { captureToday(); setEventDate(e.target.value); }}
                className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink"
              />
            </label>
          )}
          {situation === "delayed" && (
            <div>
              <span className="mb-2 block text-[13px] font-bold text-muted">
                Has the bag been returned to you?
              </span>
              <div className="flex gap-2" role="group" aria-label="Bag returned">
                {(["no", "yes"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setReturned(v)}
                    aria-pressed={returned === v}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                      returned === v
                        ? "border-deep bg-deep text-white"
                        : "border-line bg-white text-ink hover:border-deep"
                    }`}
                  >
                    {v === "yes" ? "Yes" : "Not yet"}
                  </button>
                ))}
              </div>
              {returned === "yes" && (
                <label className="mt-4 block">
                  <span className="mb-2 block text-[13px] font-bold text-muted">
                    Date the bag was delivered to you
                  </span>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => { captureToday(); setEventDate(e.target.value); }}
                    className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink"
                  />
                </label>
              )}
            </div>
          )}
        </div>
        {situation === "lost" && (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            For a lost bag, the flight date is what matters: under the
            Montreal Convention, a bag that has been delayed 21 days can
            be treated as lost, and the airline&apos;s liability is capped
            at {BAGGAGE.capSDR.toLocaleString("en-CA")} SDR per passenger
            (roughly $2,800 CAD).
          </p>
        )}
      </div>

      <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8" aria-live="polite">
        {deadlineBlock}
        {situation === "damaged" && (
          <>
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Damaged bag: what you&apos;re owed
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
              The airline is liable for damage to your checked bag up to{" "}
              {BAGGAGE.capSDR.toLocaleString("en-CA")} SDR per passenger
              (roughly $2,800 CAD, depending on the exchange rate) — for
              repair, replacement, or the lost value of damaged contents.
              The catch is the deadline: you must complain in writing
              within {BAGGAGE.damageNoticeDays} days of receiving the bag.
            </p>
            <h3 className="mt-6 text-[15px] font-bold text-deep">Do this, in order</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              <li>If you notice the damage at the airport, report it at the baggage desk before you leave and get a property irregularity report (PIR) — it&apos;s the strongest evidence there is.</li>
              <li>Photograph the damage, the bag&apos;s brand and tags, and any damaged contents.</li>
              <li>Send the airline a written claim within {BAGGAGE.damageNoticeDays} days of receiving the bag — use their baggage claim form or email, and keep a copy with the date.</li>
              <li>Include receipts or proof of value for the bag and contents, and a repair quote if the bag can be fixed.</li>
              <li>If the airline refuses or ignores you, you have {BAGGAGE.actionYears} years from arrival to bring an action — small-claims court is the usual route for amounts this size.</li>
            </ol>
          </>
        )}
        {situation === "delayed" && (
          <>
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Delayed bag: what you&apos;re owed
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
              While your bag is missing, the airline should reimburse
              reasonable interim essentials — toiletries, basic clothing,
              a phone charger — so keep every receipt. Its total liability
              is capped at {BAGGAGE.capSDR.toLocaleString("en-CA")} SDR
              per passenger (roughly $2,800 CAD, depending on the
              exchange rate). Once the bag is delivered to you, you have{" "}
              {BAGGAGE.delayNoticeDays} days to complain in writing about
              the delay.
            </p>
            <h3 className="mt-6 text-[15px] font-bold text-deep">Do this, in order</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              <li>Before leaving the airport, file a missing-bag report at the baggage desk and keep the reference number (a PIR). No report at the airport makes everything after it harder.</li>
              <li>Ask the airline what it covers for interim purchases and whether it will deliver the bag to you free — get the answer in writing if you can.</li>
              <li>Buy only reasonable essentials and keep itemised receipts.</li>
              <li>When the bag arrives, send the written claim with receipts within {BAGGAGE.delayNoticeDays} days of the delivery date.</li>
              <li>If the bag still hasn&apos;t arrived after {BAGGAGE.lostAfterDays} days, you can treat it as lost and claim for its full value instead — see the lost-bag section of this tool.</li>
            </ol>
          </>
        )}
        {situation === "lost" && (
          <>
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Lost bag: what you&apos;re owed
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
              If the airline has declared your bag lost — or it has been
              missing for {BAGGAGE.lostAfterDays} days or more, when you
              can treat it as lost — the airline is liable for the bag and
              its contents up to {BAGGAGE.capSDR.toLocaleString("en-CA")}{" "}
              SDR per passenger (roughly $2,800 CAD, depending on the
              exchange rate). Airlines often open with a lower offer based
              on depreciation; documented value is your counter.
            </p>
            <h3 className="mt-6 text-[15px] font-bold text-deep">Do this, in order</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              <li>Make sure the missing-bag report (PIR) from the airport is on file — a lost claim builds on it.</li>
              <li>Write out an inventory of the bag and everything in it, with the value and approximate purchase date of each item.</li>
              <li>Send the airline a written lost-baggage claim with the inventory, receipts or bank statements where you have them, and your PIR reference.</li>
              <li>If the offer is far below your documented value, say so in writing and ask how they calculated it — first offers are rarely final.</li>
              <li>You have {BAGGAGE.actionYears} years from the arrival date to bring an action if the airline won&apos;t settle.</li>
            </ol>
          </>
        )}
        <div className="mt-6 rounded-xl border border-line bg-deep-soft/50 px-4 py-3">
          <p className="text-sm leading-relaxed text-ink/90">
            <strong className="font-bold text-deep">What is an SDR?</strong>{" "}
            SDR stands for Special Drawing Rights — the International
            Monetary Fund&apos;s unit of account, valued from a basket of
            major currencies. Treaties use it so limits stay stable
            worldwide instead of moving with one currency: 1 SDR is
            roughly CAD $1.87, so the{" "}
            {BAGGAGE.capSDR.toLocaleString("en-CA")} SDR cap works out to
            roughly $2,800 CAD, depending on the exchange rate.
          </p>
        </div>
        <p className="mt-6 text-sm text-muted">
          Source:{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={BAGGAGE.source.url}
            target="_blank"
            rel="noreferrer"
          >
            {BAGGAGE.source.label}
          </a>
          . SDR amounts convert at the rate on the day of payment.
          General information, not legal advice.
        </p>
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-deep-soft/50 p-5 sm:p-6">
        <p className="max-w-xl text-[15px] leading-relaxed text-ink/90">
          <strong className="font-bold text-deep">
            Want the claim letter written for you?
          </strong>{" "}
          The Claim Kit fills in your details, states the Montreal
          Convention cap, and computes your notice deadline from your
          dates. $15, one-time.
        </p>
        <Link
          href="/claim-kit"
          className="inline-block rounded-full bg-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-deep-dark"
        >
          See the claim kit →
        </Link>
      </div>
    </div>
  );
}
