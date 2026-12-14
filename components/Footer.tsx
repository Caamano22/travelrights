import Link from "next/link";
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
        <div className="mt-8 border-t border-line pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            More from Caamo Labs
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            <li>
              <a className="font-semibold text-deep underline underline-offset-2" href="https://www.geddit.ca" target="_blank" rel="noreferrer">
                Geddit
              </a>
              <span className="block text-sm text-muted">Got a problem? Get a plan — everyday problems in BC, sorted step by step.</span>
            </li>
            <li>
              <a className="font-semibold text-deep underline underline-offset-2" href="https://www.askemall.com" target="_blank" rel="noreferrer">
                AskEmAll
              </a>
              <span className="block text-sm text-muted">One question, several AI answers side by side.</span>
            </li>
            <li>
              <a className="font-semibold text-deep underline underline-offset-2" href="https://www.rentalrights.ca" target="_blank" rel="noreferrer">
                RentalRights
              </a>
              <span className="block text-sm text-muted">Tenancy rights and tools for BC and Ontario renters and landlords.</span>
            </li>
            <li>
              <a className="font-semibold text-deep underline underline-offset-2" href="https://www.stratarights.ca" target="_blank" rel="noreferrer">
                StrataRights
              </a>
              <span className="block text-sm text-muted">Strata and condo tools for BC and Ontario owners and councils.</span>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-xs text-muted">
          Some links on this site are affiliate links. If you buy through
          them, TravelRights may earn a commission — it never costs you
          extra, and it never changes what our tools tell you.{" "}
          <Link
            className="font-semibold text-deep underline underline-offset-2"
            href="/how-we-make-money"
          >
            How TravelRights makes money
          </Link>
          {" · "}
          <Link
            className="font-semibold text-deep underline underline-offset-2"
            href="/privacy"
          >
            Privacy
          </Link>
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
