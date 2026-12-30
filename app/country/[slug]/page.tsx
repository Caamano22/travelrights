import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ADVISORY_LABELS,
  CHECKED,
  COUNTRIES,
  getCountry,
} from "@/lib/travel";
import { VideoPlayer } from "@/components/VideoPlayer";
import { AIRALO_LINK, YESIM_LINK } from "@/lib/affiliates";

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};
  const uk = slug === "united-kingdom";
  return {
    title: uk
      ? `UK ETA for Canadians: who needs one, the £20 cost and how to apply — travelrights.ca`
      : `${country.name} travel advisory for Canadians: Level ${country.advisoryLevel} of 4 — travelrights.ca`,
    description: uk
      ? `Canadians need a UK ETA before flying to the UK — airlines have refused boarding without one since February 2026. It costs £20, lasts 2 years, and you apply on the official UK ETA app or GOV.UK. Plus Canada's official UK advisory (Level 2 of 4) and entry rules, checked ${CHECKED} against travel.gc.ca.`
      : `Canada's official ${country.name} travel advisory: Level ${country.advisoryLevel} of 4 — ${ADVISORY_LABELS[country.advisoryLevel]}. Entry requirements for Canadian passport holders, vaccination notes and the insurance angle. Checked ${CHECKED} against travel.gc.ca.`,
    alternates: { canonical: `/country/${country.slug}` },
  };
}

