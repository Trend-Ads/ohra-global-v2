import Image from "next/image";

const members = [
  {
    name: "Devika",
    portrait: "devika",
    title: "The Captain",
    prop: "captain",
    artwork: "bg-[#EEE1C8] bg-[radial-gradient(circle_at_center,#FFEBC1_0%,transparent_67%)]",
    accent: "text-[#76451E]",
    description: "Sets the course for OHRA and picks which of our seventeen big ideas should happen first.",
  },
  {
    name: "Vyshak",
    portrait: "vyshak",
    title: "The Co-Pilot",
    prop: "co-pilot",
    artwork: "bg-[#DDEBF0] bg-[repeating-linear-gradient(145deg,transparent_0_12px,#BBD5DE_13px_14px)]",
    accent: "text-[#2C5265]",
    description: "Helps steer the business and turns “what if we did this?” into a plan with actual dates.",
  },
  {
    name: "Jayakrishnan",
    portrait: "jayakrishnan",
    title: "The Deal Whisperer",
    prop: "deal-whisperer",
    artwork: "bg-[#DCE9D7] bg-[radial-gradient(#9FB590_1px,transparent_1px)] bg-size-[8px_8px]",
    accent: "text-[#3A5B36]",
    description: "Spots new business and somehow gets “let’s circle back” onto the calendar.",
  },
  {
    name: "Badhushaa",
    portrait: "badhushaa",
    title: "The Handshake Guy",
    prop: "handshake",
    artwork: "bg-[#F0DFD9] bg-[linear-gradient(125deg,#E6C1B4_0_48%,transparent_49%)]",
    accent: "text-[#804937]",
    description: "Builds partnerships and has an uncanny memory for who introduced whom.",
  },
  {
    name: "Harikrishna",
    portrait: "harikrishna",
    title: "The Welcome Committee",
    prop: "welcome",
    artwork: "bg-[#F4EACD] bg-[repeating-radial-gradient(ellipse_at_bottom,#FAF1D9_0_9px,#E9D7A7_10px_11px)]",
    accent: "text-[#725516]",
    description: "Makes guests feel at home and knows where the extra towels are before anyone asks.",
  },
  {
    name: "Albin",
    portrait: "albin",
    title: "The Detour Diplomat",
    prop: "detour",
    artwork: "bg-[#DCECE6] bg-[linear-gradient(90deg,#BCD7CD_1px,transparent_1px),linear-gradient(#BCD7CD_1px,transparent_1px)] bg-size-[12px_12px]",
    accent: "text-[#245F52]",
    description: "Keeps trips on track when “five minutes away” turns out to be a generous estimate.",
  },
  {
    name: "Bhavya",
    portrait: "bhavya",
    title: "The Pixel Perfectionist",
    prop: "pixel",
    artwork: "bg-[#EAE0F0] bg-[conic-gradient(#DCCBE9_25%,transparent_0_50%,#DCCBE9_0_75%,transparent_0)] bg-size-[16px_16px]",
    accent: "text-[#64437C]",
    description: "Shapes how OHRA looks and can spot the one pixel everyone else swears is fine.",
  },
];

export default function MembersSection() {
  return (
    <section id="members" aria-labelledby="members-title" className="border-y border-[#E8DFD1] bg-[#F8F3E9] px-3 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-[896px]">
        <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 border-b border-[#DED2C0] px-1 pb-3 sm:mb-6">
          <h2 id="members-title" className="whitespace-nowrap font-display text-[clamp(15px,4.6vw,29px)] leading-tight font-bold tracking-tight text-[#17392A]">
            Meet the Core Team Behind OHRA
          </h2>
          <p className="text-xs text-[#526253] sm:text-sm">
            One vision. One team. One accountable house.
          </p>
        </header>

        <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
          {members.map(({ name, portrait, title, description, prop, artwork, accent }) => (
            <li
              key={name}
              className="group flex w-[calc(50%-5px)] max-w-[212px] flex-col overflow-hidden rounded-2xl border border-[#DDE3D8] bg-[#FFFEFB] shadow-[0_4px_12px_rgba(25,48,31,0.05)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
            >
              <div className="grid aspect-[2/1] grid-cols-[1.08fr_1fr] overflow-hidden border-b border-[#E7E9DF]">
                <div className="relative overflow-hidden bg-[#DCE3D8]">
                  <Image
                    src={`/members/portraits/${portrait}.webp`}
                    alt=""
                    fill
                    sizes="110px"
                    className="object-cover object-[center_28%]"
                  />
                </div>
                <div className={`relative overflow-hidden ${artwork}`}>
                  <Image
                    src={`/members/props/${prop}.png`}
                    alt=""
                    fill
                    sizes="94px"
                    className="object-contain p-1.5 drop-shadow-[0_2px_2px_rgba(50,38,21,0.2)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-6 sm:p-2.5"
                  />
                </div>
              </div>
              <div className="px-2.5 pt-2 pb-3 sm:px-3">
                <h3 className="font-display text-sm leading-tight font-bold tracking-tight text-[#17392A] sm:text-base">
                  {name}
                </h3>
                <p className={`mt-0.5 whitespace-nowrap text-[clamp(9px,2.55vw,11px)] leading-tight font-bold tracking-tight ${accent}`}>
                  {title}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#46554A] sm:text-xs">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
