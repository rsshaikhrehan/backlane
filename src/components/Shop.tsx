import { motion } from 'motion/react';
import { Product, PRODUCTS } from '../types';
import ProductCard from './ProductCard';
import { useState } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';

interface ShopProps {
  onProductClick: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function Shop({ onProductClick, onQuickAdd }: ShopProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Tops', 'Bottoms', 'Outerwear', 'Accessories'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
        <div>
          <h1 className="text-5xl font-display font-bold tracking-tight mb-4 uppercase">The Shop</h1>
          <p className="text-gray-500 max-w-md">
            Explore our latest drops and core essentials. Built for those who move different.
          </p>
        </div>
        
        <div className="flex items-center gap-6 w-full md:w-auto">
          <div className="flex-1 md:flex-none flex items-center gap-2 border-b border-brand-black pb-2">
            <Filter size={16} />
            <select 
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="bg-transparent text-xs font-bold tracking-widest uppercase focus:outline-none cursor-pointer"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase border-b border-transparent hover:border-brand-black pb-2 transition-all">
            <SlidersHorizontal size={16} />
            Sort By
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {filteredProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onClick={onProductClick}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-500">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
