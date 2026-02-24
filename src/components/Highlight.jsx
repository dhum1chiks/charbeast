import { motion } from 'framer-motion';

export default function Highlight() {
    return (
        <section className="bg-black py-40 text-center border-y border-white/5 px-[7%] select-none relative overflow-hidden">
            {/* Background Editorial Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                03
            </div>

            <motion.div
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={{
                    animate: { transition: { staggerChildren: 0.1 } }
                }}
                className="max-w-4xl mx-auto relative z-10 p-20 bg-white/[0.01] backdrop-blur-sm border border-white/5"
            >
                <motion.span
                    variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 0.7, y: 0 } }}
                    className="inline-block px-4 py-1.5 border border-gold/20 text-gold text-[0.65rem] tracking-[0.6em] uppercase mb-10 font-sans"
                >
                    Superior Quality
                </motion.span>

                <h2 className="text-5xl md:text-7xl font-serif font-black mb-10 leading-tight tracking-tighter text-white">
                    {["Delicious", "on"].map((word, i) => (
                        <motion.span
                            key={i}
                            variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="inline-block mr-4 last:mr-0"
                        >
                            {word}
                        </motion.span>
                    ))}<br />
                    <motion.span
                        variants={{ initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } }}
                        className="text-gold italic inline-block mt-2"
                    >
                        Every Level.
                    </motion.span>
                </h2>

                <motion.p
                    variants={{ initial: { opacity: 0 }, animate: { opacity: 0.6 } }}
                    className="text-soft-gray text-lg md:text-xl font-sans font-light leading-relaxed max-w-2xl mx-auto"
                >
                    From heritage techniques to signature specialties, Char Beast brings the sublime to the table.
                    Discover the intersection of craft and character.
                </motion.p>

                <motion.div
                    variants={{ initial: { scaleX: 0 }, animate: { scaleX: 1 } }}
                    className="mt-12 w-24 h-px bg-gold/30 mx-auto"
                ></motion.div>
            </motion.div>
        </section>
    );
}
