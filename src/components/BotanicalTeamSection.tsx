"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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

const reviews = [...REVIEWS_ROW_ONE, ...REVIEWS_ROW_TWO];

function ReviewCard({ review }: { review: ClientReview }) {
  return (
    <article className="w-[268px] sm:w-[300px] shrink-0 rounded-[20px] bg-[#f5e6bc] border border-[#DECAA2] p-4 sm:p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[11px] tracking-[0.12em] text-[#1E5436]"
            aria-label="5 out of 5 stars"
          >
            ★★★★★
          </span>
          <span className="rounded-full bg-[#ead08b] px-2.5 py-0.5 text-[10.5px] font-bold text-[#133522]">
            {review.tag}
          </span>
        </div>

        <p className="mt-3 font-montserrat font-normal tracking-[0.02em] text-[12.5px] sm:text-[13px] leading-[1.52] text-[#2B372F]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#DECBA2] flex items-center gap-2.5">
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationPaused, setRotationPaused] = useState(false);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateRotation = () => setRotationPaused(motion.matches);
    updateRotation();
    motion.addEventListener("change", updateRotation);
    return () => motion.removeEventListener("change", updateRotation);
  }, []);

  useEffect(() => {
    if (rotationPaused || modalMode) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % reviews.length);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, rotationPaused, modalMode]);

  useEffect(() => {
    if (!modalMode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalMode(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalMode]);

  return (
    <section aria-labelledby="testimonials-heading" className="px-3 pb-12 sm:px-5 sm:pb-16 lg:px-6 lg:pb-24">
      <div
        data-scroll-reveal
        className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[24px] bg-[#eed091] shadow-[0_16px_42px_rgba(12,40,28,.16)] sm:rounded-[32px] lg:grid-cols-[44%_1fr]"
      >
        <div className="relative min-h-[clamp(225px,64vw,360px)] lg:min-h-[480px]">
          <Image
            src="/images/ohra-veranda-conversation.webp"
            alt="Two women chatting over tea on a sunlit Kerala veranda"
            fill
            sizes="(min-width: 1280px) 546px, (min-width: 1024px) 44vw, 100vw"
            className="object-cover object-[center_44%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#071f16]/65 via-transparent to-transparent" />
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              setReviewsPaused(false);
              setModalMode("team");
            }}
            className="client-gold-button absolute bottom-5 left-5 inline-flex cursor-pointer items-center gap-5 rounded-full border border-[#fff0ae] px-5 py-3 text-sm font-semibold text-[#102e21] transition hover:brightness-110 sm:bottom-8 sm:left-8"
          >
            Our Clients
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </button>
        </div>

        <div className="testimonial-panel relative isolate flex flex-col justify-center px-5 py-7 text-[#103525] sm:px-10 sm:py-10 xl:px-16 xl:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden text-[#986508] opacity-25">
            <svg className="absolute right-[5%] top-[4%] w-12 -rotate-6 sm:w-16" viewBox="0 0 64 52" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 38Q3 34 4 21C5 1 57-4 59 20Q61 40 29 39L14 48Z" />
              <path d="M31 32C8 19 25 10 31 20C40 8 54 21 31 32Z" />
            </svg>
            {[
              ["flight", "left-[43%] top-[18%] w-16 sm:w-24"],
              ["keys", "left-[2%] top-[34%] w-16 -rotate-12 sm:w-20"],
              ["waves", "right-[4%] top-[40%] w-16 rotate-6 sm:w-24"],
              ["villa", "right-[8%] top-[55%] w-20 -rotate-6 sm:w-28"],
            ].map(([drawing, position]) => (
              <span
                key={drawing}
                className={`absolute aspect-[11/6] bg-current mask-contain mask-center mask-no-repeat ${position}`}
                style={{ maskImage: `url('/doodles/${drawing}.svg')` }}
              />
            ))}
            <svg className="absolute left-[39%] top-[48%] w-8 sm:w-11" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round">
              <path d="M17 12q2 14 14 15-12 1-14 16-2-14-14-16 12-2 14-15ZM36 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z" />
            </svg>
          </div>
          <h2 id="testimonials-heading" className="flex items-center gap-4 font-serif-editorial text-[clamp(36px,4.3vw,60px)] leading-none">
            Testimonials
            <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-[#85601d] to-transparent" />
          </h2>
          <div className="my-6 sm:my-8">
            <div className="flex items-center justify-between">
              <span aria-label="5 out of 5 stars" role="img" className="text-sm tracking-[.24em] text-[#79500e]">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </span>
              <button
                type="button"
                aria-label={rotationPaused ? "Play testimonials" : "Pause testimonials"}
                onClick={() => setRotationPaused((paused) => !paused)}
                className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-[#133522]/10"
              >
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d={rotationPaused ? "M3 1v14l12-7Z" : "M3 2h3v12H3zm7 0h3v12h-3z"} />
                </svg>
              </button>
            </div>
            <div className="grid" aria-live={rotationPaused ? "polite" : "off"}>
              {reviews.map((review, index) => (
                <figure
                  key={review.name}
                  aria-hidden={index !== activeIndex}
                  className="col-start-1 row-start-1 flex flex-col justify-between aria-hidden:invisible aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-500"
                >
                  <blockquote className="mt-3 min-h-[5.2em] font-serif-editorial text-[clamp(23px,2.2vw,32px)] font-medium italic leading-[1.3]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-[#996f26] bg-[#153f2d] font-serif-editorial text-lg text-[#ffe4a0]">
                      {review.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{review.name}</p>
                      <p className="mt-1 text-xs text-[#395039]">{review.location}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#815919]/35 pt-5">
            <div className="flex gap-2">
              {[-1, 1].map((step) => (
                <button
                  key={step}
                  type="button"
                  aria-label={step === 1 ? "Next testimonial" : "Previous testimonial"}
                  onClick={() => setActiveIndex((index) => (index + step + reviews.length) % reviews.length)}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#173e2b]/50 transition-colors hover:bg-[#133522] hover:text-[#ffe49b]"
                >
                  <svg aria-hidden="true" className={step === -1 ? "rotate-180" : ""} width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 10h16m-6-6 6 6-6 6" />
                  </svg>
                </button>
              ))}
            </div>
            <div className="flex w-full gap-2 text-xs sm:w-auto sm:gap-3 sm:text-sm">
              <a href="#services" className="client-gold-button testimonial-action">Explore more</a>
              <button
                type="button"
                className="client-gold-button testimonial-action"
                onClick={() => {
                  setSent(false);
                  setModalMode("work");
                }}
              >
                Work with Us
              </button>
            </div>
          </div>
        </div>
      </div>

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
                    className="h-8 rounded-full bg-[#f2e1b3] hover:bg-[#ead08b] px-3 text-[12px] font-bold text-[#133522] transition-colors cursor-pointer motion-reduce:hidden"
                  >
                    {reviewsPaused ? "Resume" : "Pause"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  aria-label="Close dialog"
                  className="w-8 h-8 rounded-full bg-[#f2e1b3] text-[#3B423C] flex items-center justify-center hover:bg-[#E5D3AB] cursor-pointer"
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
                    className="w-full rounded-xl border border-[#D9C499] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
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
                    className="w-full rounded-xl border border-[#D9C499] px-3.5 py-2.5 text-[14px] outline-none focus:border-[#133522]"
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
