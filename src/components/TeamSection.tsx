import Image from "next/image";

const founder = {
  name: "Devika",
  portrait: "devika",
  title: "The Captain",
  quote: "Every place holds a story waiting to be cared for.",
  message:
    "At OHRA, we care for every property with the dedication of an owner and the warmth of genuine hospitality — turning spaces into trusted, lasting experiences.",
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
        Message from Founder
      </h2>

      <div data-scroll-reveal className="mx-auto mt-6 max-w-[660px] px-4 sm:mt-8 sm:px-6">
        <div className="rounded-[24px] rounded-br-[6px] border border-[#D8BE93] bg-[#F4E6D2]/90 px-6 py-5 text-center shadow-[0_12px_32px_rgba(19,53,34,0.06)] sm:px-9 sm:py-7">
          <blockquote className="font-serif-editorial text-[clamp(21px,2.7vw,30px)] leading-[1.3] italic text-[#133522]">
            “{founder.quote}”
          </blockquote>
          <p className="mt-2.5 font-montserrat text-[13.5px] leading-[1.6] tracking-[0.015em] text-[#3E4840] sm:text-[14.5px]">
            {founder.message}
          </p>

          <div className="mt-5 flex items-center justify-end gap-2.5">
            <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-[#C7A976] bg-[radial-gradient(ellipse_at_top,#EDF0E8,#A8B4A8)] shadow-sm sm:size-11">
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
              <p className="mt-0.5 text-[11px] leading-tight text-[#4A574D] sm:text-xs">
                {founder.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
