import type { Metadata, Viewport } from "next";
import { Google_Sans_Flex } from "next/font/google";
import { site } from "@/lib/site";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import "./globals.css";

const sans = Google_Sans_Flex({
  variable: "--font-gsf",
  subsets: ["latin"],
  weight: "variable",
  axes: ["ROND"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfaff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body className="min-h-full font-sans">
        {/* Clip on a wrapper (not body): body overflow propagates to the viewport and does not stop mobile side-scroll. */}
        <div className="overflow-x-clip">{children}</div>
        <SmoothScroll />
        <Cursor />
      </body>
    </html>
  );
}
