import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women's Collection",
  description: "Browse Sundari Store's complete collection of premium women's ethnic wear — kurtis, kurta sets, co-ord sets, sarees, dresses, skirts, and tops. Free shipping on orders above ₹1999.",
  keywords: ["women's ethnic wear", "kurtis online", "kurta sets", "co-ord sets india", "sarees", "women dresses india", "sundari store collection"],
  openGraph: {
    title: "Women's Collection | Sundari Store",
    description: "Shop premium handcrafted ethnic wear for women. Kurtis, kurta sets, co-ords, sarees and more.",
    url: "https://sundaristore.com/products",
    images: [{ url: "/images/hero/hero1.png", width: 1200, height: 630, alt: "Sundari Store Women's Collection" }],
  },
  twitter: { card: "summary_large_image", title: "Women's Collection | Sundari Store", description: "Shop premium handcrafted ethnic wear for women." },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
