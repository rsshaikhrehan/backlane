import { motion } from 'motion/react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onClick: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export default function ProductCard({ product, onClick, onQuickAdd }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-gray mb-4">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
          onClick={() => onClick(product)}
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-brand-black text-white text-[10px] font-bold tracking-widest px-2 py-1 uppercase">
              New
            </span>
          )}
          {product.isLimited && (
            <span className="bg-brand-accent text-white text-[10px] font-bold tracking-widest px-2 py-1 uppercase">
              Limited
            </span>
          )}
          {product.stockCount <= 5 && product.stockCount > 0 && (
            <span className="bg-white text-brand-black text-[10px] font-bold tracking-widest px-2 py-1 uppercase border border-brand-black">
              Low Stock
            </span>
          )}
        </div>

        {/* Quick Add Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(product);
          }}
          className="absolute bottom-0 left-0 right-0 bg-brand-black text-white py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 font-display text-xs font-bold tracking-widest"
        >
          <Plus size={16} />
          QUICK ADD
        </button>
      </div>

      <div className="flex justify-between items-start" onClick={() => onClick(product)}>
        <div>
          <h3 className="text-sm font-medium tracking-tight group-hover:text-brand-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest">
            {product.category}
          </p>
        </div>
        <p className="text-sm font-bold">
          ${product.price}
        </p>
      </div>
    </motion.div>
  );
}
