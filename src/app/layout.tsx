import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import NavigationPreloader from "@/components/layout/NavigationPreloader";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { site } from "@/lib/site";
import ThemeProvider from "@/components/ThemeProvider";
import CookieConsent from "@/components/CookieConsent";
import GlobalChat from "@/components/GlobalChat";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(site.websiteUrl),

  title: `${site.name} – ${site.tagline}`,
  description: site.description,

  icons: {
    icon: site.branding.favicon,
    shortcut: site.branding.favicon,
    apple: site.branding.logo,
  },

  openGraph: {
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    url: site.websiteUrl,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: new URL(
          "/assets/imgs/social-preview.jpg",
          site.websiteUrl,
        ).toString(),
        width: 1200,
        height: 630,
        alt: "Falcon Crypto Markets",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [
      new URL("/assets/imgs/social-preview.jpg", site.websiteUrl).toString(),
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <ThemeProvider>
          {/* <NextTopLoader color="#7132f5" height={3} showSpinner={false} />
          <NavigationPreloader /> */}
          <NextTopLoader
            color="#7132f5"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="ease"
            speed={300}
            shadow="0 0 12px #7132f5, 0 0 6px #7132f5"
          />
          {children}
          <GlobalChat />
          <LanguageSwitcher />
          <CookieConsent />
        </ThemeProvider>
      </body>
    </html>
  );
}
