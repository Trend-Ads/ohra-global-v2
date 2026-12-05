"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

interface PlanItem {
  id: string;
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
      id="our-properties"
      className="w-full bg-[#F6F6F2] px-3 sm:px-5 lg:px-6 pb-12 sm:pb-16 lg:pb-24"
    >
      <div id="pricing" className="relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-[#2C3E24] shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        {/* Backwater retreat at dusk */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/ohra-sejour-backwaters.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[28%_center] md:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(16, 28, 14, 0.16) 0%, rgba(16, 28, 14, 0.36) 44%, rgba(16, 28, 14, 0.18) 100%)",
            }}
          />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-36 pb-10 sm:pb-14 lg:pb-16">
          <div data-scroll-reveal className="text-center max-w-[660px] mx-auto">
            <h2 className="font-display font-bold text-[clamp(26px,3.2vw,46px)] leading-[1.1] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.3)]">
              Stay Extraordinary.
              <br />
              Explore Beyond.
            </h2>

            <p className="mt-3 sm:mt-4 max-w-[520px] mx-auto text-[13.5px] sm:text-[15.5px] leading-[1.45] text-white/95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.34)]">
              Séjour by OHRA brings together distinctive stays, authentic destinations and thrilling adventures, thoughtfully curated for unforgettable experiences.
            </p>
          </div>

          {/* 3 Feature / Pricing Cards */}
          <div className="mt-8 sm:mt-10 lg:mt-12 mx-auto max-w-[940px] grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-5">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                data-scroll-reveal
                className="min-w-0 rounded-[18px] sm:rounded-[24px] bg-white p-3 sm:p-7 flex flex-col justify-between last:col-span-2 md:last:col-span-1 shadow-[0_20px_50px_rgba(12,24,12,0.18)]"
              >
                <div>
                  <div className="w-11 h-11 rounded-full bg-[#C2FCA9] text-[#0D110D] flex items-center justify-center">
                    {plan.icon}
                  </div>

                  <h3 className="mt-3 sm:mt-5 font-display font-bold text-[15px] sm:text-[21px] leading-[1.18] tracking-[-0.015em] text-[#141A14]">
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
                  onClick={() => setSelectedPlan(plan)}
                  className="mt-4 sm:mt-6 group inline-flex items-center self-start gap-1.5 sm:gap-3 rounded-full bg-[#0D110D] hover:bg-[#1C241C] transition-colors pl-2.5 sm:pl-5 pr-1.5 py-1.5 text-white cursor-pointer"
                >
                  <span className="text-[11px] sm:text-[13.5px] font-medium whitespace-nowrap">
                    Learn more
                  </span>
                  <span className="size-6 sm:size-7 rounded-full bg-[#9CF879] text-[#0D110D] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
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
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#269E3E]">
                  {selectedPlan.category}
                </span>
                <h3
                  id="plan-modal-title"
                  className="mt-1 font-display text-[20px] font-bold text-[#1D241E]"
                >
                  {selectedPlan.titleLine1} {selectedPlan.titleLine2}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#F2F4F1] text-[#3B423C] flex items-center justify-center hover:bg-[#E5E9E3] cursor-pointer"
              >
                ×
              </button>
            </div>

            <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.45] text-[#404741]">
              {selectedPlan.included.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#269E3E] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end">
              <a
                href="tel:+918590128185"
                className="inline-flex items-center justify-center rounded-full bg-[#156C2E] hover:bg-[#125B26] px-6 py-2.5 text-[14px] font-medium text-white transition-colors"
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
