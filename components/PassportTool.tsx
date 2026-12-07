"use client";

import { useState } from "react";
import Link from "next/link";
import { VideoPlayer } from "@/components/VideoPlayer";
import {
  PASSPORT_FEES,
  PASSPORT_STANDARDS,
  SOURCES,
  formatCAD,
} from "@/lib/travel";

type SituationId =
  | "first"
  | "renewal"
  | "child"
  | "urgent"
  | "express"
  | "lost-canada"
  | "lost-abroad"
  | "damaged";

interface SituationContent {
  title: string;
  route: string;
  where: string[];
  timing: string;
  fees: { label: string; amount: string }[];
  documents: string[];
  note?: string;
}

const F = PASSPORT_FEES.inCanada;

const SITUATIONS: { id: SituationId; label: string; hint: string }[] = [
  { id: "first", label: "First adult passport", hint: "You've never had a Canadian passport as an adult." },
  { id: "renewal", label: "Renew my passport", hint: "Your adult passport is expiring or expired." },
  { id: "child", label: "Child passport", hint: "For a child under 16 — 5-year passport only." },
  { id: "urgent", label: "I travel in the next few days", hint: "Urgent pickup: by the end of the next business day." },
  { id: "express", label: "I travel in about 1–2 weeks", hint: "Express pickup: 2 to 9 business days." },
  { id: "lost-canada", label: "Lost or stolen — in Canada", hint: "Report it, then replace it. There's an extra fee." },
  { id: "lost-abroad", label: "Lost or stolen — abroad", hint: "Different process — see the emergency guide." },
  { id: "damaged", label: "My passport is damaged", hint: "You can't travel on it. You need a new one." },
];

