import Link from "next/link";
import { ArrowUpRight, Globe, MessageCircle, Send } from "lucide-react";
import { site } from "@/lib/site";
const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Staking", href: "/staking" },
      { label: "Markets", href: "/markets" },
      { label: "Real Estate", href: "/real-estate" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Help Center", href: "/help-center" },
    ],
  },
  {
    title: "Trade",
    links: [
      { label: "Crypto", href: "/crypto" },
      { label: "Stocks and ETFs", href: "/stocks" },
      { label: "Copy Trading", href: "/copy-trading" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-black px-5 pb-8 pt-16 text-white">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-[#7132f5]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top section */}
        <div className="grid gap-12 border-b border-white/[0.08] pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7132f5] text-xl font-bold">
                {site.initials}
              </div>

              <span className="text-lg font-semibold tracking-tight">
                {site.name}
              </span>
            </Link>

            <p className="mt-6 text-sm leading-7 text-white/50">
              Explore global markets and manage your trading activities with
              tools designed to make your trading experience straightforward.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#7132f5] hover:bg-[#7132f5]/10 hover:text-white"
              >
                <Globe size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#7132f5] hover:bg-[#7132f5]/10 hover:text-white"
              >
                <MessageCircle size={17} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition hover:border-[#7132f5] hover:bg-[#7132f5]/10 hover:text-white"
              >
                <Send size={17} />
              </a>
            </div>
          </div>

          {/* Navigation groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-semibold text-white">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-white/50 transition hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition group-hover:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-5 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>

            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
