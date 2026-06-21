"use client";

import { motion } from "framer-motion";
import { Product } from "@/context/CartContext";
import ProductCard from "./ProductCard";
import { useRef } from "react";
import Link from "next/link";

interface ProductSliderProps {
  title: string;
  products: Product[];
  subtitle?: string;
}

export default function ProductSlider({ title, products, subtitle }: ProductSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          {subtitle && (
            <span className="text-lotus-pink text-[10px] font-bold tracking-[0.3em] uppercase mb-3 block">
              {subtitle}
            </span>
          )}
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-lotus-text-primary tracking-tight">
            {title}
          </h2>
        </div>

        <div className="relative group/slider">
          {/* Scroll Buttons */}
          <button 
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-md flex items-center justify-center rounded-full shadow-lg opacity-0 group-hover/slider:opacity-100 transition-opacity hidden sm:flex"
          >
            <svg className="w-6 h-6 text-lotus-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/80 backdrop-blur-md flex items-center justify-center rounded-full shadow-lg opacity-0 group-hover/slider:opacity-100 transition-opacity hidden sm:flex"
          >
            <svg className="w-6 h-6 text-lotus-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-8 scroll-smooth snap-x"
          >
            {products.map((product) => (
              <div key={product.id} className="min-w-[280px] sm:min-w-[320px] snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link href="/products">
            <button className="px-10 py-3 border border-lotus-dark text-lotus-dark text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-lotus-dark hover:text-white transition-all duration-500">
              View All Collection
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
