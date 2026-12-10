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
    <footer className="relative overflow-hidden border-t border-border bg-background px-5 pb-8 pt-16 text-foreground transition-colors duration-300">
      {/* Background glow */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top section */}
        <div className="grid gap-12 border-b border-border pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-xl font-bold text-accent-foreground">
                {site.initials}
              </div>

              <span className="text-lg font-semibold tracking-tight text-foreground">
                {site.name}
              </span>
            </Link>

            <p className="mt-6 text-sm leading-7 text-muted">
              Explore global markets and manage your trading activities with
              tools designed to make your trading experience straightforward.
            </p>

            {/* Social links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                <Globe size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                <MessageCircle size={17} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:bg-accent/10 hover:text-accent"
              >
                <Send size={17} />
              </a>
            </div>
          </div>

          {/* Navigation groups */}
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-sm font-semibold text-foreground">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-muted transition hover:text-accent"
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
        <div className="flex flex-col gap-5 pt-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <Link href="/terms" className="transition hover:text-accent">
              Terms & Conditions
            </Link>

            <Link href="/privacy" className="transition hover:text-accent">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
