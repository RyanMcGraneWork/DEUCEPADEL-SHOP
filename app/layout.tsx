import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CartProvider } from "@/hooks/useCart";
import TopBar from "@/components/TopBar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: "Deuce Padel - Premium Padel Sportswear",
  description: "Discover high-performance padel apparel designed for athletes who demand excellence. Shop our collection of premium tops, bottoms, and accessories.",
  keywords: "padel, sportswear, athletic wear, performance clothing, padel apparel",
  authors: [{ name: "Deuce Padel" }],
  openGraph: {
    title: "Deuce Padel - Premium Padel Sportswear",
    description: "High-performance padel apparel for athletes who demand excellence",
    url: "https://deucepadel.com",
    siteName: "Deuce Padel",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Deuce Padel",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deuce Padel - Premium Padel Sportswear",
    description: "High-performance padel apparel for athletes who demand excellence",
    images: ["/twitter-image.jpg"],
    creator: "@deucepadel",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased bg-white dark:bg-gray-900 text-brand-slate dark:text-white`}>
        <ThemeProvider>
          <CartProvider>
            <TopBar />
            <Nav />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
