"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCategory } from "@/context/CategoryContext";
import { usePathname } from "next/navigation";

const ShirtIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.57a1 1 0 00.99.84H6v10a1 1 0 001 1h10a1 1 0 001-1V10h2.15a1 1 0 00.99-.84l.58-3.57a2 2 0 00-1.34-2.23z" /></svg>);
const LayersIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>);
const EthnicIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 2C8 2 5 5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" /></svg>);
const SkirtIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M8 4h8l3 16H5L8 4zm0 0l-1 5h10l-1-5" /></svg>);
const TopsIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M16 4l4 4-4 2v10H8V10L4 8l4-4a4 4 0 008 0z" /></svg>);
const MoonIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>);
const DressIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 3c-1 0-2 .5-2 1.5L7 9h10l-3-4.5c0-1-1-1.5-2-1.5zm-5 6l-3 12h16l-3-12" /></svg>);
const SareeIcon = () => (<svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 2a7 7 0 017 7c0 4.5-7 13-7 13S5 13.5 5 9a7 7 0 017-7zm0 5a2 2 0 100 4 2 2 0 000-4z" /></svg>);

const shopCategories = [
  { name: "Kurti",       Icon: ShirtIcon },
  { name: "Co-ord Sets", Icon: LayersIcon },
  { name: "Kurta Sets",  Icon: EthnicIcon },
  { name: "Skirts",      Icon: SkirtIcon },
  { name: "Tops",        Icon: TopsIcon },
  { name: "Night Suits", Icon: MoonIcon },
  { name: "Dresses",     Icon: DressIcon },
  { name: "Sarees",      Icon: SareeIcon },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const shopRef = useRef<HTMLDivElement>(null);

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { category, setActiveSubcategory } = useCategory();
  const pathname = usePathname();

  const openMenu = () => {
    setIsMobileMenuOpen(true);
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => { closeMenu(); }, [pathname]);

  // Close shop dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) {
        setShopOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* ══════════════ DESKTOP NAVBAR ══════════════ */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-lotus-border/20"
            : "bg-white/90 backdrop-blur-md border-b border-lotus-border/10"
        }`}
      >
        {/* Top Announcement Bar */}
        <div className="bg-lotus-dark text-white py-2 text-[10px] font-bold tracking-[0.2em] text-center uppercase">
          Free Shipping All Over India • New Collection 2026
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* ── Left ── */}
            <div className="flex-1 flex items-center">
              {/* Mobile Hamburger */}
              <button
                onClick={isMobileMenuOpen ? closeMenu : openMenu}
                className="lg:hidden p-2 -ml-2 text-lotus-text-primary"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </button>
              
              {/* Main Nav Links (Desktop) */}
              <div className="hidden lg:flex items-center gap-1">
                <NavLink href="/" active={isActive("/")}>Home</NavLink>
                <div ref={shopRef} className="relative">
                  <button
                    onClick={() => setShopOpen((v) => !v)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[12px] font-bold tracking-widest uppercase transition-all duration-200 ${
                      shopOpen ? "text-lotus-pink" : "text-lotus-text-secondary hover:text-lotus-text-primary"
                    }`}
                  >
                    Collections
                  </button>
                  <AnimatePresence>
                    {shopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                        className="absolute top-full left-0 mt-2 z-50 w-[240px] bg-white rounded-xl shadow-2xl border border-lotus-border/30 overflow-hidden"
                      >
                        <div className="p-2">
                          {shopCategories.map(({ name, Icon }) => (
                            <Link
                              key={name} href={`/products?subcategory=${name}`}
                              onClick={() => { setActiveSubcategory(name); setShopOpen(false); }}
                              className="flex items-center gap-3 px-4 py-3 rounded-lg text-[12px] font-bold tracking-wider text-lotus-text-secondary hover:text-lotus-pink hover:bg-lotus-pink/5 transition-all"
                            >
                              <Icon /> {name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* ── Center: Logo ── */}
            <Link href="/" className="flex flex-col items-center group">
              <span className="font-serif text-2xl lg:text-3xl font-bold text-lotus-text-primary tracking-tight group-hover:text-lotus-pink transition-colors duration-300">
                Sundari Store
              </span>
              <span className="text-[8px] font-bold tracking-[0.3em] text-lotus-pink/60 uppercase -mt-1">
                Women&apos;s Ethnic
              </span>
            </Link>

            {/* ── Right: Icons ── */}
            <div className="flex-1 flex items-center justify-end gap-1 sm:gap-2">
              <div className="hidden lg:block">
                <NavLink href="/contact" active={isActive("/contact")}>Contact</NavLink>
              </div>

              <IconButton label="Search" href="/products">
                <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.804 7.5 7.5 0 0015.803 15.803z" />
                </svg>
              </IconButton>
              

              <div className="hidden sm:block">
                <IconButton label="Wishlist" href="/wishlist" count={wishlistCount}>
                  <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </IconButton>
              </div>

              <IconButton label="Cart" href="/cart" count={cartCount}>
                <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </IconButton>
            </div>

          </div>
        </div>
      </motion.nav>

      {/* ══════════════ MOBILE MENU OVERLAY ══════════════ */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[90] bg-black/30 backdrop-blur-[3px] lg:hidden"
              onClick={closeMenu}
            />

            {/* Drawer — slides from right */}
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 h-full w-[85%] max-w-[340px] z-[100] bg-white flex flex-col lg:hidden shadow-[−4px_0_40px_rgba(0,0,0,0.12)] overflow-y-auto overflow-x-hidden"
            >
              {/* Pink accent top edge */}
              <div className="h-[3px] w-full bg-gradient-to-r from-lotus-pink via-pink-300 to-lotus-accent flex-shrink-0" />

              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-lotus-border/15 flex-shrink-0">
                <Link href="/" onClick={closeMenu} className="flex items-center gap-2.5">
                  <div className="relative w-8 h-8 rounded-lg overflow-hidden ring-1 ring-lotus-pink/20">
                    <Image src="/_logo.png" alt="Shakumbhari" fill className="object-contain" />
                  </div>
                  <div className="leading-none">
                    <span className="block font-serif text-[16px] font-bold text-lotus-text-primary">Sundari Store</span>
                    <span className="block text-[9px] font-bold tracking-[0.2em] text-lotus-pink/60 uppercase">Women&apos;s Ethnic</span>
                  </div>
                </Link>
                <button
                  onClick={closeMenu}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-lotus-text-secondary hover:text-lotus-pink hover:bg-lotus-pink/8 transition-all"
                >
                  <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex flex-col flex-1 px-4 py-5 gap-1 overflow-y-auto">

                {/* Main nav links */}
                <MobileNavLink href="/" active={isActive("/")} onClick={closeMenu}
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>}
                >Home</MobileNavLink>

                {/* Shop accordion */}
                <MobileShopAccordion
                  categories={shopCategories}
                  category={category}
                  setActiveSubcategory={setActiveSubcategory}
                  closeMenu={closeMenu}
                />

                <MobileNavLink href="/contact" active={isActive("/contact")} onClick={closeMenu}
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                >Contact</MobileNavLink>
                <MobileNavLink href="/faq" active={isActive("/faq")} onClick={closeMenu}
                  icon={<svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                >FAQ</MobileNavLink>
              </div>

              {/* Drawer Footer */}
              <div className="px-4 pb-5 pt-3 border-t border-lotus-border/15 flex-shrink-0 space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/wishlist"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl border-2 border-lotus-border text-[13px] font-semibold text-lotus-text-secondary hover:border-lotus-pink hover:text-lotus-pink transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Wishlist {wishlistCount > 0 && <span className="bg-lotus-pink text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">{wishlistCount}</span>}
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-lotus-pink to-lotus-accent text-white text-[13px] font-bold shadow-md shadow-lotus-pink/25 hover:opacity-90 transition-all"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Cart {cartCount > 0 && `(${cartCount})`}
                  </Link>
                </div>
                <p className="text-center text-[9px] font-bold tracking-[0.3em] text-lotus-text-secondary/25 uppercase">
                  Shakumbhari Premium Collection
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Helper sub-components ── */

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`relative px-4 py-2.5 rounded-lg text-[13px] font-semibold tracking-wide transition-all duration-200 group ${
        active
          ? "text-lotus-pink"
          : "text-lotus-text-secondary hover:text-lotus-text-primary hover:bg-lotus-bg/60"
      }`}
    >
      {children}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-lotus-pink to-lotus-accent"
        />
      )}
    </Link>
  );
}

