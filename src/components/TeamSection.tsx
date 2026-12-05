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
      <h2 id="team-title" className="px-4 text-center font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#19251D]">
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
                <h3 className="mt-2 text-sm leading-tight font-bold text-[#19251D] sm:text-base">{name}</h3>
                <p className="mt-0.5 text-[11px] leading-tight text-[#4A574D] sm:text-xs">{title}</p>
              </li>
            );
          })}
        </ul>

        <div className="mx-4 flex items-center justify-between gap-4 sm:mx-8">
          <div className="h-0.5 flex-1 bg-[#D9DED5]" aria-hidden="true">
            <div
              className="h-full bg-[#486B55] motion-safe:transition-[width] motion-safe:duration-500"
              style={{ width: `${((active + 1) / team.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause automatic rotation" : "Play automatic rotation"} className="grid size-9 cursor-pointer place-items-center rounded-full border border-[#C7CFC4] text-sm text-[#24382B] hover:bg-[#E5ECE3]">
              <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
            </button>
            <button type="button" onClick={() => move(-1)} aria-label="Previous team member" className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#1D3527] text-lg text-white hover:bg-[#315541]">
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next team member" className="grid size-9 cursor-pointer place-items-center rounded-full bg-[#1D3527] text-lg text-white hover:bg-[#315541]">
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
