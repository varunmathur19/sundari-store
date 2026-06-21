import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to all your questions about Sundari Store — orders, shipping timelines, return policy, size guides, and fabric care for our premium ethnic wear.",
  keywords: ["Sundari Store FAQ", "order questions", "return policy", "shipping India", "size guide women ethnic wear"],
  openGraph: {
    title: "Frequently Asked Questions | Sundari Store",
    description: "Everything you need to know about shopping at Sundari store — from orders and shipping to returns and fabric care.",
    url: "https://shakumbhari.com/faq",
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
