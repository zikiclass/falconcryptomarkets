import Link from "next/link";
import { ShieldCheck, UserRoundCheck, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

const benefits = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "A focused trading environment",
    description:
      "Explore supported digital assets through a clearly organized trading interface designed for convenient market navigation.",
  },
  {
    number: "02",
    icon: UserRoundCheck,
    title: "A straightforward experience",
    description:
      "Navigate the platform with an intuitive experience designed to make discovering cryptocurrency markets easier.",
  },
];

export default function CryptoBenefits() {
  return (
    <section className="relative overflow-hidden bg-[#09080f] px-6 py-24 text-white lg:px-10">
      <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-700/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[3px] text-purple-400">
            Why choose Falcon
          </span>

          <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl">
            Expanding access to digital asset markets
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-8 text-white/50">
            Your crypto trading experience should be organized, accessible and
            easy to navigate. Discover a platform designed around the tools and
            information that matter.
          </p>

          <Link
            href={site.links.register}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-purple-600 px-7 py-4 text-sm font-semibold transition hover:bg-purple-500"
          >
            Open an account
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="space-y-5">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition hover:border-purple-500/40 hover:bg-white/[0.055]"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                    <Icon size={23} />
                  </div>

                  <div>
                    <span className="text-xs font-semibold tracking-widest text-purple-400">
                      {item.number}
                    </span>

                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-white/50">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
