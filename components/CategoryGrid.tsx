"use client";

import Image from "next/image";
import { useCategory } from "@/context/CategoryContext";
import { motion } from "framer-motion";
import categoriesData from "@/public/data/categories.json";

export default function CategoryGrid() {
  const { setCategory, setActiveSubcategory } = useCategory();

  const categories = categoriesData;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-lotus-text-primary tracking-tight">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setActiveSubcategory(cat.id as any)}
              className="relative aspect-square overflow-hidden group cursor-pointer"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-6 left-0 right-0 text-center">
                <span className="text-white text-[12px] sm:text-[14px] font-bold tracking-[0.3em] uppercase drop-shadow-md">
                  {cat.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
