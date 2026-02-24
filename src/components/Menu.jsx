import { motion } from 'framer-motion';

const signatureSeries = [
    { name: 'Charbeast Triple Special', price: 'Pkr 2,450', desc: 'Three layers of prime beef, artisanal jalapeños, house-aged sauces.' },
    { name: 'The Rock Burger', price: 'Pkr 1,850', desc: 'A smoke-infused classic with melted fontina and garden-fresh greens.' },
    { name: 'D.D Zinger Archive', price: 'Pkr 1,650', desc: 'Double-crusted fiery breast with a proprietary spice blend.' },
    { name: 'The Dopper', price: 'Pkr 1,200', desc: 'A minimalist masterpiece of pure satisfaction.' },
];

const sides = [
    { name: 'Signature Truffle Fries', price: 'Pkr 650' },
    { name: 'Crispy Wing Archive', price: 'Pkr 950' },
];

const libations = [
    { name: 'Artisanal Shakes', price: 'Pkr 850', desc: 'Velvety blends with premium Madagascar vanilla.' },
    { name: 'Gourmet Sodas', price: 'Pkr 450' },
];

export default function Menu() {
    return (
        <section id="menu" className="min-h-screen py-40 px-[7%] bg-matte-black relative overflow-hidden">
            {/* Background Editorial Elements */}
            <div className="absolute top-[10%] right-[10%] text-[25rem] font-serif font-black text-white/[0.02] pointer-events-none select-none z-0">
                05
            </div>

            <div className="text-center mb-32 max-w-3xl mx-auto relative z-10">
                <span className="inline-block px-4 py-1.5 border border-gold/20 text-gold text-[0.65rem] tracking-[0.6em] uppercase mb-10 opacity-70 font-sans">
                    The Gastronomy
                </span>
                <h2 className="text-6xl md:text-8xl font-serif font-black mb-10 text-white tracking-tighter">Current <span className="text-gold italic">Collections.</span></h2>
                <p className="text-soft-gray text-lg font-sans font-light tracking-wide italic opacity-50">Handcrafted to order. Served with intent.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-32 gap-y-24 mb-32 max-w-7xl mx-auto relative z-10">
                {/* Signature Series */}
                <div>
                    <h3 className="text-sm font-sans font-black mb-16 uppercase tracking-[0.6em] text-white/40 border-b border-white/5 pb-8">
                        The Signature Series
                    </h3>
                    <div className="space-y-16">
                        {signatureSeries.map((item, idx) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                key={item.name}
                                className="group cursor-default"
                            >
                                <div className="flex justify-between items-end mb-4 border-b border-dashed border-white/10 pb-3 group-hover:border-gold/40 transition-luxury">
                                    <h4 className="text-xl md:text-3xl font-serif font-bold group-hover:text-gold transition-luxury text-white/90">{item.name}</h4>
                                    <span className="text-gold font-serif font-black text-sm tracking-widest pl-4 whitespace-nowrap">{item.price}</span>
                                </div>
                                <p className="text-soft-gray text-sm md:text-base font-sans font-light opacity-50 group-hover:opacity-90 transition-luxury leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Sides & Libations */}
                <div className="flex flex-col gap-32">
                    <div>
                        <h3 className="text-sm font-sans font-black mb-16 uppercase tracking-[0.6em] text-white/40 border-b border-white/5 pb-8">
                            Sides & Accoutrements
                        </h3>
                        <div className="space-y-12">
                            {sides.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                                    key={item.name}
                                    className="flex justify-between items-end border-b border-dashed border-white/10 pb-3 hover:border-gold/40 transition-luxury group cursor-default"
                                >
                                    <h4 className="text-xl md:text-2xl font-serif font-bold group-hover:text-gold transition-luxury text-white/90">{item.name}</h4>
                                    <span className="text-gold font-serif font-black text-sm tracking-widest pl-4 whitespace-nowrap">{item.price}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-sm font-sans font-black mb-16 uppercase tracking-[0.6em] text-white/40 border-b border-white/5 pb-8">
                            Libations
                        </h3>
                        <div className="space-y-12">
                            {libations.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                                    key={item.name}
                                    className="group cursor-default"
                                >
                                    <div className="flex justify-between items-end mb-4 border-b border-dashed border-white/10 pb-3 group-hover:border-gold/40 transition-luxury">
                                        <h4 className="text-xl md:text-2xl font-serif font-bold group-hover:text-gold transition-luxury text-white/90">{item.name}</h4>
                                        <span className="text-gold font-serif font-black text-sm tracking-widest pl-4 whitespace-nowrap">{item.price}</span>
                                    </div>
                                    {item.desc && <p className="text-soft-gray text-sm font-sans font-light opacity-50 group-hover:opacity-90 transition-luxury leading-relaxed">{item.desc}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative group overflow-hidden max-w-7xl mx-auto h-[700px] z-10 p-10">
                <div className="absolute -inset-2 border border-white/5 transition-luxury group-hover:-inset-0 group-hover:border-gold/20"></div>
                <div className="relative w-full h-full overflow-hidden exhibition-frame">
                    <div className="absolute inset-0 bg-matte-black/40 group-hover:bg-transparent transition-all duration-1000 z-10"></div>
                    <img
                        src="/images/ai-generated/menu_items_spread_1771874796527.png"
                        alt="Curated Spread"
                        className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[2.5s] ease-out"
                    />
                    <div className="absolute bottom-12 left-12 z-20 flex items-center gap-6">
                        <motion.div
                            whileInView={{ width: 60 }}
                            initial={{ width: 0 }}
                            className="h-px bg-gold/50 transition-all duration-1000"
                        />
                        <span className="text-white/60 text-[0.55rem] font-sans tracking-[0.6em] uppercase font-bold">Crafted Without Compromise</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
