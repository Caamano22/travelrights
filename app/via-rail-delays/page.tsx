import type { Metadata } from "next";
import Link from "next/link";
import { CHECKED } from "@/lib/travel";

export const metadata: Metadata = {
  title: "VIA Rail delay compensation: what VIA's policy actually pays — travelrights.ca",
  alternates: { canonical: "/via-rail-delays" },
  description:
    "Canada has no passenger-rights law for trains. What you get for a late VIA Rail train is VIA's own policy: 25%, 50% or 100% of the fare as credit — but only in the Québec City–Windsor Corridor, and nothing at all on long-distance routes. Checked December 2026. General information, not legal advice.",
};

const TIERS: { label: string; amount: string }[] = [
  { label: "Arrives more than 1 hour and under 2 hours late", amount: "25%" },
  { label: "Arrives more than 2 hours and under 4 hours late", amount: "50%" },
  { label: "Arrives 4 hours or more late", amount: "100%" },
];

export default function ViaRailDelaysPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
        Guide · Trains in Canada
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-deep sm:text-5xl">
        VIA Rail train delayed? There&apos;s no rail rights law — here&apos;s
        what VIA&apos;s policy pays
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Airlines in Canada answer to the Air Passenger Protection
        Regulations. Trains answer to nothing — no federal law sets
        compensation for a late train. What exists is a policy VIA Rail
        publishes and can change: real money&apos;s worth of credit in one
        part of the country, and nothing at all in the rest. Knowing which
        side of that line your trip falls on is the whole game.
      </p>

      {/* Corridor table */}
      <section className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          In the Québec City–Windsor Corridor: the delay table
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          For Corridor trains (Québec City, Montréal, Ottawa, Toronto,
          London, Windsor and the stops between), VIA&apos;s compensation
          for service disruption pays a percentage of the pre-tax fare you
          paid for the affected train — not your whole ticket, if the
          delayed train was only part of the trip.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-[15px]">
            <tbody>
              {TIERS.map((t) => (
                <tr key={t.label} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {t.label}
                  </th>
                  <td className="px-4 py-3 text-right font-bold text-deep">
                    {t.amount} of the fare
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            You choose how to take it: a travel voucher, valid 12 months,
            or VIA Préférence points at 8 points per dollar of
            compensation — the points don&apos;t expire. Either way it is
            credit for future travel, never cash.
          </p>
          <p>
            Two conditions matter. You have 12 months from your travel date
            to claim. And the policy applies when you were told about the
            disruption after 6:00 PM Eastern the day before departure —
            delays VIA announced earlier than that fall outside it.
          </p>
        </div>
      </section>

      {/* Outside the corridor */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Outside the Corridor: no delay compensation at all
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            On long-distance and adventure routes — the Canadian to
            Vancouver, the Ocean to Halifax, and the northern services —
            VIA&apos;s policy is explicit: there is no compensation for a
            late train, however late it runs. Travellers on those routes
            plan around it by never booking a tight connection or a
            same-day flight at the far end.
          </p>
          <p>
            A cancellation is different from a delay. If VIA cancels your
            train, refund and rebooking options apply under the fare rules,
            and if VIA replaces a Corridor train with another form of
            transport, the replaced portion earns 50% in Economy — in
            Business, the Business surcharge is refunded on top of that
            50%.
          </p>
        </div>
      </section>

      {/* How to claim */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          How to claim
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-ink/90">
          <li>
            Note the actual arrival time at your destination — the delay is
            measured on arrival, not departure.
          </li>
          <li>
            Keep your booking reference and ticket. The compensation is
            calculated on the pre-tax fare of the affected train, so the
            fare breakdown on your booking is the number that matters.
          </li>
          <li>
            Watch your email first: VIA often issues the credit to the
            booking&apos;s main contact automatically. If nothing arrives,
            contact VIA&apos;s Customer Centre at 1-888-842-7245
            (1-888-VIA-RAIL) and ask for the credit or the points instead.
          </li>
          <li>
            Don&apos;t let the 12-month claim window slide — set a reminder
            the week you travel.
          </li>
        </ol>
      </section>

      {/* EU comparison */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          How Europe compares — and why Canadians notice
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            In the European Union, rail compensation is law, not policy.
            Under Regulation (EU) 2021/782, a delay of 60 minutes or more
            at your final destination entitles you to 25% of the fare back,
            and 120 minutes or more to 50% — paid as money unless you agree
            to a voucher, on every route, with rerouting and refund rights
            on top.
          </p>
          <p>
            Canada has debated a rail passenger bill of rights for years
            without passing one. Until it does, VIA&apos;s policy on this
            page is the whole of what a delayed Canadian train passenger
            can claim — which is why the Corridor table above is worth
            knowing before you travel, not after.
          </p>
          <p>
            Delayed on a flight instead? That one does have a law behind
            it — check it with our{" "}
            <Link
              href="/flight-compensation"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
            >
              flight compensation checker
            </Link>
            .
          </p>
        </div>
      </section>

      <p className="mt-8 text-sm text-muted">
        Sources: VIA Rail&apos;s &quot;Compensation for service
        disruption&quot; policy, published at viarail.ca, and Regulation
        (EU) 2021/782 on rail passengers&apos; rights. Checked {CHECKED}.
        VIA&apos;s policy is the company&apos;s own and can change without
        notice. General information, not legal advice.
      </p>
    </div>
  );
}
