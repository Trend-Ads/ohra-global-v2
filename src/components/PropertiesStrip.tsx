"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx + 1) % photos.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex]);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="our-properties"
      aria-labelledby="properties-title"
      className="overflow-hidden px-3 pt-8 pb-12 sm:px-5 sm:pt-12 lg:px-6"
    >
      <div className="mb-5 flex items-center justify-between gap-4 px-2 sm:px-3">
        <h2
          id="properties-title"
          className="font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#133522]"
        >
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
        <div
          className="property-photo-track flex w-max"
          data-paused={paused || selectedIndex !== null}
        >
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
              className={`flex shrink-0 gap-3 pr-3 ${
                duplicate ? "motion-reduce:hidden" : ""
              }`}
            >
              {photos.map(([src, description], idx) => (
                <li
                  key={src}
                  className="relative aspect-[4/3] w-[min(74vw,370px)] shrink-0 overflow-hidden rounded-[22px] bg-[#DCE7D8]"
                >
                  <button
                    type="button"
                    tabIndex={duplicate ? -1 : 0}
                    aria-label={`View ${description}`}
                    onClick={() => setSelectedIndex(idx)}
                    className="group relative block size-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133522]"
                  >
                    <Image
                      src={`/properties/gallery/${src}.webp`}
                      alt={duplicate ? "" : description}
                      fill
                      sizes="(max-width: 500px) 74vw, 370px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-white/90 text-[#133522] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="size-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M9 21H3v-6" />
                        <path d="M21 3l-7 7" />
                        <path d="M3 21l7-7" />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Property Lightbox Modal */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-caption"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="w-full max-w-[880px] rounded-[24px] sm:rounded-[28px] bg-white p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#DCE7D8]">
              <Image
                src={`/properties/gallery/${selectedPhoto[0]}.webp`}
                alt={selectedPhoto[1]}
                fill
                sizes="(max-width: 920px) 95vw, 860px"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo modal"
                className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-white/92 text-lg font-medium text-[#133522] shadow-md transition hover:bg-white"
              >
                ×
              </button>

              <button
                type="button"
                aria-label="Previous property photo"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + photos.length) % photos.length
                  )
                }
                className="absolute top-1/2 left-3 -translate-y-1/2 grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-xl text-[#133522] shadow-md transition hover:bg-white"
              >
                ‹
              </button>

              <button
                type="button"
                aria-label="Next property photo"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % photos.length)
                }
                className="absolute top-1/2 right-3 -translate-y-1/2 grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-xl text-[#133522] shadow-md transition hover:bg-white"
              >
                ›
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-3 pb-1 sm:px-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#1E5436]">
                  Our Properties · {selectedIndex + 1} / {photos.length}
                </span>
                <p
                  id="property-modal-caption"
                  className="mt-0.5 font-display text-[15px] sm:text-[17px] font-bold text-[#133522]"
                >
                  {selectedPhoto[1]}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {photos.map(([src, desc], idx) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show ${desc}`}
                    onClick={() => setSelectedIndex(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === selectedIndex
                        ? "w-6 bg-[#133522]"
                        : "w-2 bg-[#C8D3C5] hover:bg-[#8EA48F]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
