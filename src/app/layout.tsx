import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { InventoryProvider } from "@/context/InventoryContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Instant Stationary | Quality Stationery & Office Supplies — Raipur",
  description:
    "Eco-friendly, Premium Quality Stationery at the Lowest Prices. Instant delivery for schools, offices, and bulk buyers.",
  keywords: [
    "instant stationary",
    "stationery raipur",
    "instant stationery",
    "wholesale stationery",
    "eco friendly pens",
    "recycled notebooks",
    "office stationery supplier raipur",
    "school stationery bulk",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${fraunces.variable}`}>
      <head>
        <Script
          src="https://www.google.com/recaptcha/enterprise.js?render=6Lct3RAuAAAAAGnOLFw_1sAuC36F0bQugphvOWzm"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-[#141416] antialiased selection:bg-[#B38E5D] selection:text-white">
        <AuthProvider>
          <InventoryProvider>
            <CartProvider>
              <WishlistProvider>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </WishlistProvider>
            </CartProvider>
          </InventoryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
