import type { Metadata } from "next";
import Link from "next/link";
import { LostPassportChecklist } from "@/components/LostPassportChecklist";
import { VideoPlayer } from "@/components/VideoPlayer";
import { IconPhone } from "@/components/icons";
import {
  CHECKED,
  EMERGENCY,
  PASSPORT_FEES,
  SOURCES,
  formatCAD,
} from "@/lib/travel";

export const metadata: Metadata = {
  title: "Lost your passport abroad? Do this, in order — travelrights.ca",
  description:
    "The calm, ordered checklist for Canadians who lose a passport abroad: report it, reach the nearest Government of Canada office or the 24/7 Emergency Watch and Response Centre (+1 613 996 8885), and get a temporary passport or emergency travel document. Fees and phone numbers, checked December 2026.",
};

const O = PASSPORT_FEES.outsideCanada;

const FEES: { label: string; amount: string }[] = [
  { label: "Replacement 10-year adult passport (applying outside Canada)", amount: formatCAD(O.adult10) },
  { label: "Extra fee — replacing a passport that was still valid when lost or stolen", amount: `+ ${formatCAD(O.lostStolenExtra)}` },
  { label: "Temporary passport (urgent, proven need — on top of a paid regular application)", amount: formatCAD(O.temporary) },
  { label: "10-year adult passport + temporary passport, combined", amount: formatCAD(O.adult10WithTemporary) },
  { label: "Emergency travel document — adult (16+)", amount: formatCAD(O.emergencyTravelDocumentAdult) },
  { label: "Emergency travel document — child (0–15)", amount: formatCAD(O.emergencyTravelDocumentChild) },
];

export default function LostPassportAbroadPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
        Emergency guide for Canadians abroad
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-deep sm:text-5xl">
        Lost your passport abroad?
        <br />
        Do this, in order.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Take a breath. This happens to thousands of Canadians every year,
        and there is a well-worn path home. Work through the steps in
        order — tap each one as you finish it.
      </p>

      {/* Watch: the 40-second version */}
      <section className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          Watch: Lost your passport abroad? Do this, in order
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/lost-passport-abroad.mp4"
            poster="/videos/lost-passport-abroad-poster.jpg"
            label="Video: Lost your passport abroad? Do this, in order"
          />
          <p className="mt-2 text-center text-xs text-muted">
            AI-generated video
          </p>
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
          Report it to the local police, call Canada&apos;s 24/7 emergency
          line collect, and apply at the nearest Canadian office for a
          temporary passport or emergency travel document.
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

      {/* Emergency contact card */}
      <div className="mt-8 rounded-2xl border-2 border-accent bg-accent-soft p-6 sm:p-7">
        <h2 className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-deep">
          <IconPhone className="h-6 w-6 text-accent-dark" />
          Canada&apos;s 24/7 emergency line
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/90">
          The {EMERGENCY.centre} answers around the clock. If the local
          Canadian office is closed or you can&apos;t reach it, call here.
        </p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-4">
            <dt className="text-[13px] font-bold text-muted">Phone (collect, from abroad)</dt>
            <dd className="mt-1">
              <a href="tel:+16139968885" className="text-xl font-bold text-deep underline underline-offset-2">
                {EMERGENCY.phone}
              </a>
            </dd>
          </div>
          <div className="rounded-xl bg-white p-4">
            <dt className="text-[13px] font-bold text-muted">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${EMERGENCY.email}`} className="text-lg font-bold text-deep underline underline-offset-2">
                {EMERGENCY.email}
              </a>
            </dd>
          </div>
          <div className="rounded-xl bg-white p-4">
            <dt className="text-[13px] font-bold text-muted">Text / SMS</dt>
            <dd className="mt-1 text-lg font-bold text-deep">{EMERGENCY.sms}</dd>
          </div>
          <div className="rounded-xl bg-white p-4">
            <dt className="text-[13px] font-bold text-muted">WhatsApp / Signal</dt>
            <dd className="mt-1 text-lg font-bold text-deep">
              {EMERGENCY.whatsapp} / {EMERGENCY.signal}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-muted">
          Someone in Canada calling on your behalf: {EMERGENCY.fromCanada}{" "}
          (toll-free in Canada and the US). In immediate danger, call the
          local emergency number first.
        </p>
      </div>

      <div className="mt-10">
        <LostPassportChecklist />
      </div>

      {/* Fees */}
      <section className="mt-10 rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-2xl font-bold tracking-tight text-deep">
          What it costs
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          The official fees for Canadians outside Canada, checked {CHECKED}.
          Pay only when the Government of Canada office instructs you to —
          and never through a third-party website that offers to
          &quot;expedite&quot; your passport.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-left text-[15px]">
            <tbody>
              {FEES.map((f) => (
                <tr key={f.label} className="border-b border-line last:border-0">
                  <th scope="row" className="px-4 py-3 font-semibold text-ink">
                    {f.label}
                  </th>
                  <td className="px-4 py-3 text-right font-bold text-deep">
                    {f.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* What consular officials can and can't do */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            A Canadian office abroad can
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>Take your report and cancel the lost passport</li>
            <li>Issue a temporary passport or an emergency travel document if you qualify</li>
            <li>Accept your application for a replacement passport</li>
            <li>Help in a medical emergency with lists of local doctors and hospitals</li>
            <li>Contact your family in Canada on your behalf</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="font-display text-xl font-bold tracking-tight text-deep">
            It can&apos;t
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>Pay your hotel, medical or flight bills</li>
            <li>Override local police, courts or immigration officials</li>
            <li>Force an airline to carry you without valid documents</li>
            <li>Provide services for free — some consular services carry fees, like the ones above</li>
          </ul>
          <p className="mt-3 text-sm text-muted">
            There are limits to consular help — knowing them now saves a
            hard conversation later.
          </p>
        </div>
      </section>

      <p className="mt-8 text-sm text-muted">
        Sources:{" "}
        <a
          className="font-semibold text-deep underline underline-offset-2"
          href={SOURCES.lostPassport.url}
          target="_blank"
          rel="noreferrer"
        >
          {SOURCES.lostPassport.label}
        </a>
        ,{" "}
        <a
          className="font-semibold text-deep underline underline-offset-2"
          href={SOURCES.emergency.url}
          target="_blank"
          rel="noreferrer"
        >
          {SOURCES.emergency.label}
        </a>
        ,{" "}
        <a
          className="font-semibold text-deep underline underline-offset-2"
          href={SOURCES.urgentFeesAbroad.url}
          target="_blank"
          rel="noreferrer"
        >
          {SOURCES.urgentFeesAbroad.label}
        </a>
        . Checked {CHECKED}. General information, not legal advice.
      </p>
    </div>
  );
}
