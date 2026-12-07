"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ADVISORY_LABELS, CHECKED, COUNTRIES, SOURCES } from "@/lib/travel";
import type { Country } from "@/lib/travel";

const LEVEL_STYLES: Record<number, string> = {
  1: "bg-emerald-100 text-emerald-900",
  2: "bg-amber-100 text-amber-900",
  3: "bg-orange-200 text-orange-950",
  4: "bg-red-200 text-red-950",
};

export function AdvisoryChecker() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Country | null>(null);
  const [noMatch, setNoMatch] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter((c) => c.name.toLowerCase().includes(q)).slice(
      0,
      8,
    );
  }, [query]);

  const choose = (country: Country) => {
    setSelected(country);
    setNoMatch("");
    setQuery(country.name);
    setListOpen(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const exact = COUNTRIES.find((c) => c.name.toLowerCase() === q);
    if (exact) {
      choose(exact);
      return;
    }
    if (suggestions.length === 1) {
      choose(suggestions[0]);
      return;
    }
    if (suggestions.length > 1) {
      setListOpen(true);
      return;
    }
    setSelected(null);
    setNoMatch(query.trim());
    setListOpen(false);
  };

  return (
    <section
      id="advisory-checker"
      className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 sm:p-7"
    >
      <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
        Advisory checker
      </h2>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        Type a country and see Canada&apos;s official advisory level for it —
        the same rating behind every guide below, checked {CHECKED} against
        travel.gc.ca.
      </p>

      <form onSubmit={submit} className="relative mt-5 max-w-xl">
        <label className="block">
          <span className="mb-2 block text-[13px] font-bold text-muted">
            Country
          </span>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setListOpen(true);
                setNoMatch("");
              }}
              onFocus={() => setListOpen(true)}
              onBlur={() => {
                // Delay so a click on a suggestion registers first.
                window.setTimeout(() => setListOpen(false), 150);
              }}
              placeholder="e.g. Chile, Thailand, Portugal…"
              autoComplete="off"
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[15px] text-ink"
              aria-label="Country name"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-xl bg-deep px-5 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-deep-dark"
            >
              Check
            </button>
          </div>
        </label>
        {listOpen && suggestions.length > 0 && (
          <ul className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-xl border border-line bg-white shadow-lg">
            {suggestions.map((c) => (
              <li key={c.slug}>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-[15px] text-ink transition-colors hover:bg-deep-soft/50"
                >
                  <span className="font-semibold">{c.name}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${LEVEL_STYLES[c.advisoryLevel]}`}
                  >
                    Level {c.advisoryLevel} of 4
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>

      <div aria-live="polite">
        {selected && (
          <article className="mt-6 rounded-2xl border border-line bg-deep-soft/40 p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-2xl font-bold tracking-tight text-deep">
                {selected.name}
              </h3>
              <span
                className={`rounded-full px-3 py-1.5 text-sm font-bold ${LEVEL_STYLES[selected.advisoryLevel]}`}
              >
                Level {selected.advisoryLevel} of 4
              </span>
            </div>
            <p className="mt-2 text-[15px] font-semibold text-ink/80">
              {ADVISORY_LABELS[selected.advisoryLevel]}
              {selected.regionalAdvisories ? " (with regional advisories)" : ""}
            </p>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/90">
              {selected.advisoryNote}
            </p>
            {selected.regionalAdvisories && (
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/90">
                This country carries regional advisories — parts of it are
                rated higher than the headline level. Read the regional
                detail on the full guide before you go.
              </p>
            )}
            <p className="mt-3 text-sm text-muted">
              Advisory checked {CHECKED}
              {selected.officialUpdated
                ? ` · Official page last updated ${selected.officialUpdated}`
                : ""}
              . Levels can change at any time — confirm on the official page
              before you travel.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/country/${selected.slug}`}
                className="rounded-full bg-deep px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-deep-dark"
              >
                Read the full {selected.name} guide →
              </Link>
              <a
                href={selected.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-deep transition-colors hover:border-deep"
              >
                Official travel.gc.ca page ↗
              </a>
            </div>
          </article>
        )}

        {noMatch && !selected && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <h3 className="font-display text-xl font-bold tracking-tight text-amber-900">
              We don&apos;t have a guide for “{noMatch}” yet
            </h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-amber-900/90">
              Our snapshots cover {COUNTRIES.length} destinations so far.
              Canada rates every country, though — the official advisory
              index has the level for “{noMatch}” and everywhere else.
            </p>
            <p className="mt-4">
              <a
                href={SOURCES.advisories.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-deep px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-deep-dark"
              >
                Look it up on travel.gc.ca ↗
              </a>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
