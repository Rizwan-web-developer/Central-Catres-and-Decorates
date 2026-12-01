import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "../data/business";

export function ContactSection() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to discuss an upcoming event and request availability."
  );

  return (
    <section
      id="contact"
      className="border-t border-[#E4DACB] bg-[#FAF7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
            Contact Us
          </p>
          <h2 className="font-display balance-text mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#1A1715]">
            Plan Directly With Our Karachi Team
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4F4740]">
            Reach us immediately by phone or WhatsApp—no slow ticket queues or
            forms. Visit our office in Cutchi Memon CHS to sample menus and
            review décor concepts in person.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Direct Contact Details Card */}
          <div className="flex flex-col justify-between rounded-xl border border-[#E4DACB] bg-white p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex rounded-lg bg-[#1A1715] px-4 py-3">
                <img
                  src="/assets/logo.png"
                  alt={BUSINESS.name}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <h3 className="sr-only">{BUSINESS.name}</h3>

              <dl className="mt-6 space-y-5 border-t border-[#E4DACB] pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6B1D2F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-[#8E681E] uppercase">
                      Phone (Click to Call)
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS.phoneHref}
                        className="text-base font-semibold text-[#1A1715] transition-colors hover:text-[#6B1D2F] tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6B1D2F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-[#8E681E] uppercase">
                      WhatsApp Bookings
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-semibold text-[#1A1715] transition-colors hover:text-[#6B1D2F] tabular-nums"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6B1D2F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-[#8E681E] uppercase">
                      Office Location
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#2B2522]">
                      {BUSINESS.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6B1D2F]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-[#8E681E] uppercase">
                      Opening Hours
                    </dt>
                    <dd className="mt-1 text-[#2B2522]">{BUSINESS.hours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Direct Action Buttons (No Forms) */}
            <div className="mt-8 flex flex-col gap-3 border-t border-[#E4DACB] pt-6">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#4F1321] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <MessageCircle className="h-4 w-4 text-[#E3C173]" aria-hidden="true" />
                <span>Message Us on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#D4C7B4] bg-[#FAF7F2] px-4 py-2 text-sm font-medium text-[#1A1715] transition-colors hover:border-[#6B1D2F] hover:text-[#6B1D2F]"
                >
                  <Phone className="h-4 w-4 text-[#8E681E]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#D4C7B4] bg-[#FAF7F2] px-4 py-2 text-sm font-medium text-[#1A1715] transition-colors hover:border-[#6B1D2F] hover:text-[#6B1D2F]"
                >
                  <span>Facebook Page</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8E681E]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-[#E4DACB] bg-white lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 bg-[#F2EAE0]">
              <iframe
                title="Central Caterers & Decor'e Location Map — Cutchi Memon CHS, Karachi"
                src={BUSINESS.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4DACB] bg-[#FAF7F2] px-5 py-3.5">
              <p className="text-xs sm:text-sm text-[#4F4740]">
                {BUSINESS.shortAddress}
              </p>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6B1D2F] hover:underline underline-offset-4"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
