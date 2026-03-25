import { motion } from 'motion/react';
import { ArrowRight, Quote } from 'lucide-react';

export default function HomeSections({ onShopClick }: { onShopClick: () => void }) {
  return (
    <div className="space-y-32 py-32">
      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-brand-accent text-[10px] font-bold tracking-[0.3em] uppercase mb-2 block">Curated</span>
            <h2 className="text-4xl font-display font-bold tracking-tight uppercase">Featured Collections</h2>
          </div>
          <button 
            onClick={onShopClick}
            className="text-xs font-bold tracking-widest uppercase border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-all"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="relative aspect-[16/9] overflow-hidden group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1000&auto=format&fit=crop" 
              alt="Urban Essentials" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-display font-bold mb-2">URBAN ESSENTIALS</h3>
              <p className="text-sm text-gray-200 mb-6">The core of your daily uniform.</p>
              <button className="bg-white text-brand-black px-6 py-3 text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 group-hover:bg-brand-accent group-hover:text-white transition-all">
                EXPLORE <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="relative aspect-[16/9] overflow-hidden group cursor-pointer"
          >
            <img 
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
              alt="Limited Drops" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="text-3xl font-display font-bold mb-2">LIMITED DROPS</h3>
              <p className="text-sm text-gray-200 mb-6">Rare pieces. Once they're gone, they're gone.</p>
              <button className="bg-white text-brand-black px-6 py-3 text-[10px] font-bold tracking-widest uppercase flex items-center gap-2 group-hover:bg-brand-accent group-hover:text-white transition-all">
                SHOP DROPS <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-brand-gray py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] bg-white p-4 shadow-2xl relative z-10"
            >
              <img 
                src="https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?q=80&w=1000&auto=format&fit=crop" 
                alt="Brand Story" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-4 border-brand-accent opacity-20" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-brand-black opacity-5" />
          </div>

          <div className="space-y-8">
            <span className="text-brand-accent text-[10px] font-bold tracking-[0.3em] uppercase">Our Philosophy</span>
            <h2 className="text-5xl sm:text-6xl font-display font-bold tracking-tight leading-[0.9] uppercase">
              NOT FOR EVERYONE. <br />
              <span className="text-gray-400">QUIETLY BOLD.</span>
            </h2 >
            <p className="text-gray-600 text-lg leading-relaxed">
              Backlane was born in the shadows of the urban landscape. We don't follow trends; we create essentials for those who value identity over hype. Every piece is a statement of intent—minimal, premium, and built to last.
            </p>
            <div className="flex items-start gap-4 p-6 bg-white border-l-4 border-brand-accent">
              <Quote className="text-brand-accent shrink-0" size={24} />
              <p className="italic text-gray-500">
                "We wanted to build something that felt like a secret handshake. If you know, you know."
              </p>
            </div>
            <button className="text-xs font-bold tracking-widest uppercase border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-all">
              READ OUR STORY
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-gray-400 text-[10px] font-bold tracking-[0.4em] uppercase mb-12 block">As Seen On</span>
        <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-24 opacity-30 grayscale">
          {['VOGUE', 'HYPEBEAST', 'GQ', 'COMPLEX', 'HIGHSNOBIETY'].map((brand) => (
            <span key={brand} className="text-2xl sm:text-4xl font-display font-black tracking-tighter">{brand}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