function IconButton({
  label, href, count, highlight, children,
}: {
  label: string; href: string; count?: number; highlight?: boolean; children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="relative inline-flex items-center justify-center p-2.5 rounded-xl transition-all duration-200 group text-lotus-text-secondary hover:text-lotus-pink hover:bg-lotus-pink/8"
    >
      {children}
      {(count ?? 0) > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 flex items-center justify-center rounded-full bg-lotus-pink text-[9px] font-black text-white ring-2 ring-white shadow-sm"
        >
          {count}
        </motion.span>
      )}
    </Link>
  );
}

function MobileNavLink({
  href, active, onClick, icon, children,
}: {
  href: string; active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200 ${
        active
          ? "bg-gradient-to-r from-lotus-pink/10 to-pink-50 text-lotus-pink"
          : "text-lotus-text-primary hover:bg-lotus-bg"
      }`}
    >
      <span className={`w-5 h-5 flex-shrink-0 ${active ? "text-lotus-pink" : "text-lotus-text-secondary"}`}>{icon}</span>
      {children}
      {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-lotus-pink" />}
    </Link>
  );
}

function MobileShopAccordion({
  categories, category, setActiveSubcategory, closeMenu,
}: {
  categories: { name: string; Icon: React.ComponentType }[];
  category: string;
  setActiveSubcategory: (s: string) => void;
  closeMenu: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-semibold text-lotus-text-primary hover:bg-lotus-bg transition-all duration-200"
      >
        <span className="w-5 h-5 flex-shrink-0 text-lotus-text-secondary">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </span>
        Collections
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="w-4 h-4 ml-auto text-lotus-text-secondary"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden"
          >
            <div className="ml-3 mt-1 mb-2 pl-4 border-l-2 border-lotus-pink/20 grid grid-cols-2 gap-1">
              {categories.map(({ name, Icon }) => (
                <Link
                  key={name}
                  href={`/products?subcategory=${name}`}
                  onClick={() => { setActiveSubcategory(name); closeMenu(); }}
                  className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-[13px] text-lotus-text-secondary hover:text-lotus-pink hover:bg-lotus-pink/5 transition-all"
                >
                  <span className="text-lotus-pink/50 flex-shrink-0"><Icon /></span>
                  {name}
                </Link>
              ))}
            </div>
            <Link
              href={`/products`}
              onClick={() => { setActiveSubcategory("all"); closeMenu(); }}
              className="ml-3 mb-2 flex items-center gap-1.5 px-4 py-2 text-[13px] font-bold text-lotus-pink hover:underline"
            >
              View All Collections
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
