import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <section id="contact" className="py-40 px-[7%] bg-matte-black relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                07
            </div>

            {/* Background Glows */}
            <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-[20%] -left-[10%] w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-10 relative z-10 pt-20">
                <motion.div
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={{
                        animate: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="flex flex-col lg:flex-row gap-24 items-start"
                >
                    {/* Left Column: Big Editorial Heading */}
                    <div className="flex-1">
                        <motion.span
                            variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 0.7, y: 0 } }}
                            className="inline-block px-4 py-1.5 border border-gold/20 text-gold text-[0.65rem] tracking-[0.5em] uppercase mb-12 font-sans opacity-70"
                        >
                            Get in Touch
                        </motion.span>
                        <h2 className="text-6xl md:text-[6.5rem] font-serif font-black mb-16 leading-none tracking-tighter text-white">
                            <motion.span
                                variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="inline-block mr-4"
                            >
                                THE
                            </motion.span>
                            <br />
                            <motion.span
                                variants={{ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } }}
                                className="text-gold italic block mt-4"
                            >
                                CONNECTION.
                            </motion.span>
                        </h2>

                        <motion.div
                            variants={{ initial: { opacity: 0 }, animate: { opacity: 0.6 } }}
                            className="space-y-12 max-w-md"
                        >
                            <div className="group cursor-pointer">
                                <p className="text-white/30 text-[0.6rem] uppercase tracking-[0.4em] mb-4 font-sans font-black">Atelier</p>
                                <p className="text-white text-xl font-serif leading-relaxed group-hover:text-gold transition-luxury">
                                    Sector F-7/3, Street 18,<br />
                                    Islamabad, Pakistan
                                </p>
                            </div>

                            <div className="group cursor-pointer">
                                <p className="text-white/30 text-[0.6rem] uppercase tracking-[0.4em] mb-4 font-sans font-black">Inquiries</p>
                                <p className="text-white text-xl font-serif group-hover:text-gold transition-luxury">
                                    hello@charbeast.com<br />
                                    +92 300 1234567
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Interactive Link Badge */}
                    <div className="flex-1 w-full lg:w-auto flex justify-center lg:justify-end items-center pt-20 lg:pt-0">
                        <motion.div
                            variants={{ initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } }}
                            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-full border border-white/5 transition-luxury hover:border-gold/20"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 rounded-full border border-dashed border-gold/20 animate-spin-slow group-hover:border-gold/40 transition-luxury"
                            ></motion.div>
                            <div className="absolute inset-4 rounded-full bg-white/[0.02] backdrop-blur-xl border border-white/10 group-hover:bg-gold/[0.03] group-hover:border-gold/20 transition-luxury"></div>

                            <a
                                href="https://instagram.com/charbeast"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative text-center z-10 px-8 block w-full h-full flex flex-col items-center justify-center"
                            >
                                <span className="block text-gold text-[0.6rem] tracking-[0.5em] uppercase mb-4 opacity-70">Follow our story</span>
                                <span className="block text-white text-2xl md:text-3xl font-serif font-black tracking-tight mb-2">Instagram</span>
                                <div className="w-8 h-px bg-gold/50 mx-auto group-hover:w-16 transition-luxury"></div>
                            </a>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
