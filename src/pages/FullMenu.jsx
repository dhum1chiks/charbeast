import { useState } from 'react';
import { menuItems, menuCategories } from '../data/menuItems';
import MenuCard from '../components/MenuCard';

export default function FullMenu() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredItems = activeCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    return (
        <section id="full-menu" className="min-h-screen bg-matte-black pt-40 pb-20 px-[7%]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-12">
                    <div className="max-w-2xl">
                        <span className="inline-block px-4 py-1.5 border border-gold/10 text-gold/60 text-[0.55rem] tracking-[0.6em] uppercase mb-8">
                            The Full Collection
                        </span>
                        <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-6">
                            Gourmet <br /><span className="text-gold">Archive.</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-4 md:gap-8 border-b border-white/5 pb-4">
                        {menuCategories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`text-[0.65rem] font-black tracking-[0.3em] uppercase transition-all duration-500 pb-2 relative ${activeCategory === cat.id ? 'text-gold' : 'text-white/40 hover:text-white'
                                    }`}
                            >
                                {cat.name}
                                {activeCategory === cat.id && (
                                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {filteredItems.map((item) => (
                        <MenuCard key={item.id} item={item} />
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <div className="py-40 text-center">
                        <p className="text-soft-gray tracking-widest uppercase text-xs opacity-50">Empty Archive Segment.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
