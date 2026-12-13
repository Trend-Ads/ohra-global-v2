import type { ReactNode } from "react";

export function WhatsAppIcon({
  className = "w-[17px] h-[17px] lg:w-[19px] lg:h-[19px]",
  fill = "currentColor",
  children,
}: {
  className?: string;
  fill?: string;
  children?: ReactNode;
} = {}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={fill}
      aria-hidden="true"
    >
      {children}
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.97.57 3.89 1.65 5.53L2.59 21.5l4.06-1.06a9.97 9.97 0 0 0 5.39 1.58h.01c5.52 0 10.01-4.49 10.01-10.01C22.06 6.49 17.56 2 12.04 2Zm5.83 14.2c-.24.68-1.41 1.3-1.95 1.38-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.08.15.13.32.03.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.12.08.72-.17 1.4Z" />
    </svg>
  );
}

export function ShinyGoldWhatsAppIcon({
  id,
  className = "w-[28px] h-[28px]",
}: {
  id: string;
  className?: string;
}) {
  return (
    <WhatsAppIcon className={className} fill={`url(#${id})`}>
      <defs>
        <linearGradient
          id={id}
          x1="3"
          y1="2"
          x2="21"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#B8861E" />
          <stop offset=".35" stopColor="#E6C25E" />
          <stop offset=".55" stopColor="#FAF0B2" />
          <stop offset=".78" stopColor="#CC9B32" />
          <stop offset="1" stopColor="#F0D378" />
        </linearGradient>
      </defs>
    </WhatsAppIcon>
  );
}

export function ShinyGoldMenuIcon({
  open,
  idPrefix,
}: {
  open: boolean;
  idPrefix: string;
}) {
  if (open) {
    const closeId = `${idPrefix}-close-gold`;
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-[25px] h-[25px]"
        fill="none"
        stroke={`url(#${closeId})`}
        strokeWidth="2.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={closeId}
            x1="5"
            y1="5"
            x2="19"
            y2="19"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#B8861E" />
            <stop offset=".38" stopColor="#E6C25E" />
            <stop offset=".58" stopColor="#FAF0B2" />
            <stop offset="1" stopColor="#CC9B32" />
          </linearGradient>
        </defs>
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </svg>
    );
  }

  const dotsId = `${idPrefix}-dots-gold`;
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[28px] h-[28px]"
      fill={`url(#${dotsId})`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={dotsId}
          x1="9"
          y1="3"
          x2="15"
          y2="21"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#B8861E" />
          <stop offset=".35" stopColor="#E6C25E" />
          <stop offset=".55" stopColor="#FAF0B2" />
          <stop offset=".78" stopColor="#CC9B32" />
          <stop offset="1" stopColor="#F0D378" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="12" cy="18.5" r="2.5" />
    </svg>
  );
}

export function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[16px] h-[16px] lg:w-[18px] lg:h-[18px] -translate-x-[1px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21.426 3.556a1.48 1.48 0 0 0-1.546-.222L2.893 10.22c-.936.38-.915 1.709.033 2.059l4.263 1.572 1.66 5.277c.25.796 1.267 1.01 1.819.383l2.404-2.733 4.383 3.247c.747.554 1.82.138 1.999-.774l2.536-12.905c.14-.716-.08-1.404-.564-1.79ZM8.59 13.457l8.532-5.402c.212-.134.432.149.25.322l-7.016 6.647-.273 2.86-1.493-4.427Z" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[13px] h-[13px] lg:w-[15px] lg:h-[15px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

export function ContractIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[16px] h-[16px] lg:w-[18px] lg:h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

export function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[16px] h-[16px] lg:w-[18px] lg:h-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[17px] h-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}
