import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918590128185"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with OHRA on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-7 lg:right-7 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#133522] hover:bg-[#0D2719] text-white ring-2 ring-white/95 shadow-[0_12px_30px_rgba(12,40,18,0.28)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
}
