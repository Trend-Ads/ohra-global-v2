"use client";

import Image from "next/image";
import { useState } from "react";
import { WhatsAppIcon } from "./Icons";

const INSTAGRAM_URL = process.env.NEXT_PUBLIC_OHRA_INSTAGRAM_URL;
const FACEBOOK_URL = process.env.NEXT_PUBLIC_OHRA_FACEBOOK_URL;

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.6V4.45c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.91 1.42-3.91 4.02v2.15H8v3h2.35V21h3.15Z" />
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
    <footer className="w-full px-3 sm:px-5 lg:px-6 pt-12 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 lg:pb-10">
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

        <div data-scroll-reveal className="mt-6 overflow-hidden rounded-[20px] bg-[#0c291d] text-[#f5e4b2] shadow-[0_18px_45px_rgba(16,38,18,0.16)] sm:mt-8 sm:rounded-[24px]">
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-6 text-center sm:py-8">
            <Image src="/logos/PNG.png" alt="OHRA" width={737} height={270} className="h-auto w-[182px] sm:w-[216px]" />
            <p className="font-serif-editorial italic text-[15px] leading-snug text-[#f5e4b2]/90 sm:text-[18px]">
              &ldquo;Curating places, creating stories.&rdquo;
            </p>
          </div>

          <div className="relative border-t border-[#d6ba76]/65 px-5 py-7 sm:px-10 sm:py-9 lg:px-12">
            <Image
              src="/doodles/footer-gold-tree.png"
              alt=""
              width={640}
              height={486}
              className="pointer-events-none absolute bottom-0 right-0 z-0 h-auto w-40 opacity-35 -scale-x-100 sm:w-52 lg:w-64"
            />

            <div className="relative z-10 mx-auto grid max-w-[820px] grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-10 lg:gap-x-14">
              <div className="space-y-1.5 text-[12px] sm:text-[14px]">
                <h3 className="font-serif-editorial text-lg text-[#e4c579] sm:text-[22px]">Get in Touch</h3>
                <a className="block hover:underline" href="tel:+918590128185">+91 85901 28185</a>
                <a className="block break-all sm:break-words hover:underline" href="mailto:admin@ohraglobal.com">admin@ohraglobal.com</a>
                <p>Kochi, Kerala, India</p>
              </div>

              <div className="text-[13px] sm:border-l sm:border-[#d6ba76]/35 sm:pl-10 lg:pl-14">
                <h3 className="font-serif-editorial text-lg text-[#e4c579] sm:text-[22px]">Follow Us</h3>
                <div className="mt-2.5 flex items-center gap-2.5 text-[#e4c579] max-md:[&_svg]:size-4 max-md:[&>a]:relative max-md:[&>a]:before:absolute max-md:[&>a]:before:-inset-1 max-md:[&>a]:size-8 max-md:[&>span]:size-8">
                  <a
                    href="https://wa.me/918590128185"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="grid size-9 place-items-center rounded-full border border-[#d6ba76]/45 bg-white/5 transition-colors hover:bg-[#e4c579] hover:text-[#0c291d]"
                  >
                    <WhatsAppIcon className="size-[18px]" />
                  </a>

                  {INSTAGRAM_URL ? (
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="grid size-9 place-items-center rounded-full border border-[#d6ba76]/45 bg-white/5 transition-colors hover:bg-[#e4c579] hover:text-[#0c291d]"
                    >
                      <InstagramIcon />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label="Instagram"
                      className="grid size-9 place-items-center rounded-full border border-[#d6ba76]/45 bg-white/5"
                    >
                      <InstagramIcon />
                    </span>
                  )}

                  {FACEBOOK_URL ? (
                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="grid size-9 place-items-center rounded-full border border-[#d6ba76]/45 bg-white/5 transition-colors hover:bg-[#e4c579] hover:text-[#0c291d]"
                    >
                      <FacebookIcon />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label="Facebook"
                      className="grid size-9 place-items-center rounded-full border border-[#d6ba76]/45 bg-white/5"
                    >
                      <FacebookIcon />
                    </span>
                  )}
                </div>
                <button type="button" className="mt-3 block cursor-pointer underline underline-offset-4" onClick={() => {
                  setSubmitted(false);
                  setQuoteOpen(true);
                }}>
                  Get in Touch
                </button>
              </div>
            </div>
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
                className="w-8 h-8 rounded-full bg-[#f2e1b3] text-[#3B423C] flex items-center justify-center hover:bg-[#E5D3AB] cursor-pointer"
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
                    className="w-full rounded-xl border border-[#D9C499] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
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
                    className="w-full rounded-xl border border-[#D9C499] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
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
