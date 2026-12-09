"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronRightIcon } from "./Icons";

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

const PROCESS_STEPS = [
  {
    title: "Discover",
    description: "Understand your property, goals and possibilities.",
    drawing: <><path d="m4 20 7-13q2-3 5 0l-1 9m5 0-1-9q3-3 5 0l8 13M14 12q3-3 7 0" /><circle cx="9" cy="20" r="6" /><circle cx="27" cy="20" r="6" /></>,
  },
  {
    title: "Strategise",
    description: "Build a customised plan for value, experience and growth.",
    drawing: <path d="M17 7V3h3v4m-3 9v13h3V16M6 7h21l5 4-5 5H6l-4-5Z" />,
  },
  {
    title: "Activate",
    description: "Get your property guest-ready with the right setup, partners and systems.",
    drawing: <><path d="m15 3 5-.2 1 4 3 1 3-2 3 4-2 3 .5 3 3 1-.5 5-4 .5-2 2 .5 4-5 2-2-3-3-.5-3 2-4-3 1-4-2-2-4-.5v-5l4-1 1-3-1-3 4-3 3 2Z" /><circle cx="18" cy="16" r="5" /></>,
  },
  {
    title: "Manage & Grow",
    description: "Run, monitor and continuously improve for better returns and greater experiences.",
    drawing: <path d="M3 28h30M6 27v-8h4v8m4 0V14h4v13m4 0V9h4v18m4 0V5h3v22M5 14Q17 11 29 2m-5 0h6l-1 5" />,
  },
];

export default function FooterSection() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="w-full bg-white px-3 sm:px-5 lg:px-6 pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 lg:pb-10">
      <div className="w-full">
        <section aria-labelledby="approach-heading" className="ohra-approach">
          <h2 id="approach-heading">Our Approach</h2>
          <ol>
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title}>
                <svg className="approach-icon" aria-hidden="true" viewBox="0 0 36 32" stroke="currentColor" strokeWidth="1.45" fill="#e8d4a4" strokeLinecap="round" strokeLinejoin="round">
                  {step.drawing}
                </svg>
                <div className="approach-step">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  {index < PROCESS_STEPS.length - 1 && (
                    <svg className="approach-trail" viewBox="0 0 80 24" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M1 15Q24 -2 48 10T79 19" fill="none" stroke="#a58749" strokeWidth="1.2" strokeDasharray="2 3" strokeLinecap="round" />
                      <circle cx="60" cy="16" r="2.4" fill="#ae802b" />
                    </svg>
                  )}
                </div>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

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
