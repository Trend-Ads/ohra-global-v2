"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRightIcon } from "./Icons";

interface ServiceItem {
  doodle: string;
  included: string[];
  title: string;
  highlight: string;
  rest: string;
  details: string;
}

const SERVICES: Record<string, ServiceItem> = {
  residential: {
    doodle: "M4 14 20 3l17 11M8 12v9h25v-9m-18 9v-7h8v7m17 0q1-8 8-10-1 6-8 7",
    title: "Residential Property Management",
    highlight: "Your Property.",
    rest: "Our Responsibility.",
    details:
      "Professional management solutions designed to protect residential properties, simplify ownership and support sustainable rental income.",
    included: [
      "Property listing and marketing",
      "Tenant sourcing and coordination",
      "Rental administration and collection",
      "Periodic property inspections",
      "Maintenance coordination",
      "Property readiness management",
      "Owner communication and reporting",
    ],
  },
  nri: {
    doodle: "M2 12 12 4l10 8M5 10v10h14V10m-9 10v-6h4v6M2 21h20M23 15l2 1m3 0 2-1m2-2 1-2M49 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-4 0c0 4-2 8-4 8s-4-4-4-8 2-8 4-8 4 4 4 8ZM33 10h16m-14-4q6 3 12 0m-12 8q6-3 12 0",
    title: "NRI Property Care",
    highlight: "Miles Away.",
    rest: "Never Out of Reach.",
    details:
      "Distance should never come between you and the peace of mind of knowing your property is being cared for. OHRA provides reliable local management for property owners living overseas or away from home.",
    included: [
      "Regular property inspections",
      "Photographic and video updates",
      "Maintenance and repair coordination",
      "Tenant and rental management",
      "Vacant property care",
      "Property preparation before owner arrival",
      "Dedicated local point of contact",
    ],
  },
  hospitality: {
    doodle: "M2 21h47M24 21l5-5-1-3 7-6 1-3 7-2 6 3M39 5l3 3-2 4 5 3-2 5M33 15l4 2m7-7 4 2M19 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm-2 4 2 5m-2-5 6-1 4-4m-10 5-5 3-2-2m9 4 5-1 4-3m-9 4-3 4h-4M27 6q-4 4-3 9t-4 6M5 6l2-2m0 6 3-1",
    title: "Boutique Hospitality Management",
    highlight: "Extraordinary Places.",
    rest: "Exceptional Hospitality.",
    details:
      "We help independent hospitality properties realise their potential through professional management, strategic positioning and thoughtfully designed guest experiences.",
    included: [
      "Hospitality property management",
      "Brand positioning and marketing",
      "Booking and distribution management",
      "Guest communication and assistance",
      "Housekeeping coordination",
      "Pricing and revenue optimisation",
      "Hospitality quality management",
    ],
  },
  commercial: {
    doodle: "M3 21h46M8 21V8l13-4v17m0-11 17 2v9M12 10l5-1m-5 5 5-1m9 1h7m-7 4h7",
    title: "Commercial Property Management",
    highlight: "Well-Managed Spaces.",
    rest: "Better Business.",
    details:
      "We support commercial property owners with structured management services that help maintain operational efficiency, asset quality and tenant relationships.",
    included: [
      "Commercial leasing coordination",
      "Tenant relationship management",
      "Rental administration",
      "Facility maintenance coordination",
      "Vendor management",
      "Property inspections",
      "Operational and financial reporting",
    ],
  },
  potential: {
    doodle: "M4 21h45m-34-1q3-7 12-13m-8 8Q9 16 8 8q8 0 11 7Zm5-5q-1-8 10-8-1 7-10 8Zm1 9q7-7 15-5-4 6-15 5Zm13-9 6-6m-4 0h4v4",
    title: "Unlocking Potential",
    highlight: "See Beyond What a Property Is.",
    rest: "Imagine What It Could Become.",
    details:
      "Every property has untapped potential. Through strategic assessment, thoughtful improvements, professional positioning and the right management approach, OHRA helps owners explore new possibilities for their assets.",
    included: [
      "Property potential assessment",
      "Rental and hospitality feasibility",
      "Styling and experience enhancement",
      "Property readiness coordination",
      "Market positioning",
      "Asset monetisation strategies",
    ],
  },
};

