import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { getWhatsAppUrl } from "../data/business";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = getWhatsAppUrl(
    "Hello Central Caterers & Decor'e, I would like to enquire about booking an upcoming event."
  );

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#FAF7F2]/15 bg-[#1A1715]/60 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-[auto_1fr] items-center gap-6 px-4 py-2.5 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="#top"
          aria-label="Central Caterers & Decor'e Home"
          className="inline-flex items-center justify-self-start shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B43]"
        >
          <img
            src="/assets/logo.png"
            alt="Central Caterers & Decor'e"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        {/* Centered single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:text-[#E3C173] hover:underline hover:underline-offset-8 decoration-[#C59B43] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B43]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right primary action (+ mobile menu trigger on smaller screens) */}
        <div className="col-start-2 lg:col-start-3 flex items-center justify-end gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#6B1D2F] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#4F1321] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B43]"
          >
            Book on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#FAF7F2]/25 bg-[#1A1715]/35 text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-[#1A1715]/60 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B43]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#FAF7F2]/15 bg-[#1A1715]/85 px-4 py-4 backdrop-blur-md lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2]/10 hover:text-[#E3C173]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-md bg-[#6B1D2F] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#4F1321]"
            >
              Book on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
