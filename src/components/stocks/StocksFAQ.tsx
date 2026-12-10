"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "What stocks and ETFs can I trade?",
    answer:
      "The stocks and ETFs available depend on the instruments supported by the platform. Visit the Markets page or your trading dashboard to see the currently available assets.",
  },
  {
    question: "How do I invest in stocks?",
    answer:
      "Create an account, complete any required verification and review the stocks available on the platform. Before placing an order, review the instrument details and applicable trading conditions.",
  },
  {
    question: "What is the difference between stocks and ETFs?",
    answer:
      "A stock represents ownership in an individual company. An exchange-traded fund (ETF) is a fund that holds a collection of assets and trades on an exchange, allowing investors to access a group of investments through one instrument.",
  },
  {
    question: "What is the minimum amount I can invest in stocks?",
    answer:
      "Minimum investment amounts depend on the instrument, order requirements and account conditions. Check the order interface for the applicable minimum before placing a trade.",
  },
];

export default function StocksFAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-background px-6 py-24 text-foreground transition-colors duration-300 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[3px] text-accent">
            Support
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Stocks FAQs
          </h2>

          <p className="mt-4 text-sm text-muted">
            Answers to common questions about stocks and ETFs.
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
