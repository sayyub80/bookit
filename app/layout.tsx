import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "BookIt - Book Amazing Experiences",
  description: "Discover and book unique travel experiences across India",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* This applies the Inter font to everything, sets a light gray background, 
        and ensures text is anti-aliased and optimized.
      */}
      <body className={`${inter.className} bg-slate-50 text-slate-800 antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}