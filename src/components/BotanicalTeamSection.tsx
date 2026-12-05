"use client";

import Image from "next/image";
import { useState } from "react";

const PILL_LEFT = ["Property", "Hospitality"];
const PILL_RIGHT = ["Real Estate", "Experiences"];

const CLIENT_GROUPS = [
  {
    name: "Residential Homeowners",
    role: "NRI Property Owners",
    avatar: "/images/team-1.jpg",
  },
  {
    name: "Holiday Home Owners",
    role: "Boutique Hospitality Owners",
    avatar: "/images/team-2.jpg",
  },
  {
    name: "Commercial Property Owners",
    role: "Real Estate Investors & Developers",
    avatar: "/images/team-3.jpg",
  },
];

function BrandCrescentMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-9 h-9 text-[#0C3320]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4a16 16 0 1 0 14.32 23.16 10.5 10.5 0 0 1-14.48-14.48A16 16 0 0 0 20 4Z" />
      <circle cx="28" cy="24" r="5" />
    </svg>
  );
}

export default function BotanicalTeamSection() {
  const [modalMode, setModalMode] = useState<"team" | "work" | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <section className="relative w-full bg-white py-14 sm:py-20 lg:py-24 overflow-x-clip">
      <div className="relative w-full pl-4 sm:pl-8 lg:pl-[17%] pr-4 sm:pr-8 lg:pr-[6%]">
        {/* Editorial 2-Line Headline */}
        <h2 data-scroll-reveal className="font-display font-normal text-[clamp(28px,3.8vw,56px)] leading-[1.16] tracking-[-0.025em] text-[#141915]">
          Different Properties.
          <br />
          <span className="inline-block rounded-full bg-[#D1ECC2] px-4 sm:px-6 py-0.5 mr-2 sm:mr-3">
            Shared
          </span>
          Possibilities.
        </h2>

        {/* Centerpiece Row */}
        <div data-scroll-reveal="photo" className="relative mt-20 sm:mt-24 lg:mt-28">
          {/* Warm Taupe Rounded Pill */}
          <div className="relative rounded-[32px] sm:rounded-full bg-[#C3BBB0] h-[155px] sm:h-[205px] lg:h-[240px] flex items-center justify-between px-6 sm:px-10 lg:px-12">
            {/* Left Pill Tags */}
            <div className="hidden md:flex items-center gap-2.5 relative z-20">
              {PILL_LEFT.map((tag) => (
                <span
                  key={tag}
                  data-scroll-reveal
                  className="rounded-full border border-white/75 bg-white/10 px-4 lg:px-5 py-1.5 text-[12px] lg:text-[13.5px] text-white font-normal"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Right Pill Tags */}
            <div className="hidden md:flex items-center gap-2.5 relative z-20">
              {PILL_RIGHT.map((tag) => (
                <span
                  key={tag}
                  data-scroll-reveal
                  className="rounded-full border border-white/75 bg-white/10 px-4 lg:px-5 py-1.5 text-[12px] lg:text-[13.5px] text-white font-normal"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Overlapping Botanical Moss & Orchid Tray */}
            <div className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-[-10px] sm:bottom-[-12px] z-10 w-[265px] sm:w-[355px] lg:w-[425px] xl:w-[465px]">
              <Image
                src="/images/botanical-tray.png"
                alt="Sculpted green moss, driftwood, and white orchids arranged on a slate tray"
                width={950}
                height={733}
                className="w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(30,25,18,0.16)]"
              />
            </div>
          </div>

          {/* Mobile Tag Row */}
          <div className="md:hidden mt-6 flex flex-wrap items-center justify-center gap-2">
            {[...PILL_LEFT, ...PILL_RIGHT].map((tag) => (
              <span
                key={tag}
                data-scroll-reveal
                className="rounded-full border border-[#C3BBB0] px-4 py-1 text-[12px] text-[#5B554D]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom-Right Action Row */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-7">
          {/* Mobile/Tablet Team Trigger */}
          <button
            type="button"
            onClick={() => setModalMode("team")}
            className="lg:hidden inline-flex items-center gap-3 rounded-full bg-[#D1ECC2] px-4 py-2 text-[13px] font-medium text-[#153521] cursor-pointer"
          >
            <span className="flex -space-x-2">
              {CLIENT_GROUPS.map((m) => (
                <span
                  key={m.name}
                  data-scroll-reveal
                  className="relative w-7 h-7 rounded-full overflow-hidden border border-[#D1ECC2]"
                >
                  <Image
                    src={m.avatar}
                    alt=""
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
            <span>Our Clients</span>
          </button>

          <div className="flex items-center gap-5 sm:gap-7 ml-auto">
            <a
              href="#services"
              className="text-[13.5px] sm:text-[14px] font-medium text-[#141915] hover:text-[#156C2E] transition-colors"
            >
              Explore more
            </a>

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setModalMode("work");
              }}
              className="rounded-full bg-[#0C3320] hover:bg-[#13472D] text-white px-6 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Work with Us
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Left Edge Floating "Our Clients" Mint Tab */}
      <button
        type="button"
        onClick={() => setModalMode("team")}
        className="hidden lg:flex flex-col items-center gap-3 absolute left-0 top-[59%] -translate-y-1/2 z-20 rounded-r-[32px] bg-[#D1ECC2] hover:bg-[#C6E6B5] transition-colors pl-4 pr-5 py-6 shadow-[0_10px_28px_rgba(20,50,20,0.08)] cursor-pointer"
      >
        <div className="flex -space-x-2.5">
          {CLIENT_GROUPS.map((member) => (
            <span
              key={member.name}
              className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-[#D1ECC2] bg-[#9BBF8A]"
            >
              <Image
                src={member.avatar}
                alt=""
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
          ))}
        </div>

        <span className="text-[13px] font-medium text-[#153521] whitespace-nowrap">
          Our Clients
        </span>

        <BrandCrescentMark />
      </button>

      {/* Team or Partnership Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-[460px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#269E3E]">
                  {modalMode === "team" ? "Our Clients" : "Partnership & Booking"}
                </span>
                <h3 className="mt-1 font-display text-[20px] font-bold text-[#1D241E]">
                  {modalMode === "team"
                    ? "Different Properties. Shared Possibilities."
                    : "Work With Us"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#F2F4F1] text-[#3B423C] flex items-center justify-center hover:bg-[#E5E9E3] cursor-pointer"
              >
                ×
              </button>
            </div>

            {modalMode === "team" ? (
              <div className="mt-5 space-y-3.5">
                {CLIENT_GROUPS.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3.5 rounded-2xl bg-[#F6F6F2] p-3"
                  >
                    <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
                      <Image
                        src={member.avatar}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[14.5px] font-bold text-[#1D241E]">
                        {member.name}
                      </p>
                      <p className="text-[13px] text-[#5B635C]">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : sent ? (
              <div className="mt-5 rounded-2xl bg-[#EEF8F0] p-4 text-[14px] text-[#156C2E] font-medium">
                Call +91 8590128185 or email admin@ohraglobal.com to discuss your property.
              </div>
            ) : (
              <form
                className="mt-5 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Name or Organisation
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name or organisation"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#0C3320]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 8590128185"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#0C3320]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0C3320] hover:bg-[#13472D] py-3 text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
