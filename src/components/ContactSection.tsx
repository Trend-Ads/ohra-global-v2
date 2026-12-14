"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { whatsappEnquiry } from "./enquiry";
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
  const [selectedType, setSelectedType] = useState(PROPERTY_TYPES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !dropdownRef.current?.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    window.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [dropdownOpen]);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full px-3 sm:px-5 lg:px-6 pt-8 sm:pt-12 lg:pt-14 pb-2"
    >
      <div className="relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-[#133522] p-5 sm:p-8 lg:p-10 xl:p-12 shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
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
                "linear-gradient(115deg, rgba(13, 39, 25, 0.78) 0%, rgba(19, 53, 34, 0.56) 52%, rgba(13, 39, 25, 0.72) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
          {/* Left Column: Editorial Heading + Direct Channels */}
          <div
            data-scroll-reveal
            className="lg:col-span-5 flex flex-col items-start"
          >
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

            {/* Contact Info Rows */}
            <div className="mt-7 w-full space-y-3">
              <a
                href="tel:+918590128185"
                className="flex items-center gap-3.5 rounded-[18px] bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 px-4 py-3 text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white text-[#133522] flex items-center justify-center shrink-0">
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
                <span className="w-9 h-9 rounded-full bg-white text-[#133522] flex items-center justify-center shrink-0">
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
                <span className="w-9 h-9 rounded-full bg-white text-[#133522] flex items-center justify-center shrink-0">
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
              className="mt-5 relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#F6EBB5]/80 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] px-5 py-2.5 text-[13px] font-semibold text-[#133522] shadow-[0_12px_28px_rgba(166,127,46,0.28),inset_0_1px_0_rgba(255,252,235,0.85)] transition-all hover:brightness-[1.04] active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.55)_0%,transparent_52%)]"
              />
              <WhatsAppIcon className="relative z-10 w-4 h-4" />
              <span className="relative z-10">Chat directly on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: Shiny Gold Inquiry Card */}
          <div
            data-scroll-reveal
            className="relative lg:col-span-7 rounded-[22px] sm:rounded-[26px] border border-[#F6EBB5]/85 bg-[linear-gradient(132deg,#C99F3D_0%,#E7C873_26%,#FBF0BD_50%,#D9B356_76%,#F3E098_100%)] p-5 sm:p-8 lg:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,252,235,0.85)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px] sm:rounded-[26px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_14%,rgba(255,253,240,0.52)_0%,transparent_48%),linear-gradient(112deg,transparent_34%,rgba(255,255,255,0.28)_48%,transparent_64%)]" />
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <div className="w-9 h-9 rounded-[10px] bg-[#133522] text-[#F6EBB5] flex items-center justify-center shadow-sm">
                <ContractIcon />
              </div>
              <span className="font-display text-[13px] font-semibold text-[#5C4514] uppercase tracking-[0.04em]">
                Direct Inquiry
              </span>
            </div>

            <h3 className="relative z-10 mt-4 font-display font-bold text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] text-[#133522]">
              Tell Us About Your Property
            </h3>
            <p className="relative z-10 mt-1.5 font-montserrat font-medium tracking-[0.02em] text-[13px] sm:text-[14px] leading-[1.5] text-[#173624]">
              Enter your name and email to continue directly to WhatsApp with our
              team.
            </p>

            <form
              className="relative z-10 mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const fields = new FormData(e.currentTarget);
                const name = String(fields.get("name") || "").trim();
                const phone = String(fields.get("phone") || "").trim();
                const email = String(fields.get("email") || "").trim();
                const messageText = String(fields.get("message") || "").trim();

                const lines = [`Hello OHRA, I am interested in ${selectedType}.`];
                if (messageText) lines.push(messageText);
                if (name) lines.push(`Name: ${name}`);
                if (phone) lines.push(`Phone: ${phone}`);
                if (email) lines.push(`Email: ${email}`);

                window.location.assign(whatsappEnquiry(lines.join("\n")));
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-semibold text-[#133522] mb-1.5"
                  >
                    Full Name <span aria-hidden="true" className="text-[#7A2E1A]">*</span>
                  </label>
                  <input
                    name="name"
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-[14px] border border-[#9A7420]/45 bg-[#FFF9E6]/92 px-3.5 py-2.5 text-[14px] text-[#133522] placeholder:text-[#6B6550] outline-none focus:border-[#133522] focus:bg-[#FFFDF5] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[12.5px] font-semibold text-[#133522] mb-1.5"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    name="phone"
                    id="contact-phone"
                    type="tel"
                    placeholder="+91 8590128185 (optional)"
                    className="w-full rounded-[14px] border border-[#9A7420]/45 bg-[#FFF9E6]/92 px-3.5 py-2.5 text-[14px] text-[#133522] placeholder:text-[#6B6550] outline-none focus:border-[#133522] focus:bg-[#FFFDF5] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12.5px] font-semibold text-[#133522] mb-1.5"
                  >
                    Email Address <span aria-hidden="true" className="text-[#7A2E1A]">*</span>
                  </label>
                  <input
                    name="email"
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-[14px] border border-[#9A7420]/45 bg-[#FFF9E6]/92 px-3.5 py-2.5 text-[14px] text-[#133522] placeholder:text-[#6B6550] outline-none focus:border-[#133522] focus:bg-[#FFFDF5] transition-colors"
                  />
                </div>

                {/* Custom Refined Service Interest Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <span
                    id="contact-type-label"
                    className="block text-[12.5px] font-semibold text-[#133522] mb-1.5"
                  >
                    Service Interest
                  </span>
                  <input type="hidden" name="type" value={selectedType} />
                  <button
                    type="button"
                    id="contact-type"
                    aria-labelledby="contact-type-label contact-type"
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    onClick={() => setDropdownOpen((open) => !open)}
                    className={`w-full rounded-[14px] border px-3.5 py-2.5 text-left text-[14px] flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      dropdownOpen
                        ? "border-[#133522] bg-[#FFFDF5] shadow-[0_6px_18px_rgba(19,53,34,0.1)]"
                        : "border-[#9A7420]/45 bg-[#FFF9E6]/92 hover:border-[#133522]/60 hover:bg-[#FFFDF5]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-[#1E5436] shrink-0" />
                      <span className="font-medium text-[#133522] truncate">
                        {selectedType}
                      </span>
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full bg-[#EDF7E7] text-[#133522] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      aria-labelledby="contact-type-label"
                      className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[230px] overflow-y-auto rounded-[18px] border border-[#DCE3DA] bg-white p-1.5 shadow-[0_18px_42px_rgba(19,53,34,0.18)] space-y-0.5"
                    >
                      {PROPERTY_TYPES.map((type) => {
                        const isSelected = selectedType === type;
                        return (
                          <li key={type} role="option" aria-selected={isSelected}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedType(type);
                                setDropdownOpen(false);
                              }}
                              className={`w-full rounded-[12px] px-3 py-2 text-left text-[13.5px] flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? "bg-[#E6F2EA] text-[#133522] font-semibold"
                                  : "text-[#3B423C] hover:bg-[#f5e6bb] hover:text-[#133522]"
                              }`}
                            >
                              <span>{type}</span>
                              {isSelected && (
                                <svg
                                  viewBox="0 0 24 24"
                                  className="w-4 h-4 text-[#133522] shrink-0"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="m5 12 5 5L20 7" />
                                </svg>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[12.5px] font-semibold text-[#133522] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  name="message"
                  id="contact-message"
                  rows={3}
                  placeholder="Share property location, size, or how we can help (optional)..."
                  className="w-full rounded-[14px] border border-[#9A7420]/45 bg-[#FFF9E6]/92 px-3.5 py-2.5 text-[14px] text-[#133522] placeholder:text-[#6B6550] outline-none focus:border-[#133522] focus:bg-[#FFFDF5] transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[12px] font-medium text-[#1D422C]">
                  Own with confidence. Partner with purpose.
                </span>

                <button
                  type="submit"
                  className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#FFF6D6]/90 ring-1 ring-[#133522]/20 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] pl-6 pr-2 py-2 text-[#133522] shadow-[0_12px_28px_rgba(110,78,18,0.28),inset_0_1px_0_rgba(255,253,240,0.9)] transition-all hover:brightness-[1.04] active:scale-[0.99] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.55)_0%,transparent_52%)]"
                  />
                  <span className="relative z-10 text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                    Continue to WhatsApp
                  </span>
                  <span className="relative z-10 w-9 h-9 rounded-full bg-[#133522] text-[#F6EBB5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                    <ChevronRightIcon />
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
