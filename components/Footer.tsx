import { CHECKED, SOURCES } from "@/lib/travel";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm leading-relaxed text-muted">
          <strong className="text-ink">General information, not legal advice.</strong>{" "}
          travelrights.ca gives plain-language information about travel rules
          and Canadian government services. Rules change, and your situation
          may differ. Confirm before you act with the official sources: the{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={SOURCES.advisories.url}
            target="_blank"
            rel="noreferrer"
          >
            Government of Canada&apos;s travel advice
          </a>
          ,{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={SOURCES.cta.url}
            target="_blank"
            rel="noreferrer"
          >
            the Canadian Transportation Agency
          </a>{" "}
          for air travel in Canada, and{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={SOURCES.passportFees.url}
            target="_blank"
            rel="noreferrer"
          >
            Canada.ca passport services
          </a>{" "}
          for passports. Figures shown are the published amounts, checked{" "}
          {CHECKED}.
        </p>
        <p className="mt-6 text-xs text-muted">
          TravelRights is a Caamo Labs project.
        </p>
        <p className="mt-2 text-xs text-muted">
          © 2026 travelrights.ca — Before you go, and when it goes wrong.
        </p>
      </div>
    </footer>
  );
}
