"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ChevronRightIcon,
  ContractIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

const PROPERTY_TYPES = [
  "Residential Home",
  "Holiday Villa / Retreat",
  "Commercial Space",
  "NRI Property Care",
  "Hospitality Experience",
];

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[15px] h-[15px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[15px] h-[15px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#F6F6F2] px-3 sm:px-5 lg:px-6 pt-8 sm:pt-12 lg:pt-14 pb-2"
    >
      <div className="relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-[#1D2418] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        {/* Blurred Kerala Backwaters Backdrop */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/ohra-backwaters.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-[1.06] blur-[6px] brightness-[0.6] contrast-[1.05]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(115deg, rgba(16, 24, 13, 0.78) 0%, rgba(20, 30, 16, 0.56) 52%, rgba(16, 24, 13, 0.72) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column: Editorial Heading + Direct Channels */}
          <div data-scroll-reveal className="lg:col-span-5 flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/14 backdrop-blur-md border border-white/20 px-5 py-2 text-[12px] sm:text-[13px] font-medium text-white/95">
              <span className="w-2 h-2 rounded-full bg-[#70D778]" />
              <span>Contact OHRA</span>
            </span>

            <h2
              id="contact-heading"
              className="mt-5 font-serif-editorial font-normal italic text-[clamp(30px,3.3vw,50px)] leading-[1.08] tracking-[-0.01em] text-white"
            >
              Let&apos;s Start a Conversation
              <br />
              About Your Property.
            </h2>

            <p className="mt-4 max-w-[440px] font-montserrat font-normal tracking-[0.02em] text-[13.5px] sm:text-[15px] leading-[1.58] text-white/88">
              Whether you own a private residence, boutique retreat, or
              commercial space, our team is ready to build a tailored plan for
              your property.
            </p>

            {/* Contact Info Rows */}
            <div className="mt-7 w-full space-y-3">
              <a
                href="tel:+918590128185"
                className="flex items-center gap-3.5 rounded-[18px] bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 px-4 py-3 text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white text-[#18682C] flex items-center justify-center shrink-0">
                  <PhoneIcon />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.06em] text-white/70">
                    Call Us
                  </span>
                  <span className="font-display text-[14.5px] font-bold tabular-nums">
                    +91 8590128185
                  </span>
                </div>
              </a>

              <a
                href="mailto:admin@ohraglobal.com"
                className="flex items-center gap-3.5 rounded-[18px] bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 px-4 py-3 text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white text-[#18682C] flex items-center justify-center shrink-0">
                  <MailIcon />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.06em] text-white/70">
                    Email
                  </span>
                  <span className="font-display text-[14.5px] font-bold">
                    admin@ohraglobal.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-[18px] bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 text-white">
                <span className="w-9 h-9 rounded-full bg-white text-[#18682C] flex items-center justify-center shrink-0">
                  <PinIcon />
                </span>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.06em] text-white/70">
                    Office
                  </span>
                  <span className="font-display text-[14.5px] font-bold">
                    Kochi, Kerala, India
                  </span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/918590128185"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-[#D1ECC2] hover:bg-[#C2E5AF] px-5 py-2.5 text-[13px] font-bold text-[#14361F] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat directly on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: White Inquiry Card */}
          <div
            data-scroll-reveal
            className="lg:col-span-7 rounded-[22px] sm:rounded-[26px] bg-white p-5 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#186A2E] text-white flex items-center justify-center shadow-sm">
                <ContractIcon />
              </div>
              <span className="font-display text-[13px] font-medium text-[#9EA69E] uppercase tracking-[0.04em]">
                Direct Inquiry
              </span>
            </div>

            <h3 className="mt-4 font-display font-bold text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] text-[#1B211C]">
              Tell Us About Your Property
            </h3>
            <p className="mt-1.5 font-montserrat font-normal tracking-[0.02em] text-[13px] sm:text-[14px] leading-[1.5] text-[#5B635C]">
              Share a few details below and our management team will respond
              promptly.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-[20px] bg-[#EEF8F0] border border-[#CBE8CE] p-5 sm:p-6">
                <p className="font-display text-[16px] font-bold text-[#156C2E]">
                  Thank you — your inquiry has been received.
                </p>
                <p className="mt-1.5 font-montserrat font-normal tracking-[0.02em] text-[13.5px] leading-[1.5] text-[#2B4631]">
                  You can also reach us directly at +91 8590128185 or
                  admin@ohraglobal.com.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 inline-flex items-center rounded-full bg-[#156C2E] hover:bg-[#125B26] px-5 py-2 text-[13px] font-medium text-white transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="mt-5 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-medium text-[#3B423C] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-[14px] border border-[#DCE1DB] bg-[#FAFBF9] px-3.5 py-2.5 text-[14px] text-[#1D241E] outline-none focus:border-[#156C2E] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[12.5px] font-medium text-[#3B423C] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 8590128185"
                      className="w-full rounded-[14px] border border-[#DCE1DB] bg-[#FAFBF9] px-3.5 py-2.5 text-[14px] text-[#1D241E] outline-none focus:border-[#156C2E] focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-medium text-[#3B423C] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-[14px] border border-[#DCE1DB] bg-[#FAFBF9] px-3.5 py-2.5 text-[14px] text-[#1D241E] outline-none focus:border-[#156C2E] focus:bg-white transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-[12.5px] font-medium text-[#3B423C] mb-1.5"
                    >
                      Service Interest
                    </label>
                    <select
                      id="contact-type"
                      defaultValue={PROPERTY_TYPES[0]}
                      className="w-full rounded-[14px] border border-[#DCE1DB] bg-[#FAFBF9] px-3.5 py-2.5 text-[14px] text-[#1D241E] outline-none focus:border-[#156C2E] focus:bg-white transition-colors"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-medium text-[#3B423C] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    placeholder="Share property location, size, or how we can help..."
                    className="w-full rounded-[14px] border border-[#DCE1DB] bg-[#FAFBF9] px-3.5 py-2.5 text-[14px] text-[#1D241E] outline-none focus:border-[#156C2E] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[12px] text-[#6D766E]">
                    Own with confidence. Partner with purpose.
                  </span>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#156C2E] hover:bg-[#125B26] transition-colors pl-6 pr-2 py-2 text-white shadow-[0_12px_28px_rgba(12,50,20,0.24)] cursor-pointer"
                  >
                    <span className="text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap">
                      Send Message
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#156C2E] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                      <ChevronRightIcon />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
