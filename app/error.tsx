"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Glitch text effect component ── */
function GlitchText({ text }: { text: string }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block">
      <span
        className={`font-serif text-[8rem] sm:text-[12rem] font-bold leading-none bg-gradient-to-br from-rose-400 via-pink-500 to-lotus-accent bg-clip-text text-transparent transition-all duration-75 ${
          glitch ? "translate-x-1 opacity-80" : ""
        }`}
      >
        {text}
      </span>
      {glitch && (
        <>
          <span
            className="absolute inset-0 font-serif text-[8rem] sm:text-[12rem] font-bold leading-none text-cyan-400/50 -translate-x-1"
            aria-hidden
          >
            {text}
          </span>
          <span
            className="absolute inset-0 font-serif text-[8rem] sm:text-[12rem] font-bold leading-none text-rose-500/50 translate-x-1"
            aria-hidden
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}

/* ── Animated dots loader ── */
function Dots() {
  return (
    <div className="flex gap-1.5 items-center">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-lotus-pink"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

/* ── Step item in the "what happened" timeline ── */
function TimelineStep({
  icon,
  label,
  sublabel,
  status,
}: {
  icon: string;
  label: string;
  sublabel: string;
  status: "done" | "error" | "pending";
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 mt-0.5 ${
          status === "done"
            ? "bg-emerald-100 text-emerald-600"
            : status === "error"
            ? "bg-rose-100 text-rose-500"
            : "bg-lotus-pink/10 text-lotus-pink"
        }`}
      >
        {status === "pending" ? <Dots /> : <span>{icon}</span>}
      </div>
      <div>
        <p
          className={`text-sm font-semibold ${
            status === "error"
              ? "text-rose-500"
              : "text-lotus-text-primary"
          }`}
        >
          {label}
        </p>
        <p className="text-xs text-lotus-text-secondary">{sublabel}</p>
      </div>
    </div>
  );
}

interface ErrorProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function Error({ error, unstable_retry }: ErrorProps) {
  useEffect(() => {
    console.error("[Shakumbhari Error]", error);
  }, [error]);

  const [retrying, setRetrying] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  function handleRetry() {
    if (retrying) return;
    setRetrying(true);
    setRetryCount((c) => c + 1);
    setTimeout(() => {
      setRetrying(false);
      unstable_retry();
    }, 1200);
  }

  return (
    <div className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-lotus-bg px-4 py-20">
      {/* ── Ambient blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-rose-400/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-lotus-pink/10 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
      >
        {/* Glitch "500" */}
        <div className="relative mb-4 select-none">
          <GlitchText text="500" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-rose-400/20 rounded-full blur-xl" />
        </div>

        {/* Tag pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-5 px-5 py-2 bg-rose-50 border border-rose-200 rounded-full flex items-center gap-2"
        >
          <svg className="w-3.5 h-3.5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-[10px] font-bold tracking-[0.2em] text-rose-500 uppercase">
            Something Went Wrong
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="font-serif text-3xl sm:text-4xl font-bold text-lotus-text-primary mb-4 leading-tight"
        >
          Our thread{" "}
          <span className="bg-gradient-to-r from-rose-500 to-lotus-accent bg-clip-text text-transparent">
            snapped for a moment
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-lotus-text-secondary text-base sm:text-lg mb-8 max-w-md leading-relaxed"
        >
          An unexpected error occurred while loading this page. Our team has been notified.
          You can try again or head back home.
        </motion.p>

        {/* Error digest (if available) */}
        {error.digest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mb-6 px-4 py-2.5 bg-white/60 border border-lotus-border/30 rounded-xl flex items-center gap-2 text-xs text-lotus-text-secondary font-mono"
          >
            <svg className="w-3.5 h-3.5 text-lotus-text-secondary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Error ID: <span className="text-lotus-text-primary">{error.digest}</span>
          </motion.div>
        )}

        {/* What happened timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="w-full bg-white/60 backdrop-blur-md border border-lotus-border/30 rounded-2xl p-6 mb-8 text-left"
        >
          <p className="text-xs font-bold tracking-widest text-lotus-text-secondary/50 uppercase mb-4">
            What happened
          </p>
          <div className="flex flex-col gap-4">
            <TimelineStep
              icon="✓"
              label="Request received"
              sublabel="Your request reached our server"
              status="done"
            />
            <TimelineStep
              icon="✓"
              label="Route matched"
              sublabel="The page route was found"
              status="done"
            />
            <TimelineStep
              icon="✕"
              label="Rendering failed"
              sublabel="An unexpected error occurred while building the page"
              status="error"
            />
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
        >
          <motion.button
            onClick={handleRetry}
            disabled={retrying}
            whileHover={{ scale: retrying ? 1 : 1.04, boxShadow: retrying ? "" : "0 0 30px rgba(236,72,153,0.35)" }}
            whileTap={{ scale: retrying ? 1 : 0.97 }}
            className={`w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-sm tracking-wide shadow-xl flex items-center justify-center gap-2 transition-all ${
              retrying
                ? "bg-lotus-pink/40 text-white cursor-not-allowed"
                : "bg-gradient-to-r from-lotus-pink to-lotus-accent text-white shadow-lotus-pink/25"
            }`}
          >
            <AnimatePresence mode="wait">
              {retrying ? (
                <motion.span
                  key="retrying"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <motion.svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </motion.svg>
                  Retrying…
                </motion.span>
              ) : (
                <motion.span
                  key="retry"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Try Again {retryCount > 0 ? `(${retryCount})` : ""}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-lotus-text-primary rounded-2xl font-bold text-sm border-2 border-lotus-border hover:border-lotus-pink/40 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Go Home
            </motion.button>
          </Link>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-8 text-xs text-lotus-text-secondary/50"
        >
          If this keeps happening,{" "}
          <Link href="/contact" className="text-lotus-pink hover:underline">
            contact our support team
          </Link>
          .
        </motion.p>
      </motion.div>
    </div>
  );
}
