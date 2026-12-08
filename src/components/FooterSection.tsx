"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ChevronRightIcon } from "./Icons";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
}

function ChatDotsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <circle cx="9.5" cy="12" r="0.6" fill="currentColor" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
      <circle cx="14.5" cy="12" r="0.6" fill="currentColor" />
    </svg>
  );
}

function CalendarCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 17.5h.01" />
      <path d="M12 17.5h.01" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

function CircleCheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.8 12.2 2.2 2.2 4.4-4.6" />
    </svg>
  );
}

function LeafBubbleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[16px] h-[16px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.5 6.5c-4.5 0-8.2 2.5-9.8 6.3-.9 2.1-.6 4.4.6 5.9 1.6.9 4 .8 6-.4 3.4-2.1 5.2-6 5.2-10.3 0-.8-.7-1.5-2-1.5Z" />
    </svg>
  );
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the property, ownership objectives and market potential.",
    icon: <ChatDotsIcon />,
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Develop a customised property management and positioning plan.",
    icon: <CalendarCheckIcon />,
  },
  {
    number: "03",
    title: "Prepare & Activate",
    description:
      "Coordinate inspections, styling, documentation and property readiness. Introduce the property to the appropriate rental or hospitality market.",
    icon: <GearIcon />,
  },
  {
    number: "04",
    title: "Manage & Optimise",
    description:
      "Oversee day-to-day operations, tenants, guests and service delivery. Review performance and identify opportunities for continuous improvement.",
    icon: <CircleCheckIcon />,
  },
];

export default function FooterSection() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="w-full bg-[#F6F6F2] px-3 sm:px-5 lg:px-6 pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 lg:pb-10">
      <div className="w-full">
        {/* Top Header Row */}
        <div data-scroll-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5B645C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#BCEB9D]" />
              <span>HOW WE WORK</span>
            </div>

            <h2 className="mt-3 font-display font-medium text-[clamp(26px,3vw,42px)] leading-[1.12] tracking-[-0.02em] text-[#133522]">
              A Thoughtful Approach to
              <br />
              Every Property.
            </h2>
          </div>

          <p className="max-w-[330px] text-[13.5px] sm:text-[14.5px] leading-[1.45] text-[#667067] lg:pb-1">
            You stay informed. We take care of the details.
          </p>
        </div>

        {/* 4 Process Step Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              data-scroll-reveal
              className="rounded-[18px] sm:rounded-[20px] bg-white p-3 min-[375px]:p-4 sm:p-7 shadow-[0_12px_30px_rgba(20,30,15,0.04)] flex flex-col"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-[15px] font-medium text-[#3B443C] tabular-nums">
                  {step.number}
                </span>
                <span className="w-10 h-10 rounded-full bg-[#EDF9DF] text-[#133522] flex items-center justify-center shrink-0">
                  {step.icon}
                </span>
              </div>

              <h3 className="mt-5 font-display font-semibold text-[16px] sm:text-[17px] leading-[1.25] text-[#133522]">
                {step.title}
              </h3>

              <p className="mt-2.5 text-[13px] sm:text-[13.5px] leading-[1.48] text-[#6D766E]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Dark Green Foliage CTA Banner */}
        <div data-scroll-reveal className="mt-6 sm:mt-8 relative rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#133522] min-h-[146px] sm:min-h-[164px] flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-6 sm:px-10 lg:px-12 py-7 sm:py-8 shadow-[0_18px_45px_rgba(16,38,18,0.16)]">
          {/* Left Lush Green Leaves Fade */}
          <div className="pointer-events-none select-none absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[42%]">
            <Image
              src="/images/footer-leaves.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-left opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(19, 53, 34, 0.1) 0%, rgba(19, 53, 34, 0.55) 62%, #133522 100%)",
              }}
            />
          </div>

          {/* Decorative Fine White Leaf Line-Art (Bottom Left) */}
          <svg
            viewBox="0 0 220 140"
            className="pointer-events-none select-none hidden sm:block absolute left-0 bottom-0 w-[180px] h-[120px] text-white/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <path d="M-8 128 C 20 84, 58 64, 96 62 C 88 98, 52 126, -8 128 Z" />
            <path d="M-4 126 C 30 102, 58 84, 94 64" />
            <path d="M18 142 C 52 108, 96 98, 134 102 C 118 134, 76 146, 18 142 Z" />
            <path d="M26 140 C 62 124, 98 112, 130 103" />
          </svg>

          {/* Center-Right Message */}
          <div className="relative z-10 flex items-start gap-3.5 max-w-[490px] lg:ml-[28%]">
            <span className="w-7 h-7 rounded-full rounded-bl-xs bg-white text-[#133522] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
              <LeafBubbleIcon />
            </span>

            <div>
              <h3 className="font-display font-semibold text-[18px] sm:text-[21px] leading-[1.2] text-white">
                Your Property&apos;s Next
                <br />
                Chapter Begins Here.
              </h3>
              <p className="mt-2 text-[12.5px] sm:text-[13.5px] leading-[1.42] text-white/82">
                Kochi, Kerala, India · +91 8590128185 · admin@ohraglobal.com
              </p>
            </div>
          </div>

          {/* Right Lime Pill CTA */}
          <div className="relative z-10 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setQuoteOpen(true);
              }}
              className="group inline-flex items-center gap-3.5 rounded-full bg-[#C8EF94] hover:bg-[#BAE67E] transition-colors pl-6 pr-2 py-2 text-[#133522] text-[13.5px] sm:text-[14px] font-medium shadow-md cursor-pointer"
            >
              <span className="whitespace-nowrap">Get in Touch</span>
              <span className="w-7 h-7 rounded-full bg-[#133522] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                <ChevronRightIcon />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer Quote Request Modal */}
      {quoteOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-quote-title"
          onClick={() => setQuoteOpen(false)}
        >
          <div
            className="w-full max-w-[440px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="footer-quote-title"
                  className="font-display text-[20px] font-bold text-[#133522]"
                >
                  Get in Touch
                </h3>
                <p className="mt-1 text-[14px] text-[#5B635C]">
                  Own with confidence. Partner with purpose.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuoteOpen(false)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#F2F4F1] text-[#3B423C] flex items-center justify-center hover:bg-[#E5E9E3] cursor-pointer"
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl bg-[#EEF8F0] p-4 text-[14px] text-[#133522] font-medium">
                Call +91 8590128185 or email admin@ohraglobal.com to discuss your property.
              </div>
            ) : (
              <form
                className="mt-5 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Property Size (sq ft)
                  </label>
                  <input
                    type="number"
                    min="100"
                    required
                    placeholder="e.g. 6000"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 8590128185"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#133522] hover:bg-[#0D2719] py-3 text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
