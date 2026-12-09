"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

const team = [
  { name: "Devika", portrait: "devika", title: "The Captain" },
  { name: "Vyshak", portrait: "vyshak", title: "The Co-Pilot" },
  { name: "Jayakrishnan", portrait: "jayakrishnan", title: "The Deal Whisperer" },
  { name: "Badhushaa", portrait: "badhushaa", title: "The Handshake Guy" },
  { name: "Harikrishna", portrait: "harikrishna", title: "The Welcome Committee" },
  { name: "Albin", portrait: "albin", title: "The Detour Diplomat" },
  { name: "Bhavya", portrait: "bhavya", title: "The Pixel Perfectionist" },
];

const advanceInterval = 3400;

export default function TeamSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPlaying(!query.matches);
    syncPreference();
    query.addEventListener("change", syncPreference);
    return () => query.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % team.length);
    }, advanceInterval);
    return () => window.clearTimeout(timer);
  }, [active, playing, hovered, focused]);

  const move = (step: number) => {
    setActive((current) => (current + step + team.length) % team.length);
  };

  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden border-t border-[#E4E5DC] bg-[#F6F6F2] py-12 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-10 mx-auto flex max-w-[610px] justify-between px-3 text-[#766143] sm:top-11 sm:px-7">
        <svg className="w-[clamp(49px,11vw,98px)] -rotate-8" viewBox="0 0 100 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 25q14 5 23-4L44 9q6-6 13 0l15 14q9 8 22 3-5 17-26 24-23 7-46-3Q11 41 7 25Z" />
          <path d="M12 29q16 12 36 10 29-2 41-9M24 43q23 11 51 1M36 25l10-9m13 2 9 9M75 46q4 7 5 15m-9-13q1 6 3 10" />
          <circle cx="80" cy="60" r="2" />
        </svg>
        <svg className="w-[clamp(41px,9vw,78px)] rotate-12" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="40" cy="40" r="25" />
          <circle cx="40" cy="40" r="20.5" />
          <circle cx="40" cy="40" r="5" />
          {[0, 45, 90, 135].map((angle) => (
            <path key={angle} transform={`rotate(${angle} 40 40)`} d="M40 6v9m0 5v15m0 10v15m0 5v9M38.5 7h3m-3 66h3" />
          ))}
        </svg>
      </div>
      <svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute left-[14%] top-3 w-7 -rotate-12 text-[#766143] sm:w-11">
        <circle cx="30" cy="10" r="5" />
        <path d="M30 15v36M20 25h20M9 37q4 14 21 16 17-2 21-16M9 45v-8l8 3m26 0 8-3v8" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-[14%] top-3 w-7 rotate-12 text-[#766143] sm:w-11">
        <circle cx="30" cy="30" r="22" />
        <path d="m37 17-3 17-11 9 3-17Zm-11 9 8 8M30 11v4m19 15h-4M30 49v-4M11 30h4" />
      </svg>
      <h2 id="team-title" className="px-4 text-center font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#133522]">
        Meet the team
      </h2>

      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="OHRA team"
        className="mx-auto mt-6 max-w-[1120px] sm:mt-9"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <ul className="relative h-[calc(var(--card-width)*1.28+3.25rem)] overflow-hidden [--card-width:clamp(132px,44vw,200px)] [--card-gap:10px] sm:[--card-width:clamp(160px,24vw,200px)] sm:[--card-gap:14px] lg:[--card-width:193px]">
          {team.map(({ name, portrait, title }, index) => {
            const distance = (index - active + team.length + 3) % team.length - 3;
            const current = distance === 0;
            return (
              <li
                key={name}
                aria-hidden={!current}
                style={{ "--offset": distance } as CSSProperties}
                className={`absolute top-0 left-1/2 w-[var(--card-width)] -translate-x-1/2 [transform:translateX(calc(var(--offset)*(var(--card-width)+var(--card-gap))))] text-center ${
                  current
                    ? "z-10 opacity-100"
                    : Math.abs(distance) === 3
                      ? "pointer-events-none opacity-0"
                      : "translate-y-5 scale-[0.94] opacity-55 sm:translate-y-7"
                } ${Math.abs(distance) < 3 ? "motion-safe:transition-[transform,translate,scale,opacity] motion-safe:duration-500 motion-safe:ease-out" : ""}`}
              >
                <div className={`relative aspect-[4/5] overflow-hidden rounded-[24px] border border-black/5 sm:rounded-[32px] ${
                  current ? "bg-[radial-gradient(ellipse_at_top,#EDF0E8,#A8B4A8)]" : "bg-[#D9DDD6]"
                }`}>
                  <Image
                    src={`/members/team/${portrait}-studio.png`}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 200px, 44vw"
                    className={`object-contain object-bottom ${current ? "" : "grayscale"}`}
                  />
                </div>
                <h3 className="mt-2 text-sm leading-tight font-bold text-[#133522] sm:text-base">{name}</h3>
                <p className="mt-0.5 text-[11px] leading-tight text-[#4A574D] sm:text-xs">{title}</p>
              </li>
            );
          })}
        </ul>

        <div className="mx-4 flex items-center justify-between gap-4 sm:mx-8">
          <div className="h-0.5 flex-1 bg-[#D9DED5]" aria-hidden="true">
            <div
              className="h-full bg-[#1E5436] motion-safe:transition-[width] motion-safe:duration-500"
              style={{ width: `${((active + 1) / team.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause automatic rotation" : "Play automatic rotation"} className="grid size-9 cursor-pointer place-items-center rounded-full border border-[#C7CFC4] text-sm text-[#133522] hover:bg-[#E5ECE3]">
              <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
            </button>
            <button type="button" onClick={() => move(-1)} aria-label="Previous team member" className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#133522] text-lg text-white hover:bg-[#1E5436]">
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next team member" className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#133522] text-lg text-white hover:bg-[#1E5436]">
              <span aria-hidden="true">›</span>
            </button>
          </div>
          <span className="sr-only" aria-live={playing && !focused ? "off" : "polite"}>
            {team[active].name}, {active + 1} of {team.length}
          </span>
        </div>
      </div>
    </section>
  );
}