const LEVEL_STYLES: Record<number, string> = {
  1: "bg-emerald-100 text-emerald-900",
  2: "bg-amber-100 text-amber-900",
  3: "bg-orange-200 text-orange-950",
  4: "bg-red-200 text-red-950",
};

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-sm">
        <Link href="/countries" className="font-bold text-accent-dark hover:text-deep">
          ← All country guides
        </Link>
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-deep">
        {slug === "united-kingdom"
          ? "UK ETA and travel advisory for Canadians"
          : `${country.name} travel advisory for Canadians`}
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        {slug === "cuba" ? (
          <>
            Canada&apos;s official advisory for Cuba is Level 4 of 4 —
            Avoid all travel. Caribbean · Advisory updated December 28,
            2026 at 15:07 ET against the Government of Canada&apos;s
            official travel advice.
          </>
        ) : slug === "united-kingdom" ? (
          <>
            Canada&apos;s official advisory for the United Kingdom is
            Level 2 of 4 — Exercise a high degree of caution. But the
            thing that actually stops Canadians at the airport is
            paperwork: since February 2026, most Canadians must hold a
            UK ETA before they travel, and airlines refuse boarding
            without one. It costs £20, lasts 2 years, and takes minutes
            on the official app — the full how-to is in the ETA section
            below. Europe · Advisory checked {CHECKED} against the
            Government of Canada&apos;s official travel advice.
          </>
        ) : (
          <>
            Canada&apos;s official advisory for {country.name} is Level{" "}
            {country.advisoryLevel} of 4 — {ADVISORY_LABELS[country.advisoryLevel]}
            {country.regionalAdvisories ? ", with regional advisories" : ""}.
            {slug === "united-kingdom"
              ? " Travelling from Canada to the UK, the practical hurdle for most Canadians is the ETA, covered below."
              : ""}{" "}
            {country.region} · Advisory checked {CHECKED} against the
            Government of Canada&apos;s official travel advice.
          </>
        )}
      </p>

      {/* Advisory */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1.5 text-sm font-bold ${LEVEL_STYLES[country.advisoryLevel]}`}
          >
            Level {country.advisoryLevel} of 4
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
            {ADVISORY_LABELS[country.advisoryLevel]}
            {country.regionalAdvisories ? " (with regional advisories)" : ""}
          </h2>
        </div>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
          {country.advisoryNote}
        </p>
        <p className="mt-3 text-sm text-muted">
          This is Canada&apos;s official rating, not ours. It can change
          at any time — read the full advisory, including regional detail,
          on the official page before you travel.
        </p>
      </section>

      {slug === "united-kingdom" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
            UK ETA for Canadians: who needs one, the £20 cost and how to
            apply
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
            Most Canadians must hold a UK Electronic Travel Authorisation
            (ETA) before travelling to the UK. Since February 25, 2026
            the requirement has been strictly enforced — airlines check
            for it and refuse boarding without one. No ETA, no flight.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              <strong>Cost:</strong> £20 per person. Every traveller
              needs their own ETA, including babies and children. The
              fee is not refunded if an application is refused.
            </li>
            <li>
              <strong>How long it lasts:</strong> 2 years, or until the
              passport you applied with expires — whichever comes first.
              You must travel on that same passport.
            </li>
            <li>
              <strong>How to apply:</strong> only on the official UK ETA
              app or on GOV.UK. Third-party sites charge more for the
              same application — anything above £20 is markup.
            </li>
            <li>
              <strong>When to apply:</strong> before you travel — a
              decision usually arrives within a day, but allow at least
              3 working days. Applying before you book is the safest
              order.
            </li>
            <li>
              <strong>Who does not need one:</strong> dual British or
              Irish citizens are exempt and should travel on their
              British or Irish passport. An ETA is permission to travel,
              not a guarantee of entry — the border officer decides.
            </li>
          </ul>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
            No visa is needed for visits of up to 6 months. The entry
            section below covers the ETA alongside the rest of the UK
            entry rules for Canadian passport holders.
          </p>
        </section>
      )}

      {slug === "cuba" && (
        <section className="mt-6 rounded-2xl border-2 border-red-300 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-red-200 px-3 py-1.5 text-sm font-bold text-red-950">
              Update — December 28, 2026, 15:07 ET
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              US strike in Havana: Canada now says avoid all travel to Cuba
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
            On December 28, 2026, a military strike took place in the
            Port of Havana. Canada has raised its advice for Cuba to
            Level 4 of 4 — avoid all travel — due to recent military
            strikes and the possibility of further strikes.
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
            If you are in Cuba now, continue to shelter in place and
            monitor developments closely. There were no international
            commercial flights on December 28, 2026. Canada&apos;s
            ability to provide consular services in Cuba is extremely
            limited, and you should not rely on the Government of Canada
            for evacuations or assisted departures. Consider leaving
            when options become available.
          </p>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink/90">
            Register with the Registration of Canadians Abroad service so
            the Government of Canada can reach you with updates, keep
            your travel documents up to date and secure, and keep these
            numbers handy:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Embassy of Canada in Havana:{" "}
              <strong>+53 7 204-2516</strong>
            </li>
            <li>
              Emergency Watch Centre, Ottawa (24/7, collect calls
              accepted): <strong>+1 613-996-8885</strong>
            </li>
          </ul>
          <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-deep">
            Watch: Cuba travel check — US strike in Havana, what
            Canadians need to know
          </h3>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/country-cuba-strike-update.mp4"
              poster="/videos/country-cuba-strike-update-poster.jpg"
              label="Video: Cuba travel check — US strike in Havana, what Canadians need to know"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            The short version of this update: the strike, the
            shelter-in-place advice, the suspended Canadian flights, and
            the two numbers above. The full country check, including the
            shortages background below, is on this page.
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
      )}

      {slug === "cuba" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Cuba travel warning — Canada&apos;s Level 3 advisory,
              explained
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-cuba.mp4"
                poster="/videos/country-cuba-poster.jpg"
                label="Video: Cuba travel warning — Canada's Level 3 advisory, explained"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              We made this video when Canada&apos;s official advice for
              Cuba was Level 3 of 4 — avoid non-essential travel —
              because of the ongoing energy and supply crisis. Canada
              has since raised Cuba to Level 4 of 4 — avoid all travel
              (December 28, 2026), so follow the update at the top of
              this page, not the advisory level in the video. The entry
              basics the video covers still stand: proof of medical
              insurance valid in Cuba (an entry requirement that can be
              checked at the border), the new eVisa in place of the old
              tourist card, and the D&apos;Viajeros digital entry form,
              completed within 7 days before arrival. The full country
              check is on this page.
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
      )}

      {slug === "mexico" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Mexico travel check — the entry receipt most tourists
              lose
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-mexico.mp4"
                poster="/videos/country-mexico-poster.jpg"
                label="Video: Mexico travel check — the entry receipt most tourists lose"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for Mexico is Level 2 of 4 —
              exercise a high degree of caution — with stronger regional
              advisories for specific states, so check the detail for
              where you are actually going; the resort corridors most
              Canadians visit are not the whole country. Flying in, you
              complete the digital FMMD form on arrival and get a passport
              stamp or e-gate receipt showing how many days you may stay.
              Keep it: that receipt is your proof of legal status, and
              replacing it costs money and time. And dengue is present,
              with no vaccine available in Canada — mosquito-bite
              prevention is the protection. The full country check is on
              this page.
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
      )}

      {slug === "dominican-republic" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Dominican Republic travel check — the free form
              copycat sites charge for
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-dominican-republic.mp4"
                poster="/videos/country-dominican-republic-poster.jpg"
                label="Video: Dominican Republic travel check — the free form copycat sites charge for"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for the Dominican Republic
              is Level 2 of 4 — exercise a high degree of caution —
              because of crime; most Canadian visits are resort stays in
              Punta Cana and Puerto Plata, and the advisory is aimed at
              travel beyond the resort gate as much as inside it. Before
              you fly, complete the free electronic E-ticket — you need
              it to enter and to exit, and copycat sites charge for a
              form that costs nothing on the official portal. Flying in,
              the tourist card is included in your airline ticket.
              Passport timing: until December 31, 2026, Canadian
              tourists can enter with a passport valid for the length of
              the stay; the standard six-month rule applies otherwise,
              so check before a 2027 trip. Dengue is widespread and
              there is no dengue vaccine available in Canada — bite
              prevention matters, day and night. The full country check
              is on this page.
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
      )}

      {slug === "united-states" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: United States travel check — the border, the
              30-day rule, and the insurance gap
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-united-states.mp4"
                poster="/videos/country-united-states-poster.jpg"
                label="Video: United States travel check — the border, the 30-day rule, and the insurance gap"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for the United States is
              Level 1 of 4 — take normal security precautions — the
              lowest level there is; the real friction is the border
              itself, where officers decide admission and length of
              stay case by case. By air, present a passport valid for
              the duration of your stay, or a valid NEXUS card at
              designated airports. By land or water, travellers 16 and
              over need a passport or a Trusted Traveller Program card
              such as NEXUS; children 15 and under can present a birth
              certificate or citizenship certificate instead. Canadians
              can usually stay up to six months without a visa, but
              stays over 30 days carry a US registration requirement —
              check your I-94 record to confirm how you were admitted.
              And this is the destination where travel medical
              insurance matters most: US hospital care is among the
              most expensive in the world, and your provincial health
              plan covers only a small fraction of it. The full country
              check is on this page.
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
      )}

      {slug === "united-kingdom" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: United Kingdom travel check — the ETA most
              Canadians now need
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-united-kingdom.mp4"
                poster="/videos/country-united-kingdom-poster.jpg"
                label="Video: United Kingdom travel check — the ETA most Canadians now need"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for the United Kingdom is
              Level 2 of 4 — exercise a high degree of caution — mainly
              for the terrorism threat in large cities; for most
              Canadian visitors the practical issue is paperwork, not
              safety. Most Canadians must hold a UK Electronic Travel
              Authorisation (ETA) before travelling, and it is now
              strictly enforced — apply on the official UK ETA app or
              GOV.UK site before you book, and beware overpriced
              copycat sites. The ETA is valid for 2 years, or until
              your passport expires if sooner, and you must travel on
              the same passport you applied with. No visa is needed for
              visits of up to 6 months, but an ETA does not guarantee
              entry — the border officer decides. Dual British or Irish
              citizens are exempt and should travel on their British or
              Irish passport. Travel medical insurance is recommended:
              visitors can be charged for hospital treatment, and your
              provincial plan covers only a small amount. The full
              country check is on this page.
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
      )}

      {slug === "france" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: France travel check — the 90-day clock that
              covers 29 countries
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-france.mp4"
                poster="/videos/country-france-poster.jpg"
                label="Video: France travel check — the 90-day clock that covers 29 countries"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for France is Level 2 of
              4 — exercise a high degree of caution — mainly for the
              terrorism threat. France is in the Schengen area, so the
              rule that matters for longer trips is the shared 90-day
              clock, not France alone: Canadians can spend up to 90
              days in any 180-day period across the whole Schengen
              area of 29 countries, and days in Spain, Italy and other
              Schengen countries all count on the same clock. The EU
              is rolling out new entry and exit registration for
              non-EU visitors, and a separate ETIAS travel
              authorisation is planned — check the official page
              shortly before you travel, because this is changing.
              Your passport should be valid for your stay, though
              airlines may apply stricter rules than the border does.
              Travel medical insurance is recommended: France has
              excellent hospitals, but visitors can be billed, and
              your provincial plan reimburses only a small amount. The
              full country check is on this page.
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
      )}

      {slug === "italy" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Italy travel check — one budget of days for
              the whole Europe trip
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-italy.mp4"
                poster="/videos/country-italy-poster.jpg"
                label="Video: Italy travel check — one budget of days for the whole Europe trip"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for Italy is Level 2 of
              4 — exercise a high degree of caution — mainly for the
              terrorism threat. Like France and Spain, Italy shares
              the Schengen 90-day clock: Canadians can spend up to 90
              days in any 180-day period across the whole Schengen
              area, so a long European trip is one budget of days,
              not one per country. The EU is rolling out new entry
              and exit registration for non-EU visitors, and a
              separate ETIAS travel authorisation is planned — check
              the official page shortly before you travel, because
              this is changing. Your passport should be valid for
              your stay, though airlines may apply stricter rules
              than the border does. Travel medical insurance is
              recommended: public hospitals will treat emergencies,
              but visitors can face bills, and private care and
              medical repatriation are expensive without a policy.
              The full country check is on this page.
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
      )}

      {slug === "spain" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Spain travel check — the real risk is
              pickpockets, not the headline
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-spain.mp4"
                poster="/videos/country-spain-poster.jpg"
                label="Video: Spain travel check — the real risk is pickpockets, not the headline"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for Spain is Level 2 of
              4 — exercise a high degree of caution — mainly for the
              terrorism threat, with petty crime a persistent issue
              in tourist areas. Spain shares the Schengen 90-day
              clock with France, Italy and 26 other countries:
              Canadians can spend up to 90 days in any 180-day
              period across the whole Schengen area. The EU is
              rolling out new entry and exit registration for non-EU
              visitors, and a separate ETIAS travel authorisation
              is planned — check the official page shortly before
              you travel. Your passport should be valid for your
              stay, though airlines may apply stricter rules than
              the border does. Travel medical insurance is
              recommended: emergency care is strong, but visitors
              can be billed, and medical repatriation to Canada is
              the expensive scenario — a policy that includes
              evacuation is the point of buying one here. The full
              country check is on this page.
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
      )}

      {slug === "jamaica" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Jamaica travel check — the prep that pays off
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-jamaica.mp4"
                poster="/videos/country-jamaica-poster.jpg"
                label="Video: Jamaica travel check — the prep that pays off"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Canada&apos;s official advice for Jamaica is Level 2
              of 4 — exercise a high degree of caution — due to
              violent crime, including in some tourist areas.
              States of emergency are declared periodically in
              specific parishes, so check which areas they cover
              before you go. No visa is required: the length of
              stay is set by the immigration officer when you
              arrive, up to 90 days, and you complete Jamaica&apos;s
              online immigration and customs (C5) form before
              departure or on arrival, as directed by your airline.
              You may be asked for a return or onward ticket and
              the address where you are staying. Day-biting
              mosquitoes spread dengue, Zika and chikungunya, and
              there is no dengue vaccine available in Canada —
              repellent and covering up are the protection.
              Hepatitis A vaccination is recommended for most
              travellers. Travel medical insurance is recommended:
              serious cases may need evacuation to the US or
              Canada, which is very expensive uninsured, so confirm
              your policy includes air evacuation. The full country
              check is on this page.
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
      )}

      {slug === "japan" && (
        <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
              Watch: Japan travel check — the traps are paperwork,
              not safety
            </h2>
            <div className="mx-auto mt-5 w-full max-w-[300px]">
              <VideoPlayer
                src="/videos/country-japan.mp4"
                poster="/videos/country-japan-poster.jpg"
                label="Video: Japan travel check — the traps are paperwork, not safety"
              />
            </div>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
              Japan carries Canada&apos;s lowest advisory, Level 1
              of 4 — take normal security precautions. Its traps
              are administrative, not safety-related. No visa is
              required for tourist stays of up to 90 days and your
              passport must be valid for the duration of your stay,
              but do not overstay: exceeding the 90-day limit is a
              criminal offence in Japan. Immigration officials may
              ask for a return or onward ticket, confirmed
              accommodation and proof of sufficient funds. The
              medication rules are the big one — some medicines
              that are ordinary in Canada, including
              pseudoephedrine (found in many cold remedies),
              codeine and Adderall, are banned in Japan, so check
              your prescriptions against the official guidance
              before you pack them. Travel medical insurance is
              recommended: Japanese care is excellent, but visitors
              pay the full cost, and language barriers make a
              policy with a 24/7 assistance line genuinely useful.
              The full country check is on this page.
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
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Entry */}
        <section className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            Entering {country.name}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/90">
            {country.entry.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* Health */}
        <section className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            Health and vaccinations
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/90">
            {country.health.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            Recommendations depend on your itinerary and health history —
            a travel health clinic can advise on your specific trip. This
            page never gives personal medical advice.
          </p>
        </section>
      </div>

      {/* Insurance */}
      <section className="mt-6 rounded-2xl border border-line bg-deep-soft/50 p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-deep">
          The insurance angle
        </h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/90">
          {country.insurance}
        </p>
        <p className="mt-3 text-sm">
          <Link
            href="/travel-insurance"
            className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
          >
            Run the insurance check for your trip →
          </Link>
        </p>
      </section>

      {/* Staying connected */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-deep">
          Staying connected in {country.name}
        </h2>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-ink/90">
          An eSIM gets you mobile data on arrival — no local SIM hunt,
          and no surprise roaming bill from your Canadian carrier.{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={AIRALO_LINK}
            target="_blank"
            rel="sponsored noreferrer"
          >
            Airalo
          </a>{" "}
          sells eSIMs for {country.name}, and{" "}
          <a
            className="font-semibold text-deep underline underline-offset-2"
            href={YESIM_LINK}
            target="_blank"
            rel="sponsored noreferrer"
          >
            Yesim
          </a>{" "}
          is another option worth comparing before you buy. Both are
          affiliate links: if you buy through one, TravelRights may earn
          a commission — it never costs you extra.
        </p>
      </section>

      {/* Official source + related */}
      <section className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-deep">
          Before you go
        </h2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
          <li>
            <a
              className="font-semibold text-deep underline underline-offset-2"
              href={country.officialUrl}
              target="_blank"
              rel="noreferrer"
            >
              Official Government of Canada advice for {country.name} (travel.gc.ca)
            </a>{" "}
            — the source for this page, and the one to re-check before you fly.
          </li>
          <li>
            <Link className="font-semibold text-deep underline underline-offset-2" href="/passport">
              Check your passport timing
            </Link>{" "}
            — many countries and airlines want validity beyond your return date.
          </li>
          <li>
            <Link className="font-semibold text-deep underline underline-offset-2" href="/lost-passport-abroad">
              Save the lost-passport emergency guide
            </Link>{" "}
            — the page you hope you never open, on the phone you&apos;ll have with you.
          </li>
          <li>
            <Link className="font-semibold text-deep underline underline-offset-2" href="/flight-compensation">
              Flight delay compensation checker
            </Link>{" "}
            — what a delayed or cancelled flight to or from {country.name}{" "}
            may owe you under Canada&apos;s APPR or the rules at the other end.
          </li>
          <li>
            <Link className="font-semibold text-deep underline underline-offset-2" href="/baggage">
              Baggage claim deadlines
            </Link>{" "}
            — the 7-day and 21-day written-notice rules if a bag arrives
            damaged, late, or not at all.
          </li>
        </ul>
        <p className="mt-4 text-sm text-muted">
          Advisory checked {CHECKED}. General information, not legal or
          medical advice.
        </p>
      </section>
    </div>
  );
}
