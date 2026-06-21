"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import SectionWrapper from "@/components/SectionWrapper";
import Card from "@/components/Card";
import PrimaryButton from "@/components/PrimaryButton";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

type CheckoutData = {
  name: string;
  email: string;
};

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutData>();

  const onSubmit = async (data: CheckoutData) => {
    setIsSubmitting(true);
    setError(null);

    // Prepare WhatsApp message
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";
    const itemsList = cart.map(item => `- ${item.name} (x${item.quantity})`).join("\n");
    const message = `Hi Sundari Store, I'd like to place an order:\n\n*Customer Details:*\nName: ${data.name}\nEmail: ${data.email}\n\n*Order Items:*\n${itemsList}\n\n*Total: ₹${Math.round(cartTotal).toLocaleString('en-IN')}*\n\nPlease confirm my order.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    try {
      // Send Email to Admin (and Client)
      await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          cart,
          total: Math.round(cartTotal)
        }),
      });

      // Always show thanks and open WhatsApp
      setShowThanks(true);
      window.open(whatsappUrl, "_blank");
      
    } catch (err: any) {
      // Even if email fails (e.g. SMTP not set up), fallback to WhatsApp
      console.error("Email failed, falling back to WhatsApp");
      setShowThanks(true);
      window.open(whatsappUrl, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppCheckout = () => {
    // Legacy button, but we can keep it as a quick option
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919999999999";
    const itemsList = cart.map(item => `- ${item.name} (x${item.quantity})`).join("\n");
    const message = `Hi Shakumbhari Clothing, I'd like to place an order for:\n\n${itemsList}\n\nTotal: ₹${Math.round(cartTotal).toLocaleString('en-IN')}\n\nPlease help me complete this order.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  if (cart.length === 0 && !showThanks) {
    return (
      <SectionWrapper className="min-h-[70vh] flex flex-col items-center justify-center px-4 pt-28 sm:pt-32">
        <div className="w-24 h-24 bg-lotus-bg rounded-[2rem] shadow-sm flex items-center justify-center mb-6 text-lotus-accent">
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="font-serif text-3xl font-bold text-lotus-text-primary mb-4">Your Cart is Empty</h1>
        <p className="text-lotus-text-secondary mb-8 text-center max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our beautiful collections and find something you love.
        </p>
        <Link href="/products">
          <PrimaryButton>Start Shopping</PrimaryButton>
        </Link>
      </SectionWrapper>
    );
  }

  return (
    <SectionWrapper className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 md:pb-20">
      <h1 className="font-serif text-4xl font-bold text-lotus-text-primary mb-10">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <Card hoverable={false} className="overflow-hidden">
            <div className="p-6 md:p-8 space-y-8">
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-lotus-border/30 last:border-0 last:pb-0">
                  {/* Image */}
                  <Link href={`/product/${item.id}`} className="shrink-0 relative w-full sm:w-32 h-40 sm:h-32 rounded-2xl overflow-hidden bg-lotus-bg block">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover object-center hover:scale-105 transition-transform"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex flex-col justify-between flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-medium text-lotus-accent uppercase tracking-widest mb-1">{item.category}</p>
                        <Link href={`/product/${item.id}`} className="text-lg font-medium text-lotus-text-primary hover:text-lotus-pink transition-colors">
                          {item.name}
                        </Link>
                      </div>
                      <p className="text-lg font-semibold text-lotus-text-primary">₹{Math.round(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center border border-lotus-border/60 rounded-xl h-10 px-2 bg-lotus-bg/30 shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-lotus-text-secondary hover:bg-white hover:shadow-sm hover:text-lotus-accent transition-all"
                        >
                          &minus;
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-lotus-text-primary">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-lotus-text-secondary hover:bg-white hover:shadow-sm hover:text-lotus-accent transition-all"
                        >
                          &#43;
                        </button>
                      </div>

                      {/* Remove */}
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-medium text-lotus-text-secondary opacity-60 hover:opacity-100 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-lotus-bg/50 p-6 flex justify-between items-center border-t border-lotus-border/30">
              <Link href="/products" className="text-sm font-medium text-lotus-text-secondary hover:text-lotus-pink transition-colors flex items-center gap-2">
                &larr; Continue Shopping
              </Link>
              <button 
                onClick={clearCart}
                className="text-sm font-medium text-lotus-text-secondary opacity-60 hover:opacity-100 hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <Card hoverable={false} className="p-6 md:p-8 sticky top-28 bg-white/80 backdrop-blur-md">
            <h2 className="text-xl font-bold text-lotus-text-primary mb-6 font-serif">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm text-lotus-text-secondary">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-lotus-text-primary">₹{Math.round(cartTotal).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-lotus-green">Free</span>
              </div>
            </div>

            <div className="border-t border-lotus-border/30 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-lotus-text-primary">Total</span>
                <span className="text-2xl font-bold text-lotus-text-primary">₹{Math.round(cartTotal).toLocaleString('en-IN')}</span>
              </div>
              <p className="text-xs text-lotus-text-secondary/70 mt-1 text-right">No taxes or hidden fees</p>
            </div>

            {/* Checkout Form */}
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-4 mb-6">
                <h3 className="text-sm font-bold text-lotus-text-primary uppercase tracking-wider">Quick Checkout</h3>
                {error && <p className="text-xs text-red-500">{error}</p>}
                <div>
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    {...register("email", { required: "Email is required" })}
                    className={`w-full px-4 py-3 rounded-2xl border ${errors.email ? 'border-red-400' : 'border-lotus-border'} bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lotus-pink focus:border-transparent transition-all shadow-sm`} 
                  />
                  {errors.email && <p className="text-[10px] text-red-500 mt-1 ml-1">{errors.email.message}</p>}
                </div>
                <div>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    {...register("name", { required: "Name is required" })}
                    className={`w-full px-4 py-3 rounded-2xl border ${errors.name ? 'border-red-400' : 'border-lotus-border'} bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-lotus-pink focus:border-transparent transition-all shadow-sm`} 
                  />
                  {errors.name && <p className="text-[10px] text-red-500 mt-1 ml-1">{errors.name.message}</p>}
                </div>
              </div>

              <div className="space-y-3">
                <PrimaryButton 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 h-12"
                >
                  {isSubmitting ? "Processing..." : (
                    <>
                      Complete Order
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </PrimaryButton>

                <div className="relative flex items-center justify-center py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-lotus-border/30"></div>
                  </div>
                  <span className="relative px-2 bg-white text-[10px] uppercase tracking-widest text-lotus-text-secondary/50">OR</span>
                </div>

                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="w-full h-12 flex items-center justify-center gap-2 bg-[#25D366]/10 text-[#075e54] border border-[#25D366]/30 rounded-2xl font-medium hover:bg-[#25D366]/20 transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Checkout via WhatsApp
                </button>
              </div>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-lotus-text-secondary/60">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure Order Processing
            </div>
          </Card>
        </div>
      </div>

      {/* Thanks Modal */}
      <AnimatePresence>
        {showThanks && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-lotus-text-primary/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[3rem] p-10 md:p-16 max-w-xl w-full text-center shadow-2xl relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-20 h-20 bg-green-50 text-lotus-green rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-serif text-4xl font-bold text-lotus-text-primary mb-4">Order Received!</h2>
                <p className="text-lotus-text-secondary mb-10 leading-relaxed text-lg">
                  Thank you for shopping with Shakumbhari. We've sent a confirmation email to your inbox and our team will start preparing your elegant pieces right away.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/products" className="flex-1">
                    <PrimaryButton className="w-full">Continue Shopping</PrimaryButton>
                  </Link>
                  <button 
                    onClick={() => setShowThanks(false)}
                    className="flex-1 h-14 rounded-2xl border border-lotus-border text-lotus-text-secondary font-medium hover:bg-lotus-bg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-lotus-pink/5 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-lotus-accent/5 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}

