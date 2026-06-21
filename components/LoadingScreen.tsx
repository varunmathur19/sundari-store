"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide loader after a delay to ensure everything is smooth
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); // 2 seconds minimum to show the beautiful logo

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white"
        >
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-lotus-pink/10 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-lotus-green/10 rounded-full blur-[100px] animate-pulse delay-700" />

          <div className="relative flex flex-col items-center">
            {/* Logo Container with Breathing Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [0.8, 1.1, 1],
                opacity: 1 
              }}
              transition={{ 
                duration: 1.2,
                ease: "easeOut",
                times: [0, 0.6, 1]
              }}
              className="relative w-32 h-32 sm:w-40 sm:h-40 mb-8"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-full h-full relative"
              >
                <Image
                  src="/_logo.png"
                  alt="Shakumbhari Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
              
              {/* Outer Glow Ring */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.5],
                  opacity: [0.5, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                className="absolute inset-0 border-2 border-lotus-pink rounded-full"
              />
            </motion.div>

            {/* Brand Name with Staggered Character Animation */}
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                className="font-serif text-3xl sm:text-4xl font-bold text-lotus-text-primary tracking-widest uppercase mb-4"
              >
             Sundari Store
              </motion.h2>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-lotus-text-secondary text-sm tracking-[0.3em] uppercase font-medium"
            >
              Pure Elegance
            </motion.p>

            {/* Progress Bar */}
            <div className="absolute bottom-[-60px] w-48 h-0.5 bg-lotus-border/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="w-full h-full bg-gradient-to-r from-transparent via-lotus-pink to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
