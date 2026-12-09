import Link from "next/link";
import { ArrowUpRight, Copy } from "lucide-react";
import { site } from "@/lib/site";

export default function CopyTradingCTA() {
  return (
    <section className="bg-white px-5 py-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#7132f5] px-7 py-16 text-center text-white md:px-16 md:py-20">
        <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-40 -right-10 h-96 w-96 rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Copy size={26} />
          </div>

          <h2 className="mt-7 text-3xl font-semibold tracking-tight sm:text-4xl">
            Explore copy trading today.
          </h2>

          <p className="mt-5 leading-8 text-white/75">
            Access your account and explore the copy-trading features available
            on Falcon Crypto Markets.
          </p>

          <Link
            href={site.links.register}
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#7132f5] transition hover:bg-purple-50"
          >
            Create an account
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
