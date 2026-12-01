import { ExternalLink, MessageCircle, Star } from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "../data/business";

export function ReviewsSection() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to request a quote for my upcoming event."
  );

  return (
    <section
      id="reviews"
      className="border-t border-[#E4DACB] bg-[#F2EAE0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-xl border border-[#E4DACB] bg-[#FAF7F2] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Verified Google Rating Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#8E681E] uppercase">
              Client Trust &amp; Verified Rating
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-6xl font-semibold tracking-tight text-[#1A1715] tabular-nums">
                {BUSINESS.googleRating}
              </span>
              <span className="text-sm font-medium text-[#4F4740]">
                out of 5.0 on Google
              </span>
            </div>

            <div
              className="mt-3 flex items-center gap-1.5"
              aria-label="5.0 out of 5 stars on Google"
            >
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className="h-5 w-5 fill-[#C59B43] text-[#C59B43]"
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="mt-4 text-base font-medium text-[#1A1715] tabular-nums">
              Based on {BUSINESS.googleReviewCount} verified Google Reviews
            </p>
            <p className="mt-1 text-sm text-[#4F4740]">
              Listed under {BUSINESS.name} · {BUSINESS.shortAddress}
            </p>
          </div>

          {/* Transparent Explanation + Direct Google Link */}
          <div className="border-t border-[#E4DACB] pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <h2 className="font-display balance-text text-3xl sm:text-4xl font-semibold text-[#1A1715]">
              Read Authentic Client Experiences Directly on Google
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#3A332E]">
              We believe in complete transparency—so rather than displaying
              invented quotes, we invite you to inspect our live{" "}
              <strong className="font-semibold text-[#1A1715]">
                {BUSINESS.googleRating}-star rating
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#1A1715]">
                {BUSINESS.googleReviewCount} customer reviews
              </strong>{" "}
              directly on our official Google Business listing.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E4DACB] py-5 text-sm text-[#2B2522] sm:grid-cols-3">
              <div>
                <p className="font-semibold text-[#6B1D2F]">Culinary Taste</p>
                <p className="mt-0.5 text-xs text-[#4F4740]">
                  Freshly prepared daig, biryani &amp; live BBQ
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#6B1D2F]">Décor Precision</p>
                <p className="mt-0.5 text-xs text-[#4F4740]">
                  Clean stage florals &amp; lighting execution
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#6B1D2F]">Timely Service</p>
                <p className="mt-0.5 text-xs text-[#4F4740]">
                  Attentive staff across Karachi venues
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#6B1D2F] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#4F1321] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <span>View Business on Google</span>
                <ExternalLink className="h-4 w-4 text-[#E3C173]" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#D4C7B4] bg-white px-5 py-2.5 text-sm font-medium text-[#1A1715] transition-colors duration-200 hover:border-[#6B1D2F] hover:text-[#6B1D2F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B1D2F]"
              >
                <MessageCircle className="h-4 w-4 text-[#6B1D2F]" aria-hidden="true" />
                <span>Discuss Your Event on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
