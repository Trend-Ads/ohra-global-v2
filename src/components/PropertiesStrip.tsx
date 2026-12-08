"use client";

import Image from "next/image";
import { useState } from "react";

const photos = [
  ["poolside-hero", "Pool terrace overlooking green fields"],
  ["residence-cover", "Living room with a staircase and patterned rug"],
  ["property-2", "Bedroom overlooking green fields"],
  ["property-8", "Contemporary residence and its front gate"],
  ["poolside-cover", "Poolside bedroom with blue cushions"],
  ["property-11", "Sitting room with balcony doors"],
] as const;

export default function PropertiesStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="our-properties" aria-labelledby="properties-title" className="overflow-hidden px-3 pt-8 pb-12 sm:px-5 sm:pt-12 lg:px-6">
      <div className="mb-5 flex items-center justify-between gap-4 px-2 sm:px-3">
        <h2 id="properties-title" className="font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#133522]">
          Our Properties
        </h2>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="min-h-11 shrink-0 cursor-pointer rounded-full bg-[#D1ECC2] px-4 text-sm font-bold text-[#133522] hover:bg-[#C2E5AF] motion-reduce:hidden"
        >
          {paused ? "Resume photos" : "Pause photos"}
        </button>
      </div>

      <div className="overflow-hidden rounded-[22px] motion-reduce:overflow-x-auto">
        <div className="property-photo-track flex w-max" data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined} className={`flex shrink-0 gap-3 pr-3 ${duplicate ? "motion-reduce:hidden" : ""}`}>
              {photos.map(([src, description]) => (
                <li key={src} className="relative aspect-[4/3] w-[min(74vw,370px)] shrink-0 overflow-hidden rounded-[22px] bg-[#DCE7D8]">
                  <Image
                    src={`/properties/gallery/${src}.webp`}
                    alt={duplicate ? "" : description}
                    fill
                    sizes="(max-width: 500px) 74vw, 370px"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
