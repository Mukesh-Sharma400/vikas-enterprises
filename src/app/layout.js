import "bootstrap-icons/font/bootstrap-icons.css";

import "./globals.css";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "./providers";
import { business, developer, seo } from "@/app/data/site";
import { Analytics } from "@vercel/analytics/react";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = business.siteUrl;
const siteTitle = business.name;
const siteDescription = business.description;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteTitle}`,
  },
  description: siteDescription,
  keywords: seo.keywords,
  authors: [developer],
  creator: developer.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
    locale: "en_IN",
    images: [seo.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [seo.ogImage.url],
  },
};

export const viewport = {
  themeColor: "#f6f4ef",
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
