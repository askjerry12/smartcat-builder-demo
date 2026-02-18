import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmartcatHeader } from "@/components/SmartcatHeader";
import { SmartcatFooter } from "@/components/SmartcatFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SmartCat - AI Translation Platform",
  description: "One AI translation platform for content in any language",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <SmartcatHeader />
        <main className="flex-1">{children}</main>
        <SmartcatFooter />
      </body>
    </html>
  );
}