const CONTENT: Record<SituationId, SituationContent> = {
  first: {
    title: "First adult passport",
    route:
      "A general adult application. This is the full process — guarantor, proof of citizenship, the works — and it's the one to start early.",
    where: [
      `In person at a passport office (Service Canada Centre – Passport Services): ready in ${PASSPORT_STANDARDS.inPersonOffice}.`,
      `By mail, online channels where available, or at a regular Service Canada Centre: ${PASSPORT_STANDARDS.mailOrOnline}, plus mailing time.`,
    ],
    timing: PASSPORT_STANDARDS.inPersonOffice,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "5-year adult passport", amount: formatCAD(F.adult5) },
      { label: "Standard pickup at a passport office (optional)", amount: formatCAD(F.standardPickup) },
    ],
    documents: [
      "Proof of Canadian citizenship — an original birth certificate (Canadian) or citizenship certificate",
      "A supporting government ID that shows your photo, name and signature",
      "A guarantor — someone who has known you at least 2 years and can confirm your identity",
      "Two identical passport photos taken in the last 6 months",
      "Two references who are not family and not your guarantor",
      "Any previous Canadian passport or travel document, if you have one",
    ],
  },
  renewal: {
    title: "Renew an adult passport",
    route:
      "Most adults can use the simpler renewal: no guarantor, no proof of citizenship to resubmit — you send your current passport and new photos. Eligible adults can also renew online.",
    where: [
      `By mail or online (if eligible): ${PASSPORT_STANDARDS.mailOrOnline}, plus mailing time.`,
      `In person at a passport office: ${PASSPORT_STANDARDS.inPersonOffice}.`,
    ],
    timing: PASSPORT_STANDARDS.mailOrOnline,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "5-year adult passport", amount: formatCAD(F.adult5) },
    ],
    documents: [
      "Your current Canadian passport",
      "Two identical passport photos taken in the last 6 months",
      "The renewal form (or the online renewal, if you're eligible)",
    ],
    note: "You can't renew a passport that is damaged, or one that was reported lost or stolen — those need a different route (see the lost and damaged options).",
  },
  child: {
    title: "Child passport (under 16)",
    route:
      "Child passports are valid for 5 years only and are never renewed — when one expires, you apply for a new one. Both parents or legal guardians have to participate in the application.",
    where: [
      `In person at a passport office: ${PASSPORT_STANDARDS.inPersonOffice}.`,
      `By mail or at a regular Service Canada Centre: ${PASSPORT_STANDARDS.mailOrOnline}, plus mailing time.`,
    ],
    timing: PASSPORT_STANDARDS.inPersonOffice,
    fees: [{ label: "Child passport (5 years)", amount: formatCAD(F.child) }],
    documents: [
      "Proof of the child's Canadian citizenship — birth certificate or citizenship certificate",
      "Proof of parentage (for example, the long-form birth certificate naming the parents)",
      "Both parents' or guardians' participation and signatures",
      "A guarantor who has known you (the applicant parent) at least 2 years",
      "Two identical passport photos of the child taken in the last 6 months",
      "Any court orders or agreements about custody or mobility, if they exist",
    ],
  },
  urgent: {
    title: "Urgent: travelling in the next few days",
    route:
      "Urgent pickup gets the passport by the end of the next business day. It is only available in person at a passport office that offers it, and you must show proof of travel — a ticket, itinerary or similar — or a written explanation for urgent travel by car.",
    where: [
      "In person only, at a passport office that offers urgent pickup (not every office does — check before you go).",
      "Apply as early in the day as you can; bring everything for a regular application plus your proof of travel.",
    ],
    timing: PASSPORT_STANDARDS.urgent,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "Urgent pickup surcharge", amount: `+ ${formatCAD(F.urgentPickup)}` },
      { label: "Total for a 10-year adult passport, urgent", amount: formatCAD(F.adult10 + F.urgentPickup) },
    ],
    documents: [
      "Everything a regular application needs (see the first-passport or renewal list for your case)",
      "Proof of travel — confirmed ticket or itinerary",
      "Two identical passport photos taken in the last 6 months",
    ],
    note: "Weekend and statutory-holiday emergency service exists for genuine emergencies and carries a much higher surcharge — the passport office will tell you if your case qualifies.",
  },
  express: {
    title: "Express: travelling in about 1–2 weeks",
    route:
      "Express pickup is ready in 2 to 9 business days (a few offices run longer). It is only available in person at a passport office, and you may be asked for proof of travel.",
    where: [
      "In person only, at a passport office that offers express pickup.",
      "If your trip is further out than the express window, standard service is cheaper — compare before you pay the surcharge.",
    ],
    timing: PASSPORT_STANDARDS.express,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "Express pickup surcharge", amount: `+ ${formatCAD(F.expressPickup)}` },
      { label: "Total for a 10-year adult passport, express", amount: formatCAD(F.adult10 + F.expressPickup) },
    ],
    documents: [
      "Everything a regular application needs (see the first-passport or renewal list for your case)",
      "Proof of travel, if asked",
      "Two identical passport photos taken in the last 6 months",
    ],
  },
  "lost-canada": {
    title: "Lost or stolen in Canada",
    route:
      "Report it first — that cancels the passport so it can't be misused — then apply for a replacement. A replacement for a passport that was still valid costs the regular fee plus a $45 replacement fee, and you file a declaration about what happened.",
    where: [
      "Report the loss or theft by phone: 1-800-567-6868, as soon as possible.",
      "Then apply for the replacement in person or by mail, following the first-passport or renewal route for your case.",
    ],
    timing: PASSPORT_STANDARDS.mailOrOnline,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "Extra fee — replacing a lost or stolen passport", amount: `+ ${formatCAD(PASSPORT_FEES.outsideCanada.lostStolenExtra)}` },
      { label: "Total for a 10-year adult replacement", amount: formatCAD(F.adult10 + PASSPORT_FEES.outsideCanada.lostStolenExtra) },
    ],
    documents: [
      "Declaration concerning a lost, stolen, inaccessible, damaged or found Canadian travel document (form PPTC 203)",
      "Everything a regular application needs for your case",
      "Two identical passport photos taken in the last 6 months",
    ],
    note: "If you find the passport after reporting it, don't travel on it — it's cancelled. Return it to a passport office with form PPTC 203.",
  },
  "lost-abroad": {
    title: "Lost or stolen abroad",
    route:
      "This is an emergency with its own process — report it to the nearest Government of Canada office abroad, and ask about a temporary passport or an emergency travel document if you need to fly soon. We built a step-by-step emergency page for exactly this moment.",
    where: [
      "Nearest Canadian embassy, high commission or consulate — or the 24/7 Emergency Watch and Response Centre in Ottawa at +1 613 996 8885 (collect).",
    ],
    timing: "As fast as the local office can issue an emergency document",
    fees: [
      { label: "10-year adult passport (applying outside Canada)", amount: formatCAD(PASSPORT_FEES.outsideCanada.adult10) },
      { label: "Extra fee — replacing a lost or stolen passport", amount: `+ ${formatCAD(PASSPORT_FEES.outsideCanada.lostStolenExtra)}` },
      { label: "Temporary passport (if you qualify)", amount: formatCAD(PASSPORT_FEES.outsideCanada.temporary) },
      { label: "Emergency travel document — adult / child", amount: `${formatCAD(PASSPORT_FEES.outsideCanada.emergencyTravelDocumentAdult)} / ${formatCAD(PASSPORT_FEES.outsideCanada.emergencyTravelDocumentChild)}` },
    ],
    documents: [
      "Declaration concerning a lost, stolen, inaccessible, damaged or found Canadian travel document (form PPTC 203)",
      "Proof of citizenship and photo ID if you have them — copies and phone photos help",
      "Two passport photos (the office can direct you locally)",
      "Your flight booking or other proof of travel",
    ],
  },
  damaged: {
    title: "Damaged passport",
    route:
      "You can't travel on a damaged passport — airlines and border officers can refuse it. You need to renew it or apply for a new one, and file a declaration about the damage. Unlike a lost passport, there is no extra $45 fee for a damaged one.",
    where: [
      "Check whether you can renew; if not, apply for a new passport through the regular route.",
      `In person at a passport office: ${PASSPORT_STANDARDS.inPersonOffice}. By mail: ${PASSPORT_STANDARDS.mailOrOnline}.`,
    ],
    timing: PASSPORT_STANDARDS.inPersonOffice,
    fees: [
      { label: "10-year adult passport", amount: formatCAD(F.adult10) },
      { label: "5-year adult passport", amount: formatCAD(F.adult5) },
    ],
    documents: [
      "The damaged passport itself — submit it with your application",
      "Declaration concerning a lost, stolen, inaccessible, damaged or found Canadian travel document (form PPTC 203)",
      "Everything a regular application needs for your case",
      "Two identical passport photos taken in the last 6 months",
    ],
    note: "Water damage, torn pages and a loose or peeling photo page all count as damage. If you're unsure, treat it as damaged — being turned away at check-in is worse.",
  },
};

