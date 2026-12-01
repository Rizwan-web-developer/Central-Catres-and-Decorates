import { WHY_CHOOSE_ITEMS } from "../data/business";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#1A1715] py-20 text-[#FAF7F2] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#C59B43] uppercase">
            Why Choose Us
          </p>
          <h2 className="font-display balance-text mt-3 text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#FAF7F2]">
            Designed for Effortless Hosting &amp; Lasting Guest Impressions
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D8CFC2]">
            Every celebration in Karachi deserves disciplined execution behind
            the scenes and warm hospitality in front of your guests.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.index}
              className="rounded-xl border border-[#FAF7F2]/14 bg-[#241F1C] p-6 sm:p-7 transition-colors duration-200 hover:border-[#C59B43]/60"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-[#C59B43] tabular-nums">
                {item.index}
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#FAF7F2]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CFC2]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
