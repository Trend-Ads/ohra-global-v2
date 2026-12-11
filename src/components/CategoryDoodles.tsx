const categories = [
  ["Hospitality", "M2 36h76M13 35q4-14 1-23m0 0Q8 5 2 12q7-2 12 0 4-8 12-5-7 0-12 5 7-2 11 5M23 22 45 8l27 14ZM28 22v13m38-13v13m-27 0v-9h9v9m7-3v-6h6v6Z"],
  ["Investments", "M14 37q23-1 23-15V12m-9 6 9 7 12-13m-10 9q2 14 23 16M14 37h48M21 24q-10 0-9-9 0-7 10-6 2-8 11-6 7-5 14 0 8-3 12 5 9 0 9 9-2 7-12 7M22 13l3 2m4-7 3 4m7-7 1 4m7-3-1 5m9 0-4 4m9 2-4 3"],
  ["Experiences", "M3 35q13-5 23-14l7 4L46 9l15 18 5-7 10 12M35 22l9-5 4 3 2-3M11 26l9-10 7 5M17 14a8 8 0 0 1 16-4M16 6l-4-3m10 0-1-3m8 3 3-3m4 8 4-1"],
  ["Real Estate", "M3 36h73M10 35V22l18-5v18m1-1V13L54 5l12 5v25m-33-1V16l17-5v23m5-26v26m6-19v17M14 33v-9l8-2v11m16 1V21l8-2v15"],
] as const;

export default function CategoryDoodles() {
  return (
    <section aria-label="OHRA categories" className="mx-3 mb-6 rounded-[20px] bg-[#0d2b1e] ring-1 ring-inset ring-[#e6be63]/40 px-4 py-3 shadow-[0_10px_24px_rgba(13,43,30,0.18)] sm:mx-5 sm:mb-8 sm:rounded-[28px] sm:px-8 sm:py-4 lg:mx-auto lg:max-w-[min(1152px,calc(100%-3rem))]">
      <ul className="mx-auto grid max-w-6xl grid-cols-4 divide-x divide-[#d1b36e]/45">
        {categories.map(([label, drawing], index) => (
          <li key={label} className="flex min-w-0 flex-col items-center gap-1 px-1 text-center">
            <svg aria-hidden="true" className="w-[clamp(44px,9vw,112px)] text-[#d4b36a]" viewBox="0 0 78 40" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id={`category-gold-${index}`} gradientUnits="userSpaceOnUse" x1="12" y1="0" x2="57" y2="42">
                  <stop stopColor="#dfaa46" />
                  <stop offset=".32" stopColor="#ffedaa" />
                  <stop offset=".49" stopColor="#e2af48" />
                  <stop offset=".6" stopColor="#fff4bc" />
                  <stop offset="1" stopColor="#e9bd60" />
                </linearGradient>
              </defs>
              <path d={drawing} stroke={`url(#category-gold-${index})`} />
            </svg>
            <span className="category-gold-label font-display text-[clamp(9px,1.8vw,19px)] font-semibold leading-tight uppercase sm:tracking-[0.035em]">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
