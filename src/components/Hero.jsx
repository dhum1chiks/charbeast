import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen relative flex flex-col lg:flex-row items-center justify-between px-[7%] py-32 bg-matte-black overflow-hidden select-none">
            {/* Background Editorial Elements */}
            <div className="absolute top-[20%] left-[10%] text-[20rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                01
            </div>

            {/* Background Glow */}
            <div className="absolute top-[10%] right-[5%] w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="flex-1 z-10 max-w-3xl">
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={{
                        animate: { transition: { staggerChildren: 0.1 } }
                    }}
                >
                    <motion.span
                        variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 0.4, y: 0 } }}
                        className="inline-block px-4 py-1.5 border border-gold/10 text-gold text-[0.6rem] tracking-[0.5em] uppercase mb-12 font-sans"
                    >
                        Est. 2024
                    </motion.span>

                    <h1 className="text-7xl md:text-[6.5rem] font-serif font-black mb-10 leading-[1] tracking-tighter text-white">
                        {["Where", "Flavor"].map((word, i) => (
                            <motion.span
                                key={i}
                                variants={{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } }}
                                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="inline-block mr-4"
                            >
                                {word}
                            </motion.span>
                        ))}<br />
                        <motion.span
                            variants={{ initial: { opacity: 0, scale: 0.9, rotate: -2 }, animate: { opacity: 1, scale: 1, rotate: 0 } }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                            className="bg-gradient-to-r from-gold via-gold-vibrant to-gold bg-clip-text text-transparent italic inline-block"
                        >
                            Roars.
                        </motion.span>
                    </h1>

                    <motion.p
                        variants={{ initial: { opacity: 0 }, animate: { opacity: 0.6 } }}
                        className="text-soft-gray text-lg md:text-xl mb-14 max-w-[60ch] leading-relaxed font-sans font-light"
                    >
                        We craft bold, juicy, and unforgettable culinary experiences.
                        Our menu is an editorial of taste, curated for those who demand
                        uncompromising freshness and skillful artistry.
                    </motion.p>

                    <motion.div
                        variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                        className="flex flex-wrap gap-8"
                    >
                        <a href="#menu" className="px-12 py-6 bg-gold text-matte-black text-[0.75rem] font-sans font-black tracking-[0.3em] uppercase transition-luxury hover:bg-gold-vibrant hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)]">
                            The Collections
                        </a>
                        <a href="#contact" className="px-12 py-6 border border-gold/40 text-gold text-[0.75rem] font-sans font-black tracking-[0.3em] uppercase transition-luxury hover:bg-gold hover:text-matte-black hover:-translate-y-1">
                            Reservations
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            <div className="flex-1 mt-24 lg:mt-0 relative group perspective-1000 z-10">
                <div className="absolute -inset-10 bg-gold/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-luxury"></div>
                <motion.img
                    initial={{ scale: 1.2, opacity: 0, rotate: -5 }}
                    animate={{ scale: 1.1, opacity: 1, rotate: 0 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    src="/images/ai-generated/hero_burger_vibrant_1771874773423.png"
                    alt="Signature Burger No. 1"
                    className="w-full h-auto relative z-10 drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition-all duration-1000 group-hover:scale-115 group-hover:rotate-3"
                />
            </div>
        </section>
    );
}
