"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function FounderInk({ children }: { children: ReactNode }) {
  const copyRef = useRef<HTMLDivElement>(null);
  const penRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const copy = copyRef.current;
    const pen = penRef.current;
    const motion = window.matchMedia("print, (prefers-reduced-motion: reduce)");
    if (!copy || !pen) return;

    // Measure the existing text so wrapping and spacing stay fixed as the ink appears.
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const runs: { node: Node; start: number; end: number }[] = [];
    let length = 0;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const size = node.textContent?.length ?? 0;
      if (size) runs.push({ node, start: length, end: length + size });
      length += size;
    }
    if (!length) return;

    const range = document.createRange();
    const charactersPerSecond = 50;
    let startedAt: number | null = null;
    let frame = 0;
    const write = (time: number) => {
      frame = 0;
      if (motion.matches) {
        copy.style.removeProperty("clip-path");
        pen.style.opacity = "0";
        return;
      }

      const box = copy.getBoundingClientRect();
      if (box.top >= window.innerHeight) {
        startedAt = null;
        copy.style.clipPath = "inset(0 100% 0 0)";
        pen.style.opacity = "0";
        return;
      }

      // Scroll triggers a pass. Only the clock advances the nib during it.
      const duration = length * 1000 / charactersPerSecond;
      if (box.bottom <= 0) startedAt = time - duration;
      startedAt ??= time;
      const elapsed = Math.max(0, time - startedAt);
      const progress = elapsed >= duration ? length : elapsed * charactersPerSecond / 1000;
      const index = Math.min(length - 1, Math.floor(progress));
      const runIndex = runs.findIndex((run) => index < run.end);
      const { node, start } = runs[runIndex];
      range.setStart(node, index - start);
      range.setEnd(node, index - start + 1);
      const glyph = range.getBoundingClientRect();
      const x = glyph.left - box.left + glyph.width * (progress - index);
      const y = glyph.top - box.top;
      const lineHeight = parseFloat(getComputedStyle(node.parentElement!).lineHeight);
      const top = y + (glyph.height - lineHeight) / 2;
      const bottom = top + lineHeight;
      copy.style.clipPath = progress === length
        ? "none"
        : `polygon(-8px -8px, 102% -8px, 102% ${top}px, ${x}px ${top}px, ${x}px ${bottom}px, -8px ${bottom}px)`;
      const baseline = y + glyph.height * 0.76 + Math.sin(progress * 3) * 1.6;
      const tilt = Math.min(38, (box.width - x + 12) * 0.55) + Math.sin(progress) * 2;
      pen.style.transform = `translate(${x}px, ${baseline}px) rotate(${tilt}deg)`;
      pen.style.opacity = "1";
      if (progress < length) frame = requestAnimationFrame(write);
    };

    const scheduleWrite = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };
    const resize = new ResizeObserver(scheduleWrite);
    resize.observe(copy);
    const visibility = new IntersectionObserver(scheduleWrite, { threshold: [0, 0.01] });
    visibility.observe(copy);
    window.addEventListener("resize", scheduleWrite);
    motion.addEventListener("change", scheduleWrite);
    write(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("resize", scheduleWrite);
      motion.removeEventListener("change", scheduleWrite);
      copy.style.removeProperty("clip-path");
      pen.style.opacity = "0";
    };
  }, []);

  return (
    <div className="relative z-10" data-founder-ink>
      <div ref={copyRef} className="print:[clip-path:none]!">{children}</div>
      <svg
        ref={penRef}
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="pointer-events-none absolute bottom-full left-0 w-16 origin-bottom-left overflow-visible opacity-0 drop-shadow-md sm:w-20 print:hidden"
      >
        <defs>
          <linearGradient id="pen-brass">
            <stop stopColor="#75420e" />
            <stop offset=".38" stopColor="#fff1b3" />
            <stop offset=".65" stopColor="#c59133" />
            <stop offset="1" stopColor="#754215" />
          </linearGradient>
          <linearGradient id="pen-lacquer">
            <stop stopColor="#071710" />
            <stop offset=".32" stopColor="#48705b" />
            <stop offset=".5" stopColor="#153326" />
            <stop offset="1" stopColor="#070f0c" />
          </linearGradient>
        </defs>
        <g transform="translate(0 100)">
          <path d="M0 0Q-2-11-8-19L-5-30H5L8-19Q2-11 0 0Z" fill="url(#pen-brass)" stroke="#57350e" />
          <path d="M0 0V-16M-5-20L0-25L5-20" fill="none" stroke="#55330e" />
          <circle cy="-16" r="1.7" fill="#14261c" />
          <path d="M-6-28Q-10-66-5-115Q0-126 5-115Q10-66 6-28Z" fill="url(#pen-lacquer)" />
          <path d="M-7-28v-5H7v5ZM-8-49v-5H8v5ZM-6-110v-4H6v4Z" fill="url(#pen-brass)" />
        </g>
      </svg>
    </div>
  );
}
