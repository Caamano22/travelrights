"use client";

import { useState } from "react";
import Link from "next/link";
import { COUNTRIES, type AdvisoryLevel } from "@/lib/travel";
import { VideoPlayer } from "@/components/VideoPlayer";

type Coverage = "none" | "card" | "employer" | "unsure";
type Cost = "low" | "mid" | "high";
type Age = "under65" | "over65";
type Length = "short" | "medium" | "long";

export function InsuranceTool() {
  const [countrySlug, setCountrySlug] = useState<string>("united-states");
  const [coverage, setCoverage] = useState<Coverage>("none");
  const [cost, setCost] = useState<Cost>("mid");
  const [age, setAge] = useState<Age>("under65");
  const [length, setLength] = useState<Length>("short");

  const country = COUNTRIES.find((c) => c.slug === countrySlug);
  const level: AdvisoryLevel = country?.advisoryLevel ?? 2;
  const isUS = countrySlug === "united-states";
  const hasSomeCoverage = coverage === "card" || coverage === "employer";

  const medicalVerdict = (() => {
    if (level >= 3) {
      return {
        level: "strong" as const,
        text: `Buy dedicated travel medical insurance — and read the exclusions first. ${country?.name} carries a Level ${level} Canadian advisory, and many policies limit or exclude coverage when you travel against government advice. The policy wording, not the price, is what matters here.`,
      };
    }
    if (isUS) {
      return {
        level: "strong" as const,
        text: "Buy travel medical insurance. US hospital costs are the highest in the world and your provincial plan covers only a small fraction. This is the one destination where even a two-day trip justifies a policy.",
      };
    }
    if (hasSomeCoverage) {
      return {
        level: "check" as const,
        text: "You may already have travel medical coverage — but verify it before you rely on it. Check four things: the maximum amount (look for at least $1 million, ideally $5 million), the number of travel days covered per trip, whether medical evacuation is included, and the pre-existing-condition rules. If any of the four fails, buy a top-up policy.",
      };
    }
    return {
      level: "buy" as const,
      text: "Buy travel medical insurance. Your provincial health plan covers only a small amount of care outside Canada, and a single hospital night abroad can cost more than the whole trip. Medical coverage is the non-negotiable part of travel insurance.",
    };
  })();

  const cancellationVerdict =
    cost === "low"
      ? "Trip cancellation coverage is probably not worth it for you: with under $1,000 of non-refundable costs, you'd be insuring an amount you can absorb. Buy it only if the prepaid bookings can't be changed or refunded at all."
      : cost === "mid"
        ? "Worth considering. With $1,000–$5,000 prepaid, cancellation and interruption coverage costs a small fraction of what you'd lose if illness or a family emergency cancelled the trip. Check whether your credit card already includes it before buying it twice."
        : "Yes — with more than $5,000 prepaid and non-refundable, cancellation and interruption coverage is proportionate. Compare the policy's covered reasons carefully: 'cancel for any reason' is a specific, more expensive add-on, not the default.";

  const ageNote =
    age === "over65"
      ? "At 65+, the pre-existing-condition and 'stability' clauses decide whether a claim gets paid. Answer the medical questionnaire with total accuracy — an honest application with a higher premium beats a cheap policy that voids itself — and check how many months your conditions must have been stable before departure."
      : null;

  const lengthNote =
    length === "long"
      ? "For trips over a month, check the per-trip day limit on any existing coverage — credit-card and employer plans often cap trips at 15–30 days, and you need a top-up for the days beyond the cap, arranged before you leave."
      : length === "medium"
        ? "For a 2–4 week trip, confirm any existing plan's per-trip day limit covers the whole trip, including travel days."
        : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Should I get travel insurance?
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Five questions, one plain verdict. This tool doesn&apos;t sell
        insurance and there are no affiliate links here — just what to
        buy, what you may already have, and what to check.
      </p>

      {/* Watch: the 40-second version */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Watch: Should you buy travel insurance? The honest answer
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/travel-insurance.mp4"
            poster="/videos/travel-insurance-poster.jpg"
            label="Video: Should you buy travel insurance? The honest answer"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          The honest answer is that travel insurance is really about one
          thing: medical. Your provincial health plan covers only a small
          fraction of care outside Canada, and one night in a US hospital
          can cost more than your whole trip. Already have a travel credit
          card or work benefits? Check them first — you may already be
          covered. Big non-refundable bookings and no coverage is when you
          buy. Answer the five questions below and get the verdict.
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

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <label className="block">
          <span className="mb-2 block text-[13px] font-bold text-muted">
            Where are you going?
          </span>
          <select
            value={countrySlug}
            onChange={(e) => setCountrySlug(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink sm:max-w-md"
          >
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} — advisory level {c.advisoryLevel} of 4
              </option>
            ))}
            <option value="other">Somewhere else</option>
          </select>
        </label>

        <div className="mt-6">
          <span className="mb-2 block text-[13px] font-bold text-muted">
            Do you already have travel coverage?
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Existing coverage">
            {(
              [
                { id: "none", label: "No / just my provincial plan" },
                { id: "card", label: "Through my credit card" },
                { id: "employer", label: "Through my employer plan" },
                { id: "unsure", label: "Not sure" },
              ] as { id: Coverage; label: string }[]
            ).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setCoverage(o.id)}
                aria-pressed={coverage === o.id}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  coverage === o.id
                    ? "border-deep bg-deep text-white"
                    : "border-line bg-white text-ink hover:border-deep"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Non-refundable trip cost
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Trip cost">
              {(
                [
                  { id: "low", label: "Under $1,000" },
                  { id: "mid", label: "$1,000–$5,000" },
                  { id: "high", label: "Over $5,000" },
                ] as { id: Cost; label: string }[]
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setCost(o.id)}
                  aria-pressed={cost === o.id}
                  className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
                    cost === o.id
                      ? "border-deep bg-deep text-white"
                      : "border-line bg-white text-ink hover:border-deep"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Oldest traveller
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Age">
              {(
                [
                  { id: "under65", label: "Under 65" },
                  { id: "over65", label: "65 or over" },
                ] as { id: Age; label: string }[]
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setAge(o.id)}
                  aria-pressed={age === o.id}
                  className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
                    age === o.id
                      ? "border-deep bg-deep text-white"
                      : "border-line bg-white text-ink hover:border-deep"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Trip length
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Trip length">
              {(
                [
                  { id: "short", label: "Under 2 weeks" },
                  { id: "medium", label: "2–4 weeks" },
                  { id: "long", label: "Over a month" },
                ] as { id: Length; label: string }[]
              ).map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setLength(o.id)}
                  aria-pressed={length === o.id}
                  className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-semibold transition-colors ${
                    length === o.id
                      ? "border-deep bg-deep text-white"
                      : "border-line bg-white text-ink hover:border-deep"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8" aria-live="polite">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-dark">
          Your verdict
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-deep">
          Medical coverage: {medicalVerdict.level === "check" ? "check what you have first" : "yes, get it"}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
          {medicalVerdict.text}
        </p>
        {country && (
          <p className="mt-3 text-[15px] leading-relaxed text-ink/90">
            <strong>{country.name} specifically:</strong> {country.insurance}{" "}
            <Link
              href={`/country/${country.slug}`}
              className="font-semibold text-deep underline underline-offset-2"
            >
              See the {country.name} snapshot →
            </Link>
          </p>
        )}
        <h3 className="mt-6 text-[15px] font-bold text-deep">
          Cancellation coverage
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/90">
          {cancellationVerdict}
        </p>
        {ageNote && (
          <>
            <h3 className="mt-6 text-[15px] font-bold text-deep">At 65+, read this part twice</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/90">{ageNote}</p>
          </>
        )}
        {lengthNote && (
          <>
            <h3 className="mt-6 text-[15px] font-bold text-deep">Your trip length</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/90">{lengthNote}</p>
          </>
        )}
        <h3 className="mt-6 text-[15px] font-bold text-deep">
          What to look for in any policy
        </h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>Emergency medical maximum of at least $1 million — $5 million is better, and it should be unlimited if you can get it.</li>
          <li>Medical evacuation and repatriation included — this is the five- and six-figure scenario.</li>
          <li>Pre-existing condition rules you can actually meet, answered honestly on the application.</li>
          <li>A 24/7 assistance line that arranges and guarantees payment with hospitals, not just reimburses you later.</li>
          <li>Exclusions for your destination&apos;s advisory level and for any activities you&apos;re planning (some policies exclude things like scooter rentals or scuba).</li>
          <li>Direct billing where possible — if you must pay up front, keep every receipt and medical report for the claim.</li>
        </ul>
        <p className="mt-6 text-sm text-muted">
          General information, not insurance or legal advice. We don&apos;t
          sell policies and no insurer pays us — when that changes, this
          page will say so.
        </p>
      </article>
    </div>
  );
}
