import type { Metadata } from "next";
import "allo-font";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: { default: "Verses", template: "%s · Verses" },
  description: "A scripture reader.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans")} suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-background text-foreground text-[17px] leading-[1.55]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
