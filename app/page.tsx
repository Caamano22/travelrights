import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  IconAlert,
  IconArrowRight,
  IconBook,
  IconCheck,
  IconClock,
  IconGlobe,
  IconPassport,
  IconPlane,
  IconShield,
  IconSuitcase,
} from "@/components/icons";
import { ADVISORY_LABELS, CHECKED, COUNTRIES } from "@/lib/travel";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const TOOLS = [
  {
    href: "/flight-compensation",
    icon: IconPlane,
    title: "Flight compensation checker",
    blurb:
      "Delayed or cancelled flight? What Canada's APPR, EU261, UK261 and US rules say you're owed — $400/$700/$1,000 in Canada — and the claim steps, so you keep 100% instead of paying a claims firm a third.",
  },
  {
    href: "/baggage",
    icon: IconSuitcase,
    title: "Baggage rights checker",
    blurb:
      "Damaged, delayed or lost bag? The Montreal Convention gives you rights up to 1,519 SDR (roughly $2,800 CAD) — but the written-notice deadlines are 7 and 21 days. Check yours before it passes.",
  },
  {
    href: "/passport",
    icon: IconPassport,
    title: "Passport situation finder",
    blurb:
      "First passport, renewal, a child's passport, urgent or express pickup, lost, stolen or damaged — the route, the service standard, the fees and the documents, in one answer.",
  },
  {
    href: "/lost-passport-abroad",
    icon: IconAlert,
    title: "Lost passport abroad",
    blurb:
      "The emergency guide: an ordered checklist for the worst travel day — report it, reach a Canadian office or Ottawa's 24/7 line, and get the document that gets you home.",
  },
  {
    href: "/travel-insurance",
    icon: IconShield,
    title: "Should I get travel insurance?",
    blurb:
      "Five questions, one plain verdict — whether you need medical coverage for this trip, whether a credit card or employer plan already covers you, and what to check. The verdict is never a sales pitch.",
  },
  {
    href: "/claim-kit",
    icon: IconBook,
    title: "The claim kit",
    blurb:
      "The checkers say what you're owed; the kit writes the paperwork. Claim letters for flights and baggage with your details filled in, an insurance denial appeal, and the evidence and escalation pack. $15, one-time.",
  },
  {
    href: "/countries",
    icon: IconGlobe,
    title: "Country guides",
    blurb:
      "The official Canadian advisory level, entry rules, vaccination notes and the insurance angle for 31 destinations Canadians visit most.",
  },
];

const CHECKS = [
  "Every rule is taken from the official source — the APPR, EU261, the Montreal Convention, Canada.ca — and linked on the page",
  "Checked December 2026, and re-checked as rules change",
  "Free, no sign-up, and your answers never leave your browser",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <Logo className="scale-125 origin-left" />
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-deep sm:text-6xl">
            Before you go, and when it goes wrong
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-muted">
            TravelRights is the Canadian traveller&apos;s calm corner of
            the internet: check your passport timing and destination
            advisories before you book — and if a flight is delayed, a bag
            goes missing or a passport disappears abroad, find out exactly
            what you&apos;re owed and what to do next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/flight-compensation"
              className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 font-semibold text-white transition-colors hover:bg-deep-dark"
            >
              Check a delayed flight <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/countries"
              className="inline-flex items-center gap-2 rounded-full border border-deep px-6 py-3 font-semibold text-deep transition-colors hover:bg-deep-soft"
            >
              Check my destination
            </Link>
          </div>
          <ul className="mt-10 space-y-2.5">
            {CHECKS.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[15px] text-ink/90">
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-deep" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Emergency strip */}
      <section className="border-b border-accent/40 bg-accent-soft">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Lost your passport abroad right now?
            </h2>
            <p className="mt-1 max-w-xl text-[15px] text-ink/85">
              Skip the reading. Open the emergency checklist — the steps in
              order, the fees, and Canada&apos;s 24/7 line: +1 613 996 8885.
            </p>
          </div>
          <Link
            href="/lost-passport-abroad"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Open the emergency guide <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-deep">
          The tools
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Half of travelling well is preparing; the other half is knowing
          your rights when a plan breaks. One tool for each moment.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-deep"
            >
              <t.icon className="h-8 w-8 text-deep" />
              <h3 className="mt-3 text-lg font-bold text-deep group-hover:underline">
                {t.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                {t.blurb}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark">
                Open the tool <IconArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Problem guides: cruises and trains */}
      <section className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-deep">
          When it isn&apos;t a flight
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Cruises and trains have no compensation law behind them — but
          both have rules worth knowing before you need them.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            href="/cruise-problems"
            className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-deep"
          >
            <IconGlobe className="h-8 w-8 text-deep" />
            <h3 className="mt-3 text-lg font-bold text-deep group-hover:underline">
              Cruise problem guide
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              No compensation law covers a cruise — your rights sit in the
              ticket contract. But a cancelled sailing, a stalled refund, an
              agency collapse and a missed flight home each have a real
              lever: chargebacks, the US FMC, and three provincial funds.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark">
              Read the guide <IconArrowRight className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/via-rail-delays"
            className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-deep"
          >
            <IconClock className="h-8 w-8 text-deep" />
            <h3 className="mt-3 text-lg font-bold text-deep group-hover:underline">
              VIA Rail delay guide
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              Canada has no rail rights law, so a late train gets you
              whatever VIA&apos;s own policy offers: 25%, 50% or 100% of
              the fare as credit in the Québec City–Windsor Corridor — and
              nothing at all on long-distance routes.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark">
              Read the guide <IconArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Guides: country snapshots */}
      <section className="border-t border-line bg-deep-soft/40">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="flex items-center gap-3">
            <IconBook className="h-7 w-7 text-deep" />
            <h2 className="font-display text-3xl font-bold tracking-tight text-deep">
              Guides
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-muted">
            Where are you headed? Each guide carries the official
            Government of Canada advisory level, entry rules and health
            notes — checked {CHECKED}.
          </p>
          <p className="mt-3 text-[15px]">
            <Link
              href="/countries#advisory-checker"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
            >
              Not sure of the rating? Run the advisory checker →
            </Link>
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                href={`/country/${c.slug}`}
                className="group rounded-2xl border border-line bg-white p-5 transition-colors hover:border-deep"
              >
                <h3 className="font-bold text-deep group-hover:underline">
                  {c.name}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  Level {c.advisoryLevel} of 4 — {ADVISORY_LABELS[c.advisoryLevel]}
                </p>
                {c.slug === "united-kingdom" && (
                  <p className="mt-1 text-sm font-semibold text-ink/80">
                    Most Canadians now need a UK ETA (£20) before they
                    fly — who needs one and how to apply →
                  </p>
                )}
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-accent-dark">
                  Read the guide <IconArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why trust it */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-deep">
          Built on the official rules, not forum posts
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-bold text-deep">Sources on every page</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              Compensation amounts come from the Air Passenger Protection
              Regulations, EU261, UK261, US DOT rules and the Montreal
              Convention. Passport fees come from Canada.ca. Each page
              links its source.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-bold text-deep">Claim it yourself, keep it all</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              Claims firms take a third or more of flight compensation for
              filing a form you can file yourself. Our checkers give you
              the amount and the steps, free.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-bold text-deep">Honest about limits</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
              This is general information, not legal advice — and not
              medical or insurance advice either. When your situation is
              complicated, the pages point you to the official body that
              decides.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
