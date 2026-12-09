"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Mail, Headphones } from "lucide-react";
import { site } from "@/lib/site";

const contactOptions = [
  {
    title: "Send us an email",
    description:
      "Send us an email with your questions, concerns or feedback. Our support team will be able to assist you.",
    action: "Email us",
    href: `mailto:${site.contactEmail}`,
    icon: Mail,
    external: true,
  },
  {
    title: "Help Center",
    description:
      "Explore frequently asked questions, helpful information and answers to common questions about our platform.",
    action: "Go to help center",
    href: site.helpCenterUrl,
    icon: Headphones,
    external: false,
  },
];

export default function ContactOptions() {
  return (
    <section className="bg-black px-5 pb-28 text-white sm:px-8 md:pb-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-2">
          {contactOptions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className="group flex min-h-[300px] flex-col rounded-2xl border border-white/[0.09] bg-[#0b0b0e] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7132f5]/40 sm:p-9"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#7132f5]/20 bg-[#7132f5]/10 text-[#b99cff] transition group-hover:bg-[#7132f5] group-hover:text-white">
                  <Icon size={25} />
                </div>

                <h2 className="mt-8 text-xl font-semibold">{item.title}</h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/45">
                  {item.description}
                </p>

                <div className="mt-auto pt-8">
                  {item.external ? (
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#b99cff] transition hover:text-white"
                    >
                      {item.action}
                      <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#b99cff] transition hover:text-white"
                    >
                      {item.action}
                      <ArrowUpRight size={16} />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
