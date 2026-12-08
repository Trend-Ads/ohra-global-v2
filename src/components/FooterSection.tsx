"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { NAV_LINKS } from "./navigation";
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
    <footer className="bg-[#f5f1e7] text-[#233c32]">
      <section aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-14 sm:px-10 lg:px-16 lg:py-20">
        <div data-scroll-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#596451]">How we work</p>
            <h2 id="process-title" className="mt-3 max-w-[19ch] font-serif-editorial text-4xl leading-[1.02] sm:text-5xl">A thoughtful approach to every property.</h2>
          </div>
          <p className="max-w-64 text-sm leading-relaxed">You stay informed. We take care of the details.</p>
        </div>
        <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} data-scroll-reveal className="border-t border-[#acae9c] pt-4">
              <div aria-hidden="true" className="flex items-center justify-between text-[#536a54]">
                <span className="font-serif-editorial text-2xl italic">{step.number}</span>
                {step.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526055]">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="bg-[#19352c] text-[#faf5e8]">
        <div className="mx-auto grid max-w-7xl md:grid-cols-2">
          <div className="relative min-h-44 md:min-h-80">
            <Image src="/images/ohra-heritage-veranda.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-6 py-9 sm:px-10 lg:p-14">
            <h2 className="max-w-[16ch] font-serif-editorial text-4xl leading-none sm:text-5xl">Your property&apos;s next chapter begins here.</h2>
            <button type="button" onClick={() => { setSubmitted(false); setQuoteOpen(true); }} className="mt-6 inline-flex cursor-pointer items-center gap-5 rounded-full bg-[#f0e4c3] px-5 py-3 text-sm font-semibold text-[#19352c] hover:bg-white">
              Get in Touch <ChevronRightIcon />
            </button>
            <address className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm not-italic text-[#e0e5d8]">
              <span>Kochi, Kerala, India</span>
              <a className="hover:underline" href="tel:+918590128185">+91 85901 28185</a>
              <a className="hover:underline" href="mailto:admin@ohraglobal.com">admin@ohraglobal.com</a>
            </address>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/20 px-6 pt-6 pb-20 sm:px-10 lg:px-16 lg:pb-8">
          <span className="font-serif-editorial text-4xl tracking-tight">OHRA</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm">
            {NAV_LINKS.map(({ id, label }) => <a key={id} className="py-3 hover:underline" href={`#${id}`}>{label}</a>)}
          </nav>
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
                  className="font-display text-[20px] font-bold text-[#1D241E]"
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
              <div className="mt-6 rounded-2xl bg-[#EEF8F0] p-4 text-[14px] text-[#156C2E] font-medium">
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
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1B3A20]"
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
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#1B3A20]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1B3A20] hover:bg-[#142D18] py-3 text-[14px] font-medium text-white transition-colors cursor-pointer"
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
