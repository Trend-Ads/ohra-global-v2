import Image from "next/image";

const founder = {
  name: "Devika",
  portrait: "devika",
  title: "The Captain",
  quote: "Every space has a story. Every journey begins with a vision.",
  paragraphs: [
    "I have always believed that a space is more than just a property — it holds possibilities, stories, and the potential to create meaningful experiences.",
    "That belief became the foundation of OHRA.",
    "My vision is to bring together the art of hospitality, the ease of technology, and the warmth of personalised experiences to create something truly meaningful.",
    "To our property owners, guests, partners, and everyone who becomes part of this journey — thank you for being here. Your trust inspires us, your stories shape us, and your experiences motivate us to keep evolving.",
    "OHRA is a journey of passion, purpose, and possibilities. And I look forward to creating something extraordinary together.",
  ],
  closing: "With warmth and gratitude,",
  tagline: "Beyond spaces. Beyond expectations.",
};

export default function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="relative overflow-hidden border-t border-[#D6BFA3] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto flex max-w-[610px] justify-between px-3 text-[#766143] sm:top-11 sm:px-7"
      >
        <svg
          className="w-[clamp(49px,11vw,98px)] -rotate-8"
          viewBox="0 0 100 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 25q14 5 23-4L44 9q6-6 13 0l15 14q9 8 22 3-5 17-26 24-23 7-46-3Q11 41 7 25Z" />
          <path d="M12 29q16 12 36 10 29-2 41-9M24 43q23 11 51 1M36 25l10-9m13 2 9 9M75 46q4 7 5 15m-9-13q1 6 3 10" />
          <circle cx="80" cy="60" r="2" />
        </svg>
        <svg
          className="w-[clamp(41px,9vw,78px)] rotate-12"
          viewBox="0 0 80 80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="40" cy="40" r="25" />
          <circle cx="40" cy="40" r="20.5" />
          <circle cx="40" cy="40" r="5" />
          {[0, 45, 90, 135].map((angle) => (
            <path
              key={angle}
              transform={`rotate(${angle} 40 40)`}
              d="M40 6v9m0 5v15m0 10v15m0 5v9M38.5 7h3m-3 66h3"
            />
          ))}
        </svg>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 60 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute left-[14%] top-3 w-7 -rotate-12 text-[#766143] sm:w-11"
      >
        <circle cx="30" cy="10" r="5" />
        <path d="M30 15v36M20 25h20M9 37q4 14 21 16 17-2 21-16M9 45v-8l8 3m26 0 8-3v8" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 60 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-[14%] top-3 w-7 rotate-12 text-[#766143] sm:w-11"
      >
        <circle cx="30" cy="30" r="22" />
        <path d="m37 17-3 17-11 9 3-17Zm-11 9 8 8M30 11v4m19 15h-4M30 49v-4M11 30h4" />
      </svg>

      <h2
        id="team-title"
        className="px-4 text-center font-display text-[clamp(27px,4vw,44px)] leading-none font-bold tracking-[-0.055em] text-[#133522]"
      >
        A Note from the Founder
      </h2>

      <div data-scroll-reveal className="mx-auto mt-6 max-w-[740px] px-4 sm:mt-8 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] rounded-br-[6px] border border-[#F6EBB5]/80 bg-[linear-gradient(132deg,#C99F3D_0%,#E7C873_26%,#FBF0BD_50%,#D9B356_76%,#F3E098_100%)] px-6 py-6 text-left shadow-[0_18px_46px_rgba(166,127,46,0.28),inset_0_1px_0_rgba(255,252,235,0.85)] sm:px-10 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,253,240,0.62)_0%,transparent_48%),linear-gradient(112deg,transparent_32%,rgba(255,255,255,0.34)_48%,transparent_64%)]"
          />

          <blockquote className="relative z-10 text-center font-serif-editorial text-[clamp(21px,2.6vw,29px)] leading-[1.3] font-medium italic text-[#133522]">
            “{founder.quote}”
          </blockquote>

          <div className="relative z-10 mt-5 space-y-3.5 font-montserrat text-[13.5px] leading-[1.68] tracking-[0.015em] font-medium text-[#173624] sm:text-[14.5px]">
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="relative z-10 mt-6 flex flex-col gap-4 border-t border-[#7A5A1B]/30 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-montserrat text-[13px] font-medium text-[#1D422C] sm:text-[13.5px]">
                {founder.closing}
              </p>
              <p className="mt-1 font-serif-editorial text-[18px] font-semibold italic text-[#133522] sm:text-[20px]">
                {founder.tagline}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 shrink-0">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-full border-2 border-[#FFF3C4]/90 bg-[radial-gradient(ellipse_at_top,#EDF0E8,#A8B4A8)] shadow-sm sm:size-11">
                <Image
                  src={`/members/team/${founder.portrait}-studio.png`}
                  alt={`${founder.name} — ${founder.title}`}
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </div>
              <div className="text-left">
                <h3 className="font-display text-[14px] leading-tight font-bold text-[#133522] sm:text-[15px]">
                  {founder.name}
                </h3>
                <p className="mt-0.5 text-[11px] leading-tight font-medium text-[#1D422C] sm:text-xs">
                  {founder.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
