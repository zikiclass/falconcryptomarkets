"use client";

import { useMemo, useState } from "react";
import { Search, ChevronDown, MessageCircle } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

const faqCategories = [
  "All",
  "Trading",
  "Stocks",
  "Real Estate",
  "Crypto",
  "Copy Trading",
  "Staking",
];

const faqs = [
  // TRADING
  {
    category: "Trading",
    question: "What is leverage trading?",
    answer:
      "Leverage trading allows you to control a larger market position using a smaller amount of your own capital. It can increase both potential gains and potential losses. Before using leverage, understand the margin requirements, liquidation rules and risks.",
  },
  {
    category: "Trading",
    question: "How do I start trading?",
    answer:
      "Create an account, complete any required identity verification and review the available trading products. Before placing an order, understand the fees, trading conditions and risks associated with the asset you want to trade.",
  },
  {
    category: "Trading",
    question: "What trading tools are available?",
    answer:
      "Trading tools may include price charts, market information, order controls and portfolio monitoring. The tools available depend on the products and features enabled on your account.",
  },
  {
    category: "Trading",
    question: "What is the minimum amount I can trade with?",
    answer:
      "Minimum trade amounts depend on the asset, account conditions and applicable trading rules. Check the order screen for the minimum amount before submitting a trade.",
  },

  // STOCKS
  {
    category: "Stocks",
    question: "What stocks and ETFs can I trade?",
    answer:
      "Available stocks and exchange-traded funds depend on the instruments supported by the platform. Check the Markets section for the current list of supported assets.",
  },
  {
    category: "Stocks",
    question: "How do I invest in stocks?",
    answer:
      "First, create and verify your account if required. Review the available stocks, their prices, fees and investment conditions. Select an available instrument and follow the order instructions shown on the platform.",
  },
  {
    category: "Stocks",
    question: "What is the difference between stocks and ETFs?",
    answer:
      "A stock represents ownership in an individual company. An exchange-traded fund (ETF) is a fund that holds a collection of assets and trades on an exchange. Each has different risks, costs and investment characteristics.",
  },
  {
    category: "Stocks",
    question: "What is the minimum amount I can invest in stocks?",
    answer:
      "The minimum depends on the instrument, order rules and account conditions. Review the order details before confirming your investment.",
  },

  // REAL ESTATE
  {
    category: "Real Estate",
    question: "What is real estate investing on your platform?",
    answer:
      "Real-estate investing involves exposure to property-related opportunities. The structure may vary by project, so review the legal documents, ownership arrangements, fees and risks before investing.",
  },
  {
    category: "Real Estate",
    question: "How do I invest in real estate?",
    answer:
      "Review the property opportunities made available on the platform, read each project's documentation and check its minimum investment, fees, holding period and withdrawal conditions before making a decision.",
  },
  {
    category: "Real Estate",
    question: "How do I earn money from real estate investments?",
    answer:
      "Depending on the investment structure, returns may come from rental income, distributions or changes in property value. Returns are not guaranteed, and property investments can lose value.",
  },
  {
    category: "Real Estate",
    question: "What is the minimum and maximum amount I can invest?",
    answer:
      "Investment limits depend on the individual property opportunity. Refer to the project's investment details and legal documents for the applicable limits.",
  },

  // CRYPTO
  {
    category: "Crypto",
    question: "What cryptocurrencies can I trade?",
    answer:
      "The available cryptocurrencies are listed in the Markets section of the platform. Supported assets may change, so check the current market list before placing an order.",
  },
  {
    category: "Crypto",
    question: "How do I trade cryptocurrencies?",
    answer:
      "Access the crypto markets, select a supported cryptocurrency and review its current price and trading conditions. Choose your order details and check them carefully before confirming.",
  },
  {
    category: "Crypto",
    question: "What features are available for crypto trading?",
    answer:
      "Features depend on the cryptocurrencies and services enabled on the platform. Check the relevant trading interface for available order types, charts and account tools.",
  },
  {
    category: "Crypto",
    question: "What is the minimum amount I can trade crypto with?",
    answer:
      "Minimum order sizes vary by cryptocurrency and trading pair. The order screen should display the applicable minimum before you submit a trade.",
  },

  // COPY TRADING
  {
    category: "Copy Trading",
    question: "What is copy trading?",
    answer:
      "Copy trading allows a user to replicate the trades of another trader through a supported platform feature. Copying another trader does not guarantee the same results and can result in losses.",
  },
  {
    category: "Copy Trading",
    question: "How do I copy an expert?",
    answer:
      "If copy trading is enabled on your account, review the available trader profiles, their trading history, risk information and fees. Select a trader and follow the platform's instructions to configure your copying preferences.",
  },
  {
    category: "Copy Trading",
    question: "How do I stop copying an expert?",
    answer:
      "Open your copy-trading settings and use the stop or disconnect option for the trader you are following. Check whether existing copied positions will remain open or be closed before confirming.",
  },
  {
    category: "Copy Trading",
    question: "What is the minimum amount I can copy an expert with?",
    answer:
      "The minimum amount depends on the trader, account conditions and copy-trading rules. Review the amount displayed before starting a copy relationship.",
  },

  // STAKING
  {
    category: "Staking",
    question: "How do I stake?",
    answer:
      "If staking is available, review the supported assets, staking terms, lock-up period, fees and reward conditions. Follow the instructions displayed for the specific staking opportunity.",
  },
  {
    category: "Staking",
    question: "How long does a staking duration last?",
    answer:
      "Staking durations depend on the selected asset and staking plan. Some arrangements may have fixed periods while others may have different withdrawal conditions. Review the terms before participating.",
  },
  {
    category: "Staking",
    question: "What is the minimum and maximum amount I can stake?",
    answer:
      "The minimum and maximum amounts depend on the supported asset and staking plan. Check the individual plan details for the applicable limits.",
  },
  {
    category: "Staking",
    question: "How do I make money with staking?",
    answer:
      "Staking rewards depend on the asset, protocol and applicable plan terms. Rewards are not guaranteed, and crypto assets carry market, technical and other risks. Review the reward calculation and withdrawal conditions before participating.",
  },
];

