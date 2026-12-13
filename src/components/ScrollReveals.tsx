"use client";

import { useEffect } from "react";

const revealThreshold = 0.12;
const revealTargets =
  "h1, h2, h3, p, a[href], button, li, img[alt]:not([alt='']), [data-scroll-reveal]";

export default function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const sectionCounts = new Map<Element, number>();

        for (const { intersectionRatio, target } of entries) {
          if (intersectionRatio < revealThreshold || !(target instanceof HTMLElement)) continue;

          const section = target.closest("section, footer");
          if (!section) continue;

          const position = sectionCounts.get(section) ?? 0;
          sectionCounts.set(section, position + 1);
          target.style.setProperty("--scroll-reveal-delay", `${Math.min(position, 5) * 65}ms`);
          const effect = target.getAttribute("data-scroll-reveal")
            || (target instanceof HTMLImageElement ? "photo" : "rise");
          target.setAttribute("data-scroll-revealed", effect);
          observer.unobserve(target);
        }
      },
      { threshold: revealThreshold },
    );

    document.querySelectorAll("main > :is(section, footer)").forEach((section) => {
      section.querySelectorAll(revealTargets).forEach((element) => {
        if (!element.closest("[role='dialog'], .hero-ticker-track, [data-founder-ink]")) observer.observe(element);
      });
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