export function PassportTool() {
  const [situation, setSituation] = useState<SituationId>("renewal");
  const c = CONTENT[situation];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Passport situation finder
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Canadian passports, by situation. Pick what&apos;s happening and
        get the route: where to apply, how long it takes, what it costs
        and what to bring.
      </p>

      {/* Watch: the 40-second version */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Watch: Passport expired and your trip is in 2 weeks?
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/passport-timing.mp4"
            poster="/videos/passport-timing-poster.jpg"
            label="Video: Passport expired and your trip is in 2 weeks?"
          />
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          The timing ladder is shorter than most people think. Apply in
          person at a passport office and the standard is{" "}
          {PASSPORT_STANDARDS.inPersonOffice}; by mail it&apos;s{" "}
          {PASSPORT_STANDARDS.mailOrOnline}. Travelling sooner? Express
          pickup takes {PASSPORT_STANDARDS.express.toLowerCase()} and adds{" "}
          {formatCAD(F.expressPickup)}; urgent pickup — by the end of the
          next business day — adds {formatCAD(F.urgentPickup)}. Pick your
          situation below and get the route.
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

      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Your situation">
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

      <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8" aria-live="polite">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          {c.title}
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">{c.route}</p>

        <h3 className="mt-6 text-[15px] font-bold text-deep">Where and how</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {c.where.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>

        <div className="mt-6 rounded-xl bg-deep-soft/60 px-4 py-3">
          <p className="text-sm font-bold text-deep-dark">
            Service standard: {c.timing}
            <span className="font-semibold text-muted">
              {" "}— a standard, not a guarantee, and it starts when a complete application is received.
            </span>
          </p>
        </div>

        <h3 className="mt-6 text-[15px] font-bold text-deep">What it costs</h3>
        <div className="mt-2 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-[15px]">
            <tbody>
              {c.fees.map((f) => (
                <tr key={f.label} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {f.label}
                  </th>
                  <td className="px-4 py-3 text-right font-bold text-deep">
                    {f.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-muted">
          Fees are for applications in Canada unless the row says
          otherwise. Passport fees now adjust for inflation each year —
          confirm the current amount on Canada.ca before you pay.
        </p>

        <h3 className="mt-6 text-[15px] font-bold text-deep">What to bring</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {c.documents.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>

        {c.note && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
            <p className="text-sm leading-relaxed text-amber-900">{c.note}</p>
          </div>
        )}

        {situation === "lost-abroad" && (
          <p className="mt-6">
            <Link
              href="/lost-passport-abroad"
              className="inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-dark"
            >
              Open the lost-passport emergency guide →
            </Link>
          </p>
        )}

        <p className="mt-6 text-sm text-muted">
          Sources:{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={SOURCES.passportFees.url}
            target="_blank"
            rel="noreferrer"
          >
            {SOURCES.passportFees.label}
          </a>{" "}
          and{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={SOURCES.lostPassport.url}
            target="_blank"
            rel="noreferrer"
          >
            {SOURCES.lostPassport.label}
          </a>
          . General information, not legal advice.
        </p>
      </article>
    </div>
  );
}
