"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";

const menuGroups = [
  {
    label: "Explore",
    links: [
      {
        label: "Staking",
        href: "/staking",
        description: "Explore staking opportunities",
      },
      {
        label: "Markets",
        href: "/markets",
        description: "Discover available markets",
      },
      {
        label: "Real Estate",
        href: "/real-estate",
        description: "Explore real estate",
      },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About us", href: "/about", description: "Learn more about us" },
      {
        label: "Contact",
        href: "/contact",
        description: "Get in touch with our team",
      },
      {
        label: "Help Center",
        href: "/help-center",
        description: "Find help and support",
      },
    ],
  },
  {
    label: "Trade",
    links: [
      {
        label: "Crypto",
        href: "/crypto",
        description: "Explore cryptocurrency trading",
      },
      {
        label: "Stocks and ETFs",
        href: "/stocks",
        description: "Explore stocks and ETFs",
      },
      {
        label: "Copy Trading",
        href: "/copy-trading",
        description: "Discover copy trading",
      },
    ],
  },
];

const loginUrl = site.links.login;
const signupUrl = site.links.register;

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-border bg-background/90 backdrop-blur-xl transition-colors duration-300"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenus();
      }}
    >
      <div className="relative mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Diaspora Markets homepage"
          onClick={closeMenus}
          className="relative z-10 flex shrink-0 items-center"
        >
          <Image
            src={site.branding.logo}
            alt={`${site.name} logo`}
            width={160}
            height={160}
            priority
            className="h-10 w-10 object-contain transition-transform duration-300 hover:scale-105"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex"
          aria-label="Main navigation"
        >
          {menuGroups.map((group) => (
            <div
              key={group.label}
              className="relative"
              onMouseEnter={() => setActiveMenu(group.label)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                type="button"
                aria-expanded={activeMenu === group.label}
                onClick={() =>
                  setActiveMenu(activeMenu === group.label ? null : group.label)
                }
                className={`flex items-center gap-2 py-5 text-[14px] font-medium transition-colors duration-200 ${
                  activeMenu === group.label
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {group.label}

                <motion.span
                  animate={{
                    rotate: activeMenu === group.label ? 180 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <ChevronDown size={14} strokeWidth={1.7} />
                </motion.span>
              </button>

              {/* Animated dropdown */}
              <AnimatePresence>
                {activeMenu === group.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{
                      duration: 0.2,
                      ease: "easeOut",
                    }}
                    className="absolute left-1/2 top-full z-50 w-[280px] -translate-x-1/2 rounded-xl border border-border bg-surface p-2 shadow-2xl shadow-black/10"
                  >
                    {group.links.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.04,
                          duration: 0.2,
                        }}
                      >
                        <Link
                          href={link.href}
                          onClick={closeMenus}
                          className="group flex items-center justify-between rounded-lg px-4 py-3 transition-colors duration-200 hover:bg-surface-secondary"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {link.label}
                            </p>
                            <p className="mt-1 text-xs text-muted">
                              {link.description}
                            </p>
                          </div>

                          <ArrowUpRight
                            size={15}
                            className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Desktop action buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          <Link
            href={loginUrl}
            className="rounded-md border border-border px-5 py-3 text-[13px] font-medium text-foreground transition-all duration-200 hover:bg-surface-secondary"
          >
            Log in
          </Link>

          <Link
            href={signupUrl}
            className="rounded-md bg-accent px-5 py-3 text-[13px] font-semibold text-accent-foreground transition-all duration-200 hover:opacity-90"
          >
            Get started
          </Link>
        </div>

        {/* Mobile Login and menu button */}
        <div className="relative z-10 flex items-center gap-3 md:hidden">
          <ThemeToggle />

          <Link
            href={loginUrl}
            onClick={closeMenus}
            className="rounded-md border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary"
          >
            Log in
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface-secondary"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={21} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu size={21} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="space-y-5 px-6 py-6">
              {menuGroups.map((group, index) => (
                <motion.div
                  key={group.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === group.label ? null : group.label,
                      )
                    }
                    className="flex w-full items-center justify-between py-2 text-left text-sm font-semibold text-foreground"
                  >
                    {group.label}

                    <motion.span
                      animate={{
                        rotate: activeMenu === group.label ? 180 : 0,
                      }}
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {activeMenu === group.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-2 pl-3">
                          {group.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={closeMenus}
                              className="block border-l border-border py-3 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}

              <div className="grid grid-cols-2 gap-3 border-t border-border pt-5">
                <Link
                  href={loginUrl}
                  onClick={closeMenus}
                  className="rounded-md border border-border py-3 text-center text-sm font-medium text-foreground transition-colors hover:bg-surface-secondary"
                >
                  Log in
                </Link>

                <Link
                  href={signupUrl}
                  onClick={closeMenus}
                  className="rounded-md bg-accent py-3 text-center text-sm font-semibold text-accent-foreground transition-colors hover:opacity-90"
                >
                  Get started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
