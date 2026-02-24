import { useCart } from '../context/CartContext';

export default function MenuCard({ item }) {
    const { addToCart } = useCart();

    return (
        <div className="group relative bg-matte-gray/30 border border-white/5 p-6 transition-all duration-700 hover:bg-matte-gray/50 hover:border-gold/20 flex flex-col h-full">
            <div className="relative aspect-square overflow-hidden mb-8">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-matte-black/20 group-hover:bg-transparent transition-all duration-700" />
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors duration-500 uppercase tracking-widest leading-none">
                        {item.name}
                    </h3>
                    <span className="text-gold font-black text-sm tracking-widest whitespace-nowrap ml-4">
                        Pkr {item.price.toLocaleString()}
                    </span>
                </div>

                <p className="text-soft-gray text-sm font-light leading-relaxed mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700 flex-1">
                    {item.desc}
                </p>

                <button
                    onClick={() => addToCart(item)}
                    className="w-full py-4 border border-gold/30 text-gold text-[0.65rem] font-black tracking-[0.3em] uppercase transition-all duration-500 hover:bg-gold hover:text-matte-black hover:-translate-y-1 active:translate-y-0"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
