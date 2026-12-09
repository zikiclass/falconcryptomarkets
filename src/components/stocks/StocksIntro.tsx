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
    <section className="bg-white px-6 py-24 text-[#111] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-purple-600">
            Stock market opportunities
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            From established companies to emerging opportunities
          </h2>

          <p className="mt-6 text-base leading-8 text-gray-500">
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
                className="group rounded-2xl border border-gray-100 bg-[#faf9fc] p-8 transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-700 transition group-hover:bg-purple-600 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <p className="mt-7 text-xs font-semibold tracking-widest text-purple-600">
                  0{index + 1}
                </p>

                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>

                <p className="mt-4 text-sm leading-7 text-gray-500">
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
