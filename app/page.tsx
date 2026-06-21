"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import productsData from "@/public/data/products.json";
import homepageData from "@/public/data/homepage.json";
import SectionWrapper from "@/components/SectionWrapper";
import { useCategory } from "@/context/CategoryContext";
import ProductSlider from "@/components/ProductSlider";
import PromoBanners from "@/components/PromoBanners";
import CategoryGrid from "@/components/CategoryGrid";
import InstagramFeed from "@/components/InstagramFeed";
import Testimonials from "@/components/Testimonials";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Home() {
  const { category } = useCategory();
  const allProducts = productsData.filter(p => p.category === category);
  const newArrivals = allProducts.slice(0, 8);
  const featuredProducts = allProducts.slice(8, 16);

  const slides = (homepageData as any).hero.slides;
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[idx];

  return (
    <div className="flex flex-col w-full relative bg-white overflow-x-hidden">

      {/* ════════════════════ 1. HERO CINEMATIC SLIDER ════════════════════ */}
      <section className="relative w-full h-[100svh] min-h-[600px] flex items-end overflow-hidden bg-[#1a1a1a]">

        {/* Background images */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slides[idx].buttonLink ? (homepageData as any).hero.images[idx] : (homepageData as any).hero.images[0]}
              alt="Shakumbhari hero"
              fill priority
              className="object-cover object-top"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlays — bottom-heavy for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent z-10" />

        {/* Hero Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pb-16 sm:pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10 }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="max-w-2xl"
            >
              <motion.span variants={itemVariants} className="inline-block text-[10px] font-bold tracking-[0.5em] text-white/70 uppercase mb-5">
                {slide.subtitle}
              </motion.span>

              <motion.h1 variants={itemVariants} className="font-serif text-4xl sm:text-6xl md:text-7xl font-medium text-white leading-[1.1] mb-6 whitespace-pre-line">
                {slide.title}
              </motion.h1>

              <motion.p variants={itemVariants} className="text-white/70 text-[14px] sm:text-[15px] tracking-wide leading-relaxed mb-10 max-w-lg">
                {slide.desc}
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Link href={slide.buttonLink}>
                  <button className="px-6 sm:px-10 py-3 sm:py-4 bg-white text-lotus-dark text-[10px] sm:text-[11px] font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase hover:bg-lotus-pink hover:text-white transition-all duration-500 shadow-2xl">
                    {slide.buttonText}
                  </button>
                </Link>
                <Link href="/products" className="hidden sm:inline-block text-white/60 text-[11px] font-bold tracking-widest uppercase hover:text-white transition-colors border-b border-white/30 pb-0.5">
                  View All
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Slide indicators */}
          <div className="flex items-center gap-2 mt-10">
            {slides.map((_: any, i: number) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`transition-all duration-500 rounded-full ${i === idx ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute right-8 bottom-10 z-20 flex flex-col items-center gap-2 hidden sm:flex"
        >
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-0 h-1/2 bg-white/60"
            />
          </div>
          <span className="text-[9px] font-bold tracking-[0.3em] text-white/40 uppercase [writing-mode:vertical-rl]">Scroll</span>
        </motion.div>
      </section>

      {/* ════════════════════ 2. MARQUEE ════════════════════ */}
      <div className="py-5 bg-lotus-dark border-y border-white/5 overflow-hidden">
        <div className="flex animate-[marquee_35s_linear_infinite] whitespace-nowrap">
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex items-center gap-16 px-8 flex-shrink-0">
              {(homepageData as any).marquee.map((text: string, i: number) => (
                <span key={`${rep}-${i}`} className="text-[10px] font-bold tracking-[0.35em] text-white/40 uppercase flex items-center gap-4">
                  <span className="w-1 h-1 rounded-full bg-lotus-pink/60 flex-shrink-0" />
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════ 3. NEW ARRIVALS ════════════════════ */}
      <ProductSlider
        title="New Season Arrivals"
        subtitle="Collection 2026"
        products={newArrivals}
      />

      {/* ════════════════════ 4. PROMO BANNERS ════════════════════ */}
      <PromoBanners />

      {/* ════════════════════ 5. SHOP BY CATEGORY ════════════════════ */}
      <CategoryGrid />

      {/* ════════════════════ 6. TRENDING ════════════════════ */}
      <ProductSlider
        title="Trending Pieces"
        subtitle="Loved by Many"
        products={featuredProducts}
      />

      {/* ════════════════════ 7. STATS BAR ════════════════════ */}
      <section className="py-20 bg-lotus-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.08),transparent_70%)]" />
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10 text-center">
            {((homepageData as any).stats as Array<{value: string; label: string}>).map((s, i) => (
              <div key={i} className="py-8 sm:py-0 px-6 flex flex-col items-center gap-2">
                <span className="font-serif text-4xl md:text-5xl font-medium text-white">{s.value}</span>
                <span className="text-[10px] font-bold tracking-[0.3em] text-white/35 uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ 8. WHY CHOOSE US ════════════════════ */}
      <SectionWrapper stagger className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-lotus-pink font-bold text-[10px] tracking-[0.4em] uppercase mb-4 block">Our Promise</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-lotus-text-primary tracking-tight">Why Choose Sundari Store?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {((homepageData as any).whyChooseUs as Array<{title: string; desc: string}>).map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group p-10 border border-lotus-border/20 hover:border-lotus-pink/30 transition-all duration-500 hover:shadow-xl hover:shadow-lotus-pink/5 bg-white"
              >
                <div className="w-10 h-[2px] bg-lotus-pink mb-6 transition-all duration-500 group-hover:w-16" />
                <h3 className="text-[12px] font-bold tracking-[0.25em] uppercase text-lotus-text-primary mb-4">{item.title}</h3>
                <p className="text-lotus-text-secondary text-[14px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ════════════════════ 9. TESTIMONIALS ════════════════════ */}
      <Testimonials />

      {/* ════════════════════ 10. INSTAGRAM FEED ════════════════════ */}
      <InstagramFeed />

      {/* ════════════════════ 11. NEWSLETTER CTA ════════════════════ */}
      <NewsletterSection />

    </div>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "duplicate" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) { setStatus("error"); setErrorMsg(data.error || "Something went wrong."); return; }
      if (data.message === "already_subscribed") { setStatus("duplicate"); return; }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <section className="py-28 bg-lotus-bg/30 border-t border-lotus-border/20 text-center relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-lotus-pink/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-lotus-accent/5 rounded-full blur-3xl" />
      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <span className="text-[10px] font-bold tracking-[0.4em] text-lotus-pink uppercase mb-4 block">Stay in the Loop</span>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-lotus-text-primary mb-5 tracking-tight">
          First Access to New Collections
        </h2>
        <p className="text-lotus-text-secondary text-[14px] leading-relaxed mb-10 max-w-md mx-auto">
          Subscribe and be the first to discover new arrivals, festive edits, and exclusive members-only offers.
        </p>

        {status === "success" ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto">
              <svg className="w-7 h-7 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-lotus-text-primary font-semibold text-[15px]">You're subscribed!</p>
            <p className="text-lotus-text-secondary text-[13px]">Check your inbox for a welcome email from Shakumbhari.</p>
          </motion.div>
        ) : status === "duplicate" ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-lotus-pink font-semibold text-[14px]">You're already subscribed. 🌸</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 border border-lotus-border/40 px-6 py-4 text-[13px] text-lotus-text-primary bg-white outline-none focus:border-lotus-dark transition-colors"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-8 py-4 bg-lotus-dark text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-lotus-pink transition-all duration-500 whitespace-nowrap disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {status === "loading" ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Subscribing...</>
              ) : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="mt-3 text-red-500 text-[12px]">{errorMsg}</p>
        )}
        <p className="text-[10px] text-lotus-text-secondary/40 tracking-wider mt-5 uppercase">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
