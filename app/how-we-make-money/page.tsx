import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How TravelRights makes money — travelrights.ca",
  alternates: { canonical: "/how-we-make-money" },
  description:
    "TravelRights is free to use. Some pages carry labelled affiliate links; here is how that money works and the three promises we make about it.",
};

export default function HowWeMakeMoneyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        How TravelRights makes money
      </h1>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink/90">
        <p>
          TravelRights is free to use, and we plan to keep it that way.
          Some pages link to companies we think are genuinely useful —
          an eSIM store, travel insurers, and flight-claims firms — and
          if you buy or sign up through one of those links, the company
          pays us a commission or a flat fee. You pay the same price
          either way.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          Three promises
        </h2>
        <p>
          First, our tools are written before any link is placed: the
          insurance verdict, the compensation amounts and the baggage
          deadlines come from the official rules, and no company can pay
          to change an answer.
        </p>
        <p>
          Second, every affiliate link is labelled where it appears, and
          when we link to a claims firm we state the cut they take from
          your compensation — filing yourself with our steps is always
          free, and we will always show you that route first.
        </p>
        <p>
          Third, if a program&apos;s terms are not clear enough for us
          to describe honestly, we do not join it.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          The paid claim kit
        </h2>
        <p>
          The one thing we sell ourselves is the optional claim kit —
          the letter templates and checklists some visitors buy after
          using the free tools. The tools themselves, and every answer
          they give, stay free.
        </p>
        <p>
          TravelRights is a Caamo Labs project. The site gives general
          information, not legal, insurance or financial advice.
        </p>
      </div>
    </div>
  );
}
