"use client";

import SectionWrapper from "@/components/SectionWrapper";
import { motion } from "framer-motion";
import Link from "next/link";
import PrimaryButton from "@/components/PrimaryButton";

export default function ShippingReturnsPage() {
  const sections = [
    {
      title: "Shipping Policy",
      content: [
        {
          heading: "Domestic Shipping (India)",
          text: "We offer standard shipping across India. Orders are typically processed within 24-48 hours. Once shipped, you can expect delivery within 3-5 business days. Free shipping is available on all orders above ₹5,000."
        },
        {
          heading: "International Shipping",
          text: "We currently ship to select international locations. International shipping rates are calculated at checkout based on weight and destination. Delivery times vary but generally take between 10-15 business days."
        },
        {
          heading: "Order Tracking",
          text: "Once your order is dispatched, you will receive a confirmation email and WhatsApp message with a tracking number and a link to track your package in real-time."
        }
      ]
    },
    {
      title: "Returns & Exchanges",
      content: [
        {
          heading: "30-Day Return Policy",
          text: "We want you to be completely satisfied with your purchase. If for any reason you are not happy, you can return unworn, unwashed items with original tags attached within 30 days of delivery."
        },
        {
          heading: "How to Initiate a Return",
          text: "To start a return, please contact our support team via WhatsApp with your order number. We will provide you with a return authorization and instructions on where to send your package."
        },
        {
          heading: "Exchanges",
          text: "Need a different size? The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item."
        },
        {
          heading: "Refunds",
          text: "Once we receive and inspect your return, we will notify you if the refund was approved. If approved, you’ll be automatically refunded on your original payment method within 7-10 business days."
        }
      ]
    }
  ];

  return (
    <SectionWrapper stagger className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-[80vh]">
      <div className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-4xl md:text-5xl font-bold text-lotus-text-primary mb-4"
        >
          Shipping & Returns
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-lotus-text-secondary"
        >
          Everything you need to know about delivery and our hassle-free returns.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {sections.map((section, idx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
          >
            <h2 className="font-serif text-2xl font-bold text-lotus-text-primary mb-8 pb-4 border-b border-lotus-pink/20">
              {section.title}
            </h2>
            <div className="space-y-8">
              {section.content.map((item, i) => (
                <div key={i}>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-lotus-pink mb-2">
                    {item.heading}
                  </h3>
                  <p className="text-lotus-text-secondary leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mt-24 p-8 md:p-12 bg-white/50 backdrop-blur-sm rounded-[2.5rem] border border-lotus-border/40 text-center"
      >
        <h3 className="text-2xl font-serif font-bold text-lotus-text-primary mb-4">Damaged or Incorrect Items?</h3>
        <p className="text-lotus-text-secondary mb-8 max-w-2xl mx-auto">
          In the rare case that your order arrives damaged or you receive the wrong item, please contact us immediately. We will prioritize your request and ensure a replacement is sent out right away at no additional cost to you.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/faq">
            <button className="px-8 py-3 bg-white text-lotus-text-primary border border-lotus-border rounded-2xl font-medium hover:border-lotus-pink hover:text-lotus-pink transition-all">
              Check FAQ
            </button>
          </Link>
          <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
            <PrimaryButton>
              Contact Support
            </PrimaryButton>
          </a>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
