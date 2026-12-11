"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ChevronRightIcon,
  ContractIcon,
  PhoneIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./Icons";
import { NAV_LINKS } from "./navigation";

const tickerLabels = ["OHRA Global", "Property Care", "NRI Services", "Boutique Hospitality", "Commercial Management"];

export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <section className="w-full min-h-dvh md:h-dvh overflow-hidden p-3 sm:p-5 lg:p-6 flex flex-col gap-2.5 sm:gap-3.5 lg:gap-4">
      {/* Upper Hero Card + Overlapping 3D Island Wrapper */}
      <div className="relative flex-auto md:flex-1 md:min-h-0 flex flex-col [--mobile-villa-height:min(64vw,30svh,260px)]">
        {/* Main Hero Card (clipped background + content) */}
        <div className="relative flex-auto md:flex-1 md:min-h-0 flex flex-col justify-between rounded-[22px] sm:rounded-[28px] lg:rounded-[34px] overflow-hidden bg-[#133522] shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
          {/* Modern villa background */}
          <div className="hero-sketch absolute inset-0 pointer-events-none select-none">
            <Image
              src="/images/ohra-modern-hero-scene.webp"
              alt=""
              fill
              preload={true}
              sizes="100vw"
              className="object-cover object-center scale-[1.06] blur-[2px] brightness-[0.68] contrast-[1.04]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(95deg, rgba(13, 39, 25, 0.72) 0%, rgba(19, 53, 34, 0.42) 48%, rgba(19, 53, 34, 0.35) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(13, 39, 25, 0.35) 0%, rgba(13, 39, 25, 0.05) 35%, rgba(13, 39, 25, 0.42) 100%)",
              }}
            />
            <span aria-hidden="true" className="hero-plane" />
            <svg aria-hidden="true" className="hero-hills" viewBox="0 0 112 48" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 37q12-11 27-31l25 30m-35-16 8 2 5-6 6 4m6 3 12-14 28 28m-35-18 7 3 4-4M7 42q29-4 61-2m6 0 12 1" />
              <circle cx="82" cy="13" r="6" />
            </svg>
            <svg aria-hidden="true" className="hero-pin" viewBox="0 0 62 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M39 33C35 27 26 19 30 11c4-10 21-9 23 1 2 8-8 17-14 21Z" />
              <circle cx="41" cy="14" r="4" />
              <path strokeDasharray="3 4" d="M4 41c9-11 17 7 26-2l8-5" />
            </svg>
          </div>

          {/* Top Center Curved Cutout Notch (tablet & desktop) */}
          <div className="hidden md:flex justify-center absolute top-[-1px] left-1/2 -translate-x-1/2 z-20 w-[clamp(460px,49vw,740px)] h-[clamp(50px,6.6vh,68px)]">
            <div
              aria-hidden="true"
              className="w-full h-full bg-[#EACEB4] bg-[url('/images/paper-bg.jpg')] bg-[length:542px_454px] bg-top"
              style={{
                maskImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 510 62' preserveAspectRatio='none'%3E%3Cpath d='M 0 0 C 44 0, 52 62, 98 62 L 412 62 C 458 62, 466 0, 510 0 Z' fill='black'/%3E%3C/svg%3E\")",
                WebkitMaskImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 510 62' preserveAspectRatio='none'%3E%3Cpath d='M 0 0 C 44 0, 52 62, 98 62 L 412 62 C 458 62, 466 0, 510 0 Z' fill='black'/%3E%3C/svg%3E\")",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
              }}
            />
            <nav
              aria-label="Main navigation"
              className="absolute inset-0 flex items-center justify-center gap-3 lg:gap-5 xl:gap-6 pb-1"
            >
              {NAV_LINKS.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="font-display text-[clamp(10px,0.84vw,13px)] font-bold tracking-[0.04em] uppercase whitespace-nowrap text-[#133522] hover:text-[#1E5436] transition-colors"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Top Bar Controls */}
          <header className="relative z-20 pointer-events-none shrink-0 flex items-center justify-between px-4 sm:px-7 lg:px-10 pt-3.5 sm:pt-5 lg:pt-6">
            {/* Left OHRA Logo (mobile only) / Social Icons (tablet & desktop) */}
            <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
              <a
                href="#"
                aria-label="OHRA Global Ventures"
                className="md:hidden block w-[96px] sm:w-[114px] shrink-0"
              >
                <Image
                  src="/logos/PNG.png"
                  alt="OHRA"
                  width={737}
                  height={270}
                  className="w-full h-auto object-contain select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]"
                />
              </a>
              <a
                href="https://wa.me/918590128185"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us on WhatsApp"
                className="hidden md:flex w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white text-[#133522] items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.16)] hover:scale-105 transition-transform"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="mailto:admin@ohraglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email OHRA"
                className="hidden md:flex w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white text-[#133522] items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.16)] hover:scale-105 transition-transform"
              >
                <TelegramIcon />
              </a>
            </div>

            {/* Right: Mobile WhatsApp Icon + Hamburger / Desktop Phone Pill */}
            <div className="pointer-events-auto flex items-center gap-2">
              <a
                href="https://wa.me/918590128185"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us on WhatsApp"
                className="md:hidden w-11 h-11 text-[#C49A3A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] flex items-center justify-center hover:scale-105 transition-transform shrink-0"
              >
                <WhatsAppIcon className="w-[28px] h-[28px]" />
              </a>

              <a
                href="tel:+918590128185"
                className="hidden md:inline-flex items-center gap-3 rounded-full bg-white p-1.5 pr-5 shadow-[0_6px_18px_rgba(0,0,0,0.16)] hover:brightness-95 transition"
              >
                <span className="w-8 h-8 rounded-full bg-[#133522] text-white flex items-center justify-center shrink-0">
                  <PhoneIcon />
                </span>
                <span className="font-display text-[13px] lg:text-[14px] font-bold tracking-[-0.01em] text-[#133522] tabular-nums whitespace-nowrap">
                  +91 8590128185
                </span>
              </a>

              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-static-nav"
                aria-label={
                  mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
                }
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="md:hidden w-11 h-11 text-[#C49A3A] drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shrink-0"
              >
                {mobileMenuOpen ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[25px] h-[25px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12" />
                    <path d="M18 6 6 18" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[28px] h-[28px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="5.5" r="2.5" />
                    <circle cx="12" cy="12" r="2.5" />
                    <circle cx="12" cy="18.5" r="2.5" />
                  </svg>
                )}
              </button>
            </div>
          </header>

          {/* Mobile Hamburger Dropdown Menu (static hero navbar) */}
          {mobileMenuOpen && (
            <div
              className="md:hidden fixed inset-0 z-[28]"
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
          <nav
            id="mobile-static-nav"
            aria-label="Mobile navigation"
            aria-hidden={!mobileMenuOpen}
            className={`md:hidden absolute top-[62px] sm:top-[72px] inset-x-4 sm:inset-x-7 z-30 rounded-[22px] bg-white/95 backdrop-blur-md p-2 shadow-[0_20px_50px_rgba(12,24,12,0.28)] border border-[#E8DEC8] origin-top transition-all duration-200 ${
              mobileMenuOpen
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
            }`}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-[16px] px-4 py-3 font-display text-[13px] font-bold tracking-[0.04em] uppercase text-[#8A6820] hover:bg-[#f6e6bb] hover:text-[#6B4E13] active:bg-[#F5E9CE] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[#A67F2E]">
                    <ChevronRightIcon />
                  </span>
                </a>
              ))}
            </div>
          </nav>

          {/* Main Hero Content Area */}
          <div className="relative flex-auto md:flex-1 md:min-h-0 px-4 sm:px-8 lg:px-12 pb-[calc(var(--mobile-villa-height)+1rem)] md:pb-7 lg:pb-10 pt-2 sm:pt-4 flex flex-col md:flex-row md:items-start md:justify-between gap-3 md:gap-6">
            {/* Left Brand Logo + Subtitle + CTA */}
            <div
              data-scroll-reveal
              className="relative z-[26] my-auto flex flex-col items-center text-center md:items-start md:text-left max-w-full md:max-w-[54%] lg:max-w-[52%]"
            >
              <h1 className="sr-only">
                OHRA Global Ventures — Curating Places, Creating Stories
              </h1>

              <div className="w-[clamp(230px,min(76vw,26vh),340px)] md:w-[clamp(270px,min(44vw,60vh),560px)]">
                <Image
                  src="/logos/logo-hero.png"
                  alt="OHRA"
                  width={737}
                  height={209}
                  preload={true}
                  className="w-full h-auto object-contain select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
                />
              </div>

              <div
                aria-label="Service highlights"
                className="mt-3 md:mt-[clamp(14px,2.2vh,24px)] flex flex-wrap items-center justify-center md:justify-start gap-x-3.5 sm:gap-x-4 md:gap-x-5 gap-y-1.5 max-w-full md:max-w-[600px]"
              >
                {[
                  "Property Management",
                  "Hospitality",
                  "Real Estate",
                  "Experiences",
                ].map((label) => (
                  <a
                    key={label}
                    href="#services"
                    className="group/svc inline-flex items-center gap-1 pb-[2px] border-b border-[#D6B35F]/50 hover:border-[#F3EBA0] font-serif-editorial font-semibold text-[clamp(14.5px,min(3.8vw,2.1vh),17.5px)] md:text-[clamp(16px,min(1.38vw,2.25vh),21px)] leading-[1.22] tracking-[0.03em] text-[#E6CD82] hover:text-[#F5ECA3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.68)] transition-all duration-200 hover:-translate-y-[1px] whitespace-nowrap"
                  >
                    <span>{label}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-[10px] h-[10px] md:w-[11px] md:h-[11px] text-[#D6B35F] group-hover/svc:text-[#F5ECA3] group-hover/svc:translate-x-[1.5px] group-hover/svc:-translate-y-[1.5px] transition-transform shrink-0"
                    >
                      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
                    </svg>
                  </a>
                ))}
              </div>

              <div className="mt-5 md:mt-[clamp(14px,2.8vh,30px)]">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setModalOpen(true);
                  }}
                  className="group inline-flex items-center gap-3 sm:gap-4 rounded-full border border-[#F6EBB5]/60 bg-[linear-gradient(135deg,#C49A3A_0%,#DBB85E_46%,#EEDB8F_80%,#FBF5DF_100%)] hover:brightness-[1.04] active:scale-[0.99] transition-all pl-5 sm:pl-7 pr-1.5 sm:pr-2 py-1.5 sm:py-2 text-[#133522] shadow-[0_12px_30px_rgba(0,0,0,0.32),0_4px_18px_rgba(219,184,94,0.3)] cursor-pointer"
                >
                  <span className="text-[clamp(12.5px,min(3.2vw,1.9vh),15px)] md:text-[clamp(13.5px,min(1.05vw,1.9vh),16px)] font-semibold tracking-[-0.01em] whitespace-nowrap">
                    Get in Touch
                  </span>
                  <span className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-[#133522] text-[#F6EBB5] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shrink-0">
                    <ChevronRightIcon />
                  </span>
                </button>
              </div>
            </div>

            {/* Right Column: Floating Guarantee Card "01" (tablet & desktop only) */}
            <div className="hidden md:block relative z-10 self-start md:mt-[clamp(8px,2.2vh,32px)] md:w-[clamp(270px,31vw,440px)] rounded-[22px] lg:rounded-[26px] bg-white px-6 lg:px-7 pt-5 lg:pt-6 pb-7 lg:pb-10 shadow-[0_18px_45px_rgba(0,0,0,0.22)]">
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-[8px] sm:rounded-[10px] bg-[#133522] text-white flex items-center justify-center shadow-sm">
                  <ContractIcon />
                </div>
                <span className="font-display text-[12px] sm:text-[14px] font-medium text-[#9EA69E] tabular-nums">
                  01
                </span>
              </div>

              <p className="mt-2.5 sm:mt-4 text-[clamp(11px,min(2.6vw,1.65vh),13px)] md:text-[clamp(12.5px,min(1.1vw,1.95vh),17px)] leading-[1.36] font-medium text-[#2A2F2B]">
                <span className="text-[#1E5436] font-bold">
                  One Accountable Management Partner
                </span>{" "}
                Integrated property operations and transparent communication.
              </p>
            </div>
          </div>

        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[24] overflow-hidden rounded-[22px] sm:rounded-[28px] lg:rounded-[34px]">
          <svg className="hero-flower" aria-hidden="true" viewBox="0 0 83 145" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 144q17-35 28-69M8 133q3-24 20-30-2 17-20 30Zm1-2 15-23M18 105Q5 101 3 86q13 4 15 19ZM25 90Q18 47 10 29m3 10Q2 33 4 19q11 7 9 20Zm3 8q2-16 18-19-6 14-18 19Z" />
            {[0, 72, 144, 216, 288].map(angle => <path key={angle} transform={`rotate(${angle} 33 76)`} d="M33 76Q11 66 15 54q2-5 7-3 2-7 9-6 12 1 2 31Zm0-2q-2-17-8-22m7 20q-6-14-12-16" />)}
            <path d="M33 76q12-12 17-31m-4 5 7 2m-5-7 7 2" />
          </svg>
          <svg className="hero-leaves" aria-hidden="true" viewBox="0 0 95 105" stroke="currentColor" fill="none" strokeLinecap="round">
            <path d="M94 102Q72 64 41 28M74 72Q42 53 18 66q29 14 56 6Zm-4-2-44-3M61 52Q34 51 7 30q35-3 54 22Zm-3-2L17 34M47 35Q24 19 24 2q22 7 23 33Zm-3-5L28 8M67 59q-3-29 11-43 7 24-11 43Zm2-7 8-29M84 84q-1-25 10-39 4 25-10 39Z" />
          </svg>
        </div>

        {/* Floating adventure island */}
        <div className="absolute z-20 pointer-events-none inset-x-4 bottom-2 h-[var(--mobile-villa-height)] md:left-auto md:right-[1.2%] lg:right-[2%] md:bottom-[calc(-1*clamp(48px,8.6vh,98px))] md:h-[clamp(280px,62vh,680px)] md:max-w-[43vw] flex items-end justify-center md:justify-end">
          <Image
            src="/images/ohra-hero-adventure-island.webp"
            alt="Floating island with a modern villa and poolside resort above a rock climber and a mud-racing 4×4"
            width={1254}
            height={1254}
            preload={true}
            className="h-full w-auto object-contain select-none drop-shadow-[0_12px_16px_rgba(16,24,12,0.42)] md:drop-shadow-[0_22px_28px_rgba(16,24,12,0.42)]"
          />
        </div>
      </div>



      {/* Bottom Promo Banner Pill */}
      <div className="relative shrink-0 rounded-[20px] sm:rounded-full overflow-hidden min-h-[54px] sm:min-h-[68px] lg:min-h-[clamp(68px,9vh,94px)] px-4 sm:px-8 lg:px-12 py-2.5 sm:py-3.5 flex items-center shadow-[0_12px_32px_rgba(25,38,16,0.12)]">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/ohra-modern-hero-scene.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-bottom scale-110 blur-[9px] brightness-[0.62]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(19, 53, 34, 0.86) 0%, rgba(26, 71, 46, 0.78) 65%, rgba(19, 53, 34, 0.88) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 flex w-full min-w-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label={tickerPaused ? "Play ticker" : "Pause ticker"}
            onClick={() => setTickerPaused((paused) => !paused)}
            className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border border-[#D6B35F]/40 bg-[#133522]/45 text-[10px] text-[#F5ECA3] hover:bg-[#133522]/75 motion-reduce:hidden"
          >
            <span aria-hidden="true">{tickerPaused ? "▶" : "Ⅱ"}</span>
          </button>
          <div className="min-w-0 flex-1 overflow-hidden [container-type:inline-size] [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
            <div className="hero-ticker-track flex w-max" data-paused={tickerPaused}>
              {[false, true].map((duplicate) => (
                <ul
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                  className={`flex min-w-[100cqw] shrink-0 items-center justify-around gap-6 px-3 sm:gap-10 ${duplicate ? "motion-reduce:hidden" : ""}`}
                >
                  {tickerLabels.map((label) => (
                    <li
                      key={label}
                      className="flex shrink-0 items-center gap-6 whitespace-nowrap text-xs font-bold uppercase tracking-[0.13em] sm:gap-10 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFF9D9_0%,#E7C66C_55%,#B88928_100%)] shadow-[0_0_8px_rgba(243,235,160,0.65)]"
                      />
                      <span className="bg-[linear-gradient(125deg,#D4AC4A_0%,#F6EBB5_35%,#FFF8D6_52%,#D8B154_72%,#F3E199_100%)] bg-clip-text text-transparent drop-shadow-[0_1px_8px_rgba(243,235,160,0.28)]">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cost Calculation Modal (triggered only when CTA is clicked) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="calc-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-[440px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="calc-modal-title"
                  className="font-display text-[20px] font-bold text-[#133522]"
                >
                  Contact OHRA
                </h2>
                <p className="mt-1 text-[14px] text-[#5B635C]">
                  Kochi, Kerala, India · admin@ohraglobal.com
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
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
                    placeholder="e.g. 5000"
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
                  className="w-full rounded-full bg-[#133522] hover:bg-[#0D2719] py-3 text-[14.5px] font-medium text-white transition-colors cursor-pointer"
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
