import { ArrowDownRight, MessageCircle, Star } from "lucide-react";
import { BUSINESS, IMAGES, getWhatsAppUrl } from "../data/business";

export function Hero() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I am interested in booking an event. Please share your catering and decoration packages."
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1A1715] text-[#FAF7F2]"
    >
      {/* Full-width cinematic background photograph */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroBanquet}
          alt="Luxury Pakistani wedding reception banquet hall decorated with ivory and burgundy florals and gold chandeliers"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1715]/92 via-[#1A1715]/76 to-[#1A1715]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1715]/90 via-transparent to-[#1A1715]/45"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-[1240px] px-4 pt-28 pb-14 sm:px-6 sm:pt-34 sm:pb-20 lg:px-8 lg:pt-38 lg:pb-24">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs sm:text-sm font-medium tracking-[0.16em] text-[#E3C173] uppercase">
            Karachi · Event Management, Catering &amp; Décor
          </p>

          <h1 className="font-display balance-text text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-[#FAF7F2]">
            Making Every Celebration Extraordinary
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#EFE8DC]">
            From elegant weddings to unforgettable celebrations, we bring
            exceptional catering, beautiful decorations and complete event
            planning together.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C59B43] px-7 py-3 text-sm sm:text-base font-semibold text-[#1A1715] transition-colors duration-200 hover:bg-[#D7B05B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B43]"
            >
              <span>Explore Our Services</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md border border-[#FAF7F2]/35 bg-[#6B1D2F]/90 px-7 py-3 text-sm sm:text-base font-medium text-[#FAF7F2] backdrop-blur-sm transition-colors duration-200 hover:bg-[#6B1D2F] hover:border-[#C59B43] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <MessageCircle className="h-4 w-4 text-[#E3C173]" aria-hidden="true" />
              <span>Book Your Event on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Clean Unboxed Trust Strip */}
        <div className="mt-14 border-t border-[#FAF7F2]/18 pt-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star
                    key={star}
                    className="h-4 w-4 fill-[#C59B43] text-[#C59B43]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <div>
                <p className="text-base font-semibold text-[#FAF7F2] tabular-nums">
                  {BUSINESS.googleRating} Google Rating
                </p>
                <p className="text-xs text-[#D8CFC2]">
                  Verified Google Business Profile
                </p>
              </div>
            </div>

            <div className="sm:border-l sm:border-[#FAF7F2]/15 sm:pl-8">
              <p className="text-base font-semibold text-[#FAF7F2] tabular-nums">
                {BUSINESS.googleReviewCount} Google Reviews
              </p>
              <p className="text-xs text-[#D8CFC2]">
                Trusted by Karachi families &amp; corporate hosts
              </p>
            </div>

            <div className="sm:border-l sm:border-[#FAF7F2]/15 sm:pl-8">
              <p className="text-base font-semibold text-[#FAF7F2]">
                Serving Karachi and Nearby Areas
              </p>
              <p className="text-xs text-[#D8CFC2]">
                Cutchi Memon CHS · DHA · Clifton · Bahadurabad
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
