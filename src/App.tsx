import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeSections from './components/HomeSections';
import Shop from './components/Shop';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { useCart } from './useCart';
import { Product, PRODUCTS } from './types';
import { X } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, addToCart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleQuickAdd = (product: Product) => {
    addToCart(product, product.sizes[0]);
    setIsCartOpen(true);
  };

  const handleAddToCart = (product: Product, size: string) => {
    addToCart(product, size);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        cartCount={totalItems} 
        onCartClick={() => setIsCartOpen(true)} 
        onPageChange={setCurrentPage}
        currentPage={currentPage}
      />

      <main>
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onShopClick={() => setCurrentPage('shop')} />
              <HomeSections onShopClick={() => setCurrentPage('shop')} />
              
              {/* Featured Products on Home */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
                <div className="flex justify-between items-end mb-12">
                  <h2 className="text-4xl font-display font-bold tracking-tight uppercase">New Arrivals</h2>
                  <button 
                    onClick={() => setCurrentPage('shop')}
                    className="text-xs font-bold tracking-widest uppercase border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-all"
                  >
                    Shop All
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                  {PRODUCTS.filter(p => p.isNew).slice(0, 3).map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product}
                      onClick={handleProductClick} 
                      onQuickAdd={handleQuickAdd}
                    />
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {currentPage === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Shop onProductClick={handleProductClick} onQuickAdd={handleQuickAdd} />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-40 pb-32 max-w-3xl mx-auto px-4 text-center"
            >
              <span className="text-brand-accent text-[10px] font-bold tracking-[0.4em] uppercase mb-8 block">About Backlane</span>
              <h1 className="text-6xl font-display font-bold tracking-tighter mb-12 uppercase leading-[0.9]">
                WE ARE THE <br />
                <span className="text-gray-400">COUNTER-CULTURE</span> <br />
                OF STREETWEAR.
              </h1>
              <div className="space-y-8 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2024, Backlane was created to fill a void in the market for premium, understated streetwear that doesn't rely on loud logos or fleeting trends.
                </p>
                <p>
                  Our mission is simple: to provide high-quality essentials that empower the individual. We believe that style should be a reflection of identity, not a pursuit of approval.
                </p>
                <p>
                  Every garment we produce is the result of meticulous design and ethical manufacturing. We source only the finest materials to ensure that your Backlane pieces stand the test of time, both in style and durability.
                </p>
              </div>
              <div className="mt-20 aspect-video bg-brand-gray overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" 
                  alt="Backlane Studio" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Overlays */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)} 
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        totalPrice={totalPrice}
      />

      {/* Exit Intent / Newsletter Popup (Mock) */}
      <NewsletterPopup />
    </div>
  );
}

function NewsletterPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('backlane_newsletter_dismissed');
      if (!dismissed) setShow(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setShow(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative bg-white w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl"
      >
        <div className="hidden md:block bg-brand-gray">
          <img 
            src="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=1000&auto=format&fit=crop" 
            alt="Newsletter" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="p-10 flex flex-col justify-center text-center md:text-left">
          <button 
            onClick={() => {
              setShow(false);
              localStorage.setItem('backlane_newsletter_dismissed', 'true');
            }}
            className="absolute top-4 right-4 p-2 hover:bg-brand-gray rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          <span className="text-brand-accent text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Join the inner circle</span>
          <h2 className="text-3xl font-display font-bold tracking-tight mb-4 uppercase">GET 10% OFF</h2>
          <p className="text-gray-500 text-sm mb-8">
            Sign up for early access to limited drops and exclusive offers.
          </p>
          <form className="space-y-4">
            <input 
              type="email" 
              placeholder="YOUR EMAIL"
              className="w-full border border-gray-200 px-4 py-4 text-xs font-medium tracking-widest focus:outline-none focus:border-brand-black transition-colors"
            />
            <button className="w-full bg-brand-black text-white py-4 text-xs font-bold tracking-widest hover:bg-brand-accent transition-colors">
              UNLOCK DISCOUNT
            </button>
          </form>
          <button 
            onClick={() => {
              setShow(false);
              localStorage.setItem('backlane_newsletter_dismissed', 'true');
            }}
            className="mt-6 text-[10px] font-bold tracking-widest uppercase text-gray-400 hover:text-brand-black transition-colors"
          >
            No thanks, I'll pay full price
          </button>
        </div>
      </motion.div>
    </div>
  );
}
