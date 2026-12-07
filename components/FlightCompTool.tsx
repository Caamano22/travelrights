"use client";

import { useState } from "react";
import Link from "next/link";
import { VideoPlayer } from "@/components/VideoPlayer";
import {
  DELAY_BANDS,
  DISTANCE_BANDS,
  apprResult,
  euResult,
  ukResult,
  usResult,
  type CarrierSize,
  type DelayBand,
  type DistanceBand,
  type RegimeId,
} from "@/lib/travel";

const REGIMES: { id: RegimeId; label: string; hint: string }[] = [
  {
    id: "CA",
    label: "Canada (APPR)",
    hint: "Flights in, out of, or within Canada on a Canadian ticket — Canada's Air Passenger Protection Regulations.",
  },
  {
    id: "EU",
    label: "Europe (EU261)",
    hint: "Flights leaving the EU/EEA on any airline, or arriving there on an EU/EEA airline.",
  },
  {
    id: "UK",
    label: "United Kingdom (UK261)",
    hint: "Flights leaving the UK on any airline, or arriving in the UK on a UK or EU airline.",
  },
  {
    id: "US",
    label: "United States (DOT rules)",
    hint: "US flights have no delay compensation — but refund rights are strong. Worth checking anyway.",
  },
];

function OptionRow<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="mt-5 first:mt-0">
      <span className="mb-2 block text-[13px] font-bold text-muted">
        {label}
      </span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            aria-pressed={value === o.id}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              value === o.id
                ? "border-deep bg-deep text-white"
                : "border-line bg-white text-ink hover:border-deep"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FlightCompTool() {
  const [regime, setRegime] = useState<RegimeId>("CA");
  const [size, setSize] = useState<CarrierSize>("large");
  const [delay, setDelay] = useState<DelayBand>("3to6");
  const [distance, setDistance] = useState<DistanceBand>("long");

  const result =
    regime === "CA"
      ? apprResult(size, delay)
      : regime === "EU"
        ? euResult(delay, distance)
        : regime === "UK"
          ? ukResult(delay, distance)
          : usResult();

  const regimeInfo = REGIMES.find((r) => r.id === regime)!;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Flight compensation checker
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Delayed or rebooked? Tell us which rules cover your flight and how
        late you arrived. You get the amount, the reason, and the claim
        steps — free, and you keep 100% of what you win.
      </p>

      {/* Watch: the 40-second version */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Watch: Flight delayed in Canada? You could be owed $1,000
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/flight-compensation.mp4"
            poster="/videos/flight-compensation-poster.jpg"
            label="Video: Flight delayed in Canada? You could be owed $1,000"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Under Canada&apos;s APPR, a large airline owes you $400, $700 or
          $1,000 for a long delay within its control. Claim firms will file
          for you and keep a big cut — or check your flight below and claim
          it yourself, free.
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
        <span className="mb-2 block text-[13px] font-bold text-muted">
          Which rules cover your flight?
        </span>
        <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Rule regime">
          {REGIMES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRegime(r.id)}
              aria-pressed={regime === r.id}
              className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                regime === r.id
                  ? "border-2 border-deep bg-deep-soft/50"
                  : "border-line bg-white hover:border-deep"
              }`}
            >
              <span className="block font-bold text-deep">{r.label}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {r.hint}
              </span>
            </button>
          ))}
        </div>

        {regime === "CA" && (
          <OptionRow
            label="How big is the airline?"
            options={[
              { id: "large" as CarrierSize, label: "Large carrier" },
              { id: "small" as CarrierSize, label: "Small carrier" },
            ]}
            value={size}
            onChange={setSize}
          />
        )}
        {regime === "CA" && (
          <p className="mt-2 text-sm text-muted">
            Most Canadian airlines you&apos;ve heard of — Air Canada,
            WestJet, Air Transat, Porter, Flair, Sunwing — are large
            carriers under the rules. Small carriers are mostly regional
            and northern operators.
          </p>
        )}

        {regime !== "US" && (
          <OptionRow
            label="How late did you arrive at your final destination?"
            options={DELAY_BANDS}
            value={delay}
            onChange={setDelay}
          />
        )}

        {(regime === "EU" || regime === "UK") && (
          <div className="mt-5">
            <OptionRow
              label="How far was the flight?"
              options={DISTANCE_BANDS.map((d) => ({ id: d.id, label: d.label }))}
              value={distance}
              onChange={setDistance}
            />
            <p className="mt-2 text-sm text-muted">
              {DISTANCE_BANDS.find((d) => d.id === distance)?.hint}. For
              connecting trips, use the distance to your final destination.
            </p>
          </div>
        )}
      </div>

      <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8" aria-live="polite">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-dark">
          {regimeInfo.label}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-deep">
          {result.headline}
        </h2>
        {result.why.map((p, i) => (
          <p key={i} className="mt-4 text-[15px] leading-relaxed text-ink/90">
            {p}
          </p>
        ))}
        <h3 className="mt-6 text-[15px] font-bold text-deep">What to do</h3>
        <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {result.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-bold text-amber-900">Worth knowing</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-amber-900">
            {result.caveats.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">
          Source:{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={result.source.url}
            target="_blank"
            rel="noreferrer"
          >
            {result.source.label}
          </a>
          . General information, not legal advice.
        </p>
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-deep-soft/50 p-5 sm:p-6">
        <p className="max-w-xl text-[15px] leading-relaxed text-ink/90">
          <strong className="font-bold text-deep">
            Want the letter written for you?
          </strong>{" "}
          The Claim Kit fills it in — your flight, your amount, the right
          regulation — ready to copy, print and send. $15, one-time.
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
