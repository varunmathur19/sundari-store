import Link from "next/link";
import Image from "next/image";

const shopLinks = [
  { label: "All Products", href: "/products" },
  { label: "Kurti", href: "/products?subcategory=Kurti" },
  { label: "Co-ord Sets", href: "/products?subcategory=Co-ord Sets" },
  { label: "Kurta Sets", href: "/products?subcategory=Kurta Sets" },
  { label: "Sarees", href: "/products?subcategory=Sarees" },
  { label: "Dresses", href: "/products?subcategory=Dresses" },
];

const supportLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-lotus-dark text-white pt-20 pb-10 overflow-hidden relative">
      {/* Subtle texture or gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.05),transparent_40%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-6 tracking-tight">Sundari Store</h2>
            <p className="text-white/60 text-[13px] leading-relaxed mb-8 max-w-[240px]">
              Elegance in every thread. Premium handcrafted ethnic wear for the modern woman — inspired by nature&apos;s beauty, designed for comfort.
            </p>
            <div className="flex gap-4">
              <SocialLink href="#" label="Instagram"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg></SocialLink>
              <SocialLink href="#" label="Facebook"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></SocialLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.3em] uppercase mb-8">Shop</h4>
            <ul className="space-y-4">
              {shopLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-white text-[13px] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.3em] uppercase mb-8">Customer Care</h4>
            <ul className="space-y-4">
              {supportLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/50 hover:text-white text-[13px] transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.3em] uppercase mb-8">Sign Up and Save</h4>
            <p className="text-white/50 text-[13px] mb-6 leading-relaxed">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-[13px] focus:outline-none focus:border-white/30 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" /></svg>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[11px] tracking-widest uppercase">
            &copy; {year} Sundari Store. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/30 text-[10px] font-bold tracking-widest uppercase">
            <span>Secure Payment</span>
            <span>Free Delivery</span>
            <span>Handmade in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Helper sub-components ── */

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-bold tracking-[0.2em] text-lotus-text-primary uppercase mb-5 flex items-center gap-2">
      <span className="w-4 h-[2px] rounded-full bg-lotus-pink" />
      {children}
    </h3>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 text-[13px] text-lotus-text-secondary hover:text-lotus-pink transition-colors duration-200"
    >
      <span className="w-0 group-hover:w-3 h-[1.5px] bg-lotus-pink rounded transition-all duration-200 overflow-hidden" />
      {children}
    </Link>
  );
}

function SocialLink({
  href, label, hoverColor = "hover:text-lotus-pink hover:border-lotus-pink/40", children,
}: {
  href: string; label: string; hoverColor?: string; children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`w-9 h-9 rounded-xl bg-lotus-bg border border-lotus-border/50 flex items-center justify-center text-lotus-text-secondary transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${hoverColor}`}
    >
      {children}
    </a>
  );
}
