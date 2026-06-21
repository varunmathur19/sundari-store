import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Shakumbhari. Reach us via WhatsApp, email, or visit our studio in Jaipur. We're happy to help with orders, styling queries, and more.",
  keywords: ["contact Shakumbhari", "women's fashion support", "order help", "ethnic wear shop India", "WhatsApp order"],
  openGraph: {
    title: "Contact Us | Shakumbhari",
    description: "Reach out to Shakumbhari for order support, styling help, or any questions. We respond promptly via WhatsApp.",
    url: "https://shakumbhari.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
