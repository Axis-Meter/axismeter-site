import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrganizationSchema } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ReferralAttribution } from "@/components/ReferralAttribution";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Axis Meter Solutions",
  icons: { icon: "/images/favicon.png" },
  verification: {
    google: "tolBoyTfaEVk1WCadH9p2rn9QdwhDdQ3kWzupbvjQO8",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.className} antialiased`}>
        <OrganizationSchema />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ReferralAttribution />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
