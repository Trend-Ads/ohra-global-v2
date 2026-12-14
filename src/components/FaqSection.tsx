"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronRightIcon } from "./Icons";

interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    number: "01",
    question: "What types of properties does OHRA manage?",
    answer:
      "We manage residential homes, boutique retreats, holiday villas, heritage stays, and commercial spaces — delivering end-to-end operational care, maintenance, and hospitality oversight.",
  },
  {
    number: "02",
    question: "How does OHRA support NRI and remote property owners?",
    answer:
      "As one accountable management partner, we handle routine inspections, preventive upkeep, styling, documentation, tenant or guest coordination, and clear reporting so ownership stays effortless from anywhere.",
  },
  {
    number: "03",
    question: "Do you handle both property management and guest experiences?",
    answer:
      "Yes. Alongside comprehensive property and commercial management, Séjour by OHRA curates stays, authentic destinations, and tailored hospitality experiences designed to elevate guest satisfaction and asset returns.",
  },
  {
    number: "04",
    question: "What does your onboarding process look like?",
    answer:
      "We begin by understanding your property and ownership goals, build a customised strategy, coordinate inspections, styling, and readiness, and then launch and manage day-to-day operations seamlessly.",
  },
  {
    number: "05",
    question: "How transparent are your operations and reporting?",
    answer:
      "Every strategy is built around clear responsibilities and honest communication. You stay informed on property condition, service delivery, and performance without having to chase multiple vendors.",
  },
  {
    number: "06",
    question: "How can I schedule a consultation for my property?",
    answer:
      "Submit your details in the contact section right below, reach us on WhatsApp or phone at +91 8590128185, or email admin@ohraglobal.com to arrange an initial assessment.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full px-3 sm:px-5 lg:px-6 pt-8 sm:pt-12 lg:pt-16 pb-2 sm:pb-4"
    >
      <div className="relative overflow-clip rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] bg-[#133522] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        {/* Greenish glassy Kerala backwaters backdrop (matches Our Services) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] select-none">
          <Image
            src="/images/ohra-backwaters.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-[1.06] blur-[6px] brightness-[0.62] contrast-[1.04]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13, 39, 25, 0.56) 0%, rgba(19, 53, 34, 0.42) 50%, rgba(13, 39, 25, 0.58) 100%)",
            }}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.12)_0%,transparent_48%)]" />
        </div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Intro Column */}
        <div
          data-scroll-reveal
          className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-24"
        >
          <span className="relative inline-flex items-center overflow-hidden rounded-full border border-[#F6EBB5]/80 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] px-5 py-2 text-[13px] sm:text-[13.5px] font-semibold text-[#133522] shadow-[0_8px_20px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,252,235,0.85)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.55)_0%,transparent_52%)]"
            />
            <span className="relative z-10">FAQs</span>
          </span>

          <h2
            id="faq-heading"
            className="mt-5 font-serif-editorial font-normal italic text-[clamp(30px,3.2vw,48px)] leading-[1.08] tracking-[-0.01em] text-white"
          >
            Answers to Common
            <br />
            Questions.
          </h2>

          <p className="mt-4 max-w-[440px] font-montserrat font-normal tracking-[0.02em] text-[14px] sm:text-[15px] leading-[1.58] text-white/88">
            Everything you need to know about how OHRA cares for residential
            homes, commercial spaces, boutique retreats, and curated stays.
          </p>
        </div>

        {/* Right Accordion Column */}
        <div className="lg:col-span-7 space-y-3 sm:space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.number}`;
            const buttonId = `faq-trigger-${item.number}`;

            return (
              <div
                key={item.number}
                data-scroll-reveal
                className="relative rounded-[20px] sm:rounded-[24px] border border-[#F6EBB5]/85 bg-[linear-gradient(132deg,#C99F3D_0%,#E7C873_26%,#FBF0BD_50%,#D9B356_76%,#F3E098_100%)] shadow-[0_12px_30px_rgba(166,127,46,0.2),inset_0_1px_0_rgba(255,252,235,0.85)] overflow-hidden transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(255,253,240,0.52)_0%,transparent_48%),linear-gradient(112deg,transparent_34%,rgba(255,255,255,0.28)_48%,transparent_64%)]"
                />
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="relative z-10 w-full px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5 sm:gap-4">
                    <span className="font-display text-[13px] sm:text-[14px] font-semibold text-[#5C4514] tabular-nums pt-0.5 sm:pt-0">
                      {item.number}
                    </span>
                    <span className="font-display font-bold text-[15.5px] sm:text-[17px] leading-[1.3] text-[#133522]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#133522] text-[#F6EBB5]"
                        : "border border-[#7A5A1B]/25 bg-[#133522]/12 text-[#133522]"
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14" />
                      <path d="M5 12h14" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="relative z-10 px-5 sm:px-7 pb-5 sm:pb-6 pl-[50px] sm:pl-[62px]"
                  >
                    <p className="font-montserrat font-medium tracking-[0.02em] text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#173624]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          <div
            data-scroll-reveal
            className="relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[22px] sm:rounded-[24px] border border-[#F6EBB5]/85 bg-[linear-gradient(132deg,#C99F3D_0%,#E7C873_26%,#FBF0BD_50%,#D9B356_76%,#F3E098_100%)] p-5 sm:p-6 text-[#133522] shadow-[0_14px_34px_rgba(166,127,46,0.24),inset_0_1px_0_rgba(255,252,235,0.85)] sm:flex-row sm:items-center"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(255,253,240,0.55)_0%,transparent_48%),linear-gradient(112deg,transparent_34%,rgba(255,255,255,0.3)_48%,transparent_64%)]"
            />
            <div className="relative z-10">
              <p className="font-display text-[15.5px] sm:text-[16.5px] font-bold">
                Still have questions?
              </p>
              <p className="mt-1 font-montserrat font-medium tracking-[0.02em] text-[13px] leading-[1.5] text-[#173624]">
                Speak directly with our Kochi team for tailored property advice.
              </p>
            </div>
            <a
              href="#contact"
              className="group relative z-10 inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full border border-[#FFF6D6]/90 ring-1 ring-[#133522]/20 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] pl-5 pr-1.5 py-1.5 text-[13px] font-semibold text-[#133522] shadow-[0_10px_24px_rgba(110,78,18,0.28),inset_0_1px_0_rgba(255,253,240,0.9)] transition-all hover:brightness-[1.04] active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.58)_0%,transparent_52%)]"
              />
              <span className="relative z-10">Ask Our Team</span>
              <span className="relative z-10 w-7 h-7 rounded-full bg-[#133522] text-[#F6EBB5] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ChevronRightIcon />
              </span>
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
