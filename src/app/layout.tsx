import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sony WH-1000XM6",
  description: "Silence, perfected. Hear only what matters. Flagship wireless noise cancelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased selection:bg-[#0050FF] selection:text-white bg-[#050505]`}
      >
        {children}
      </body>
    </html>
  );
}
