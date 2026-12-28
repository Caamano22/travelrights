import Link from "next/link";
import type { Metadata } from "next";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Videos — travelrights.ca",
  alternates: { canonical: "/videos" },
  description:
    "Short videos that explain your travel rights in plain language. Watch what to do in under a minute, then use the tool it points to. General information, not legal advice.",
};

const VIDEOS = [
  {
    slug: "lost-passport-abroad",
    title: "Lost your passport abroad? Do this, in order",
    description:
      "One: report it to the local police and keep the report. Two: call Canada's 24/7 Emergency Watch and Response Centre collect at +1 613 996 8885, or find the nearest Canadian embassy or consulate. Three: apply there for a temporary passport or an emergency travel document — that's the document that gets you home.",
    duration: "0:40",
    src: "/videos/lost-passport-abroad.mp4",
    poster: "/videos/lost-passport-abroad-poster.jpg",
    ctaHref: "/lost-passport-abroad",
    ctaLabel: "Open the step-by-step checklist",
  },
  {
    slug: "flight-compensation",
    title: "Flight delayed in Canada? You could be owed $1,000",
    description:
      "Under Canada's Air Passenger Protection Regulations, a large airline owes you $400 for a delay of 3 to 6 hours, $700 for 6 to 9 hours, and $1,000 for 9 hours or more — when the delay is within the airline's control. Claim firms will file for you and keep a big cut of that. Check your own flight in a minute and keep all of it.",
    duration: "0:40",
    src: "/videos/flight-compensation.mp4",
    poster: "/videos/flight-compensation-poster.jpg",
    ctaHref: "/flight-compensation",
    ctaLabel: "Open the flight compensation checker",
  },
  {
    slug: "baggage-rights",
    title: "Your bag is missing? These deadlines decide your claim",
    description:
      "Under the Montreal Convention, the deadlines are short: 7 days to complain in writing about a damaged bag, 21 days for a delayed one — and a bag still missing after 21 days can be treated as lost. The airline's liability for a lost bag and its contents is capped at 1,519 SDR per passenger, roughly $2,800 CAD. Miss the written-notice deadline and your claim can die with it.",
    duration: "0:40",
    src: "/videos/baggage-rights.mp4",
    poster: "/videos/baggage-rights-poster.jpg",
    ctaHref: "/baggage",
    ctaLabel: "Open the baggage rights tool",
  },
  {
    slug: "passport-timing",
    title: "Passport expired and your trip is in 2 weeks?",
    description:
      "Canadian passport timing is a ladder. Apply in person at a passport office and the standard is 10 business days; by mail it's 20 business days. Travelling in about 1–2 weeks? Express pickup takes 2 to 9 business days and adds $50. Flying in the next few days? Urgent pickup gets it by the end of the next business day and adds $125.75 — you'll need proof of travel. The finder matches your situation to the route.",
    duration: "0:40",
    src: "/videos/passport-timing.mp4",
    poster: "/videos/passport-timing-poster.jpg",
    ctaHref: "/passport",
    ctaLabel: "Open the passport situation finder",
  },
  {
    slug: "travel-insurance",
    title: "Should you buy travel insurance? The honest answer",
    description:
      "Travel insurance is really about one thing: medical. Your provincial health plan covers only a small fraction of care outside Canada, and one night in a US hospital can cost more than your whole trip. Already have a travel credit card or work benefits? Check them first — you may already be covered, and paying twice helps no one. Big non-refundable bookings and no coverage is when you buy.",
    duration: "0:40",
    src: "/videos/travel-insurance.mp4",
    poster: "/videos/travel-insurance-poster.jpg",
    ctaHref: "/travel-insurance",
    ctaLabel: "Open the travel insurance verdict tool",
  },
  {
    slug: "country-cuba-strike-update",
    title: "Cuba travel check: US strike in Havana — what Canadians need to know",
    description:
      "On December 28, 2026, a US military strike took place in the Port of Havana. Canada's advice for Cuba remains Level 3 of 4 — avoid non-essential travel — and Canadians in Cuba are told to shelter in place and stay where they are: the situation is tense and could escalate quickly. All Canadian airlines have suspended service to Cuba until further notice; international airlines still operate but may be limited on short notice, and the Embassy of Canada's ability to provide consular services may become limited. Register with Registration of Canadians Abroad, and keep two numbers handy: the Embassy of Canada in Havana, +53 7 204-2516, and Ottawa's Emergency Watch Centre, +1 613-996-8885 (collect).",
    duration: "0:46",
    src: "/videos/country-cuba-strike-update.mp4",
    poster: "/videos/country-cuba-strike-update-poster.jpg",
    ctaHref: "/country/cuba",
    ctaLabel: "See the Cuba update and full country check",
  },
  {
    slug: "country-cuba",
    title: "Cuba travel warning: Canada's Level 3 advisory, explained",
    description:
      "Canada's official advisory for Cuba is Level 3 of 4 — avoid non-essential travel — because of the ongoing energy and supply crisis, and Canadian airlines suspended their Cuba services in 2026. If you go anyway: proof of health insurance with medical coverage valid in Cuba is mandatory for entry and can be asked for at the border. The old tourist card is gone — you need an eVisa, and if you're travelling via a third country you must apply for it yourself before departure. Every traveller must also complete the D'Viajeros digital entry form within 7 days before arrival and present the QR code on entry.",
    duration: "0:40",
    src: "/videos/country-cuba.mp4",
    poster: "/videos/country-cuba-poster.jpg",
    ctaHref: "/country/cuba",
    ctaLabel: "See the full Cuba country check",
  },
  {
    slug: "country-mexico",
    title: "Mexico travel check: the entry receipt most tourists lose",
    description:
      "Canada's official advisory for Mexico is Level 2 of 4 — exercise a high degree of caution — with stronger regional advisories for specific states, so the resort corridors most Canadians visit are not the whole story. No tourist visa is needed for stays of up to 180 days, but flying in you complete the digital FMMD form on arrival and get a passport stamp or e-gate receipt showing how many days you may stay. Download it and keep it with you: it is your proof of legal status, and replacing it costs money and time. Dengue is present and there is no dengue vaccine available in Canada — mosquito-bite prevention is the protection.",
    duration: "0:40",
    src: "/videos/country-mexico.mp4",
    poster: "/videos/country-mexico-poster.jpg",
    ctaHref: "/country/mexico",
    ctaLabel: "See the full Mexico country check",
  },
  {
    slug: "country-dominican-republic",
    title: "Dominican Republic travel check: the free form copycat sites charge for",
    description:
      "Canada's official advisory for the Dominican Republic is Level 2 of 4 — exercise a high degree of caution — because of crime; most Canadian visits are resort stays in Punta Cana and Puerto Plata. Before you fly, complete the free electronic E-ticket: you need it to enter and to exit, and copycat sites charge for a form that costs nothing on the official portal. Until December 31, 2026, Canadian tourists can enter with a passport valid for the length of the stay — the standard six-month rule applies otherwise. Dengue is widespread and there is no dengue vaccine available in Canada, so bite prevention matters, day and night.",
    duration: "0:40",
    src: "/videos/country-dominican-republic.mp4",
    poster: "/videos/country-dominican-republic-poster.jpg",
    ctaHref: "/country/dominican-republic",
    ctaLabel: "See the full Dominican Republic country check",
  },
  {
    slug: "country-united-states",
    title: "United States travel check: the border, the 30-day rule, and the insurance gap",
    description:
      "Canada's official advisory for the United States is Level 1 of 4 — take normal security precautions — the lowest level there is; the border itself is the main friction point, where officers decide admission and length of stay case by case. By air, present a passport valid for the duration of your stay, or a NEXUS card at designated airports; by land, children 15 and under can use a birth certificate instead. Canadians can usually stay up to six months without a visa, but stays over 30 days carry a US registration requirement — check your I-94 record. US hospital care is among the most expensive in the world and your provincial plan covers only a small fraction, so even a short cross-border trip is worth covering.",
    duration: "0:40",
    src: "/videos/country-united-states.mp4",
    poster: "/videos/country-united-states-poster.jpg",
    ctaHref: "/country/united-states",
    ctaLabel: "See the full United States country check",
  },
  {
    slug: "country-united-kingdom",
    title: "United Kingdom travel check: the ETA most Canadians now need",
    description:
      "Canada's official advisory for the United Kingdom is Level 2 of 4 — exercise a high degree of caution — mainly for the terrorism threat in large cities; for most Canadian visitors the practical issue is paperwork, not safety. Most Canadians must hold a UK Electronic Travel Authorisation (ETA) before travelling, and it is now strictly enforced: apply on the official UK ETA app or GOV.UK site before you book, and beware overpriced copycat sites. The ETA is valid for 2 years, or until your passport expires if sooner, and you must travel on the same passport you applied with. No visa is needed for visits of up to 6 months, but an ETA does not guarantee entry.",
    duration: "0:40",
    src: "/videos/country-united-kingdom.mp4",
    poster: "/videos/country-united-kingdom-poster.jpg",
    ctaHref: "/country/united-kingdom",
    ctaLabel: "See the full United Kingdom country check",
  },
  {
    slug: "country-france",
    title: "France travel check: the 90-day clock that covers 29 countries",
    description:
      "Canada's official advisory for France is Level 2 of 4 — exercise a high degree of caution — mainly for the terrorism threat. France is in the Schengen area, so the rule that matters for longer trips is the shared 90-day clock, not France alone: Canadians can spend up to 90 days in any 180-day period across all 29 Schengen countries, and days in Spain or Italy count on the same clock. The EU is rolling out new entry and exit registration for non-EU visitors, with a separate ETIAS authorisation planned, so check the official page shortly before you travel. Travel medical insurance is recommended: France has excellent hospitals, but visitors can be billed and your provincial plan reimburses only a small amount.",
    duration: "0:40",
    src: "/videos/country-france.mp4",
    poster: "/videos/country-france-poster.jpg",
    ctaHref: "/country/france",
    ctaLabel: "See the full France country check",
  },
  {
    slug: "country-italy",
    title: "Italy travel check: one budget of days for the whole Europe trip",
    description:
      "Canada's official advisory for Italy is Level 2 of 4 — exercise a high degree of caution — mainly for the terrorism threat. Like France and Spain, Italy shares the Schengen 90-day clock: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area, so a long European trip is one budget of days, not one per country. The EU is rolling out new entry and exit registration for non-EU visitors, with a separate ETIAS authorisation planned, so check the official page shortly before you travel. Travel medical insurance is recommended: public hospitals will treat emergencies, but visitors can face bills, and private care and medical repatriation are expensive without a policy.",
    duration: "0:40",
    src: "/videos/country-italy.mp4",
    poster: "/videos/country-italy-poster.jpg",
    ctaHref: "/country/italy",
    ctaLabel: "See the full Italy country check",
  },
  {
    slug: "country-spain",
    title: "Spain travel check: the real risk is pickpockets, not the headline",
    description:
      "Canada's official advisory for Spain is Level 2 of 4 — exercise a high degree of caution — mainly for the terrorism threat, with petty crime a persistent issue in tourist areas. Spain shares the Schengen 90-day clock with France, Italy and 26 other countries: Canadians can spend up to 90 days in any 180-day period across the whole Schengen area. The EU is rolling out new entry and exit registration for non-EU visitors, with a separate ETIAS authorisation planned, so check the official page shortly before you travel. Travel medical insurance is recommended: emergency care is strong, but visitors can be billed, and medical repatriation to Canada is the expensive scenario — a policy that includes evacuation is the point of buying one here.",
    duration: "0:40",
    src: "/videos/country-spain.mp4",
    poster: "/videos/country-spain-poster.jpg",
    ctaHref: "/country/spain",
    ctaLabel: "See the full Spain country check",
  },
  {
    slug: "country-jamaica",
    title: "Jamaica travel check: the prep that pays off",
    description:
      "Canada's official advisory for Jamaica is Level 2 of 4 — exercise a high degree of caution — due to violent crime, including in some tourist areas, and states of emergency are declared periodically in specific parishes, so check which areas they cover before you go. No visa is required: the length of stay is set by the immigration officer when you arrive, up to 90 days, and you complete Jamaica's online immigration and customs (C5) form before departure or on arrival. Day-biting mosquitoes spread dengue, Zika and chikungunya, and there is no dengue vaccine available in Canada — repellent and covering up are the protection. Travel medical insurance is recommended: serious cases may need evacuation to the US or Canada, which is very expensive uninsured, so confirm your policy includes air evacuation.",
    duration: "0:40",
    src: "/videos/country-jamaica.mp4",
    poster: "/videos/country-jamaica-poster.jpg",
    ctaHref: "/country/jamaica",
    ctaLabel: "See the full Jamaica country check",
  },
  {
    slug: "country-japan",
    title: "Japan travel check: the traps are paperwork, not safety",
    description:
      "Japan carries Canada's lowest advisory, Level 1 of 4 — take normal security precautions. Its traps are administrative, not safety-related: strict medication rules and a hard 90-day limit. Some medicines that are ordinary in Canada, including pseudoephedrine (found in many cold remedies), codeine and Adderall, are banned in Japan, so check your prescriptions against the official guidance before you pack them. No visa is required for tourist stays of up to 90 days, but overstaying is a criminal offence, not a fine. Travel medical insurance is recommended: Japanese care is excellent, but visitors pay the full cost, and language barriers make a policy with a 24/7 assistance line genuinely useful.",
    duration: "0:40",
    src: "/videos/country-japan.mp4",
    poster: "/videos/country-japan-poster.jpg",
    ctaHref: "/country/japan",
    ctaLabel: "See the full Japan country check",
  },
];

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-deep">
        Videos
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Short videos that explain your travel rights in plain language. New
        ones are added here first.
      </p>
      <div className="mt-8 grid gap-4">
        {VIDEOS.map((v) => (
          <article
            key={v.slug}
            className="rounded-2xl border border-line bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="mx-auto w-full max-w-[260px] shrink-0 sm:mx-0">
                <VideoPlayer
                  src={v.src}
                  poster={v.poster}
                  label={`Video: ${v.title}`}
                />
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
                  {v.duration}
                </p>
                <h2 className="mt-2 text-xl font-bold text-deep">
                  {v.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {v.description}
                </p>
                <p className="mt-4 text-sm">
                  <Link
                    href={v.ctaHref}
                    className="font-bold text-accent-dark underline underline-offset-2 hover:text-deep"
                  >
                    {v.ctaLabel} →
                  </Link>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        General information only, not legal advice.
      </p>
    </div>
  );
}
