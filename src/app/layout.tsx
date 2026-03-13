import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "EDU Marketplace — East Delta University Student Marketplace",
  description: "Shop from verified East Delta University student sellers. Discover handmade crafts, clothing, electronics, books, food, and more from student entrepreneurs.",
  keywords: "East Delta University, student marketplace, EDU, e-commerce, student sellers, university shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="page-content">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
