import type { Metadata } from "next";
import "allo-font";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { default: "Verses", template: "%s · Verses" },
  description: "A scripture reader.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans")}>
      <body className="flex min-h-full flex-col text-[17px] leading-[1.55]">
        {children}
      </body>
    </html>
  );
}
