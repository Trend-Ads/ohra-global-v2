import Image from "next/image";
import FounderInk from "./FounderInk";

const founder = {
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
      className="w-full px-3 sm:px-5 lg:px-6 pb-12 sm:pb-16 lg:pb-24"
    >
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] lg:rounded-[34px] bg-[#133522] p-4 sm:p-8 lg:p-10 xl:p-12 shadow-[0_24px_60px_rgba(20,30,15,0.12)]">
        {/* Greenish glassy forest backdrop (matches Our Services) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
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
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.12)_0%,transparent_48%)]" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 z-[1] mx-auto flex max-w-[610px] justify-between px-3 text-[#E6C775]/35 sm:top-11 sm:px-7"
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
          className="pointer-events-none absolute left-[14%] top-4 z-[1] w-7 -rotate-12 text-[#E6C775]/35 sm:w-11"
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
          className="pointer-events-none absolute right-[14%] top-4 z-[1] w-7 rotate-12 text-[#E6C775]/35 sm:w-11"
        >
          <circle cx="30" cy="30" r="22" />
          <path d="m37 17-3 17-11 9 3-17Zm-11 9 8 8M30 11v4m19 15h-4M30 49v-4M11 30h4" />
        </svg>

        <h2
          id="team-title"
          className="relative z-10 px-4 text-center font-display text-[clamp(26px,3vw,42px)] leading-tight font-bold tracking-[-0.02em] text-white"
        >
          A Note from the Founder
        </h2>

        {/* Golden shiny box inside the greenish glassy background */}
        <div className="relative z-10 mx-auto mt-6 max-w-[740px] sm:mt-8">
          <div className="relative overflow-hidden rounded-[24px] rounded-br-[6px] border border-[#F6EBB5]/85 bg-[linear-gradient(132deg,#C99F3D_0%,#E7C873_26%,#FBF0BD_50%,#D9B356_76%,#F3E098_100%)] px-6 py-6 text-left shadow-[0_20px_50px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,252,235,0.88)] sm:px-10 sm:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(255,253,240,0.62)_0%,transparent_48%),linear-gradient(112deg,transparent_32%,rgba(255,255,255,0.34)_48%,transparent_64%)]"
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
              <div className="text-[#986508] opacity-25">
                {[
                  ["sunrise", "left-[4%] top-[4%]", "M3 35q19-2 42 0M12 32a12 12 0 0 1 24 0M24 14V6m-9 11-5-6m23 6 5-7M8 25l-6-2m38 1 5-3M12 40l18 1"],
                  ["seabirds", "left-[42%] top-[16%]", "M3 17q8-3 15 6 4-11 15-12M23 30q6-3 10 3 4-8 12-8"],
                  ["pin", "right-[6%] top-[26%] rotate-12", "M25 37Q5 18 15 8q9-9 18 0 10 11-8 29ZM29 16a5 5 0 1 1-10 0 5 5 0 1 1 10 0M16 37q-13 4 8 5t9-5"],
                  ["leaf", "left-[14%] top-[39%] -rotate-12", "M8 45Q20 23 38 8M13 36Q1 9 43 4q-1 33-30 32ZM20 27l-2-10m4 8 11-2"],
                  ["sparkles", "left-[46%] top-[53%]", "M17 12q2 14 14 15-12 1-14 16-2-14-14-16 12-2 14-15ZM36 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z"],
                ].map(([name, position, path]) => (
                  <svg
                    key={name}
                    className={`absolute w-9 sm:w-12 ${position}`}
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={path} />
                  </svg>
                ))}
              </div>
              {[
                ["flight", "right-[3%] top-[6%] w-20 rotate-6 sm:w-28"],
                ["keys", "left-[2%] top-[21%] w-16 -rotate-12 sm:w-20"],
                ["waves", "left-[48%] top-[33%] w-14 rotate-6 sm:w-20"],
                ["villa", "right-[2%] top-[46%] w-20 -rotate-6 sm:w-24"],
                ["flight", "left-[5%] top-[58%] w-16 -rotate-12 sm:w-24"],
                ["waves", "left-[14%] bottom-[17%] w-20 -rotate-6 sm:w-24"],
              ].map(([drawing, position]) => (
                <span
                  key={position}
                  className={`absolute aspect-[11/6] bg-[#986508] opacity-25 mask-contain mask-center mask-no-repeat ${position}`}
                  style={{ maskImage: `url('/doodles/${drawing}.svg')` }}
                />
              ))}
              <Image
                src="/doodles/founder-gold-dhow.png"
                alt=""
                width={1100}
                height={367}
                sizes="(max-width: 640px) 60vw, 260px"
                className="absolute bottom-[9rem] right-3 h-auto w-3/5 max-w-[260px] opacity-30 sm:bottom-24"
              />
            </div>

            <FounderInk>
              <blockquote className="text-center font-serif-editorial text-[clamp(21px,2.6vw,29px)] font-medium italic leading-[1.3] text-[#133522]">
                {`“${founder.quote}”`}
              </blockquote>
              <div className="mt-5 space-y-3.5 font-serif-editorial text-[18px] font-medium italic leading-[1.45] text-[#173624] sm:text-[20px]">
                {founder.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 border-t border-[#7A5A1B]/30 pt-5 font-serif-editorial italic text-[#133522]">
                <p className="text-[18px] font-medium">{founder.closing}</p>
                <p className="mt-1 text-[20px] font-semibold">{founder.tagline}</p>
              </div>
            </FounderInk>
          </div>
        </div>
      </div>
    </section>
  );
}
