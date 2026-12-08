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
      className={`fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] sm:w-[calc(100%-40px)] max-w-[820px] transition-all duration-300 ease-out ${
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
        className="flex items-center justify-between gap-2 sm:gap-4 rounded-full bg-white/92 backdrop-blur-md border border-[#E2E6DE] px-2.5 sm:px-3 py-1.5 shadow-[0_14px_38px_rgba(20,30,15,0.12)]"
      >
        {/* Left: OHRA Logo (mobile) / Back to Top + Quick Messengers (tablet & desktop) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={visible ? 0 : -1}
            className="md:hidden inline-flex items-center justify-center rounded-full bg-[#133522] hover:bg-[#0D2719] px-3 py-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Image
              src="/logos/PNG.png"
              alt="OHRA"
              width={737}
              height={270}
              className="w-[72px] sm:w-[82px] h-auto object-contain select-none"
            />
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            tabIndex={visible ? 0 : -1}
            className="hidden md:flex w-9 h-9 rounded-full bg-[#D1ECC2] hover:bg-[#C2E5AF] text-[#133522] items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 3a9 9 0 1 0 8.05 13.03 5.9 5.9 0 0 1-8.14-8.14A9 9 0 0 0 12 3Z" />
              <circle cx="16.5" cy="14.2" r="2.7" />
            </svg>
          </button>

          <a
            href="https://wa.me/918590128185"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            tabIndex={visible ? 0 : -1}
            className="hidden md:flex w-8 h-8 rounded-full bg-[#F3F6F0] hover:bg-[#E5ECE0] text-[#133522] items-center justify-center transition-colors"
          >
            <WhatsAppIcon />
          </a>
          <a
            href="mailto:admin@ohraglobal.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email OHRA"
            tabIndex={visible ? 0 : -1}
            className="hidden md:flex w-8 h-8 rounded-full bg-[#F3F6F0] hover:bg-[#E5ECE0] text-[#133522] items-center justify-center transition-colors"
          >
            <TelegramIcon />
          </a>
        </div>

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
          className="order-last flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F3F6F0] text-[#133522] transition-colors hover:bg-[#E5ECE0] md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path
              d={
                mobileMenuOpen
                  ? "M6 6l12 12M18 6L6 18"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>

        <div
          id="floating-section-links"
          className={`${
            mobileMenuOpen ? "flex" : "hidden"
          } absolute inset-x-0 top-[calc(100%+0.5rem)] flex-col gap-1 rounded-[22px] border border-[#E2E6DE] bg-white p-2 shadow-[0_14px_38px_rgba(20,30,15,0.12)] md:static md:flex md:flex-row md:items-center md:gap-3 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-5`}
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
                className={`font-display text-[13px] md:text-[12.5px] font-bold tracking-[0.04em] uppercase whitespace-nowrap rounded-[16px] md:rounded-full px-4 md:px-3.5 py-3 md:py-1.5 transition-colors ${
                  isActive
                    ? "bg-[#E6F4DD] text-[#133522]"
                    : "text-[#133522] hover:text-[#1E5436] max-md:hover:bg-[#EDF7E7]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Right: Phone Pill */}
        <a
          href="tel:+918590128185"
          tabIndex={visible ? 0 : -1}
          aria-label="Call +91 8590128185"
          className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#133522] hover:bg-[#0D2719] p-1.5 md:ml-0 md:pr-4 text-white transition-colors shrink-0"
        >
          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white text-[#133522] flex items-center justify-center shrink-0">
            <PhoneIcon />
          </span>
          <span className="hidden md:inline font-display text-[12.5px] font-bold tracking-[-0.01em] tabular-nums whitespace-nowrap">
            +91 8590128185
          </span>
        </a>
      </nav>
    </div>
  );
}
