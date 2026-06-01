import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fareboos — Building Africa's Commerce Infrastructure",
  description:
    "Fareboos is a holding brand building software for African commerce — logistics, payments, and beyond.",
  openGraph: {
    title: "Fareboos",
    description: "Building Africa's Commerce Infrastructure",
    url: "https://fareboos.com",
    siteName: "Fareboos",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fareboos",
    description: "Building Africa's Commerce Infrastructure",
  },
  metadataBase: new URL("https://fareboos.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#080a0e] text-[#f0f0f0]">
        {children}
      </body>
    </html>
  );
}
