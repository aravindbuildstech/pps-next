import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { LHB_LIVE } from "@/lib/flags";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuoteProvider } from "@/components/quote";
import { ClientEffects } from "@/components/ClientEffects";
import { ToTop } from "@/components/ToTop";
import { ScrollReveals } from "@/components/ScrollReveals";
import "./globals.css";

// Shared font roles: Bebas Neue headlines, Oswald buttons and labels, Inter body.
const bebas = localFont({ src: "./fonts/bebas-neue.woff2", weight: "400", variable: "--font-bebas", display: "block" });
const oswald = localFont({ src: "./fonts/oswald.woff2", weight: "500 600", variable: "--font-oswald", display: "swap" });
const inter = localFont({ src: "./fonts/inter.woff2", weight: "400 700", variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://pps-v22-preview.vercel.app"),
  title: {
    default: "Patriot Power Services | Load testing for data center power and cooling",
    template: "%s | Patriot Power Services",
  },
  description:
    "Patriot Power Services: load testing for data center power and cooling. Air- and liquid-cooled load banks, engineered load plans, and optional on-site technicians.",
  // Prototype preview: keep the whole site out of search until it replaces the live site.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${oswald.variable} ${inter.variable} ${LHB_LIVE ? "lhb-on" : "lhb-off"}`}>
      <body>
        <QuoteProvider>
          <a
            href="#main"
            className="absolute -top-[60px] left-3 z-[300] rounded-btn bg-white px-4 py-2.5 font-cond font-semibold text-ink no-underline transition-[top] focus:top-3"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="pt-[68px] lg:pt-20">
            {children}
          </main>
          <SiteFooter />
        </QuoteProvider>
        <ClientEffects />
        <ScrollReveals />
          <ToTop />
      </body>
    </html>
  );
}
