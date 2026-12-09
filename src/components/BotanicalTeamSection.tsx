"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PILL_LEFT = ["Property", "Hospitality"];
const PILL_RIGHT = ["Real Estate", "Experiences"];

const CLIENT_GROUPS = [
  {
    name: "Residential Homeowners",
    avatar: "/images/team-1.jpg",
  },
  {
    name: "NRI & Holiday Villa Owners",
    avatar: "/images/team-2.jpg",
  },
  {
    name: "Commercial & Hospitality",
    avatar: "/images/team-3.jpg",
  },
];

interface ClientReview {
  name: string;
  initials: string;
  location: string;
  tag: string;
  quote: string;
}

const REVIEWS_ROW_ONE: ClientReview[] = [
  {
    name: "Aravind Menon",
    initials: "AM",
    location: "Kochi · NRI Villa Owner",
    tag: "NRI Care",
    quote:
      "Living in Dubai, I used to worry endlessly about our Panampilly Nagar home. OHRA handles every inspection and upkeep detail like family.",
  },
  {
    name: "Lakshmi Nair",
    initials: "LN",
    location: "Fort Kochi · Heritage Home",
    tag: "Hospitality",
    quote:
      "They transformed our ancestral house into a serene boutique stay while keeping its soul intact. Guests leave glowing reviews every week.",
  },
  {
    name: "Mathew Kurian",
    initials: "MK",
    location: "Kottayam · Estate Owner",
    tag: "Property Care",
    quote:
      "Clear monthly updates, transparent accounting, and zero chasing vendors. OHRA truly simplified owning multiple properties in Kerala.",
  },
  {
    name: "Fathima Basheer",
    initials: "FB",
    location: "Kozhikode · Residential Owner",
    tag: "Management",
    quote:
      "From tenant screening to preventive maintenance before every monsoon, their team stays two steps ahead of every issue.",
  },
  {
    name: "Sreejith Pillai",
    initials: "SP",
    location: "Thiruvananthapuram · Commercial",
    tag: "Commercial",
    quote:
      "Our office floor occupancy and upkeep standards improved within months of partnering with OHRA. Reliable and deeply professional.",
  },
  {
    name: "Meera Varma",
    initials: "MV",
    location: "Alappuzha · Backwater Villa",
    tag: "Séjour",
    quote:
      "Séjour by OHRA elevated our waterfront property from seasonal bookings to consistent year-round curated stays.",
  },
];

const REVIEWS_ROW_TWO: ClientReview[] = [
  {
    name: "Nikhil Panicker",
    initials: "NP",
    location: "Thrissur · NRI Owner (London)",
    tag: "NRI Care",
    quote:
      "One WhatsApp message and everything from deep cleaning to garden care is sorted with photo proof. Worth every rupee.",
  },
  {
    name: "Anjali Warrier",
    initials: "AW",
    location: "Munnar · Holiday Retreat",
    tag: "Boutique Stay",
    quote:
      "Their hospitality playbook and attentive guest coordination helped our hillside cottage double repeat bookings this season.",
  },
  {
    name: "Gokul Nambiar",
    initials: "GN",
    location: "Kannur · Investor",
    tag: "Real Estate",
    quote:
      "Honest market positioning advice and hands-on execution. Having one accountable partner makes all the difference.",
  },
  {
    name: "Divya Zachariah",
    initials: "DZ",
    location: "Ernakulam · Residence Owner",
    tag: "Residential",
    quote:
      "Thoughtful styling and prompt repairs whenever our tenants need support. Both owner and tenant stay completely happy.",
  },
  {
    name: "Roshan Thomas",
    initials: "RT",
    location: "Wayanad · Eco-Retreat",
    tag: "Experiences",
    quote:
      "Guests love the curated local experiences OHRA weaves into each stay. Occupancy and ratings climbed steadily from quarter one.",
  },
  {
    name: "Kavya Krishnan",
    initials: "KK",
    location: "Kakkanad · Homeowner",
    tag: "Property Care",
    quote:
      "No guesswork, no hidden surprises—just calm, structured management that keeps our apartment spotless and well-tenanted.",
  },
];

function BrandCrescentMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-9 h-9 text-[#133522]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4a16 16 0 1 0 14.32 23.16 10.5 10.5 0 0 1-14.48-14.48A16 16 0 0 0 20 4Z" />
      <circle cx="28" cy="24" r="5" />
    </svg>
  );
}

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <article className="w-[268px] sm:w-[300px] shrink-0 rounded-[20px] bg-[#F6F6F2] border border-[#E2E7DF] p-4 sm:p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[11px] tracking-[0.12em] text-[#1E5436]"
            aria-label="5 out of 5 stars"
          >
            ★★★★★
          </span>
          <span className="rounded-full bg-[#D1ECC2] px-2.5 py-0.5 text-[10.5px] font-bold text-[#133522]">
            {review.tag}
          </span>
        </div>

        <p className="mt-3 font-montserrat font-normal tracking-[0.02em] text-[12.5px] sm:text-[13px] leading-[1.52] text-[#2B372F]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E4E8E0] flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-full bg-[#133522] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
          {review.initials}
        </span>
        <div className="min-w-0">
          <p className="font-display text-[13.5px] font-bold text-[#133522] truncate">
            {review.name}
          </p>
          <p className="text-[11px] text-[#5B635C] truncate">
            {review.location}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function BotanicalTeamSection() {
  const [modalMode, setModalMode] = useState<"team" | "work" | null>(null);
  const [sent, setSent] = useState(false);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  useEffect(() => {
    if (!modalMode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalMode(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalMode]);

  return (
    <section className="relative w-full bg-white py-14 sm:py-20 lg:py-24 overflow-x-clip">
      <div className="relative w-full pl-4 sm:pl-8 lg:pl-[17%] pr-4 sm:pr-8 lg:pr-[6%]">
        {/* Editorial 2-Line Headline */}
        <h2
          data-scroll-reveal
          className="font-display font-normal text-[clamp(28px,3.8vw,56px)] leading-[1.16] tracking-[-0.025em] text-[#133522]"
        >
          Different Properties.
          <br />
          <span className="inline-block rounded-full bg-[#D1ECC2] px-4 sm:px-6 py-0.5 mr-2 sm:mr-3">
            Shared
          </span>
          Possibilities.
        </h2>

        <svg aria-hidden="true" viewBox="0 0 138 136" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-4 top-[5.5rem] z-10 w-20 text-[#4a6048] sm:right-8 sm:top-0 sm:w-32 lg:w-44">
          <path d="M40 24l-1-10q2-6 7-3l2 12m-6 20 2 14m6-15 1 13m-6 22 6 53m2-54 6 53M14 30l54-9 15 7-13 11-54 8Zm55 24L17 61 6 73l15 8 53-7-3-8Z" />
          <path d="m19 34 15-3m22 0 15-3M16 72l18-3m24 0 10-2M48 132q-7-16-17-21m43 21q-1-14-8-20m15 20q-6-23-1-34m5 34q4-31 17-44-8 16-10 42m5 0q13-25 31-33-13 12-24 33m4 0q11-13 24-14m-18 16q11-6 23-4" />
        </svg>

        {/* Centerpiece Row */}
        <div
          data-scroll-reveal="photo"
          className="relative mt-20 sm:mt-24 lg:mt-28"
        >
          {/* Warm Taupe Rounded Pill */}
          <div className="relative rounded-[32px] sm:rounded-full bg-[#C3BBB0] h-[155px] sm:h-[205px] lg:h-[240px] flex items-center justify-between px-6 sm:px-10 lg:px-12">
            {/* Left Pill Tags */}
            <div className="hidden md:flex items-center gap-2.5 relative z-20">
              {PILL_LEFT.map((tag) => (
                <span
                  key={tag}
                  data-scroll-reveal
                  className="rounded-full border border-white/75 bg-white/10 px-4 lg:px-5 py-1.5 text-[12px] lg:text-[13.5px] text-white font-normal"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Right Pill Tags */}
            <div className="hidden md:flex items-center gap-2.5 relative z-20">
              {PILL_RIGHT.map((tag) => (
                <span
                  key={tag}
                  data-scroll-reveal
                  className="rounded-full border border-white/75 bg-white/10 px-4 lg:px-5 py-1.5 text-[12px] lg:text-[13.5px] text-white font-normal"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Overlapping Botanical Moss & Orchid Tray */}
            <div className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-[-10px] sm:bottom-[-12px] z-10 w-[265px] sm:w-[355px] lg:w-[425px] xl:w-[465px]">
              <Image
                src="/images/botanical-tray.png"
                alt="Sculpted green moss, driftwood, and white orchids arranged on a slate tray"
                width={950}
                height={733}
                className="w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(30,25,18,0.16)]"
              />
            </div>
          </div>

          {/* Mobile Tag Row */}
          <div className="md:hidden mt-6 flex flex-wrap items-center justify-center gap-2">
            {[...PILL_LEFT, ...PILL_RIGHT].map((tag) => (
              <span
                key={tag}
                data-scroll-reveal
                className="rounded-full border border-[#C3BBB0] px-4 py-1 text-[12px] text-[#5B554D]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom-Right Action Row */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-7">
          {/* Mobile/Tablet Client Reviews Trigger */}
          <button
            type="button"
            onClick={() => {
              setReviewsPaused(false);
              setModalMode("team");
            }}
            className="lg:hidden inline-flex items-center gap-3 rounded-full bg-[#D1ECC2] px-4 py-2 text-[13px] font-medium text-[#133522] cursor-pointer"
          >
            <span className="flex -space-x-2">
              {CLIENT_GROUPS.map((m) => (
                <span
                  key={m.name}
                  data-scroll-reveal
                  className="relative w-7 h-7 rounded-full overflow-hidden border border-[#D1ECC2]"
                >
                  <Image
                    src={m.avatar}
                    alt=""
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
            <span>Our Clients</span>
          </button>

          <div className="flex items-center gap-5 sm:gap-7 ml-auto">
            <a
              href="#services"
              className="text-[13.5px] sm:text-[14px] font-medium text-[#133522] hover:text-[#1E5436] transition-colors"
            >
              Explore more
            </a>

            <button
              type="button"
              onClick={() => {
                setSent(false);
                setModalMode("work");
              }}
              className="rounded-full bg-[#133522] hover:bg-[#0D2719] text-white px-6 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              Work with Us
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Left Edge Floating "Our Clients" Mint Tab */}
      <button
        type="button"
        onClick={() => {
          setReviewsPaused(false);
          setModalMode("team");
        }}
        className="hidden lg:flex flex-col items-center gap-3 absolute left-0 top-[59%] -translate-y-1/2 z-20 rounded-r-[32px] bg-[#D1ECC2] hover:bg-[#C6E6B5] transition-colors pl-4 pr-5 py-6 shadow-[0_10px_28px_rgba(20,50,20,0.08)] cursor-pointer"
      >
        <div className="flex -space-x-2.5">
          {CLIENT_GROUPS.map((member) => (
            <span
              key={member.name}
              className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-[#D1ECC2] bg-[#9BBF8A]"
            >
              <Image
                src={member.avatar}
                alt=""
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
          ))}
        </div>

        <span className="text-[13px] font-medium text-[#133522] whitespace-nowrap">
          Our Clients
        </span>

        <BrandCrescentMark />
      </button>

      {/* Our Clients Reviews Modal or Work With Us Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="botanical-modal-title"
          onClick={() => setModalMode(null)}
        >
          <div
            className={`w-full max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[24px] bg-white p-5 sm:p-7 shadow-2xl ${
              modalMode === "team" ? "max-w-[860px]" : "max-w-[460px]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E5436]">
                  {modalMode === "team"
                    ? "Our Clients · Kerala & Global"
                    : "Partnership & Booking"}
                </span>
                <h3
                  id="botanical-modal-title"
                  className={`mt-1 text-[#133522] ${
                    modalMode === "team"
                      ? "font-serif-editorial font-normal italic text-[24px] sm:text-[28px] leading-[1.15]"
                      : "font-display text-[20px] font-bold"
                  }`}
                >
                  {modalMode === "team"
                    ? "Words from Our Property Owners & Guests"
                    : "Work With Us"}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {modalMode === "team" && (
                  <button
                    type="button"
                    onClick={() => setReviewsPaused((p) => !p)}
                    className="h-8 rounded-full bg-[#EDF7E7] hover:bg-[#D1ECC2] px-3 text-[12px] font-bold text-[#133522] transition-colors cursor-pointer motion-reduce:hidden"
                  >
                    {reviewsPaused ? "Resume" : "Pause"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  aria-label="Close dialog"
                  className="w-8 h-8 rounded-full bg-[#F2F4F1] text-[#3B423C] flex items-center justify-center hover:bg-[#E5E9E3] cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>

            {modalMode === "team" ? (
              <div className="mt-5 space-y-3.5">
                {/* Flowing Horizontal Row 1 */}
                <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
                  <div
                    className="client-reviews-track flex w-max gap-3.5 pr-3.5"
                    data-paused={reviewsPaused}
                  >
                    {[false, true].map((duplicate) => (
                      <div
                        key={String(duplicate)}
                        aria-hidden={duplicate || undefined}
                        className={`flex shrink-0 gap-3.5 ${
                          duplicate ? "motion-reduce:hidden" : ""
                        }`}
                      >
                        {REVIEWS_ROW_ONE.map((review) => (
                          <ReviewCard
                            key={`${String(duplicate)}-${review.name}`}
                            review={review}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flowing Horizontal Row 2 (reverse direction) */}
                <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
                  <div
                    className="client-reviews-track-reverse flex w-max gap-3.5 pr-3.5"
                    data-paused={reviewsPaused}
                  >
                    {[false, true].map((duplicate) => (
                      <div
                        key={String(duplicate)}
                        aria-hidden={duplicate || undefined}
                        className={`flex shrink-0 gap-3.5 ${
                          duplicate ? "motion-reduce:hidden" : ""
                        }`}
                      >
                        {REVIEWS_ROW_TWO.map((review) => (
                          <ReviewCard
                            key={`${String(duplicate)}-${review.name}`}
                            review={review}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : sent ? (
              <div className="mt-5 rounded-2xl bg-[#EEF8F0] p-4 text-[14px] text-[#133522] font-medium">
                Call +91 8590128185 or email admin@ohraglobal.com to discuss
                your property.
              </div>
            ) : (
              <form
                className="mt-5 space-y-3.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Name or Organisation
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name or organisation"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#3B423C] mb-1">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+91 8590128185"
                    className="w-full rounded-xl border border-[#DCE1DB] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#133522] hover:bg-[#0D2719] py-3 text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