export default function HelpCenterFAQ() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  const filteredFAQs = useMemo(() => {
    const term = search.trim().toLowerCase();

    return faqs
      .map((faq, index) => ({ ...faq, originalIndex: index }))
      .filter((faq) => {
        const matchesCategory =
          activeCategory === "All" || faq.category === activeCategory;

        const matchesSearch =
          !term ||
          faq.question.toLowerCase().includes(term) ||
          faq.answer.toLowerCase().includes(term) ||
          faq.category.toLowerCase().includes(term);

        return matchesCategory && matchesSearch;
      });
  }, [activeCategory, search]);

  const groupedFAQs = useMemo(() => {
    return filteredFAQs.reduce<Record<string, typeof filteredFAQs>>(
      (groups, faq) => {
        if (!groups[faq.category]) {
          groups[faq.category] = [];
        }

        groups[faq.category].push(faq);
        return groups;
      },
      {},
    );
  }, [filteredFAQs]);

  return (
    <section className="bg-background px-5 pb-28 text-foreground transition-colors duration-300 sm:px-8 md:pb-36">
      <div className="mx-auto max-w-5xl">
        {/* Search */}
        <div className="mx-auto mb-10 max-w-2xl">
          <div className="flex h-14 items-center gap-3 rounded-xl border border-border bg-surface px-5 transition-colors duration-300 focus-within:border-accent">
            <Search size={19} className="shrink-0 text-muted" />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setActiveQuestion(null);
              }}
              placeholder="Search for answers..."
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {faqCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setActiveQuestion(null);
              }}
              className={`rounded-lg px-4 py-2.5 text-xs font-medium transition duration-300 ${
                activeCategory === category
                  ? "bg-accent text-accent-foreground"
                  : "border border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div className="mb-8 flex items-center justify-between border-b border-border pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Frequently asked questions
            </p>

            <h2 className="mt-2 text-xl font-semibold text-foreground">
              {activeCategory === "All"
                ? "How can we help you?"
                : activeCategory}
            </h2>
          </div>

          <span className="text-xs text-muted">
            {filteredFAQs.length} questions
          </span>
        </div>

        {/* FAQ groups */}
        {filteredFAQs.length > 0 ? (
          <div className="space-y-12">
            {Object.entries(groupedFAQs).map(([category, questions]) => (
              <div key={category}>
                {activeCategory === "All" && (
                  <h3 className="mb-5 text-lg font-semibold text-foreground">
                    {category}
                  </h3>
                )}

                <div className="space-y-3">
                  {questions.map((faq) => {
                    const isOpen = activeQuestion === faq.originalIndex;

                    return (
                      <div
                        key={faq.originalIndex}
                        className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                          isOpen
                            ? "border-accent/40 bg-accent/[0.05]"
                            : "border-border bg-surface hover:border-accent/30"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveQuestion(isOpen ? null : faq.originalIndex)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                        >
                          <span className="text-sm font-medium leading-6 text-foreground sm:text-base">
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
                            <p className="px-5 pb-6 text-sm leading-7 text-muted sm:px-6">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
            <Search size={30} className="mx-auto mb-4 text-muted" />

            <h3 className="text-lg font-semibold text-foreground">
              No answers found
            </h3>

            <p className="mt-2 text-sm text-muted">
              Try another keyword or select a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setActiveQuestion(null);
              }}
              className="mt-6 rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground transition hover:opacity-90"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Contact support */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/15 via-surface to-surface-secondary p-7 transition-colors duration-300 sm:flex-row sm:p-9">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <MessageCircle size={23} />
            </div>

            <div>
              <h3 className="text-base font-semibold text-foreground">
                Still need help?
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                Can't find the answer you're looking for? Contact our support
                team.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:opacity-90"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
