import type { Metadata } from "next";
import WebsiteAnalytics from "@/components/website-analytics";
import { description, homeTitle, siteUrl } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: "%s | Float" },
  description,
  applicationName: "Float",
  icons: { icon: "/images/brand/float-icon.png", apple: "/images/brand/float-icon.png" },
  openGraph: { type: "website", siteName: "Float", locale: "en_US", title: homeTitle, description },
  twitter: { card: "summary", title: homeTitle, description },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a>{children}<WebsiteAnalytics /></body></html>;
}
