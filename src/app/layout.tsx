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
  metadataBase: new URL("https://world2heal.com"),
  title: {
    default: "World2Heal — Your Health Journey. Our Commitment.",
    template: "%s | World2Heal",
  },
  description:
    "International medical travel facilitation and patient coordination connecting Angola and Africa with healthcare options in India.",
  openGraph: {
    type: "website",
    siteName: "World2Heal",
    title: "World2Heal — Your Health Journey. Our Commitment.",
    description:
      "Connecting patients from Angola and Africa with healthcare options in India, with personal coordination before, during and after travel.",
    images: [{ url: "/images/hero/hero-consultation.jpg", width: 1200, height: 630, alt: "World2Heal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "World2Heal — Your Health Journey. Our Commitment.",
    description:
      "International medical travel facilitation and patient coordination connecting Angola and Africa with healthcare options in India.",
    images: ["/images/hero/hero-consultation.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "H_XDgEroKchooXhNGj50oiVat782VXWObbikZVH1x8k",
  },
  icons: {
    icon: "/logo/logo.png",
    shortcut: "/logo/logo.png",
    apple: "/logo/logo.png",
  },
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
