import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your selected Shakumbhari pieces and place your order. Secure checkout via WhatsApp and email confirmation.",
  openGraph: {
    title: "Shopping Cart | Shakumbhari",
    description: "Complete your order of premium ethnic wear. Easy checkout via WhatsApp.",
    url: "https://shakumbhari.com/cart",
  },
  robots: { index: false, follow: false },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
