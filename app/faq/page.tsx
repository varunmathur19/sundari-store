"use client";

import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import { motion, AnimatePresence } from "framer-motion";

// Note: metadata must be in a server component; page-level SEO handled via layout template
// Title will render as "FAQ | Sun" from root layout template

const faqData = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        id: "q1",
        question: "How long will it take to receive my order?",
        answer: "Standard shipping typically takes 3-5 business days within India. For international orders, please allow 10-15 business days. You will receive a tracking link via email once your order has shipped."
      },
      {
        id: "q2",
        question: "Do you offer free shipping?",
        answer: "Yes! We offer free standard shipping on all domestic orders over ₹5,000. For orders below this amount, a flat shipping fee of ₹150 applies."
      },
      {
        id: "q3",
        question: "Can I change or cancel my order?",
        answer: "We process orders quickly, but if you need to make a change, please contact us via WhatsApp or email within 2 hours of placing your order. Once an order has been shipped, it cannot be canceled."
      }
    ]
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        id: "q4",
        question: "What is your return policy?",
        answer: "We want you to love your Shakumbhari pieces! We accept returns of unworn, unwashed items with original tags still attached within 30 days of delivery. Please note that sale items are final sale."
      },
      {
        id: "q5",
        question: "How do I start a return?",
        answer: "To initiate a return, simply contact our support team on WhatsApp with your order number. We will guide you through the process and provide a return shipping label if applicable."
      }
    ]
  },
  {
    category: "Products & Sizing",
    questions: [
      {
        id: "q6",
        question: "How do I know which size to choose?",
        answer: "Each product page includes a detailed size guide. Our clothing generally runs true to age, but if you're between sizes, we recommend sizing up for a more comfortable fit that lasts longer."
      },
      {
        id: "q7",
        question: "Are your fabrics organic?",
        answer: "Sustainability is at our core. 90% of our collection is made from 100% organic cotton or eco-friendly linen. We prioritize fabrics that are soft on children's skin and kind to the planet."
      }
    ]
  }
];

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-lotus-border/60 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group transition-all"
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? "text-lotus-pink" : "text-lotus-text-primary group-hover:text-lotus-pink"}`}>
          {question}
        </span>
        <span className={`flex-shrink-0 ml-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          <svg className={`w-5 h-5 ${isOpen ? "text-lotus-pink" : "text-lotus-text-secondary"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-lotus-text-secondary leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <SectionWrapper stagger className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 min-h-[80vh]">
      <div className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-4xl md:text-5xl font-bold text-lotus-text-primary mb-4"
        >
          Frequently Asked Questions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-lotus-text-primary/70 max-w-2xl mx-auto font-medium"
        >
          Everything you need to know about your Sundari Store experience.
        </motion.p>
      </div>

      <div className="space-y-12">
        {faqData.map((section, idx) => (
          <motion.div
            key={section.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-lotus-pink mb-6">
              {section.category}
            </h2>
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl border border-lotus-border/40 px-6 sm:px-8">
              {section.questions.map((item) => (
                <FAQItem key={item.id} question={item.question} answer={item.answer} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-20 text-center p-12 bg-lotus-bg rounded-[2.5rem] border border-lotus-border/30 relative overflow-hidden"
      >
        <div className="relative z-10">
          <h3 className="text-2xl font-serif font-bold text-lotus-text-primary mb-4">Still have questions?</h3>
          <p className="text-lotus-text-secondary mb-8">
            Our friendly team is here to help you via WhatsApp or email.
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-lotus-pink text-white rounded-2xl font-medium shadow-lg shadow-lotus-pink/20 hover:shadow-xl hover:shadow-lotus-pink/30 hover:scale-[1.02] transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Contact Support
          </a>
        </div>
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-lotus-pink/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-48 h-48 bg-lotus-accent/10 rounded-full blur-3xl"></div>
      </motion.div>
    </SectionWrapper>
  );
}
