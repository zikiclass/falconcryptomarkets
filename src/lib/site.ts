/**
 * Single place to edit brand, copy, links and SAMPLE data.
 * Everything under "sample" is demo content: replace it with real,
 * verified data (price feed, trader stats, customer quotes) before launch.
 */

const APP_URL = "https://app.falconcryptomarkets.com";
export const site = {
  name: "Falcon Crypto Markets",
  legalName: "Falcon Crypto Markets Ltd.",
  tagline: "Trade crypto, stocks and currencies in one place",
  description:
    "Falcon Crypto Markets is a modern multi-asset trading platform providing access to cryptocurrency, stocks, forex and other financial markets, with intuitive trading tools and portfolio management features designed for a seamless trading experience.",
  maxLeverage: 20, // set to what your licence allows
  licence: "Regulated by Falcon Crypto Market", // required for a real brokerage
  loginUrl: "#",
  signupUrl: "#",
  websiteUrl: "https://falconcryptomarkets.com/",
  initials: "F",
  contactEmail: "support@falconcryptomarkets.com",
  helpCenterUrl: "/help-center",
  branding: {
    favicon: "/assets/imgs/favicon.ico",
    logo: "/assets/imgs/logo.png",
  },
  links: {
    login: `${APP_URL}/login`,
    register: `${APP_URL}/register`,
    dashboard: `${APP_URL}/dashboard`,
    markets: `${APP_URL}/markets`,
    forgotPassword: `${APP_URL}/forgot-password`,
  },
};

export const nav = [
  { label: "Explore", href: "#features" },
  { label: "Markets", href: "#markets" },
  { label: "Company", href: "#company" },
  { label: "Trade", href: "#tools" },
];

export const features = [
  {
    title: "Portfolio management",
    body: "See every position, balance and open order on one screen.",
  },
  {
    title: "One-click copy trading",
    body: "Follow experienced traders and mirror their trades automatically.",
  },
  {
    title: "Leverage you can see",
    body: "Choose your exposure with the risk limits shown before you confirm.",
  },
  {
    title: "Demo accounts",
    body: "Practise a strategy with virtual funds before you risk real money.",
  },
  {
    title: "Real-time execution",
    body: "Orders route as they are placed, with spreads shown up front.",
  },
  {
    title: "24/7 live chat",
    body: "Reach a person at any hour, in the app or on the web.",
  },
];

// SAMPLE DATA: swap for a real price feed (WebSocket or REST).
export type Market = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  decimals: number;
};
export const sampleMarkets: Market[] = [
  { symbol: "BTC", name: "Bitcoin", price: 64210.5, change: 1.82, decimals: 2 },
  { symbol: "ETH", name: "Ethereum", price: 3120.4, change: 0.94, decimals: 2 },
  { symbol: "USDT", name: "Tether", price: 1.0, change: 0.0, decimals: 2 },
  { symbol: "AAPL", name: "Apple", price: 189.32, change: -0.22, decimals: 2 },
  { symbol: "NFLX", name: "Netflix", price: 612.1, change: 0.71, decimals: 2 },
  { symbol: "ADBE", name: "Adobe", price: 478.9, change: 0.28, decimals: 2 },
  {
    symbol: "GBP",
    name: "British pound",
    price: 0.7912,
    change: -0.31,
    decimals: 4,
  },
  {
    symbol: "ZAR",
    name: "South African rand",
    price: 18.42,
    change: 0.46,
    decimals: 4,
  },
];

// SAMPLE DATA: replace with real, audited trader statistics.
export const sampleTrader = {
  name: "Sample Trader",
  handle: "@sample_trader",
  watchers: 360,
  followers: "12.4K",
  winRate: 54.8,
  profitShare: 20,
  wins: 41,
  losses: 17,
  trades: 578,
  minStart: 500,
};

// PLACEHOLDERS: use real, consented customer quotes only.
export const sampleTestimonials = [
  {
    quote:
      "Replace this with a real, verified customer quote about withdrawals.",
    name: "Customer name",
    role: "Role or account type",
  },
  {
    quote: "Replace this with a real, verified customer quote about support.",
    name: "Customer name",
    role: "Role or account type",
  },
  {
    quote: "Replace this with a real, verified customer quote about execution.",
    name: "Customer name",
    role: "Role or account type",
  },
];

export const footerLinks = {
  Explore: ["Staking", "Markets", "Real estate"],
  Company: ["About us", "Contact", "Help center"],
  Trade: ["Crypto", "Stocks and ETFs", "Copy trading"],
};
