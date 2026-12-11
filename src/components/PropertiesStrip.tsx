"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface PropertyGalleryItem {
  id: string;
  name: string;
  subtitle: string;
  cover: string;
  photos: readonly { src: string; caption: string }[];
}

const PROPERTIES: readonly PropertyGalleryItem[] = [
  {
    id: "poolside-villa",
    name: "Poolside Paddy-View Villa",
    subtitle: "Covered private pool deck, sunlit living salon & green field views",
    cover: "poolside-hero",
    photos: [
      { src: "poolside-hero", caption: "Pool terrace bedroom overlooking green fields" },
      { src: "poolside-cover", caption: "Poolside suite opening onto the private pool deck" },
      { src: "property-0", caption: "Spacious living lounge with balcony seating" },
      { src: "property-1", caption: "Warm wooden salon facing the terrace" },
      { src: "property-2", caption: "Field-view bedroom with twin balcony chairs" },
      { src: "property-3", caption: "Modern kitchen overlooking lush paddy fields" },
      { src: "property-4", caption: "Master suite beside the covered pool terrace" },
    ],
  },
  {
    id: "hillside-residence",
    name: "Misty Hills Residence",
    subtitle: "Double-height hall, misty hill balcony & curated bedroom suites",
    cover: "residence-cover",
    photos: [
      { src: "residence-cover", caption: "Double-height living room with staircase" },
      { src: "property-8", caption: "Contemporary residence facade and gated entrance" },
      { src: "property-7", caption: "Dining space and fitted kitchen" },
      { src: "property-10", caption: "Cozy bedroom suite with warm timber flooring" },
      { src: "property-11", caption: "Upper sitting lounge with balcony doors" },
      { src: "property-12", caption: "Garden-facing bedroom with tall drapery" },
      { src: "property-13", caption: "Guest bedroom with patterned accent rug" },
      { src: "property-14", caption: "Tiled balcony overlooking misty hillside views" },
      { src: "property-16", caption: "Crafted wooden seating in the family lounge" },
      { src: "property-17", caption: "Terrace lounge opening out to mountain mist" },
      { src: "property-18", caption: "Sunlit corner bedroom with dual windows" },
      { src: "property-19", caption: "Spacious upper-floor bedroom retreat" },
    ],
  },
];

