import { motion } from 'framer-motion';

export default function Story() {
    return (
        <section id="about-us" className="min-h-screen relative flex flex-col lg:flex-row items-center gap-24 px-[7%] py-40 bg-matte-black overflow-hidden">
            {/* Background Editorial Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                04
            </div>

            <div className="flex-1 relative group z-10">
                {/* Exhibition Frame */}
                <div className="absolute -inset-6 border border-white/5 transition-luxury group-hover:-inset-4 group-hover:border-gold/20"></div>
                <div className="absolute -inset-3 border border-white/10 transition-luxury group-hover:-inset-2 group-hover:border-gold/40"></div>

                <div className="overflow-hidden bg-[#0c0c0c]">
                    <motion.img
                        initial={{ scale: 1.1, filter: 'grayscale(1)' }}
                        whileInView={{ scale: 1, filter: 'grayscale(0.3)' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        src="/images/ai-generated/restaurant_story_vibes_1771874821257.png"
                        alt="The Atelier"
                        className="w-full h-[600px] object-cover relative z-10 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                    />
                </div>

                {/* Ambient Glow */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gold/10 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-luxury"></div>
            </div>

            <div className="flex-1 max-w-2xl relative z-10">
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={{
                        animate: { transition: { staggerChildren: 0.1 } }
                    }}
                >
                    <motion.span
                        variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 0.7, y: 0 } }}
                        className="inline-block px-4 py-1.5 border border-gold/20 text-gold text-[0.65rem] tracking-[0.5em] uppercase mb-10 font-sans opacity-70"
                    >
                        Our Heritage
                    </motion.span>

                    <h2 className="text-6xl md:text-8xl font-serif font-black mb-10 leading-tight text-white tracking-tighter">
                        {["Bred", "in"].map((word, i) => (
                            <motion.span
                                key={i}
                                variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="inline-block mr-4 last:mr-0"
                            >
                                {word}
                            </motion.span>
                        ))} <br />
                        <motion.span
                            variants={{ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } }}
                            className="text-gold italic block mt-2"
                        >
                            Islamabad.
                        </motion.span>
                    </h2>

                    <motion.div
                        variants={{ initial: { opacity: 0 }, animate: { opacity: 0.5 } }}
                        className="space-y-8 text-soft-gray text-lg leading-relaxed font-sans font-light group-hover:opacity-80 transition-luxury"
                    >
                        <p>
                            We believe dining is an act of personality. What began as an obsession with the perfect char
                            has evolved into Islamabad's premier destination for the discerning enthusiast.
                        </p>
                        <p>
                            Utilizing artisanal techniques and the season's finest provision, we deliver a narrative of
                            taste that is both comfortingly classic and daringly modern.
                        </p>
                    </motion.div>

                    <div className="mt-16 pt-16 border-t border-white/5 flex items-center justify-between group/manifesto hover:cursor-pointer">
                        <div className="flex items-center gap-6">
                            <motion.div
                                whileHover={{ width: 100 }}
                                className="w-16 h-px bg-gold transition-all duration-700"
                            />
                            <span className="text-white text-[0.65rem] tracking-[0.6em] uppercase font-sans font-black opacity-60 group-hover/manifesto:opacity-100 transition-luxury">
                                The Char Beast Manifesto
                            </span>
                        </div>
                        <div className="text-gold opacity-0 group-hover/manifesto:opacity-100 transition-luxury">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M5 12H19M19 12L13 6M19 12L13 18" strokeLinecap="square" />
                            </svg>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
