import { Check, MessageCircle } from "lucide-react";
import {
  OCCASION_QUICK_LINKS,
  SERVICES,
  getWhatsAppUrl,
} from "../data/business";
import { ResilientImage } from "./ResilientImage";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-[#E4DACB] bg-[#F2EAE0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
            Our Services
          </p>
          <h2 className="font-display balance-text mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1A1715]">
            Bespoke Decoration, Signature Catering &amp; Complete Coordination
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4F4740]">
            Select any service below to begin a direct WhatsApp conversation
            with our Karachi planning desk for custom menus, venue styling, and
            availability.
          </p>
        </div>

        {/* 3 Primary Luxury Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#E4DACB] bg-[#FAF7F2] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#2B2522]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  fallbackTitle={service.title}
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#8E681E] uppercase tabular-nums">
                  {service.index}. {service.subtitle}
                </p>

                <h3 className="font-display mt-2 text-2xl sm:text-3xl font-semibold text-[#1A1715]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#4F4740]">
                  {service.description}
                </p>

                {/* Complete Service List */}
                <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E4DACB] pt-5 text-sm text-[#2B2522]">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6B1D2F]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Direct WhatsApp Enquiry Button */}
                <div className="mt-7 pt-2">
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#4F1321] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-[#E3C173]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{service.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Occasion-Specific WhatsApp Enquiry Strip */}
        <div className="mt-12 rounded-xl border border-[#E4DACB] bg-[#FAF7F2] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-semibold text-[#1A1715]">
                Quick Occasion Enquiries on WhatsApp
              </h3>
              <p className="mt-1 text-sm text-[#4F4740]">
                Start with a tailored pre-filled message for weddings, birthday
                celebrations, or custom catering menus.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {OCCASION_QUICK_LINKS.map((occasion) => (
                <a
                  key={occasion.label}
                  href={getWhatsAppUrl(occasion.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-[#E4DACB] bg-white px-4 py-3.5 transition-colors duration-200 hover:border-[#6B1D2F] hover:bg-[#6B1D2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
                >
                  <span className="text-sm font-semibold text-[#1A1715] group-hover:text-[#FAF7F2]">
                    {occasion.label}
                  </span>
                  <span className="mt-1 text-xs text-[#5D544C] group-hover:text-[#EFE8DC]">
                    {occasion.summary}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
