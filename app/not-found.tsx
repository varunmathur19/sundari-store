"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Floating petal particle ── */
function Petal({ delay, x, size }: { delay: number; x: number; size: number }) {
  return (
    <motion.div
      className="absolute top-0 pointer-events-none select-none"
      style={{ left: `${x}%` }}
      initial={{ y: -60, opacity: 0, rotate: 0 }}
      animate={{
        y: "110vh",
        opacity: [0, 0.7, 0.7, 0],
        rotate: [0, 120, 240, 360],
        x: [0, 30, -20, 10],
      }}
      transition={{
        duration: 8 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-lotus-pink/30"
      >
        <path
          d="M12 2C6 2 2 7 2 12C8 12 12 8 12 2Z"
          fill="currentColor"
        />
        <path
          d="M12 2C18 2 22 7 22 12C16 12 12 8 12 2Z"
          fill="currentColor"
          opacity="0.7"
        />
        <path
          d="M12 22C6 22 2 17 2 12C8 12 12 16 12 22Z"
          fill="currentColor"
          opacity="0.5"
        />
        <path
          d="M12 22C18 22 22 17 22 12C16 12 12 16 12 22Z"
          fill="currentColor"
          opacity="0.4"
        />
      </svg>
    </motion.div>
  );
}

const quickLinks = [
  { label: "Women's Collection", href: "/products", icon: "👗" },
  { label: "All Products", href: "/products", icon: "🛍️" },
  { label: "Contact Us", href: "/contact", icon: "💬" },
];

const petals = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  delay: i * 0.7,
  x: Math.random() * 100,
  size: 12 + Math.random() * 20,
}));

export default function NotFound() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-lotus-bg px-4 py-20">

      {/* ── Ambient blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-lotus-pink/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-lotus-accent/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-lotus-green/20 rounded-full blur-[80px]" />
      </div>

      {/* ── Falling petals ── */}
      {mounted && petals.map((p) => (
        <Petal key={p.id} delay={p.delay} x={p.x} size={p.size} />
      ))}

      {/* ── Main card ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
      >
        {/* Big 404 */}
        <div className="relative mb-6 select-none">
          <motion.span
            className="block font-serif text-[10rem] sm:text-[14rem] font-bold leading-none bg-gradient-to-br from-lotus-pink via-pink-300 to-lotus-accent bg-clip-text text-transparent"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            404
          </motion.span>
          {/* shadow/glow under number */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-8 bg-lotus-pink/20 rounded-full blur-2xl" />
        </div>

        {/* Tag pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-5 px-5 py-2 bg-lotus-pink/10 backdrop-blur-md border border-lotus-pink/20 rounded-full flex items-center gap-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lotus-pink opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-lotus-pink" />
          </span>
          <span className="text-[10px] font-bold tracking-[0.2em] text-lotus-pink uppercase">
            Page Not Found
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-serif text-3xl sm:text-4xl font-bold text-lotus-text-primary mb-4 leading-tight"
        >
          Oops! This page wandered{" "}
          <span className="bg-gradient-to-r from-lotus-pink to-lotus-accent bg-clip-text text-transparent">
            off the rack
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lotus-text-secondary text-base sm:text-lg mb-10 max-w-md leading-relaxed"
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to something beautiful.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 mb-12 w-full sm:w-auto"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(236,72,153,0.35)" }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-lotus-pink to-lotus-accent text-white rounded-2xl font-bold text-sm tracking-wide shadow-xl shadow-lotus-pink/25 flex items-center justify-center gap-2 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back to Home
            </motion.button>
          </Link>
          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-lotus-text-primary rounded-2xl font-bold text-sm border-2 border-lotus-border hover:border-lotus-pink/40 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Browse Collection
            </motion.button>
          </Link>
        </motion.div>

        {/* Quick links grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="w-full"
        >
          <p className="text-xs font-bold tracking-widest text-lotus-text-secondary/50 uppercase mb-4">
            Or explore these
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickLinks.map((link, i) => (
              <Link key={link.href} href={link.href}>
                <motion.div
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative overflow-hidden bg-white/70 backdrop-blur-md border border-lotus-border/40 rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer transition-all hover:border-lotus-pink/30 hover:shadow-lg hover:shadow-lotus-pink/10"
                >
                  <AnimatePresence>
                    {hovered === i && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-lotus-pink/5 to-lotus-accent/5"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="text-2xl">{link.icon}</span>
                  <span className="text-xs font-semibold text-lotus-text-primary text-center leading-tight">
                    {link.label}
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
