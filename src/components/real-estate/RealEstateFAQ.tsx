"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is real estate investing on your platform?",
    answer:
      "Real-estate investing involves putting money into property-related opportunities with the aim of generating potential income or long-term value. The specific investment structures, available projects and associated risks should be explained in each project's documentation.",
  },
  {
    question: "How do I invest in real estate?",
    answer:
      "Create an account, review the available investment opportunities and read the relevant project documents. Before investing, check the minimum investment, fees, holding period, withdrawal conditions and risks.",
  },
  {
    question: "How do I earn money from real estate investments?",
    answer:
      "Depending on the investment structure, returns may come from rental income, property-related distributions or changes in property value. Returns are not guaranteed, and you may lose some or all of your investment.",
  },
  {
    question: "What is the minimum and maximum amount I can invest?",
    answer:
      "Minimum and maximum investment amounts depend on the specific property opportunity. Please check the investment details displayed on the platform before committing funds.",
  },
];

export default function RealEstateFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-background px-5 py-24 text-foreground transition-colors duration-300 sm:px-8 md:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Need some answers?
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Real estate FAQs
          </h2>

          <p className="mt-4 text-sm text-muted">
            Find answers to common questions about property investing.
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-accent/40 bg-accent/[0.06]"
                    : "border-border bg-surface"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                >
                  <span className="text-sm font-medium text-foreground sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-7 text-muted">
                      {faq.answer}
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
