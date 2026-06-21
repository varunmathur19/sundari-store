"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import promoBannersData from "@/public/data/promoBanners.json";

export default function PromoBanners() {
  const banners = promoBannersData;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#fff5f7]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {banners.map((banner, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden group"
            >
              <Image 
                src={banner.image} 
                alt={banner.title} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-white text-[10px] font-bold tracking-[0.4em] uppercase mb-4 drop-shadow-md">
                  {banner.subtitle}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-8 drop-shadow-lg max-w-[280px]">
                  {banner.title}
                </h3>
                <Link href={banner.link}>
                  <button className="px-8 py-3 border border-white text-white text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-lotus-dark transition-all duration-500">
                    Shop Now
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
