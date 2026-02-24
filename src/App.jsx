import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Hero from './components/Hero';
import Highlight from './components/Highlight';
import Story from './components/Story';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FullMenu from './pages/FullMenu';
import CartOverlay from './components/CartOverlay';
import Navbar from './components/Navbar';

import Scrollytelling from './components/Scrollytelling';
import { charBeastExperience } from './data/menuData';

export default function App() {
  const [view, setView] = useState('home'); // 'home' or 'archive'
  const [homeVisible, setHomeVisible] = useState(false);

  const toggleView = () => {
    const newView = view === 'home' ? 'archive' : 'home';
    setView(newView);
    window.scrollTo(0, 0);
  };

  const data = charBeastExperience[0];

  return (
    <CartProvider>
      <main className="bg-matte-black selection:bg-gold selection:text-matte-black">
        <Navbar
          visible={true}
          onMenuView={toggleView}
          currentView={view}
        />
        <CartOverlay />

        {view === 'home' ? (
          <Scrollytelling>
            <Hero />

            {/* Detailed Info Section (The Craft) */}
            <section className="py-40 bg-matte-black relative overflow-hidden border-t border-white/5">
              {/* Background Editorial Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                02
              </div>
              {/* Subtle Glow */}
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

              <div className="max-w-7xl mx-auto px-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={{
                      animate: { transition: { staggerChildren: 0.08 } }
                    }}
                  >
                    <motion.span
                      variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 0.7, y: 0 } }}
                      className="text-gold text-[0.6rem] tracking-[0.6em] uppercase mb-10 block font-sans"
                    >
                      The Craft
                    </motion.span>

                    <h3 className="text-6xl md:text-8xl font-serif font-black text-white tracking-tighter mb-10 leading-[1.05]">
                      {"Gold Standard".split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-block mr-4 last:mr-0"
                        >
                          {word}
                        </motion.span>
                      ))}
                      <motion.span
                        variants={{ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } }}
                        className="text-gold italic block mt-2"
                      >
                        Grilling.
                      </motion.span>
                    </h3>

                    <motion.p
                      variants={{ initial: { opacity: 0 }, animate: { opacity: 0.6, transition: { delay: 0.4 } } }}
                      className="text-soft-gray text-lg leading-relaxed mb-12 font-sans font-light"
                    >
                      {data.details.description}
                    </motion.p>

                    <div className="grid grid-cols-3 gap-8">
                      {data.stats.map((stat, idx) => (
                        <motion.div
                          key={stat.label}
                          variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                          transition={{ delay: 0.5 + (idx * 0.1) }}
                          className="p-6 bg-white/[0.02] backdrop-blur-md border border-white/5 hover:border-gold/20 transition-luxury group"
                        >
                          <p className="text-3xl font-serif font-black text-gold mb-2 group-hover:scale-110 transition-luxury origin-left">{stat.val}</p>
                          <p className="text-[0.5rem] text-white/30 uppercase tracking-[0.3em] font-sans">{stat.label}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <div className="relative group p-10">
                    <div className="absolute -inset-2 border border-white/5 transition-luxury group-hover:-inset-0 group-hover:border-gold/20"></div>
                    <div className="aspect-[4/5] bg-[#0c0c0c] overflow-hidden border border-white/10 relative z-10 exhibition-frame">
                      <motion.img
                        initial={{ scale: 1.2, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 0.6 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                        src="/images/ai-generated/premium_wagyu_grill_flames.png"
                        alt="Craft"
                        className="w-full h-full object-cover grayscale hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <Highlight />
            <Story />
            <Menu />

            {/* Final CTA / Buy Now (Ultra Premium Style) */}
            <section className="py-40 bg-gold text-matte-black relative overflow-hidden">
              {/* Background Editorial Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-serif font-black text-black/[0.03] pointer-events-none select-none z-0">
                06
              </div>

              <div className="max-w-7xl mx-auto px-10 relative z-10">
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h2 className="text-7xl md:text-[12rem] font-serif font-black tracking-tighter leading-none mb-10">
                      RESERVE <br />
                      <span className="italic">THE BEAST.</span>
                    </h2>
                    <div className="w-48 h-1 bg-matte-black mx-auto mb-16" />
                    <p className="text-2xl font-serif font-black uppercase tracking-[0.4em] mb-4">{data.buyNow.price}</p>
                    <p className="text-[0.7rem] font-sans font-black uppercase tracking-[0.5em] opacity-40 mb-16">{data.buyNow.unit}</p>
                    <button
                      onClick={() => setView('archive')}
                      className="group relative px-20 py-10 bg-matte-black text-gold text-xs font-black tracking-[0.5em] uppercase overflow-hidden hover:scale-105 active:scale-95 transition-luxury"
                    >
                      <span className="relative z-10">Open the Archive</span>
                      <motion.div
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute inset-0 bg-white/10 skew-x-12"
                      />
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Visual Accent */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40rem] font-serif font-black opacity-10 pointer-events-none select-none pointer-events-none">
                CHAR
              </div>
            </section>

            <Contact />
            <Footer />
          </Scrollytelling>
        ) : (
          <>
            <FullMenu />
            <Contact />
            <Footer />
          </>
        )}
      </main>
    </CartProvider>
  );
}
