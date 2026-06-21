"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import productsData from "@/public/data/products.json";
import ProductSlider from "@/components/ProductSlider";
import { useRouter } from "next/navigation";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = productsData.find((p) => p.id === id);
  const { cart, addToCart } = useCart();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("S");
  const [mainImage, setMainImage] = useState(product?.image || "");
  const [activeAccordion, setActiveAccordion] = useState<string | null>("description");
  const [addedToCart, setAddedToCart] = useState(false);

  // Buy it Now modal state
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [buyName, setBuyName] = useState("");
  const [buyEmail, setBuyEmail] = useState("");
  const [buySubmitting, setBuySubmitting] = useState(false);
  const [buyDone, setBuyDone] = useState(false);
  const [buyError, setBuyError] = useState<string | null>(null);

  if (!product) return <div className="py-40 text-center">Product not found</div>;

  const gallery = product.images || [product.image];
  const sizes = product.sizes || ["XS", "S", "M", "L", "XL", "XXL"];

  // Check if this product (any size) is already in the cart
  const isInCart = cart.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    if (isInCart) {
      router.push("/cart");
      return;
    }
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyName.trim() || !buyEmail.trim()) return;
    setBuySubmitting(true);
    setBuyError(null);

    const orderLines = [
      `Order via Sundari Store `,
      `Product: ${product.name}`,
      `Size: ${selectedSize}`,
      `Qty: ${quantity}`,
      `Price: ₹${(product.price * quantity).toLocaleString()}`,
      `Name: ${buyName}`,
      `Email: ${buyEmail}`,
    ];

    // Send email notification
    try {
      await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: buyName,
          email: buyEmail,
          product: product.name,
          size: selectedSize,
          quantity,
          price: product.price * quantity,
          image: product.image,
        }),
      });
    } catch (_) {}

    // Open WhatsApp
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";
    const waMsg = encodeURIComponent(orderLines.join("\n"));
    window.open(`https://wa.me/${waNumber}?text=${waMsg}`, "_blank");

    setBuySubmitting(false);
    setBuyDone(true);
  };

  const accordions = [
    { id: "description", title: "PRODUCT DESCRIPTION", content: product.details || product.description },
    { id: "fabric", title: "FABRIC & CARE", content: product.fabricCare || "Made from premium material. Hand wash recommended." },
    { id: "shipping", title: "SHIPPING & RETURNS", content: product.shipping || "Standard shipping policies apply." },
  ];

  return (
    <div className="bg-white min-h-screen pt-32 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumbs */}
        <nav className="flex text-[10px] tracking-[0.2em] uppercase text-lotus-text-secondary mb-12">
          <Link href="/" className="hover:text-lotus-pink">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-lotus-pink">Collection</Link>
          <span className="mx-2">/</span>
          <span className="text-lotus-text-primary">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24">
              {gallery.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`relative min-w-[80px] aspect-[3/4] cursor-pointer border-2 transition-all duration-300 ${mainImage === img ? "border-lotus-pink" : "border-transparent opacity-70 hover:opacity-100"}`}
                >
                  <Image src={img} alt={`Thumb ${i}`} fill className="object-cover" />
                </div>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative aspect-[3/4] bg-lotus-bg/10 overflow-hidden">
              <Image
                src={mainImage}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="mb-8">
              <span className="text-[10px] font-bold tracking-[0.3em] text-lotus-pink uppercase mb-3 block">SHAKUMBHARI EXCLUSIVE</span>
              <h1 className="font-serif text-3xl md:text-5xl font-medium text-lotus-text-primary leading-tight mb-4">{product.name}</h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-medium text-lotus-text-primary">₹{product.price.toLocaleString()}</span>
                <span className="text-[10px] text-lotus-text-secondary tracking-widest uppercase">Inclusive of all taxes</span>
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold tracking-widest uppercase text-lotus-text-primary">Select Size</span>
                <button className="text-[10px] font-bold tracking-widest uppercase text-lotus-pink border-b border-lotus-pink pb-0.5">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[50px] h-12 border transition-all duration-300 text-[12px] font-bold ${
                      selectedSize === size
                        ? "bg-lotus-dark text-white border-lotus-dark"
                        : "bg-white text-lotus-text-primary border-lotus-border/40 hover:border-lotus-dark"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Actions */}
            <div className="flex flex-col gap-4 mb-12">
              <div className="flex gap-4">
                <div className="flex items-center border border-lotus-border/40 h-14 px-6 gap-8">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-xl">&minus;</button>
                  <span className="text-sm font-bold w-4 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="text-xl">&#43;</button>
                </div>

                {/* Add to Cart / Go to Cart */}
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 h-14 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 shadow-xl ${
                    isInCart
                      ? "bg-lotus-pink text-white hover:bg-lotus-accent"
                      : addedToCart
                      ? "bg-green-600 text-white"
                      : "bg-lotus-dark text-white hover:bg-lotus-accent"
                  }`}
                >
                  {isInCart ? "Go to Cart →" : addedToCart ? "Added ✓" : "Add to Cart"}
                </button>
              </div>

              {/* Buy it Now */}
              <button
                onClick={() => setShowBuyModal(true)}
                className="h-14 w-full border-2 border-lotus-dark text-lotus-dark text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-lotus-dark hover:text-white transition-all duration-500"
              >
                Buy it Now
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-lotus-border/30">
              {accordions.map((acc) => (
                <div key={acc.id} className="border-b border-lotus-border/30">
                  <button
                    onClick={() => setActiveAccordion(activeAccordion === acc.id ? null : acc.id)}
                    className="w-full py-5 flex items-center justify-between text-left group"
                  >
                    <span className="text-[11px] font-bold tracking-[0.2em] text-lotus-text-primary group-hover:text-lotus-pink transition-colors">{acc.title}</span>
                    <svg className={`w-4 h-4 transition-transform duration-300 ${activeAccordion === acc.id ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {activeAccordion === acc.id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="pb-6 text-sm text-lotus-text-secondary leading-relaxed uppercase tracking-wider text-[11px]">{acc.content}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-3 gap-2 sm:gap-4">
              {[
                { label: "Handcrafted", icon: <svg className="w-6 h-6 mx-auto text-lotus-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
                { label: "Pure Fabric", icon: <svg className="w-6 h-6 mx-auto text-lotus-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
                { label: "Fast Shipping", icon: <svg className="w-6 h-6 mx-auto text-lotus-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg> },
              ].map((b, i) => (
                <div key={i} className="text-center p-3 sm:p-4 bg-lotus-bg/10 border border-lotus-border/30 rounded-xl">
                  <div className="mb-2">{b.icon}</div>
                  <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase text-lotus-text-primary">{b.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-32 pt-20 border-t border-lotus-border/20">
            <div className="text-center mb-12">
              <span className="text-lotus-pink font-bold text-[10px] tracking-[0.3em] uppercase mb-4 block">Real Stories</span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-lotus-text-primary tracking-tight">Customer Reviews</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {product.reviews.map((review: any, i: number) => (
                <div key={i} className="bg-[#fff5f7] p-8 rounded-2xl border border-lotus-border/30 relative">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className={`w-4 h-4 ${j < review.rating ? "text-lotus-dark" : "text-lotus-border"} fill-current`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lotus-text-primary text-[14px] leading-relaxed italic mb-6">&quot;{review.comment}&quot;</p>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[11px] tracking-widest uppercase">{review.user}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        <div className="mt-32 pt-20 border-t border-lotus-border/20">
          <ProductSlider
            title="You May Also Like"
            products={productsData.filter(p => p.id !== id).slice(0, 8)}
            subtitle="Recommended"
          />
        </div>

      </div>

      {/* ══════════ BUY IT NOW MODAL ══════════ */}
      <AnimatePresence>
        {showBuyModal && (
          <>
            {/* Backdrop */}
            <motion.div
              key="modal-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm"
              onClick={() => { if (!buySubmitting) setShowBuyModal(false); }}
            />

            {/* Modal Panel */}
            <motion.div
              key="modal-panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[210] flex items-center justify-center px-4"
            >
              <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden">

                {/* Top pink bar */}
                <div className="h-1 w-full bg-gradient-to-r from-lotus-pink to-lotus-accent" />

                <div className="p-8">
                  {buyDone ? (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-6">
                      <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                        <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="font-serif text-2xl text-lotus-text-primary mb-2">Order Placed!</h3>
                      <p className="text-lotus-text-secondary text-sm mb-6">Your order details have been sent via WhatsApp. We'll confirm shortly.</p>
                      <button onClick={() => { setShowBuyModal(false); setBuyDone(false); setBuyName(""); setBuyEmail(""); }} className="px-8 py-3 bg-lotus-dark text-white text-[11px] font-bold tracking-widest uppercase hover:bg-lotus-accent transition-all">
                        Continue Shopping
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <span className="text-[10px] font-bold tracking-[0.3em] text-lotus-pink uppercase block mb-1">Quick Order</span>
                          <h3 className="font-serif text-2xl text-lotus-text-primary">Complete Your Order</h3>
                        </div>
                        <button onClick={() => setShowBuyModal(false)} className="text-lotus-text-secondary hover:text-lotus-text-primary p-1 mt-1">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>

                      {/* Order Summary */}
                      <div className="flex gap-4 p-4 bg-lotus-bg/30 border border-lotus-border/30 mb-6">
                        <div className="relative w-16 h-20 flex-shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="flex flex-col justify-center">
                          <p className="font-bold text-[13px] text-lotus-text-primary">{product.name}</p>
                          <p className="text-[11px] text-lotus-text-secondary mt-1">Size: {selectedSize} &nbsp;|&nbsp; Qty: {quantity}</p>
                          <p className="text-[14px] font-bold text-lotus-pink mt-1">₹{(product.price * quantity).toLocaleString()}</p>
                        </div>
                      </div>

                      {buyError && <div className="mb-4 p-3 bg-red-50 text-red-500 text-xs border border-red-200">{buyError}</div>}

                      <form onSubmit={handleBuyNow} className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-lotus-text-primary mb-2">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={buyName}
                            onChange={(e) => setBuyName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full border border-lotus-border/40 px-4 py-3 text-[13px] text-lotus-text-primary outline-none focus:border-lotus-dark transition-colors bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold tracking-[0.2em] uppercase text-lotus-text-primary mb-2">Email Address *</label>
                          <input
                            type="email"
                            required
                            value={buyEmail}
                            onChange={(e) => setBuyEmail(e.target.value)}
                            placeholder="your@email.com"
                            className="w-full border border-lotus-border/40 px-4 py-3 text-[13px] text-lotus-text-primary outline-none focus:border-lotus-dark transition-colors bg-white"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={buySubmitting}
                          className="w-full h-12 bg-lotus-dark text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-lotus-accent transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                        >
                          {buySubmitting ? (
                            <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Placing Order...</>
                          ) : (
                            <>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                              Order via WhatsApp
                            </>
                          )}
                        </button>
                        <p className="text-center text-[10px] text-lotus-text-secondary/60">
                          Order confirmation will be sent to your email.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
