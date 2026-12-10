"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What cryptocurrencies can I trade?",
    answer:
      "Available cryptocurrencies depend on the assets currently supported by the platform. Visit the Markets page to explore the assets listed for trading.",
  },
  {
    question: "How do I trade cryptocurrencies?",
    answer:
      "Create an account, complete any required verification and check the cryptocurrencies available to your account. You can then review the relevant market and follow the platform's order process.",
  },
  {
    question: "What features are available for crypto trading?",
    answer:
      "Features depend on the services enabled for your account. These may include cryptocurrency market information, asset monitoring and trading tools. Check your platform dashboard for currently available features.",
  },
  {
    question: "What is the minimum amount I can trade crypto with?",
    answer:
      "Minimum trade amounts can vary depending on the cryptocurrency, trading pair and applicable account conditions. Check the order interface for the minimum amount before placing a trade.",
  },
];

export default function CryptoFAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-background px-6 py-24 text-foreground transition-colors duration-300 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-accent">
            Support
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Crypto FAQs
          </h2>

          <p className="mt-4 text-sm text-muted">
            Find answers to common questions about cryptocurrency trading.
          </p>
        </div>

        <div className="mt-12 divide-y divide-border border-y border-border">
          {questions.map((item, index) => {
            const isOpen = active === index;

            return (
              <div key={item.question} className="py-6">
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-foreground transition-colors hover:text-accent sm:text-lg">
                    {item.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-accent text-accent-foreground"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                {isOpen && (
                  <p className="max-w-3xl pt-5 text-sm leading-8 text-muted">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
