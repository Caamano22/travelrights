import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — travelrights.ca",
  alternates: { canonical: "/privacy" },
  description:
    "How travelrights.ca handles your information: no accounts, no sign-ups, tools that run in your browser, and basic anonymous analytics.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Privacy
      </h1>
      <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ink/90">
        <p>
          travelrights.ca is a collection of free tools. There are no
          accounts, no sign-ups and no forms that send your answers to us.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          The tools run in your browser
        </h2>
        <p>
          When you use the compensation checker, the baggage checker, the
          passport finder or the insurance check, your answers are
          processed on your own device. They are not transmitted to us,
          stored, or shared. The lost-passport checklist keeps its
          checkmarks only while the page is open.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          Analytics
        </h2>
        <p>
          We use privacy-respecting, aggregate analytics (Vercel
          Analytics) to see which pages and tools are used, so we know
          what to improve. This tells us things like &quot;this page was
          viewed 40 times&quot; — not who viewed it. We do not build
          advertising profiles and we do not sell data.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          Links to other sites
        </h2>
        <p>
          Our pages link to official sources (Government of Canada,
          regulators and similar bodies). Those sites have their own
          privacy practices. Some pages also carry affiliate links;
          they are labelled as affiliate links on the page where they
          appear.
        </p>
        <h2 className="font-display text-xl font-bold text-deep">
          Questions
        </h2>
        <p>
          travelrights.ca is a Caamo Labs project. If something on this
          page is unclear, the short version is: we collect as little as
          we possibly can, and the tools work without giving us anything.
        </p>
      </div>
    </div>
  );
}
