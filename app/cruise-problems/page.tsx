import type { Metadata } from "next";
import Link from "next/link";
import { CHECKED } from "@/lib/travel";

export const metadata: Metadata = {
  title: "Cruise cancelled or refund stalled? What Canadians are owed — travelrights.ca",
  alternates: { canonical: "/cruise-problems" },
  description:
    "There is no flight-style compensation law for cruises. Your rights sit in the ticket contract — but a cancelled sailing, a stalled refund, an agency collapse and a missed flight home each have a real lever. The honest map, checked December 2026. General information, not legal advice.",
};

const LADDER: { title: string; body: string }[] = [
  {
    title: "Start with the cruise line, in writing",
    body: "Put the problem, the booking number and what you want (refund, credit, expenses) in writing and keep the reply. Phone calls are where cruise complaints go to be forgotten — a written record is what every step after this one will ask for.",
  },
  {
    title: "Ask your card issuer about a chargeback",
    body: "If you paid by credit card and the service was never provided — a cancelled sailing is the clearest case — a chargeback for services not received is often the fastest route back to your money. It also works when no compensation fund covers you, because it runs through your card, not the seller.",
  },
  {
    title: "For a US-port cruise, the FMC can mediate — free",
    body: "The US Federal Maritime Commission's consumer office (CADRS) takes complaints about cruises that embark or disembark at US ports. Staff will contact the line on your behalf and mediate. They cannot order the line to pay you, but a complaint with a regulator's letterhead gets read by people who can. Email complaints@fmc.gov or call 202-523-5807.",
  },
  {
    title: "Booked through an agency? Check the provincial funds below",
    body: "If an agency or the cruise line itself collapsed and you booked through a licensed agency in Ontario, Quebec or BC, a provincial compensation fund may reimburse what the steps above didn't recover.",
  },
];

export default function CruiseProblemsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
        Guide · Cruise problems
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-deep sm:text-5xl">
        Cruise went wrong? There&apos;s no compensation law — but there are
        levers
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Flights have compensation law. Cruises don&apos;t. What you have
        instead is the ticket contract you agreed to at booking, a few
        regulators with narrow but real powers, and your credit card. This
        page maps which lever fits which problem — including the problems
        where, honestly, no lever exists.
      </p>

      {/* The honest part */}
      <section className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          First, the honest part: what a changed itinerary usually gets you
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            Cruise ticket contracts let the line change the itinerary, skip
            ports and substitute ships, usually without owing you anything.
            A skipped port, a swapped port, a downgraded cabin experience or
            a cruise you cancelled yourself are contract questions, not
            compensation claims — and the US Federal Maritime Commission
            says plainly that it does not handle itinerary changes, missed
            ports, cabin concerns or passenger cancellations.
          </p>
          <p>
            That doesn&apos;t make you powerless — a polite, written,
            specific complaint does sometimes produce onboard credit or a
            partial refund as goodwill. But it is goodwill, not a right, and
            any site promising you statutory cruise compensation is selling
            something that doesn&apos;t exist.
          </p>
        </div>
      </section>

      {/* When the line cancels */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          When the cruise line cancels the sailing
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            This is the strong case. If the line cancels and you don&apos;t
            sail, you are owed a refund of what you paid for that sailing
            under the line&apos;s own nonperformance policy, unless you agree
            to something else, like a future cruise credit. Lines sailing
            from US ports with 50 or more passengers must prove to the
            Federal Maritime Commission that they can actually pay those
            refunds — that financial guarantee exists for exactly this
            situation.
          </p>
          <p>
            If the refund stalls: the FMC says a passenger whose cancelled
            cruise has not been refunded after 90 days can send its dispute
            resolution request (Form FMC-32) to complaints@fmc.gov, and
            after 180 days, or if the line denies the refund, a claim can
            be made against the line&apos;s FMC-filed financial guarantee.
            A credit-card chargeback usually moves faster — run both.
          </p>
        </div>
      </section>

      {/* The ladder */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          The escalation ladder, in order
        </h2>
        <ol className="mt-4 space-y-4">
          {LADDER.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-deep font-bold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="font-bold text-deep">{s.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink/90">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Provincial funds */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Booked through a travel agency? Three provinces run compensation
          funds
        </h2>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/90">
          <p>
            Only Ontario, Quebec and BC run funds like this, and all three
            share one catch — they protect you only when you booked and
            paid through an agency registered or licensed in that province.
            Book directly with the cruise line and no fund covers you,
            wherever you live.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Ontario (TICO).</strong> The Travel Industry
              Compensation Fund covers travel services you didn&apos;t
              receive because an Ontario-registered agency, or an airline
              or cruise line, became bankrupt or insolvent. Up to $5,000
              per person, claims within 6 months of the failure, and it pays
              only what you haven&apos;t recovered another way.
            </li>
            <li>
              <strong>British Columbia (Consumer Protection BC).</strong>{" "}
              The Travel Assurance Fund covers bookings made through a
              BC-licensed travel agent or wholesaler. It is a fund of last
              resort — ask for the refund, try the chargeback and claim on
              insurance first — and claims must arrive within 6 months of
              the loss.
            </li>
            <li>
              <strong>Quebec (OPC).</strong> Clients of agencies holding an
              OPC permit are covered by FICAV, the compensation fund for
              customers of travel agents, when services paid for are not
              provided.
            </li>
          </ul>
          <p>
            None of the funds covers complaints about the quality of a trip
            that did happen. They exist for one event: you paid, the seller
            or the line failed, and the travel never did.
          </p>
        </div>
      </section>

      {/* Knock-on flights + insurance */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            Ship came in late and you missed your flight?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/90">
            The flight is judged under flight rules on its own terms — if
            the flight itself was delayed or cancelled within the
            airline&apos;s control, compensation can apply. But the cruise
            contract almost always excludes knock-on losses, and if the
            flight was on a separate booking, the missed connection is
            normally your risk. Check the flight itself with our{" "}
            <Link
              href="/flight-compensation"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
            >
              flight compensation checker
            </Link>
            .
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            Why cruises are the strongest insurance case
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/90">
            A medical event at sea can mean a ship&apos;s infirmary bill,
            treatment in a foreign port, or an air evacuation that costs
            more than the cruise several times over — and your provincial
            plan covers only a small fraction outside Canada. If any trip
            justifies checking your medical and evacuation cover, it&apos;s
            this one. Run our{" "}
            <Link
              href="/travel-insurance"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
            >
              insurance verdict tool
            </Link>{" "}
            before you book.
          </p>
        </div>
      </section>

      <p className="mt-8 text-sm text-muted">
        Sources:{" "}
        <a
          className="font-semibold text-deep underline underline-offset-2"
          href="https://www.dot.gov/mission/safety/passenger-cruise-ship-information"
          target="_blank"
          rel="noreferrer"
        >
          US Department of Transportation — passenger cruise ship
          information
        </a>
        , the Federal Maritime Commission&apos;s cruise passenger
        assistance pages (fmc.gov),{" "}
        <a
          className="font-semibold text-deep underline underline-offset-2"
          href="https://www.tico.ca/consumers/frequently-asked-questions.html"
          target="_blank"
          rel="noreferrer"
        >
          TICO — Compensation Fund FAQ
        </a>
        , and Consumer Protection BC&apos;s Travel Assurance Fund pages
        (consumerprotectionbc.ca). Checked {CHECKED}. General information,
        not legal advice.
      </p>
    </div>
  );
}
