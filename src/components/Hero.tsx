import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
}

export default function Hero({ onShopClick }: HeroProps) {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-brand-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2000&auto=format&fit=crop" 
          alt="Backlane Streetwear" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-brand-accent text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            New Collection 2026
          </span>
          <h1 className="text-6xl sm:text-8xl font-display font-bold text-white leading-[0.9] tracking-tighter mb-6">
            BUILT FOR THE <br />
            <span className="text-transparent stroke-text">ONES WHO MOVE</span> <br />
            DIFFERENT.
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-lg mb-10 leading-relaxed">
            Premium streetwear essentials designed for the urban landscape. 
            Minimal aesthetics, maximum identity.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onShopClick}
              className="bg-white text-brand-black px-10 py-4 text-xs font-bold tracking-widest hover:bg-brand-accent hover:text-white transition-all flex items-center justify-center gap-3 group"
            >
              SHOP NEW ARRIVALS
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/30 text-white px-10 py-4 text-xs font-bold tracking-widest hover:bg-white/10 transition-all">
              VIEW LOOKBOOK
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] text-white/50 uppercase tracking-[0.4em] font-medium rotate-90 origin-left translate-x-1">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.8);
        }
      `}</style>
    </section>
  );
}
