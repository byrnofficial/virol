import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VIROL - The Content Viral Machine",
  description: "VIROL creates, optimizes, and distributes your content across all platforms. Every post becomes a viral loop. 47,293 creators already going viral.",
  keywords: ["viral", "content", "AI", "marketing", "growth", "social media", "automation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
