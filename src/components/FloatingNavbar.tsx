"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "./Icons";
import { NAV_LINKS } from "./navigation";

export default function FloatingNavbar() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y > 220);
      if (y <= 220) setMobileMenuOpen(false);

      // Highlight active section based on viewport midpoint
      const probe = Math.max(84, window.innerHeight * 0.35);
      let current = "";
      let closestTop = -Infinity;
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= probe && top > closestTop) {
          closestTop = top;
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", handleOutsidePress);
    return () => window.removeEventListener("pointerdown", handleOutsidePress);
  }, [mobileMenuOpen]);

  const scrollToTop = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] sm:w-[calc(100%-40px)] max-w-[1120px] transition-all duration-300 ease-out ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-4 pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <nav
        ref={navRef}
        aria-label="Floating navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && mobileMenuOpen) {
            setMobileMenuOpen(false);
            toggleRef.current?.focus();
          }
        }}
        className="flex items-center justify-between gap-2 lg:gap-4 rounded-full bg-white/92 backdrop-blur-md border border-[#DECAA2] px-2.5 sm:px-3.5 py-1.5 shadow-[0_14px_38px_rgba(20,30,15,0.12)]"
      >
        {/* Left: OHRA Logo + Quick Messengers (lg+) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={visible ? 0 : -1}
            className="inline-flex items-center justify-center rounded-full bg-[#133522] hover:bg-[#0D2719] px-3 sm:px-3.5 py-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Image
              src="/logos/PNG.png"
              alt="OHRA"
              width={737}
              height={270}
              className="w-[72px] sm:w-[82px] lg:w-[92px] h-auto object-contain select-none"
            />
          </button>

          <a
            href="https://wa.me/918590128185"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            tabIndex={visible ? 0 : -1}
            className="hidden lg:flex w-8 h-8 rounded-full bg-[#f4e5b9] hover:bg-[#E5ECE0] text-[#133522] items-center justify-center transition-colors shrink-0"
          >
            <WhatsAppIcon />
          </a>
          <a
            href="mailto:admin@ohraglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email OHRA"
            tabIndex={visible ? 0 : -1}
            className="hidden lg:flex w-8 h-8 rounded-full bg-[#f4e5b9] hover:bg-[#E5ECE0] text-[#133522] items-center justify-center transition-colors shrink-0"
          >
            <TelegramIcon />
          </a>
        </div>

        {/* Mobile Right: WhatsApp Icon + 3-Dot Menu (matches hero static header) */}
        <div className="flex items-center gap-1 md:hidden">
          <a
            href="https://wa.me/918590128185"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            tabIndex={visible ? 0 : -1}
            className="flex size-10 sm:size-11 shrink-0 items-center justify-center text-[#A67F2E] transition-transform hover:scale-105"
          >
            <WhatsAppIcon className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px]" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="floating-section-links"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            tabIndex={visible ? 0 : -1}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex size-10 sm:size-11 shrink-0 cursor-pointer items-center justify-center text-[#A67F2E] transition-transform hover:scale-105"
          >
            {mobileMenuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="w-[24px] h-[24px] sm:w-[25px] sm:h-[25px]"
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
                className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px]"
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

        <div
          id="floating-section-links"
          className={`${
            mobileMenuOpen ? "flex" : "hidden"
          } absolute inset-x-0 top-[calc(100%+0.5rem)] flex-col gap-1 rounded-[22px] border border-[#E8DEC8] bg-white p-2 shadow-[0_14px_38px_rgba(20,30,15,0.12)] md:static md:flex md:min-w-0 md:flex-row md:items-center md:gap-1 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-2 xl:gap-4`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "location" : undefined}
                tabIndex={visible ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-display text-[13px] md:text-[11.5px] lg:text-[12.5px] font-bold tracking-[0.04em] uppercase whitespace-nowrap rounded-[16px] md:rounded-full px-4 md:px-2.5 lg:px-3.5 py-3 md:py-1.5 transition-colors ${
                  isActive
                    ? "bg-[#F7EBD1] text-[#6B4E13] md:bg-[#E6F4DD] md:text-[#133522]"
                    : "text-[#8A6820] hover:bg-[#f6e6bb] hover:text-[#6B4E13] md:text-[#133522] md:hover:bg-transparent md:hover:text-[#1E5436]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right: Desktop Phone Pill */}
        <a
          href="tel:+918590128185"
          tabIndex={visible ? 0 : -1}
          aria-label="Call +91 8590128185"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#133522] hover:bg-[#0D2719] p-1.5 md:pr-3.5 lg:pr-4 text-white transition-colors shrink-0"
        >
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#133522] flex items-center justify-center shrink-0">
            <PhoneIcon />
          </span>
          <span className="font-display text-[11.5px] lg:text-[12.5px] font-bold tracking-[-0.01em] tabular-nums whitespace-nowrap">
            +91 8590128185
          </span>
        </a>
      </nav>
    </div>
  );
}
