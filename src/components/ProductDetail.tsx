import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, ArrowLeft, Shield, Truck, RotateCcw, Star } from 'lucide-react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function ProductDetail({ product, onClose, onAddToCart }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-white overflow-y-auto no-scrollbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
        {/* Navigation */}
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-bold tracking-widest hover:text-brand-accent transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            BACK TO SHOP
          </button>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={12} fill="currentColor" className="text-brand-accent" />
            ))}
            <span className="text-[10px] font-bold ml-2 text-gray-400 uppercase tracking-widest">
              4.9 (128 reviews)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images Section */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-brand-gray overflow-hidden">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[3/4] bg-brand-gray overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-brand-black' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[10px] font-bold tracking-[0.3em] text-brand-accent uppercase">
                  {product.category}
                </span>
                {product.isLimited && (
                  <span className="text-[10px] font-bold tracking-[0.3em] bg-brand-black text-white px-2 py-1 uppercase">
                    Limited Drop
                  </span>
                )}
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-4">
                {product.name}
              </h1>
              <p className="text-2xl font-display font-bold">${product.price}</p>
            </div>

            <div className="mb-10">
              <h3 className="text-xs font-bold tracking-widest uppercase mb-4 text-gray-400">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
              <ul className="mt-6 space-y-2">
                {['Premium heavyweight cotton', 'Oversized urban fit', 'Reinforced stitching', 'Ethically sourced materials'].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-gray-500">
                    <div className="w-1 h-1 bg-brand-accent rounded-full" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selector */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-400">Select Size</h3>
                <button className="text-[10px] font-bold tracking-widest uppercase underline hover:text-brand-accent transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[60px] h-12 flex items-center justify-center border-2 text-xs font-bold tracking-widest transition-all ${
                      selectedSize === size 
                        ? 'border-brand-black bg-brand-black text-white' 
                        : 'border-gray-100 hover:border-brand-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4 mb-12">
              <button 
                onClick={() => onAddToCart(product, selectedSize)}
                className="w-full bg-brand-black text-white py-5 text-xs font-bold tracking-widest hover:bg-brand-accent transition-all flex items-center justify-center gap-3 group"
              >
                ADD TO BAG
                <ShoppingBag size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              
              {product.stockCount <= 5 && (
                <p className="text-center text-[10px] font-bold text-brand-accent uppercase tracking-[0.2em] animate-pulse">
                  Only {product.stockCount} left in stock - Order soon
                </p>
              )}
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-gray-100">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck size={20} className="text-gray-400" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RotateCcw size={20} className="text-gray-400" />
                <span className="text-[10px] font-bold tracking-widest uppercase">30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield size={20} className="text-gray-400" />
                <span className="text-[10px] font-bold tracking-widest uppercase">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
