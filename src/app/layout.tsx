import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { rootMetadataExtras } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = rootMetadataExtras();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased scroll-smooth`}>
      <body className="font-sans min-h-screen bg-white text-slate-900 overflow-x-hidden selection:bg-emerald-200 selection:text-emerald-900">
        {children}
      </body>
    </html>
  );
}
