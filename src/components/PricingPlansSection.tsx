"use client";

import { whatsappEnquiry } from "./enquiry";
import Image from "next/image";
import { useState, type ReactNode } from "react";

interface PlanItem {
  id: string;
  scene: ReactNode;
  titleLine1: string;
  titleLine2: string;
  description: string;
  category: string;
  included: string[];
  icon: ReactNode;
}

function HouseOutlineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[19px] h-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </svg>
  );
}

function TrendBarsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[19px] h-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 19v-4" />
      <path d="M9.5 19v-7" />
      <path d="M15 19v-5" />
      <path d="M20 19V9" />
      <path d="m4 11 5.5-4.5L14 9l6-5" />
      <path d="M16.5 4H20v3.5" />
    </svg>
  );
}

function PalmIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[19px] h-[19px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" />
      <path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" />
      <path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35Z" />
      <path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[14px] h-[14px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

const PLANS: PlanItem[] = [
  {
    id: "stays",
    scene: (
      <>
        <path d="M6 47q30-2 63 0m4 0 14 1M16 44V29l24-15 27 15v16M11 30l29-18 32 18-61 1Zm12 13v-8l8-.4v8Zm15 2V34l10-.3V45m8-8h6v5h-6Z" />
        <g className="sejour-smoke">
          <path d="M52 17c6-5-5-6 1-12m4 11c4-4-2-6 1-9" />
        </g>
        <path d="M50 19v-3h6v6" />
        <g className="sejour-birds">
          <path d="M8 13q3-1 5 2 2-5 6-5m-1 9q2-1 4 1 1-3 4-4" />
        </g>
      </>
    ),
    titleLine1: "Curated",
    titleLine2: "Stays",
    description: "Private villas & boutique retreats",
    category: "Séjour by OHRA",
    included: [
      "Private villas & boutique retreats",
      "Heritage & plantation stays",
      "Backwater & nature escapes",
    ],
    icon: <HouseOutlineIcon />,
  },
  {
    id: "adventure",
    scene: (
      <>
        <path d="m4 46 22-25 11 12L59 8l30 38M18 30l8-4 5 3m18-9 9 3 6-7M7 49q39-3 79 0" />
        <path className="sejour-ascent" pathLength="100" strokeDasharray="100" d="M27 46q23-6 17-10t9-8q11-2 5-5t1-12" />
        <path d="M59 8V2" />
        <path className="sejour-flag" fill="currentColor" d="M59 2q4 2 9 0l-2 3q-4 2-7 0Z" />
      </>
    ),
    titleLine1: "Adventure",
    titleLine2: "Experiences",
    description: "Stay beautifully. Explore passionately.",
    category: "Séjour by OHRA",
    included: [
      "Mud racing & off-road adventures",
      "Trekking & rock climbing",
      "Camping & outdoor activities",
    ],
    icon: <TrendBarsIcon />,
  },
  {
    id: "beyond",
    scene: (
      <>
        <path className="sejour-waves" d="M7 39q18-3 34 0t45-1m-72 7 13-.6m8 2q12-2 24-.7m9-4 9-.4" />
        <g className="sejour-boat">
          <path fill="#eaca82" d="M21 33q19 3 48-2-5 9-24 9-17 0-24-7Z" />
          <path d="m46 31 1-25q-10 9-18 23 7-3 17 2Zm4-21 12 17-13 1" />
        </g>
      </>
    ),
    titleLine1: "Beyond",
    titleLine2: "the Stay",
    description: "The Destination Is Only the Beginning.",
    category: "Experiences Can Include",
    included: [
      "Personalised travel itineraries",
      "Local cultural experiences",
      "Culinary journeys",
      "Nature and wellness retreats",
      "Private celebrations",
      "Airport transfers and travel concierge",
    ],
    icon: <PalmIcon />,
  },
];

export default function PricingPlansSection() {
  const [selectedPlan, setSelectedPlan] = useState<PlanItem | null>(null);

  return (
    <section
      className="w-full px-3 sm:px-5 lg:px-6 pb-12 sm:pb-16 lg:pb-24"
    >
      <div id="pricing" className="relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-[#133522] shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/ohra-sejour-camping.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[85%_center] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09281c]/80 via-[#102e21]/60 to-[#102e21]/25" />
        </div>
        <div className="sejour-postcard">
          <svg className="sejour-shore" viewBox="0 0 260 125" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 111Q12 70 29 31Q15 80 10 111 M29 31Q13 4 1 17q16 0 28 14Q17 8 22 2q7 8 7 29Q34 4 53 6Q35 16 29 31Q52 11 65 26Q44 20 29 31Q55 28 55 50Q46 36 29 31Q13 28 1 48Q6 30 29 31Q14 38 14 57Q22 39 29 31Z M39 91l26-21 34 20-61 3Zm6 2v16l48-1V91 M56 97l7-1v8h-7Zm16 11V96l10-1v12 M3 112q39-6 74-2t78-2 63 0 38-2 M15 118q40-5 70 0m14-4 28 1m-81 7 22-1" />
          </svg>
          <p className="sejour-signature">Séjour <small>by OHRA</small></p>
          <div className="sejour-intro">
            <h2>Stay Extraordinary.<br />Explore Beyond.</h2>
            <p>Séjour by OHRA brings together distinctive stays, authentic destinations and thrilling adventures, thoughtfully curated for unforgettable experiences.</p>
            <a href="#sejour-experiences">Explore Séjour <span aria-hidden="true">→</span></a>
          </div>
          <div className="sejour-prints">
            <svg className="sejour-route" viewBox="0 0 90 125" fill="none" stroke="currentColor" aria-hidden="true">
              <path strokeDasharray="3 4" d="M2 121q43-10 36-40T63 32"/>
              <path d="M63 31Q46 9 61 7q19-1 2 24ZM60 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0M47 108l15-19 8 10 5-5 13 16m-34-11 7-3 3 3"/>
            </svg>
            <svg className="sejour-sun" viewBox="0 0 74 44" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M17 38a19 19 0 0 1 38 0M36 11V2m11 12 5-9m3 16 8-6m-3 15 10-2M25 13l-4-9m-3 16-8-6m4 16L3 27"/>
            </svg>
            <div className="sejour-print"><Image src="/images/ohra-sejour-climbing.webp" alt="Rock climber on a cliff above a misty green valley" fill sizes="(max-width: 700px) 48vw, 23vw" /></div>
            <div className="sejour-print"><Image src="/images/ohra-sejour-mud-racing.webp" alt="Off-road racing vehicle splashing through a muddy forest course" fill sizes="(max-width: 700px) 39vw, 18vw" /></div>
          </div>
        </div>
        <div id="sejour-experiences" className="relative px-2 sm:px-8 lg:px-12 pb-10 sm:pb-14 lg:pb-16 scroll-mt-24">
          {/* 3 Feature / Pricing Cards */}
          <div className="mt-8 sm:mt-10 lg:mt-12 mx-auto max-w-[940px] grid grid-cols-3 gap-1.5 sm:gap-5">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                data-scroll-reveal
                className="sejour-experience-card relative isolate min-w-0 overflow-hidden rounded-[18px] sm:rounded-[24px] p-2 sm:p-5 lg:p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(12,24,12,0.18)]"
              >
                <svg aria-hidden="true" viewBox="0 0 96 56" className="sejour-card-doodle" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  {plan.scene}
                </svg>
                <div>
                  <div className="w-11 h-11 rounded-full bg-[#244d36] text-[#f4dfa3] flex items-center justify-center">
                    {plan.icon}
                  </div>

                  <h3 className="mt-3 sm:mt-5 font-display font-bold text-[clamp(13px,3.5vw,15px)] sm:text-[21px] leading-[1.18] tracking-[-0.015em] text-[#133522]">
                    {plan.titleLine1}
                    <br />
                    {plan.titleLine2}
                  </h3>

                  <p className="mt-2.5 text-[12px] sm:text-[14px] leading-[1.42] text-[#666E67]">
                    {plan.description}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Explore ${plan.titleLine1} ${plan.titleLine2}`}
                  onClick={() => setSelectedPlan(plan)}
                  className="mt-4 sm:mt-6 group inline-flex items-center self-start gap-1.5 sm:gap-3 rounded-full bg-[#133522] hover:bg-[#0D2719] transition-colors px-2.5 sm:pl-5 sm:pr-1.5 py-1.5 text-white cursor-pointer"
                >
                  <span className="text-[11px] sm:text-[13.5px] font-medium whitespace-nowrap">
                    Explore<span className="hidden md:inline"> {plan.id === "beyond" ? "itineraries" : plan.id === "adventure" ? "adventures" : "stays"}</span>
                  </span>
                  <span className="hidden sm:flex size-7 rounded-full bg-[#f0d58c] text-[#133522] items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                    <ArrowRightIcon />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Plan Details Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-[460px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E5436]">
                  {selectedPlan.category}
                </span>
                <h3
                  id="plan-modal-title"
                  className="mt-1 font-display text-[20px] font-bold text-[#133522]"
                >
                  {selectedPlan.titleLine1} {selectedPlan.titleLine2}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#f2e1b3] text-[#3B423C] flex items-center justify-center hover:bg-[#E5D3AB] cursor-pointer"
              >
                ×
              </button>
            </div>

            <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.45] text-[#404741]">
              {selectedPlan.included.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1E5436] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end">
              <a
                href={whatsappEnquiry(`Hello Séjour by OHRA, I am planning a trip and would like details about ${selectedPlan.titleLine1} ${selectedPlan.titleLine2}. My preferred dates and group size are:`)}
                className="inline-flex items-center justify-center rounded-full bg-[#133522] hover:bg-[#0D2719] px-6 py-2.5 text-[14px] font-medium text-white transition-colors"
              >
                Book Now — +91 8590128185
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
