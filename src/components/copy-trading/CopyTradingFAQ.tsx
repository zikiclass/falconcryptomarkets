"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is copy trading?",
    answer:
      "Copy trading is a trading approach that allows a user to replicate the trades of another trader in their own account, where the platform supports this functionality. Copied trades can result in losses as well as gains.",
  },
  {
    question: "How do I copy an expert?",
    answer:
      "Sign in to your trading account and look for the copy-trading section, if available. Review the listed trader profiles, strategy information, and applicable terms before choosing a trader and completing the available setup process.",
  },
  {
    question: "How do I stop copying an expert?",
    answer:
      "If copy trading is enabled on your account, use its copy-trading management controls to stop or remove a trader. Check whether any open positions need separate attention before confirming.",
  },
  {
    question: "What is the minimum amount I can copy an expert with?",
    answer:
      "The minimum amount may depend on the trading account, selected strategy, supported instruments, and platform requirements. Check the minimum displayed in your account before committing funds.",
  },
  {
    question: "Can I lose money through copy trading?",
    answer:
      "Yes. Copy trading involves market risk. A trader's past performance does not guarantee future results, and copied trades can lose some or all of the money allocated to them.",
  },
];

export default function CopyTradingFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f8f7fb] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#7132f5]">
            Help center
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#111116] sm:text-4xl">
            Copy Trading FAQs
          </h2>

          <p className="mt-4 text-sm leading-7 text-black/50">
            Find answers to common questions about copy trading.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                >
                  <span className="text-sm font-semibold text-[#17171c] md:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#7132f5] transition-transform duration-300 ${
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
                    <p className="px-6 pb-6 text-sm leading-7 text-black/55">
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