function ServiceCard({
  item,
  onSelect,
  className = "",
}: {
  item: ServiceItem;
  onSelect: (item: ServiceItem) => void;
  className?: string;
}) {
  return (
    <button
      data-scroll-reveal
      type="button"
      onClick={() => onSelect(item)}
      className={`group text-left rounded-[18px] sm:rounded-[26px] bg-linear-to-br from-[#f4dea2] to-[#e7c575] p-3.5 sm:p-6 flex flex-col justify-between shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-transform cursor-pointer ${className}`}
    >
      <h3 className="font-display font-bold text-[15px] sm:text-[21px] leading-[1.15] tracking-[-0.015em] text-[#133522]">
        {item.title}
      </h3>

      <div className="mt-4 sm:mt-8 flex items-end justify-between gap-2 sm:gap-3">
        <div className="min-w-0">
          <p className="text-[11px] sm:text-[13.5px] leading-[1.32] sm:leading-[1.36] text-[#353C36]">
            <span className="text-[#1E5436] font-medium">{item.highlight}</span>{" "}
            {item.rest}
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 52 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none mt-1.5 sm:mt-2 h-auto w-14 text-[#536744] sm:w-24"
          >
            <path d={item.doodle} />
          </svg>
        </div>

        <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#133522] group-hover:bg-[#0D2719] text-white flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
          <ArrowUpRightIcon />
        </span>
      </div>
    </button>
  );
}

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  return (
    <section
      id="services"
      className="w-full px-3 sm:px-5 lg:px-6 pb-12 sm:pb-16 lg:pb-24"
    >
      <div className="relative rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] overflow-hidden bg-[#133522] p-3.5 sm:p-8 lg:p-10 xl:p-12 shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        {/* Blurred forest house background */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/images/ohra-backwaters.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center scale-[1.06] blur-[6px] brightness-[0.62] contrast-[1.04]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(13, 39, 25, 0.56) 0%, rgba(19, 53, 34, 0.42) 50%, rgba(13, 39, 25, 0.58) 100%)",
            }}
          />
        </div>

        {/* Top Header Row */}
        <div data-scroll-reveal className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between gap-3 md:gap-4 mb-6 sm:mb-8 lg:mb-10">
          <span className="hidden md:inline-flex items-center justify-center rounded-full bg-white/14 backdrop-blur-md border border-white/20 px-6 py-2.5 text-[12.5px] sm:text-[13.5px] font-medium text-white/95">
            One Ecosystem.
          </span>

          <h2 className="font-display font-bold text-[clamp(26px,3vw,42px)] leading-tight tracking-[-0.02em] text-white text-center">
            Our Services
          </h2>

          <span className="hidden md:inline-flex items-center justify-center rounded-full bg-white/14 backdrop-blur-md border border-white/20 px-6 py-2.5 text-[12.5px] sm:text-[13.5px] font-medium text-white/95">
            Multiple Possibilities.
          </span>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-[1fr_1.04fr_0.74fr_1fr] gap-2.5 sm:gap-4 lg:auto-rows-[minmax(195px,1fr)]">
          {/* Residential property management */}
          <ServiceCard item={SERVICES.residential} onSelect={setSelectedService} />

          {/* Row 1 Center (spans 2 middle tracks): Heritage Veranda Photo */}
          <div data-scroll-reveal="photo" className="hidden md:block md:col-span-2 lg:col-span-2 relative min-h-[200px] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/55 shadow-[0_12px_32px_rgba(0,0,0,0.2)]">
            <Image
              src="/images/ohra-heritage-veranda.webp"
              alt="Heritage-style veranda opening onto a tropical courtyard pool"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>

          {/* NRI property care */}
          <ServiceCard
            item={SERVICES.nri}
            onSelect={setSelectedService}
          />

          {/* Boutique hospitality management */}
          <ServiceCard item={SERVICES.hospitality} onSelect={setSelectedService} />

          {/* Commercial property management */}
          <ServiceCard item={SERVICES.commercial} onSelect={setSelectedService} />

          {/* Row 2 Center-Right: Commercial Property Photo */}
          <div data-scroll-reveal="photo" className="hidden md:block relative min-h-[200px] rounded-[22px] sm:rounded-[26px] overflow-hidden border border-white/55 shadow-[0_12px_32px_rgba(0,0,0,0.2)]">
            <Image
              src="/images/ohra-commercial.webp"
              alt="Glass-fronted commercial property with a landscaped entrance"
              fill
              sizes="(max-width: 1024px) 50vw, 20vw"
              className="object-cover object-top"
            />
          </div>

          {/* Unlocking potential */}
          <ServiceCard
            item={SERVICES.potential}
            onSelect={setSelectedService}
            className="col-span-2 md:col-span-1"
          />
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="w-full max-w-[460px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E5436]">
                  Service Overview
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-1 font-display text-[20px] font-bold text-[#133522]"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-full bg-[#f2e1b3] text-[#3B423C] flex items-center justify-center hover:bg-[#E5D3AB] cursor-pointer"
              >
                ×
              </button>
            </div>

            <p className="mt-3.5 text-[14.5px] leading-[1.5] text-[#404741]">
              {selectedService.details}
            </p>

            <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.45] text-[#404741]">
              {selectedService.included.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[#1E5436] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex justify-end">
              <a
                href="tel:+918590128185"
                className="inline-flex items-center justify-center rounded-full bg-[#133522] hover:bg-[#0D2719] px-6 py-2.5 text-[14px] font-medium text-white transition-colors"
              >
                Call +91 8590128185
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
