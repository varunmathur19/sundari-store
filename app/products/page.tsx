"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect, Suspense, useRef } from "react";
import productsData from "@/public/data/products.json";
import ProductCard from "@/components/ProductCard";
import SectionWrapper from "@/components/SectionWrapper";
import { motion } from "framer-motion";

import { useCategory } from "@/context/CategoryContext";

function ProductsContent() {
  const searchParams = useSearchParams();
  const { category, setCategory, subcategories, activeSubcategory, setActiveSubcategory } = useCategory();
  const router = useRouter();
  const initialized = useRef(false);

  // Filter States
  const [sortOption, setSortOption] = useState("featured");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const urlSubcategory = searchParams.get("subcategory");
    if (urlSubcategory) {
      setActiveSubcategory(urlSubcategory);
    }
  }, []);

  useEffect(() => {
    if (!initialized.current) return;
    const params = new URLSearchParams();
    if (activeSubcategory !== "all") {
      params.set("subcategory", activeSubcategory);
    }
    const queryString = params.toString();
    router.replace(`/products${queryString ? `?${queryString}` : ""}`, { scroll: false });
  }, [activeSubcategory]);

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]);
  };

  const filteredProducts = productsData.filter(p => {
    const categoryMatch = p.category === category;
    const subcategoryMatch = activeSubcategory === "all" || p.subcategory === activeSubcategory;
    const sizeMatch = selectedSizes.length === 0 || (p.sizes && p.sizes.some(s => selectedSizes.includes(s)));
    const priceMatch = p.price <= maxPrice;
    return categoryMatch && subcategoryMatch && sizeMatch && priceMatch;
  }).sort((a, b) => {
    if (sortOption === "price-asc") return a.price - b.price;
    if (sortOption === "price-desc") return b.price - a.price;
    return 0; // featured/default
  });

  return (
    <SectionWrapper stagger className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 min-h-[80vh]">
      {/* Header */}
      <div className="text-center mb-12 sm:mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="font-serif text-3xl md:text-5xl font-bold text-lotus-text-primary mb-4 capitalize"
        >
          Women's Collection
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[13px] tracking-wide text-lotus-text-secondary max-w-2xl mx-auto uppercase"
        >
          Curated selection of premium ethnic & western wear
        </motion.p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between border-b border-lotus-border/30 pb-4">
          <button 
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] uppercase text-lotus-text-primary"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters
          </button>
          <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-lotus-text-secondary">
            {filteredProducts.length} Items
          </div>
        </div>

        {/* ─── LEFT SIDEBAR (FILTERS) ─── */}
        <div className={`lg:w-64 flex-shrink-0 ${isMobileFilterOpen ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-28 space-y-10">
            
            {/* Category Filter */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-lotus-text-primary mb-5 border-b border-lotus-border/30 pb-2">
                Category
              </h3>
              <div className="relative">
                <select 
                  value={activeSubcategory}
                  onChange={(e) => setActiveSubcategory(e.target.value)}
                  className="w-full p-3.5 border border-lotus-border/40 text-[11px] font-bold tracking-widest uppercase text-lotus-text-primary bg-white outline-none cursor-pointer appearance-none focus:border-lotus-dark transition-colors"
                >
                  <option value="all">All Categories</option>
                  {subcategories.map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-lotus-text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            {/* Size Filter */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-lotus-text-primary mb-5 border-b border-lotus-border/30 pb-2">
                Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {allSizes.map(size => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`w-10 h-10 border flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${
                      selectedSizes.includes(size)
                        ? "border-lotus-dark bg-lotus-dark text-white"
                        : "border-lotus-border/40 text-lotus-text-secondary hover:border-lotus-dark hover:text-lotus-text-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-lotus-text-primary mb-5 border-b border-lotus-border/30 pb-2">
                Price (Under ₹{maxPrice})
              </h3>
              <input 
                type="range" 
                min="500" 
                max="10000" 
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-lotus-pink h-1 bg-lotus-border/30 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-lotus-text-secondary mt-3 font-bold tracking-widest">
                <span>₹500</span>
                <span>₹10,000</span>
              </div>
            </div>
            
          </div>
        </div>

        {/* ─── RIGHT SIDE (PRODUCTS) ─── */}
        <div className="flex-1">
          {/* Top Bar (Sort & Count) */}
          <div className="hidden lg:flex justify-between items-center mb-8 border-b border-lotus-border/30 pb-4">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-lotus-text-secondary">
              Showing {filteredProducts.length} Results
            </span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-lotus-text-primary">Sort By:</span>
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="text-[11px] font-bold tracking-widest uppercase text-lotus-text-secondary bg-transparent border-none outline-none cursor-pointer hover:text-lotus-pink transition-colors"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Mobile Sort Dropdown */}
          <div className="lg:hidden mb-6">
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full p-3 border border-lotus-border/30 text-[11px] font-bold tracking-widest uppercase text-lotus-text-primary bg-white outline-none"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-asc">Sort by: Price Low to High</option>
              <option value="price-desc">Sort by: Price High to Low</option>
            </select>
          </div>

          {/* Products Grid */}
          <motion.div 
            key={`${category}-${activeSubcategory}-${selectedSizes.join('-')}-${sortOption}-${maxPrice}`}
            initial="hidden" animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
            }}
            className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
          
          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 border border-lotus-border/20 bg-lotus-bg/10 rounded-xl">
              <span className="text-[11px] font-bold tracking-[0.3em] text-lotus-pink uppercase mb-4 block">No Matches</span>
              <p className="text-lotus-text-primary font-serif text-2xl mb-6">Try adjusting your filters.</p>
              <button 
                onClick={() => { setActiveSubcategory("all"); setSelectedSizes([]); setMaxPrice(10000); }}
                className="px-8 py-3 bg-white border border-lotus-dark text-lotus-dark text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-lotus-dark hover:text-white transition-all"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}


export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-lotus-border border-t-lotus-pink rounded-full animate-spin"></div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
