import type { Metadata, Viewport } from "next";
import "allo-font";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ogImage, siteDescription, siteUrl } from "@/lib/site-metadata";
// import { Footer25 } from "@/components/footer25";
// import { Navbar17 } from "@/components/navbar17";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Verses | Daily Scripture Reading", template: "%s · Verses | Daily Scripture Reading" },
  description: siteDescription,
  icons: {
    icon: [
      { url: "/images/favicons/favicon.ico", sizes: "any" },
      { url: "/images/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/favicons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Verses",
    title: "Verses | Daily Scripture Reading",
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Verses | Daily Scripture Reading",
    description: siteDescription,
    images: [ogImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans")} suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-background text-foreground text-[17px] leading-[1.55]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* <Navbar17 /> */}
          {children}
          {/* <Footer25 /> */}
        </ThemeProvider>
      </body>
    </html>
  );
}
