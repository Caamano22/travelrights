"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DELAY_BANDS,
  DISTANCE_BANDS,
  type CarrierSize,
  type DelayBand,
  type DistanceBand,
  type RegimeId,
} from "@/lib/travel";
import {
  BAGGAGE_SITUATIONS,
  ESCALATION_ROUTES,
  EVIDENCE_CHECKLIST,
  FLIGHT_EVENTS,
  buildAppealLetter,
  buildBaggageLetter,
  buildChaseLetter,
  buildFlightLetter,
  type BaggageSituation,
  type FlightEvent,
} from "@/lib/kit";

const inputClass =
  "w-full rounded-xl border border-line px-4 py-2.5 text-base";
const labelClass = "mb-1.5 block text-[13px] font-bold text-muted";

const REGIME_OPTIONS: { id: RegimeId; label: string }[] = [
  { id: "CA", label: "Canada (APPR)" },
  { id: "EU", label: "Europe (EU261)" },
  { id: "UK", label: "United Kingdom (UK261)" },
  { id: "US", label: "United States (DOT)" },
];

type TabId = "flight" | "baggage" | "appeal" | "evidence";

const TABS: { id: TabId; label: string }[] = [
  { id: "flight", label: "Flight claim letter" },
  { id: "baggage", label: "Baggage claim letter" },
  { id: "appeal", label: "Insurance denial appeal" },
  { id: "evidence", label: "Evidence + escalation" },
];

