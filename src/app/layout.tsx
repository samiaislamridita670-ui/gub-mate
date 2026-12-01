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
  title: {
    default: "GUB MATE | আপনার ক্যাম্পাস, আপনার মানুষ, আপনার কমিউনিটি",
    template: "%s | GUB MATE",
  },
  description:
    "GUB MATE হলো Green University of Bangladesh-এর শিক্ষার্থীদের জন্য একটি পূর্ণাঙ্গ বাংলা ক্যাম্পাস কমিউনিটি প্ল্যাটফর্ম। এখানে রক্তদাতা, বাসা ভাড়া, কেনাবেচা, টিউশন, চাকরি, ইন্টার্নশিপ এবং ক্যাম্পাসের বিভিন্ন সুযোগ খুঁজে পাওয়া যাবে।",
  keywords: [
    "GUB MATE",
    "Green University of Bangladesh",
    "জিইউবি শিক্ষার্থী",
    "শিক্ষার্থী কমিউনিটি",
    "ক্যাম্পাস প্ল্যাটফর্ম",
    "রক্তদান",
    "বাসা ভাড়া",
    "কেনাবেচা",
    "চাকরি ও ইন্টার্নশিপ",
    "টিউশন",
  ],
  applicationName: "GUB MATE",
  authors: [{ name: "GUB MATE টিম" }],
  openGraph: {
    title: "GUB MATE | আপনার ক্যাম্পাস, আপনার মানুষ, আপনার কমিউনিটি",
    description:
      "Green University of Bangladesh-এর সকল শিক্ষার্থীর জন্য একটি সংযুক্ত ক্যাম্পাস কমিউনিটি।",
    siteName: "GUB MATE",
    type: "website",
    locale: "bn_BD",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
