import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import NavigationPreloader from "@/components/layout/NavigationPreloader";
import { site } from "@/lib/site";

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
    images: [
      {
        url: site.branding.socialImage,
        width: 1200,
        height: 630,
        alt: `${site.name} - Explore the global financial markets`,
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} – ${site.tagline}`,
    description: site.description,
    images: [site.branding.socialImage],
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
        {" "}
        <NextTopLoader color="#7132f5" height={3} showSpinner={false} />
        <NavigationPreloader />
        {children}
      </body>
    </html>
  );
}