export default function PropertiesStrip() {
  const [activePropertyIndex, setActivePropertyIndex] = useState<number | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const activeProperty =
    activePropertyIndex !== null ? PROPERTIES[activePropertyIndex] : null;
  const activePhoto = activeProperty
    ? activeProperty.photos[activePhotoIndex] ?? activeProperty.photos[0]
    : null;

  useEffect(() => {
    if (!activeProperty) return;
    const total = activeProperty.photos.length;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePropertyIndex(null);
      } else if (event.key === "ArrowRight") {
        setActivePhotoIndex((idx) => (idx + 1) % total);
      } else if (event.key === "ArrowLeft") {
        setActivePhotoIndex((idx) => (idx - 1 + total) % total);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProperty]);

  const openProperty = (propertyIndex: number) => {
    setActivePropertyIndex(propertyIndex);
    setActivePhotoIndex(0);
  };

  return (
    <section
      id="our-properties"
      aria-labelledby="properties-title"
      className="px-3 pt-8 pb-12 sm:px-5 sm:pt-12 lg:px-6 lg:pb-16"
    >
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 px-1 sm:mb-8">
          <div>
            <span className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#766143]">
              Managed Portfolio
            </span>
            <h2
              id="properties-title"
              className="mt-1 font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#133522]"
            >
              Our Properties
            </h2>
          </div>
          <p className="text-[13px] font-medium text-[#4A574D] sm:text-sm">
            Select a property to explore all photos
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6">
          {PROPERTIES.map((property, propertyIdx) => (
            <button
              key={property.id}
              data-scroll-reveal="photo"
              type="button"
              onClick={() => openProperty(propertyIdx)}
              className="group relative aspect-[4/4.3] w-full cursor-pointer overflow-hidden rounded-[18px] border border-[#D8BE93] bg-[#DCE7D8] text-left shadow-[0_14px_36px_rgba(19,53,34,0.1)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133522] sm:aspect-[4/3] sm:rounded-[28px]"
            >
              <Image
                src={`/properties/gallery/${property.cover}.webp`}
                alt={property.name}
                fill
                sizes="(max-width: 768px) 48vw, 560px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(13,39,25,0.04) 36%, rgba(13,39,25,0.9) 100%)",
                }}
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 p-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:p-6">
                <div className="min-w-0">
                  <h3 className="font-display text-[13.5px] leading-tight font-bold text-white sm:text-[20px] lg:text-[23px]">
                    {property.name}
                  </h3>
                  <p className="mt-1 hidden line-clamp-1 text-[12.5px] text-white/85 sm:block sm:text-[13.5px]">
                    {property.subtitle}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#F6EBB5]/55 bg-[#133522]/85 px-2.5 py-0.5 text-[10.5px] font-semibold whitespace-nowrap text-[#F5ECA3] backdrop-blur-xs transition-colors group-hover:bg-[#133522] sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-[12px]">
                  <span>{property.photos.length} Photos</span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Property Photo Gallery Modal */}
      {activeProperty && activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
          onClick={() => setActivePropertyIndex(null)}
        >
          <div
            className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[920px] flex-col overflow-hidden rounded-[24px] border border-[#D8BE93] bg-[#F7ECD8] p-3.5 shadow-2xl sm:rounded-[28px] sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3 px-1">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8A6820]">
                  {activeProperty.name} · {activePhotoIndex + 1} /{" "}
                  {activeProperty.photos.length}
                </span>
                <h3
                  id="property-modal-title"
                  className="mt-0.5 font-display text-[17px] leading-tight font-bold text-[#133522] sm:text-[21px]"
                >
                  {activePhoto.caption}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePropertyIndex(null)}
                aria-label="Close property gallery modal"
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#E8D5B8] text-lg font-medium text-[#133522] transition hover:bg-[#DEC59E]"
              >
                ×
              </button>
            </div>

            <div className="relative h-[44vh] min-h-[220px] max-h-[460px] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#133522]/10 sm:rounded-[22px]">
              <Image
                src={`/properties/gallery/${activePhoto.src}.webp`}
                alt={activePhoto.caption}
                fill
                sizes="(max-width: 960px) 92vw, 880px"
                className="object-contain"
              />

              <button
                type="button"
                aria-label="Previous property photo"
                onClick={() =>
                  setActivePhotoIndex(
                    (activePhotoIndex - 1 + activeProperty.photos.length) %
                      activeProperty.photos.length
                  )
                }
                className="absolute top-1/2 left-2.5 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/92 text-xl text-[#133522] shadow-md transition hover:bg-white sm:left-3"
              >
                ‹
              </button>

              <button
                type="button"
                aria-label="Next property photo"
                onClick={() =>
                  setActivePhotoIndex(
                    (activePhotoIndex + 1) % activeProperty.photos.length
                  )
                }
                className="absolute top-1/2 right-2.5 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/92 text-xl text-[#133522] shadow-md transition hover:bg-white sm:right-3"
              >
                ›
              </button>
            </div>

            <div className="mt-3 overflow-y-auto pr-0.5">
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-7">
                {activeProperty.photos.map((item, idx) => {
                  const selected = idx === activePhotoIndex;
                  return (
                    <button
                      key={item.src}
                      type="button"
                      aria-label={`View photo ${idx + 1}: ${item.caption}`}
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-[10px] border-2 transition ${
                        selected
                          ? "border-[#133522] ring-2 ring-[#C49A3A]/70"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={`/properties/gallery/${item.src}.webp`}
                        alt={item.caption}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
