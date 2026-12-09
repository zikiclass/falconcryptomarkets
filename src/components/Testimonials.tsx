import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Trader One",
    role: "Crypto Trader",
    initials: "T1",
    quote:
      "The platform makes it easier to monitor my investments and manage my trading activities from one place.",
  },
  {
    name: "Trader Two",
    role: "Forex Trader",
    initials: "T2",
    quote:
      "I appreciate having access to different markets and trading tools through a single platform.",
  },
  {
    name: "Trader Three",
    role: "Copy Trader",
    initials: "T3",
    quote:
      "The interface is simple to navigate, and the available features make managing my trading activity convenient.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-24 text-white sm:py-28">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7132f5]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-5 inline-flex rounded-full border border-[#7132f5]/40 bg-[#7132f5]/10 px-4 py-2 text-xs font-medium tracking-wide text-[#a987ff]">
            TESTIMONIALS
          </span>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Traders and investors love{" "}
            <span className="text-[#8d62ff]">Diaspora Markets</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
            Discover what traders value about having their trading activities
            and investment tools in one place.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={item.name}
              className="group relative rounded-2xl border border-white/[0.09] bg-[#0b0b0d] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7132f5]/50 hover:bg-[#101014]"
            >
              <div className="mb-7 flex items-center justify-between">
                <Quote size={30} className="text-[#7132f5]/80" />

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-[#8d62ff] text-[#8d62ff]"
                    />
                  ))}
                </div>
              </div>

              <p className="min-h-[110px] text-sm leading-7 text-white/65">
                “{item.quote}”
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/[0.08] pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#7132f5]/15 text-sm font-semibold text-[#a987ff]">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-white/40">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
