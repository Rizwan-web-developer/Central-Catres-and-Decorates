import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, SERVICES, getWhatsAppUrl } from "../data/business";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to enquire about your event services."
  );

  return (
    <footer className="border-t border-[#3A322D] bg-[#1A1715] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandMark className="h-16 w-auto sm:h-[72px]" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8CFC2]">
              Karachi&apos;s trusted partner for bespoke wedding décor,
              authentic Pakistani &amp; continental catering, and complete event
              coordination under one roof.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#C59B43] px-4 py-2 text-xs font-semibold text-[#1A1715] transition-colors hover:bg-[#D7B05B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#FAF7F2]/20 px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:border-[#C59B43] hover:text-[#C59B43]"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C59B43] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CFC2]">
              <li>
                <a href="#top" className="transition-colors hover:text-[#FAF7F2]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-[#FAF7F2]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-[#FAF7F2]">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#FAF7F2]">
                  Events Gallery
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-[#FAF7F2]">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FAF7F2]">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C59B43] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CFC2]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#FAF7F2]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppUrl(
                    "Hello, I would like to enquire about your biryani and daig services."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FAF7F2]"
                >
                  Biryani &amp; Daig Orders
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(
                    "Hello, I am interested in your birthday party arrangements. Please share your packages and details."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#FAF7F2]"
                >
                  Birthday Party Packages
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Karachi Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C59B43] uppercase">
              Karachi Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8CFC2]">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="transition-colors hover:text-[#FAF7F2] tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B43]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{BUSINESS.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#B5AAA0] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p>Karachi, Pakistan · Event Management, Catering &amp; Décor</p>
        </div>
      </div>
    </footer>
  );
}
