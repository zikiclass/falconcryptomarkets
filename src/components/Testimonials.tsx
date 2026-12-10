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
    <section className="relative overflow-hidden bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:py-28">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-5 inline-flex rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs font-medium tracking-wide text-accent">
            TESTIMONIALS
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Traders and investors love{" "}
            <span className="text-accent">Diaspora Markets</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            Discover what traders value about having their trading activities
            and investment tools in one place.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group relative rounded-2xl border border-border bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-surface-secondary"
            >
              <div className="mb-7 flex items-center justify-between">
                <Quote size={30} className="text-accent/80" />

                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-accent text-accent"
                    />
                  ))}
                </div>
              </div>

              <p className="min-h-[110px] text-sm leading-7 text-muted">
                “{item.quote}”
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                  {item.initials}
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
