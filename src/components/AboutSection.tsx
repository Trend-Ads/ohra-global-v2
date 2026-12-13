"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronRightIcon } from "./Icons";

export default function AboutSection() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <section
      id="about"
      className="w-full px-3 sm:px-5 lg:px-6 pt-8 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-3 top-1 aspect-[11/6] w-20 -rotate-12 bg-[linear-gradient(135deg,#9E751E_0%,#C99E3C_48%,#E2BE66_82%,#A87F24_100%)] opacity-28 sm:left-[8%] sm:w-28"
          style={{
            maskImage: "url('/doodles/villa.svg')",
            WebkitMaskImage: "url('/doodles/villa.svg')",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <div
          className="absolute -right-6 top-[22%] aspect-[130/268] w-20 rotate-12 bg-[linear-gradient(135deg,#9E751E_0%,#C99E3C_48%,#E2BE66_82%,#A87F24_100%)] opacity-22 sm:right-1 sm:w-28"
          style={{
            maskImage: "url('/doodles/about-palm-canoe.svg')",
            WebkitMaskImage: "url('/doodles/about-palm-canoe.svg')",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <div
          className="absolute bottom-3 left-[16%] aspect-[11/6] w-20 -rotate-12 bg-[linear-gradient(135deg,#9E751E_0%,#C99E3C_48%,#E2BE66_82%,#A87F24_100%)] opacity-28 sm:bottom-5 sm:w-28"
          style={{
            maskImage: "url('/doodles/keys.svg')",
            WebkitMaskImage: "url('/doodles/keys.svg')",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
        <div
          className="absolute bottom-[8%] right-[24%] aspect-[11/6] w-16 rotate-12 bg-[linear-gradient(135deg,#9E751E_0%,#C99E3C_48%,#E2BE66_82%,#A87F24_100%)] opacity-22 sm:w-24"
          style={{
            maskImage: "url('/doodles/little-house.svg')",
            WebkitMaskImage: "url('/doodles/little-house.svg')",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      </div>
      <div className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* Left Photo Collage (1 tall left + 2 stacked right) */}
        <div data-scroll-reveal="photo" className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4 items-stretch">
          <div className="relative min-h-[260px] sm:min-h-[380px] lg:min-h-[450px] xl:min-h-[510px] rounded-[20px] sm:rounded-[26px] overflow-hidden bg-[#E5D3AB]">
            <Image
              src="/images/ohra-residential.webp"
              alt="Modern Kerala residence framed by tropical plants"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="relative flex-1 min-h-[124px] sm:min-h-[182px] rounded-[20px] sm:rounded-[26px] overflow-hidden bg-[#E5D3AB]">
              <Image
                src="/images/ohra-heritage-veranda.webp"
                alt="Poolside veranda with arched openings and lounge seating"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center"
              />
            </div>

            <div className="relative flex-1 min-h-[124px] sm:min-h-[182px] rounded-[20px] sm:rounded-[26px] overflow-hidden bg-[#E5D3AB]">
              <Image
                src="/images/ohra-courtyard.webp"
                alt="Tiled-roof Kerala courtyard home beside a pool"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Right Text & CTA Column */}
        <div data-scroll-reveal className="relative isolate lg:col-span-6 lg:pl-2 xl:pl-6 flex flex-col items-start">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-[#B88B2A]/55">
            <svg viewBox="0 0 360 360" preserveAspectRatio="none" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M119 16q8-7 16 0 8-7 16 0m59 8 3-7 3 7 7 3-7 3-3 7-3-7-7-3Zm81 6 17-9-8 18-3-8-6-1Zm-4 7-6 4m-6 3-5 2M182 67q7-13 18-11-4 10-18 11Zm0 0 15-8m-6 25 4 3m-18-3 3 4" />
              <path d="M235 102q9-6 18 0m-16 5q7-4 13 0M151 130l10-8 11 8m-18-2v8h15v-8m-9 8v-5h3v5M55 148l3-6 2 6 6 2-6 2-2 6-3-6-6-2ZM325 150q7-7 15-4-4 8-15 4Z" />
              <path d="M216 175a5 5 0 1 1 10 0 5 5 0 0 1-10 0Zm9 4 8 8 3-3m-6 0 3-3M85 200q6-6 12 0t12 0m-19 5q5-4 11 0m174 15 3-7 3 7 7 3-7 3-3 7-3-7-7-3ZM29 249q6-8 14-7-2 8-14 7Zm0 0 11-5" />
              <path d="M180 254l9-7 10 7m-16-2v8h13v-8m103 18 14-7-6 15-2-7-6-1Zm-4 8-5 4M89 282l3-6 3 6 6 2-6 3-3 6-3-6-6-3Zm133 21q7-6 13 0t13 0m-20 6q7-4 14 0M139 328q5-9 14-10-1 9-14 10Zm0 0 11-7m146 5 8 5 9-6" />
            </svg>
          </div>
          <span className="relative inline-flex items-center overflow-hidden rounded-full border border-[#F6EBB5]/80 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] px-5 py-2 text-[13px] sm:text-[13.5px] font-semibold text-[#133522] shadow-[0_8px_20px_rgba(166,127,46,0.22),inset_0_1px_0_rgba(255,252,235,0.85)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.55)_0%,transparent_52%)]"
            />
            <span className="relative z-10">About OHRA</span>
          </span>

          <div className="mt-5 sm:mt-6 flex w-full items-center justify-between gap-3">
          <h2 className="font-serif-editorial font-normal italic text-[clamp(30px,3.4vw,52px)] leading-[1.08] tracking-[-0.01em] text-[#133522]">
            Beautiful Places.
            <br />
            Thoughtfully
            <br />
            Managed.
          </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 150 210"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mr-[4%] h-[clamp(126px,13.8vw,196px)] w-auto shrink-0 drop-shadow-[0_1px_0_rgba(122,84,18,0.34)]"
            >
              <defs>
                <linearGradient
                  id="about-heritage-house-gold"
                  x1="12"
                  y1="20"
                  x2="138"
                  y2="195"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#B5821D" />
                  <stop offset=".32" stopColor="#E7C25D" />
                  <stop offset=".52" stopColor="#FBF0B2" />
                  <stop offset=".72" stopColor="#C7942A" />
                  <stop offset="1" stopColor="#EED074" />
                </linearGradient>
              </defs>
              <g stroke="url(#about-heritage-house-gold)" strokeWidth="1.95">
                <path d="M13 162q40-3 122 0M21 157v-41m106 41v-41M9 116l20-20 18-2 27-29 27 29 20 3 20 19q-61 5-132 0Z" />
                <path d="M16 114l17-15 18-2 23-25 24 25 19 3 17 14M53 99l21-15 22 15M63 99l11-9 12 9M10 120q62 5 130 0M74 65v-5" />
                <path d="M31 122v33m10-33v33m17-32v34m32-34v34m19-35v33m10-33v33M63 157v-22q11-15 22 0v22m-11-26v26M24 158h102l8 5H16Zm31 5-7 6h53l-7-6m-39 5-10 7h59l-12-7" />
                <path d="M50 153v-20m48 20v-20M33 132q3-6 6 0m72 0q3-6 6 0M22 154q-5-14-12-15 3 10 12 15m105 0q7-16 15-17-4 13-15 17M9 172q11-2 24 0m86 0q11-3 22 0M20 180h35m35 0h33M10 188q57-3 127 0" />
              </g>
              <g stroke="url(#about-heritage-house-gold)" strokeWidth="1.45">
                <path d="M55 52a20 20 0 0 1 39 0M74 24v-9m-14 13-5-7m32 7 5-7m-40 17-8-4m51 4 8-4" />
                <path d="M20 72q6-5 12 0 4-5 9-3m65-5q5-5 10 0 5-4 10-2M34 107l9-8m-1 13 12-11m43 0 11 11m-1-13 10 11M58 196h35" />
              </g>
            </svg>
          </div>

          <p className="mt-4 sm:mt-5 max-w-[540px] font-montserrat font-normal tracking-[0.02em] text-[14px] sm:text-[15.5px] leading-[1.58] text-[#404741]">
            <span className="text-[#1E5436]">
              OHRA is an integrated property and hospitality management company bringing together real estate expertise, personalised hospitality, technology and operational excellence.
            </span>{" "}
            From residential homes and commercial spaces to boutique retreats and holiday villas, we help property owners unlock the potential of their assets while creating exceptional experiences for the people who inhabit them.
          </p>

          <button
            type="button"
            onClick={() => setDetailsOpen(true)}
            className="mt-7 sm:mt-8 group relative inline-flex items-center gap-4 sm:gap-5 overflow-hidden rounded-full border border-[#F6EBB5]/80 bg-[linear-gradient(132deg,#C49A3A_0%,#E7C873_30%,#FBF0BD_56%,#D8B154_78%,#F3E098_100%)] pl-6 sm:pl-7 pr-1.5 sm:pr-2 py-1.5 sm:py-2 text-[#133522] shadow-[0_12px_28px_rgba(166,127,46,0.28),inset_0_1px_0_rgba(255,252,235,0.85)] transition-all hover:brightness-[1.04] active:scale-[0.99] cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(255,253,242,0.55)_0%,transparent_52%)]"
            />
            <span className="relative z-10 text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] whitespace-nowrap">
              More About OHRA
            </span>
            <span className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-[#133522] text-[#F6EBB5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
              <ChevronRightIcon />
            </span>
          </button>
        </div>
      </div>

      {/* Company Details Modal (opens on click) */}
      {detailsOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
          onClick={() => setDetailsOpen(false)}
        >
          <div
            className="relative w-full max-w-[540px] max-h-[calc(100dvh-2rem)] overflow-y-auto overflow-x-hidden rounded-[24px] bg-[#F4E6D2] border border-[#D8BE93] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Golden Doodles */}
            <Image
              src="/doodles/footer-gold-tree.png"
              alt=""
              width={640}
              height={486}
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-2 -right-6 w-44 sm:w-52 h-auto opacity-20"
            />
            <Image
              src="/doodles/footer-gold-backwaters.png"
              alt=""
              width={640}
              height={375}
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-1 right-2 w-40 sm:w-48 h-auto opacity-25"
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#8A6820]">
                  Creating Value. Cultivating Belonging.
                </span>
                <h3
                  id="about-modal-title"
                  className="mt-1 font-serif-editorial font-normal italic text-[24px] sm:text-[26px] leading-[1.15] text-[#133522]"
                >
                  Every Place Has a Story. Every Space Has Potential.
                </h3>
                <div
                  aria-hidden="true"
                  className="mt-3 h-px w-16 bg-[#C29E54]/75"
                />
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#E8D5B8] text-[#6B4E13] flex items-center justify-center hover:bg-[#DEC59E] cursor-pointer shrink-0 transition-colors"
              >
                ×
              </button>
            </div>

            <ul className="relative z-10 mt-4 space-y-3 font-montserrat font-normal tracking-[0.02em] text-[13.5px] leading-[1.55] text-[#353E36]">
              <li>
                <strong className="text-[#133522]">Our Philosophy</strong>{" "}
                We believe properties are more than physical assets. They are places of belonging, opportunities for growth and settings for unforgettable experiences.
              </li>
              <li>
                <strong className="text-[#133522]">Our Vision</strong>{" "}
                To build a trusted property and hospitality ecosystem where ownership becomes effortless, assets realise their potential and every experience becomes meaningful.
              </li>
              <li>
                <strong className="text-[#133522]">Our Mission</strong>{" "}
                To simplify property ownership through intelligent management, thoughtful hospitality, personalised services and operational excellence, creating lasting value for owners and memorable experiences for guests.
              </li>
              <li>
                <strong className="text-[#133522]">Intelligent by Design</strong>{" "}
                Technology brings greater visibility, efficiency and accountability to property ownership and hospitality operations.
              </li>
              <li>
                <strong className="text-[#133522]">More Than Management. A Meaningful Partnership.</strong>{" "}
                One partner across multiple property needs, with strategies designed around individual properties, clear responsibilities and honest reporting.
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
