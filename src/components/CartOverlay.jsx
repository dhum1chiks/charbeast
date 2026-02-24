import { useCart } from '../context/CartContext';

export default function CartOverlay() {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        clearCart
    } = useCart();

    const handleCheckout = () => {
        if (cartItems.length > 0) {
            alert("Thanks for ordering!");
            clearCart();
            setIsCartOpen(false);
        } else {
            alert("First add in cart");
        }
    };

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[3000] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-matte-black/80 backdrop-blur-sm"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Side Panel */}
            <div className="relative w-full max-w-md bg-matte-gray h-full shadow-2xl flex flex-col animate-slide-in-right border-l border-white/5">
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <h2 className="text-2xl font-black text-white tracking-widest uppercase">Your Archive</h2>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="text-white/40 hover:text-gold transition-colors duration-300 text-sm tracking-widest uppercase font-bold"
                    >
                        Close [x]
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-12">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-30">
                            <p className="text-sm tracking-[0.4em] uppercase font-bold">Archive Empty</p>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-6 group">
                                <div className="w-24 h-24 bg-matte-black overflow-hidden border border-white/5">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className="text-sm font-bold text-white uppercase tracking-wider">{item.name}</h4>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-[0.6rem] text-white/20 hover:text-red-500 transition-colors uppercase font-black"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <p className="text-gold text-xs font-black tracking-widest">
                                            Pkr {item.price.toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => updateQuantity(item.id, -1)}
                                            className="w-8 h-8 flex items-center justify-center border border-white/10 text-white hover:border-gold transition-colors"
                                        >-</button>
                                        <span className="text-white text-xs font-bold w-4 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, 1)}
                                            className="w-8 h-8 flex items-center justify-center border border-white/10 text-white hover:border-gold transition-colors"
                                        >+</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-8 border-t border-white/5 bg-matte-black/50">
                    <div className="flex justify-between items-center mb-8">
                        <span className="text-white/40 text-xs tracking-[0.3em] uppercase font-bold">Total Investment</span>
                        <span className="text-gold text-xl font-black tracking-widest">Pkr {cartTotal.toLocaleString()}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        className="w-full py-6 bg-gold text-matte-black text-[0.75rem] font-black tracking-[0.4em] uppercase transition-all duration-500 hover:bg-gold-vibrant active:scale-95"
                    >
                        Proceed To Checkout
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes slide-in-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </div>
    );
}
