import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "World2Heal — Your Health Journey. Our Commitment.",
  description:
    "International medical travel facilitation and patient coordination connecting Angola and Africa with healthcare options in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#475569] antialiased">
        {children}
      </body>
    </html>
  );
}
