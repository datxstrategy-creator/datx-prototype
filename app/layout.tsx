import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  other: {
    "business-profile-verification": "M_rUl8F6fubI5d6dJYM4Nq6DJOFAZnFfvYqf4nYBWk4",
  },
  title: "DATX | Digital Assets Treasury Platform",
  description:
    "Institutional-grade digital asset treasury strategy analysis for public companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body>{children}</body>
      <GoogleAnalytics gaId="G-LD7YEG06HD" />
    </html>
  );
}
