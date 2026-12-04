import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-poster",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Muhammad Yusuf Faturahman — Portfolio",
  description: "Web Developer & Informatics Engineering Student Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${anton.variable} ${caveat.variable} font-sans bg-[#09090b] text-zinc-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}