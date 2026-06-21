"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, Product } from "@/context/CartContext";
import PrimaryButton from "@/components/PrimaryButton";
import Card from "@/components/Card";
import SectionWrapper from "@/components/SectionWrapper";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { cart, addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const router = useRouter();

  const isProductInCart = cart.some(item => item.id === product.id);

  const handleAddToCart = () => {
    if (isProductInCart) {
      router.push('/cart');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsAppOrder = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    const message = `Hello, I would like to place an order:

🛍 Product: ${product.name}
💰 Price: ₹${product.price}
📦 Quantity: ${quantity}
🖼 Image: ${window.location.origin}${product.image}

Please confirm availability. Thank you!`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(product.price);

  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0, show: false });
  const [showLightbox, setShowLightbox] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y, show: true });
  };

  return (
    <SectionWrapper className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/products" className="text-sm text-lotus-text-secondary hover:text-lotus-pink flex items-center gap-2 w-fit transition-colors">
          &larr; Back to Products
        </Link>
      </div>

      <Card hoverable={false} className="flex flex-col md:flex-row p-0 overflow-hidden shadow-lg border-lotus-border/30">
        <div 
          className="md:w-1/2 relative min-h-[400px] md:min-h-[600px] bg-lotus-bg/30 overflow-hidden cursor-zoom-in group"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setZoomPos({ ...zoomPos, show: false })}
          onClick={() => setShowLightbox(true)}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover object-center transition-transform duration-200 ease-out ${zoomPos.show ? 'scale-[2.5]' : 'scale-100'}`}
            style={{ 
              transformOrigin: zoomPos.show ? `${zoomPos.x}% ${zoomPos.y}%` : 'center' 
            }}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          
          {!zoomPos.show && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-lotus-text-primary shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              Click to Expand
            </div>
          )}
        </div>

        <AnimatePresence>
          {showLightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
              onClick={() => setShowLightbox(false)}
            >
              <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-[210]"
                onClick={(e) => { e.stopPropagation(); setShowLightbox(false); }}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full h-full max-w-5xl max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white/80 backdrop-blur-sm">
          <p className="text-sm font-medium text-lotus-accent uppercase tracking-widest mb-3">
            {product.category}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-lotus-text-primary mb-4">
            {product.name}
          </h1>
          <p className="text-2xl font-medium text-lotus-text-primary mb-6">
            {formattedPrice}
          </p>
          
          <div className="w-16 h-1 bg-lotus-pink/50 mb-8 rounded-full"></div>

          <div className="text-lotus-text-secondary mb-10 leading-relaxed">
            <p>{product.description}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex items-center border border-lotus-border/60 rounded-2xl bg-white h-14 px-4 w-full sm:w-auto justify-between sm:justify-start gap-4 shadow-sm">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 flex items-center justify-center rounded-xl text-lotus-text-secondary hover:bg-lotus-bg hover:text-lotus-accent transition-colors"
              >
                &minus;
              </button>
              <span className="w-8 text-center font-medium text-lotus-text-primary">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 flex items-center justify-center rounded-xl text-lotus-text-secondary hover:bg-lotus-bg hover:text-lotus-accent transition-colors"
              >
                &#43;
              </button>
            </div>

            <PrimaryButton
              onClick={handleAddToCart}
              className={`flex-1 h-14 w-full flex items-center justify-center gap-2 ${
                isProductInCart ? "!bg-none bg-white !text-lotus-pink border-2 border-lotus-pink/50" : ""
              }`}
            >
              {isProductInCart ? "Go to Cart" : isAdded ? "Added" : "Add to Cart"}
            </PrimaryButton>
            
            <button
              onClick={handleWhatsAppOrder}
              className="h-14 px-6 flex items-center justify-center gap-2 bg-lotus-green/10 text-green-700 border border-lotus-green rounded-xl font-medium hover:bg-lotus-green/30 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </button>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}
