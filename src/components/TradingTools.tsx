import {
  Activity,
  BarChart3,
  Zap,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const tools = [
  {
    icon: Zap,
    title: "Built for speed",
    description:
      "Access your trading tools through a responsive platform designed to help you act quickly when markets move.",
  },
  {
    icon: BarChart3,
    title: "Advanced trading tools",
    description:
      "Monitor market movements, review trading opportunities, and make informed trading decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible trading",
    description:
      "Explore different trading options and manage your exposure according to your risk preferences.",
  },
];

export default function TradingTools() {
  return (
    <section className="relative overflow-hidden bg-background px-5 py-24 text-foreground transition-colors duration-300">
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm font-medium text-accent">Trading tools</p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Tools that move at
            <span className="text-accent"> market speed</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-muted">
            Get access to the tools and features you need to navigate financial
            markets with greater flexibility and control.
          </p>
        </div>

        {/* Main content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Signal card */}
          <article className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                Market insights
              </span>

              <Activity className="h-5 w-5 text-accent" />
            </div>

            <h3 className="mt-7 text-2xl font-semibold text-foreground">
              Stay ahead of market movements
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              Follow market activity and explore trading opportunities with
              helpful market information.
            </p>

            {/* Example market signal */}
            <div className="mt-8 rounded-xl border border-border bg-surface-secondary p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted">Example market signal</p>
                  <p className="mt-2 text-xl font-semibold text-foreground">
                    BTC / USD
                  </p>
                </div>

                <span className="rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-500">
                  Illustrative
                </span>
              </div>

              <div className="mt-7 flex items-end justify-between">
                <div>
                  <p className="text-xs text-muted">Market direction</p>
                  <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-emerald-500">
                    <TrendingUp size={19} />
                    Bullish
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-muted">Signal type</p>
                  <p className="mt-2 font-medium text-foreground">Buy</p>
                </div>
              </div>

              <div className="mt-6 h-24 overflow-hidden">
                <svg
                  viewBox="0 0 500 100"
                  className="h-full w-full"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-label="Illustrative upward market trend"
                  role="img"
                >
                  <path
                    d="M0 78 L35 70 L65 76 L100 48 L135 58 L170 36 L205 50 L240 25 L275 42 L310 20 L345 32 L380 12 L415 24 L450 8 L500 15"
                    stroke="#7132f5"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <path
                    d="M0 78 L35 70 L65 76 L100 48 L135 58 L170 36 L205 50 L240 25 L275 42 L310 20 L345 32 L380 12 L415 24 L450 8 L500 15 L500 100 L0 100 Z"
                    fill="url(#signalGradient)"
                    opacity=".18"
                  />

                  <defs>
                    <linearGradient
                      id="signalGradient"
                      x1="250"
                      y1="0"
                      x2="250"
                      y2="100"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#7132f5" />
                      <stop offset="1" stopColor="#7132f5" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <p className="mt-3 text-xs text-muted">
                Illustrative visualization, not a live trading signal.
              </p>
            </div>
          </article>

          {/* Leverage feature */}
          <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <BarChart3 size={24} />
            </div>

            <h3 className="mt-7 text-2xl font-semibold text-foreground">
              More flexibility in every trade
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted">
              Explore flexible trading options and leverage where available,
              while keeping your risk management in focus.
            </p>

            <div className="relative mt-10 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-secondary p-8">
              <div className="absolute h-56 w-56 rounded-full border border-accent/10" />
              <div className="absolute h-40 w-40 rounded-full border border-accent/20" />

              <div className="relative text-center">
                <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <Zap size={32} />
                </div>

                <p className="text-sm text-muted">Flexible trading power</p>

                <h4 className="mt-3 text-3xl font-semibold text-foreground">
                  Trade smarter
                </h4>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted">
                  Understand your exposure before entering a position.
                </p>
              </div>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted">
              Leverage increases both potential gains and potential losses.
              Availability and limits depend on the applicable trading
              conditions.
            </p>
          </article>
        </div>

        {/* Bottom feature cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <article
                key={tool.title}
                className="rounded-xl border border-border bg-surface p-6 transition duration-300 hover:border-accent/40"
              >
                <Icon className="h-6 w-6 text-accent" />

                <h3 className="mt-5 font-semibold text-foreground">
                  {tool.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted">
                  {tool.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
