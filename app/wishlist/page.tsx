"use client";

import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/ProductCard";
import SectionWrapper from "@/components/SectionWrapper";
import Link from "next/link";
import PrimaryButton from "@/components/PrimaryButton";
import { motion } from "framer-motion";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <SectionWrapper stagger className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 min-h-[70vh]">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-serif text-4xl md:text-5xl font-bold text-lotus-text-primary mb-4"
        >
          Your Wishlist
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-lotus-text-secondary max-w-2xl mx-auto"
        >
          {wishlist.length > 0 
            ? "Your carefully curated selection of favorites." 
            : "You haven't saved any items yet."}
        </motion.p>
      </div>

      {wishlist.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col items-center justify-center text-center max-w-md mx-auto p-12 bg-white rounded-3xl shadow-sm border border-lotus-border/50"
        >
          <div className="w-20 h-20 bg-lotus-pink/10 text-lotus-pink rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-serif font-bold text-lotus-text-primary mb-3">Your wishlist is empty</h2>
          <p className="text-lotus-text-secondary mb-8 leading-relaxed">
            Discover our collection of beautiful, thoughtfully designed pieces and save your favorites here.
          </p>
          <Link href="/products" className="w-full">
            <PrimaryButton className="w-full justify-center">
              Explore Collection
            </PrimaryButton>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </SectionWrapper>
  );
}
