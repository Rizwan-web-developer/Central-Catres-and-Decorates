import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../data/business";

export function FloatingWhatsApp() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to enquire about your catering, decoration, or event management services."
  );

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Central Caterers & Decor'e on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-13 items-center gap-2.5 rounded-full bg-[#15803D] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-[1.03] hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
