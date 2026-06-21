import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Sundari Store's shipping policy — free shipping on orders above ₹1999, 5-7 business days standard delivery, and easy 30-day returns on unworn items.",
  keywords: ["Sundari Store shipping", "free shipping india", "return policy ethnic wear", "order delivery"],
  openGraph: {
    title: "Shipping & Returns | Sundari Store",
    description: "Free shipping on orders above ₹1999. Easy 30-day returns. Learn everything about our policies.",
    url: "https://shakumbhari.com/shipping-returns",
  },
};

export default function ShippingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
