import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, IMAGES, getWhatsAppUrl } from "../data/business";
import { ResilientImage } from "./ResilientImage";

export function AboutSection() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to learn more about your full-service catering and event planning options in Karachi."
  );

  return (
    <section id="about" className="bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Prose Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
              About Central Caterers &amp; Decor&apos;e
            </p>
            <h2 className="font-display balance-text mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1A1715]">
              Culinary Craftsmanship &amp; Bespoke Event Styling Under One Roof
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#3A332E]">
              Headquartered in Cutchi Memon Cooperative Housing Society (Khokan
              CHS), Central Caterers &amp; Decor&apos;e is a Karachi-based event
              planning, catering, and decoration company dedicated to turning
              milestone gatherings into seamless, memorable occasions.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#3A332E]">
              Rather than juggling separate caterers, florists, and venue
              coordinators, our clients rely on one accountable team. We pair
              freshly prepared Pakistani, Mughlai, live BBQ, and continental
              cuisine with architectural stage designs, ambient lighting, and
              courteous banquet hospitality.
            </p>

            {/* Clean Typographic Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E4DACB] pt-7 sm:grid-cols-2">
              <div>
                <p className="font-display text-2xl font-semibold text-[#6B1D2F]">
                  Single-Point Accountability
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F4740]">
                  Food preparation, floral décor, and floor supervision aligned
                  to one schedule.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#6B1D2F]">
                  Tailored to Every Guest List
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4F4740]">
                  Custom setups for intimate home dinners, seaside venues, and
                  grand wedding halls.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#4F1321] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <MessageCircle className="h-4 w-4 text-[#E3C173]" aria-hidden="true" />
                <span>Consult Our Team on WhatsApp</span>
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#D4C7B4] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1715] transition-colors duration-200 hover:border-[#6B1D2F] hover:text-[#6B1D2F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <Phone className="h-4 w-4 text-[#8E681E]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Paired Editorial Photography Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6 lg:items-stretch">
            <div className="overflow-hidden rounded-xl border border-[#E4DACB] bg-[#F2EAE0]">
              <ResilientImage
                src={IMAGES.corporateGala}
                alt="Formal banquet table linens, floral centerpieces, and warm chandelier lighting arranged by Central Caterers & Decor'e"
                className="h-72 w-full object-cover sm:h-full"
                fallbackTitle="Banquet Styling"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E4DACB] bg-[#F2EAE0]">
              <ResilientImage
                src={IMAGES.liveBbq}
                alt="Live Pakistani charcoal BBQ and evening coastal catering setup in Karachi"
                className="h-72 w-full object-cover sm:h-full"
                fallbackTitle="Live Culinary Service"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
