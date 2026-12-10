import { Globe2, ChartNoAxesCombined, Layers3 } from "lucide-react";

const features = [
  {
    icon: Globe2,
    title: "Explore global companies",
    description:
      "Discover publicly listed companies across different industries and markets.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Follow market activity",
    description:
      "Keep track of market information and follow the performance of selected assets.",
  },
  {
    icon: Layers3,
    title: "Stocks and ETFs together",
    description:
      "Explore individual company shares and exchange-traded funds in one platform.",
  },
];

export default function StocksIntro() {
  return (
    <section className="bg-background px-6 py-24 text-foreground transition-colors duration-300 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-accent">
            Stock market opportunities
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            From established companies to emerging opportunities
          </h2>

          <p className="mt-6 text-base leading-8 text-muted">
            Explore a wide range of stocks and ETFs through a convenient trading
            environment. Discover companies you know, research available assets
            and build a portfolio based on your investment objectives.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-surface p-8 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-secondary hover:shadow-xl hover:shadow-accent/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent transition duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon size={23} />
                </div>

                <p className="mt-7 text-xs font-semibold tracking-widest text-accent">
                  0{index + 1}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