function PillRow<T extends string>({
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
    <div>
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

function TextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function AreaField({
  id,
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

/** Open the letter in a clean print window — print it or save as PDF. */
function printLetter(title: string, text: string) {
  const w = window.open("", "_blank");
  if (!w) return;
  const esc = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  w.document.write(
    `<!doctype html><html><head><title>${title}</title><style>body{font-family:Georgia,'Times New Roman',serif;font-size:12pt;line-height:1.55;padding:48px;white-space:pre-wrap;color:#000}</style></head><body>${esc}</body></html>`,
  );
  w.document.close();
  w.focus();
  w.print();
}

function LetterPanel({
  title,
  text,
  note,
  noteTone = "amber",
}: {
  title: string;
  text: string;
  note?: string | null;
  noteTone?: "amber" | "deep";
}) {
  const [copied, setCopied] = useState(false);

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
      <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
        {title}
      </h3>
      {note && (
        <p
          className={`mt-3 rounded-lg px-3 py-2 text-sm leading-snug ${
            noteTone === "amber"
              ? "bg-amber-50 text-amber-900"
              : "bg-deep-soft text-deep"
          }`}
        >
          {note}
        </p>
      )}
      <pre className="mt-3 min-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed text-ink">
        {text || "Fill in the form — your letter will appear here."}
      </pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyLetter}
          className="cursor-pointer rounded-full border border-deep/30 bg-white px-5 py-2.5 text-sm font-bold text-deep hover:border-deep"
        >
          {copied ? "Copied to clipboard" : "Copy letter"}
        </button>
        <button
          type="button"
          onClick={() => printLetter(title, text)}
          className="cursor-pointer rounded-full border border-deep/30 bg-white px-5 py-2.5 text-sm font-bold text-deep hover:border-deep"
        >
          Print / save as PDF
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        Draft wording — check it against your own documents before
        sending. General information, not legal advice.
      </p>
    </div>
  );
}

/**
 * The Claim Kit's generators. This component is only rendered by the
 * /claim-kit page after the server has checked the visitor's signed
 * entitlement cookie — there is no client-side gate to bypass. All
 * generation happens here in the browser; nothing typed is sent or
 * stored anywhere.
 */
export function ClaimKitTool() {
  const [tab, setTab] = useState<TabId>("flight");

  // Letters are dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value.
  const [today, setToday] = useState<Date | null>(null);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Baggage deadline math compares against midday UTC, like the free
  // baggage checker, so date inputs don't drift by timezone.
  const baggageToday = useMemo(() => {
    if (!today) return null;
    const t = new Date(today);
    t.setUTCHours(12, 0, 0, 0);
    return t;
  }, [today]);

  /* ---------------- Flight letter state ---------------- */
  const [ff, setFf] = useState({
    name: "",
    email: "",
    airline: "",
    flightNumber: "",
    flightDate: "",
    from: "",
    to: "",
    extraCosts: "",
    ticketPrice: "",
  });
  const [fEvent, setFEvent] = useState<FlightEvent>("delay");
  const [fRegime, setFRegime] = useState<RegimeId>("CA");
  const [fSize, setFSize] = useState<CarrierSize>("large");
  const [fBand, setFBand] = useState<DelayBand>("3to6");
  const [fDist, setFDist] = useState<DistanceBand>("long");

  const flightBuilt = useMemo(
    () =>
      today
        ? buildFlightLetter({
            ...ff,
            event: fEvent,
            regime: fRegime,
            size: fSize,
            delayBand: fBand,
            distance: fDist,
            date: today,
          })
        : null,
    [ff, fEvent, fRegime, fSize, fBand, fDist, today],
  );

  /* ---------------- Baggage letter state ---------------- */
  const [bf, setBf] = useState({
    name: "",
    email: "",
    airline: "",
    flightNumber: "",
    flightDate: "",
    eventDate: "",
    pir: "",
    description: "",
    value: "",
  });
  const [bSit, setBSit] = useState<BaggageSituation>("delayed");

  const baggageBuilt = useMemo(
    () =>
      baggageToday
        ? buildBaggageLetter({ ...bf, situation: bSit, today: baggageToday })
        : null,
    [bf, bSit, baggageToday],
  );

  /* ---------------- Appeal letter state ---------------- */
  const [af, setAf] = useState({
    name: "",
    email: "",
    insurer: "",
    policyNumber: "",
    claimRef: "",
    denialDate: "",
    deniedItem: "",
    amount: "",
    reasonGiven: "",
    whyCovered: "",
  });

  const appealText = useMemo(
    () => (today ? buildAppealLetter({ ...af, date: today }) : ""),
    [af, today],
  );

  /* ---------------- Chase letter state ---------------- */
  const [cf, setCf] = useState({
    name: "",
    email: "",
    airline: "",
    flightNumber: "",
    claimDate: "",
    amount: "",
  });
  const [cRegime, setCRegime] = useState<RegimeId>("CA");

  const chaseText = useMemo(
    () => (today ? buildChaseLetter({ ...cf, regime: cRegime, date: today }) : ""),
    [cf, cRegime, today],
  );

  function setF<K extends keyof typeof ff>(key: K, value: string) {
    setFf((s) => ({ ...s, [key]: value }));
  }
  function setB<K extends keyof typeof bf>(key: K, value: string) {
    setBf((s) => ({ ...s, [key]: value }));
  }
  function setA<K extends keyof typeof af>(key: K, value: string) {
    setAf((s) => ({ ...s, [key]: value }));
  }
  function setC<K extends keyof typeof cf>(key: K, value: string) {
    setCf((s) => ({ ...s, [key]: value }));
  }

  return (
    <div className="mt-8">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Which part of the kit?"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              tab === t.id
                ? "border-deep bg-deep text-white"
                : "border-line bg-white text-ink hover:border-deep"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "flight" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="space-y-5">
              <PillRow
                label="Which rules cover the flight?"
                options={REGIME_OPTIONS}
                value={fRegime}
                onChange={setFRegime}
              />
              <PillRow
                label="What happened?"
                options={FLIGHT_EVENTS}
                value={fEvent}
                onChange={setFEvent}
              />
              {fRegime === "CA" && (
                <PillRow
                  label="How big is the airline?"
                  options={[
                    { id: "large" as CarrierSize, label: "Large carrier" },
                    { id: "small" as CarrierSize, label: "Small carrier" },
                  ]}
                  value={fSize}
                  onChange={setFSize}
                />
              )}
              {fRegime !== "US" && fEvent !== "denied-boarding" && (
                <PillRow
                  label="How late did you arrive at your final destination?"
                  options={DELAY_BANDS}
                  value={fBand}
                  onChange={setFBand}
                />
              )}
              {(fRegime === "EU" || fRegime === "UK") && (
                <PillRow
                  label="How far was the flight?"
                  options={DISTANCE_BANDS.map((d) => ({
                    id: d.id,
                    label: d.label,
                  }))}
                  value={fDist}
                  onChange={setFDist}
                />
              )}
              <TextField id="f-name" label="Your name" autoComplete="name" value={ff.name} onChange={(v) => setF("name", v)} placeholder="Your full name" />
              <TextField id="f-email" label="Your email" type="email" autoComplete="email" value={ff.email} onChange={(v) => setF("email", v)} placeholder="you@example.com" />
              <TextField id="f-airline" label="Airline" value={ff.airline} onChange={(v) => setF("airline", v)} placeholder="e.g. Air Canada" />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="f-flight" label="Flight number" value={ff.flightNumber} onChange={(v) => setF("flightNumber", v)} placeholder="e.g. AC123" />
                <TextField id="f-date" label="Flight date" value={ff.flightDate} onChange={(v) => setF("flightDate", v)} placeholder="e.g. December 1, 2026" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="f-from" label="From" value={ff.from} onChange={(v) => setF("from", v)} placeholder="Departure city/airport" />
                <TextField id="f-to" label="To" value={ff.to} onChange={(v) => setF("to", v)} placeholder="Destination city/airport" />
              </div>
              {fRegime === "US" && (
                <TextField id="f-price" label="Ticket price (for the refund)" value={ff.ticketPrice} onChange={(v) => setF("ticketPrice", v)} placeholder="e.g. $412.00" />
              )}
              <AreaField
                id="f-costs"
                label="Extra costs the disruption caused (optional)"
                value={ff.extraCosts}
                onChange={(v) => setF("extraCosts", v)}
                placeholder="One per line — e.g. Hotel near the airport: $180. Meals: $64. Taxi: $45."
                rows={3}
              />
            </div>
            <p className="mt-5 text-sm text-muted">
              Nothing you type is sent or stored anywhere — the letter is
              built in your browser.
            </p>
          </div>
          <LetterPanel
            title="Your flight claim letter"
            text={flightBuilt?.text ?? ""}
            note={flightBuilt?.note}
          />
        </div>
      )}

      {tab === "baggage" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="space-y-5">
              <PillRow
                label="What happened to the bag?"
                options={BAGGAGE_SITUATIONS}
                value={bSit}
                onChange={setBSit}
              />
              <TextField id="b-name" label="Your name" autoComplete="name" value={bf.name} onChange={(v) => setB("name", v)} placeholder="Your full name" />
              <TextField id="b-email" label="Your email" type="email" autoComplete="email" value={bf.email} onChange={(v) => setB("email", v)} placeholder="you@example.com" />
              <TextField id="b-airline" label="Airline" value={bf.airline} onChange={(v) => setB("airline", v)} placeholder="e.g. WestJet" />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="b-flight" label="Flight number" value={bf.flightNumber} onChange={(v) => setB("flightNumber", v)} placeholder="e.g. WS456" />
                <TextField id="b-fdate" label="Date of the flight" type="date" value={bf.flightDate} onChange={(v) => setB("flightDate", v)} />
              </div>
              {bSit !== "lost" && (
                <TextField
                  id="b-edate"
                  label={
                    bSit === "damaged"
                      ? "Date you received the damaged bag"
                      : "Date the bag was delivered to you"
                  }
                  type="date"
                  value={bf.eventDate}
                  onChange={(v) => setB("eventDate", v)}
                />
              )}
              <TextField id="b-pir" label="Airport report reference (PIR, if you have one)" value={bf.pir} onChange={(v) => setB("pir", v)} placeholder="The reference from the baggage desk" />
              <AreaField
                id="b-desc"
                label={
                  bSit === "lost"
                    ? "Inventory of the bag and contents"
                    : bSit === "damaged"
                      ? "What was damaged"
                      : "What the delay cost you"
                }
                value={bf.description}
                onChange={(v) => setB("description", v)}
                placeholder={
                  bSit === "lost"
                    ? "One item per line, with values — e.g. Grey suitcase: $220. Winter coat: $260."
                    : "The details, with costs — the letter puts them after the claim."
                }
                rows={4}
              />
              <TextField id="b-value" label="Amount you are claiming" value={bf.value} onChange={(v) => setB("value", v)} placeholder="e.g. $640" />
            </div>
            <p className="mt-5 text-sm text-muted">
              The deadline is computed from your dates, the same way the
              free baggage checker does it. Nothing you type leaves your
              browser.
            </p>
          </div>
          <LetterPanel
            title="Your baggage claim letter"
            text={baggageBuilt?.text ?? ""}
            note={baggageBuilt?.deadline?.headline}
            noteTone={baggageBuilt?.deadline?.passed ? "amber" : "deep"}
          />
        </div>
      )}

      {tab === "appeal" && (
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="space-y-5">
              <TextField id="a-name" label="Your name" autoComplete="name" value={af.name} onChange={(v) => setA("name", v)} placeholder="Your full name" />
              <TextField id="a-email" label="Your email" type="email" autoComplete="email" value={af.email} onChange={(v) => setA("email", v)} placeholder="you@example.com" />
              <TextField id="a-insurer" label="Insurer" value={af.insurer} onChange={(v) => setA("insurer", v)} placeholder="The insurance company" />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="a-policy" label="Policy number" value={af.policyNumber} onChange={(v) => setA("policyNumber", v)} placeholder="From your policy documents" />
                <TextField id="a-claim" label="Claim reference" value={af.claimRef} onChange={(v) => setA("claimRef", v)} placeholder="From the denial letter" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField id="a-date" label="Date of the denial" value={af.denialDate} onChange={(v) => setA("denialDate", v)} placeholder="e.g. November 28, 2026" />
                <TextField id="a-amount" label="Amount claimed" value={af.amount} onChange={(v) => setA("amount", v)} placeholder="e.g. $2,340" />
              </div>
              <TextField id="a-item" label="What was denied" value={af.deniedItem} onChange={(v) => setA("deniedItem", v)} placeholder="e.g. three nights in a Florida hospital after an emergency admission" />
              <AreaField id="a-reason" label="The reason the insurer gave" value={af.reasonGiven} onChange={(v) => setA("reasonGiven", v)} placeholder="Quote the denial letter as closely as you can." rows={3} />
              <AreaField id="a-why" label="Why it should be covered, in your words" value={af.whyCovered} onChange={(v) => setA("whyCovered", v)} placeholder="The facts: what happened, what you bought the policy for, and the policy wording that covers it." rows={5} />
            </div>
            <p className="mt-5 text-sm text-muted">
              Quote the policy wording where you can — appeals turn on
              the contract, not on how unfair the denial feels. Nothing
              you type leaves your browser.
            </p>
          </div>
          <LetterPanel title="Your appeal letter" text={appealText} />
        </div>
      )}

      {tab === "evidence" && (
        <div className="mt-5 space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold tracking-tight text-deep">
                The evidence checklist
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                {EVIDENCE_CHECKLIST.map((item) => (
                  <li key={item} className="border-t border-line pt-2 first:border-0 first:pt-0">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              {ESCALATION_ROUTES.map((r) => (
                <div key={r.regime} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold tracking-tight text-deep">
                    {r.regime}
                  </h3>
                  <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-muted">
                    {r.steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h3 className="font-display text-xl font-bold tracking-tight text-deep">
                The 30-day chase letter
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                Sent your claim and heard nothing? Once 30 days have
                passed, send this — it names the escalation you&apos;re
                about to make.
              </p>
              <div className="mt-5 space-y-5">
                <PillRow
                  label="Which rules cover the flight?"
                  options={REGIME_OPTIONS}
                  value={cRegime}
                  onChange={setCRegime}
                />
                <TextField id="c-name" label="Your name" autoComplete="name" value={cf.name} onChange={(v) => setC("name", v)} placeholder="Your full name" />
                <TextField id="c-email" label="Your email" type="email" autoComplete="email" value={cf.email} onChange={(v) => setC("email", v)} placeholder="you@example.com" />
                <TextField id="c-airline" label="Airline" value={cf.airline} onChange={(v) => setC("airline", v)} placeholder="e.g. Air Canada" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField id="c-flight" label="Flight number" value={cf.flightNumber} onChange={(v) => setC("flightNumber", v)} placeholder="e.g. AC123" />
                  <TextField id="c-amount" label="Amount you claimed" value={cf.amount} onChange={(v) => setC("amount", v)} placeholder="e.g. $700" />
                </div>
                <TextField id="c-date" label="Date you sent the original claim" value={cf.claimDate} onChange={(v) => setC("claimDate", v)} placeholder="e.g. November 3, 2026" />
              </div>
            </div>
            <LetterPanel title="Your chase letter" text={chaseText} />
          </div>
        </div>
      )}
    </div>
  );
}
