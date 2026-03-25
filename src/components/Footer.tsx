import { motion } from 'motion/react';
import { Instagram, Twitter, Facebook, ArrowUpRight, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold tracking-tighter">BACKLANE</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Redefining urban essentials through premium craftsmanship and minimal design. 
              Not for everyone. Quietly bold.
            </p>
            <div className="flex space-x-4">
              <button className="p-2 border border-white/10 hover:border-brand-accent hover:text-brand-accent transition-colors">
                <Instagram size={18} />
              </button>
              <button className="p-2 border border-white/10 hover:border-brand-accent hover:text-brand-accent transition-colors">
                <Twitter size={18} />
              </button>
              <button className="p-2 border border-white/10 hover:border-brand-accent hover:text-brand-accent transition-colors">
                <Facebook size={18} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-gray-500">Shop</h3>
            <ul className="space-y-4">
              {['All Products', 'New Arrivals', 'Best Sellers', 'Limited Drops', 'Accessories'].map((item) => (
                <li key={item}>
                  <button className="text-sm text-gray-300 hover:text-brand-accent transition-colors flex items-center gap-1 group">
                    {item}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-gray-500">Support</h3>
            <ul className="space-y-4">
              {['Shipping & Returns', 'Size Guide', 'Contact Us', 'FAQ', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <button className="text-sm text-gray-300 hover:text-brand-accent transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8 text-gray-500">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-6">
              Join the inner circle. Get early access to limited drops and 10% off your first order.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="YOUR EMAIL"
                className="w-full bg-white/5 border border-white/10 px-4 py-4 text-xs font-medium tracking-widest focus:outline-none focus:border-brand-accent transition-colors"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-accent hover:text-white transition-colors">
                <Mail size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-500 tracking-[0.2em] uppercase">
            © 2026 BACKLANE CLOTHING CO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Apple_Pay_logo.svg" alt="Apple Pay" className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
}
