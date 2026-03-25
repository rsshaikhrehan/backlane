import { motion } from 'motion/react';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onPageChange: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ cartCount, onCartClick, onPageChange, currentPage }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'SHOP', id: 'shop' },
    { name: 'COLLECTIONS', id: 'collections' },
    { name: 'ABOUT', id: 'about' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-brand-black hover:text-brand-accent transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onPageChange(link.id)}
                className={`text-xs font-medium tracking-widest hover:text-brand-accent transition-colors ${
                  currentPage === link.id ? 'text-brand-accent' : 'text-brand-black'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <button 
              onClick={() => onPageChange('home')}
              className="text-2xl sm:text-3xl font-display font-bold tracking-tighter"
            >
              BACKLANE
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button className="hidden sm:block p-2 text-brand-black hover:text-brand-accent transition-colors">
              <Search size={20} />
            </button>
            <button className="hidden sm:block p-2 text-brand-black hover:text-brand-accent transition-colors">
              <User size={20} />
            </button>
            <button className="hidden sm:block p-2 text-brand-black hover:text-brand-accent transition-colors">
              <Heart size={20} />
            </button>
            <button 
              onClick={onCartClick}
              className="p-2 text-brand-black hover:text-brand-accent transition-colors relative"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-white border-b border-gray-100 px-4 py-6 space-y-4"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onPageChange(link.id);
                setIsMenuOpen(false);
              }}
              className="block w-full text-left text-lg font-display font-medium tracking-tight py-2"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 border-t border-gray-100 flex space-x-6">
            <Search size={20} />
            <User size={20} />
            <Heart size={20} />
          </div>
        </motion.div>
      )}
    </nav>
  );
}
