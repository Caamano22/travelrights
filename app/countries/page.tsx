import type { Metadata } from "next";
import Link from "next/link";
import { ADVISORY_LABELS, CHECKED, COUNTRIES } from "@/lib/travel";
import { AdvisoryChecker } from "@/components/AdvisoryChecker";

export const metadata: Metadata = {
  title: "Travel advisories for Canadians: 31 country guides — travelrights.ca",
  alternates: { canonical: "/countries" },
  description:
    "One-page snapshots of the destinations Canadians visit most: the official Government of Canada advisory level, entry rules, vaccination notes and the insurance angle. Checked December 2026 against travel.gc.ca.",
};

const LEVEL_STYLES: Record<number, string> = {
  1: "bg-emerald-100 text-emerald-900",
  2: "bg-amber-100 text-amber-900",
  3: "bg-orange-200 text-orange-950",
  4: "bg-red-200 text-red-950",
};

export default function CountriesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Country guides
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The destinations Canadians visit most, on one page each: the
        official advisory level, what you need to enter, health notes and
        the insurance angle. Advisory levels are the Government of
        Canada&apos;s, checked {CHECKED} — conditions change, so confirm on
        the official page before you book and again before you fly.
      </p>
      <div className="mt-8">
        <AdvisoryChecker />
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {COUNTRIES.map((c) => (
          <Link
            key={c.slug}
            href={`/country/${c.slug}`}
            className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-deep"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-bold text-deep group-hover:underline">
                {c.name}
              </h2>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${LEVEL_STYLES[c.advisoryLevel]}`}
              >
                Level {c.advisoryLevel} of 4
              </span>
            </div>
            <p className="mt-1 text-sm font-semibold text-ink/80">
              {ADVISORY_LABELS[c.advisoryLevel]}
              {c.regionalAdvisories ? " (with regional advisories)" : ""}
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {c.advisoryNote}
            </p>
            <span className="mt-3 inline-block text-sm font-bold text-accent-dark">
              See the snapshot →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
