import type { Metadata } from "next";
import { Inter, Satisfy } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CategoryProvider } from "@/context/CategoryContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const satisfy = Satisfy({
  weight: "400",
  variable: "--font-satisfy",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Shakumbhari",
    default: "Shakumbhari | Premium Women's Ethnic Wear",
  },
  description: "Discover Shakumbhari – where elegance meets handcrafted heritage. Shop our curated collection of premium women's kurtis, kurta sets, co-ord sets, sarees, dresses, and ethnic wear. Free shipping above ₹1999.",
  keywords: ["women's ethnic wear", "premium kurtis india", "handcrafted fashion", "indian ethnic wear online", "shakumbhari clothing", "kurta sets for women", "co-ord sets women", "sarees online india", "women dresses"],
  authors: [{ name: "Shakumbhari" }],
  creator: "Shakumbhari",
  publisher: "Shakumbhari",
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL("https://shakumbhari.com"),
  openGraph: {
    title: "Shakumbhari | Premium Women's Ethnic Wear",
    description: "Discover premium handcrafted ethnic wear for women. Kurtis, kurta sets, co-ords, sarees and more — designed in India.",
    url: "https://shakumbhari.com",
    siteName: "Shakumbhari",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero/hero1.png", width: 1200, height: 630, alt: "Shakumbhari Women's Ethnic Wear" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shakumbhari | Premium Women's Ethnic Wear",
    description: "Premium handcrafted ethnic wear for women — designed in India.",
    images: ["/images/hero/hero1.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${satisfy.variable} h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col bg-lotus-bg text-lotus-text-primary w-full overflow-x-hidden">
        <CategoryProvider>
          <CartProvider>
            <WishlistProvider>
              <LoadingScreen />
              <Navbar />
              <main className="flex-grow w-full">{children}</main>
              <Footer />
              <WhatsAppFloat />
            </WishlistProvider>
          </CartProvider>
        </CategoryProvider>

      </body>
    </html>
  );
}


