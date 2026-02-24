import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function Navbar({ visible, onMenuView, currentView }) {
    const { cartCount, setIsCartOpen } = useCart();
    const links = ['Home', 'About Us', 'Contact'];
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[2000] flex items-center justify-between px-[5%] h-[100px] bg-transparent transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${visible ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0 pointer-events-none'
                }`}
        >
            <div className="text-gold text-2xl font-black tracking-[0.4em] font-sans drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                CHARBEAST
            </div>

            <ul className="flex items-center gap-10 lg:gap-14 list-none m-0 p-0">
                <li className="relative group">
                    <button
                        onClick={currentView === 'home' ? onMenuView : undefined}
                        className={`text-white no-underline text-[0.7rem] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:text-gold cursor-pointer ${currentView === 'archive' ? 'opacity-100 pointer-events-none' : 'opacity-40 hover:opacity-100'
                            }`}
                    >
                        Archive
                    </button>
                    {currentView === 'archive' && <span className="absolute bottom-[-8px] left-0 w-full h-[1px] bg-gold"></span>}
                </li>

                {links.map((link) => (
                    <li key={link} className="relative group">
                        <a
                            href={`#${link.toLowerCase().replace(' ', '-')}`}
                            onClick={(e) => {
                                if (link === 'Home' && currentView === 'archive') {
                                    e.preventDefault();
                                    onMenuView();
                                }
                            }}
                            className={`no-underline text-[0.7rem] font-bold tracking-[0.2em] uppercase transition-colors duration-400 group-hover:text-gold ${link === 'Home' && currentView === 'home' ? 'text-gold' : 'text-white/40 group-hover:text-white'
                                }`}
                        >
                            {link}
                        </a>
                        {link === 'Home' && currentView === 'home' && (
                            <span className="absolute bottom-[-8px] left-0 w-full h-[1px] bg-gold"></span>
                        )}
                        <span className="absolute bottom-[-8px] left-0 w-0 h-[1px] bg-gold transition-all duration-500 ease-out group-hover:w-full"></span>
                    </li>
                ))}

                {/* Cart Trigger */}
                <li className="ml-4 border-l border-white/10 pl-8">
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative group transition-transform duration-500 hover:scale-110"
                    >
                        <span className="text-[0.65rem] font-black tracking-[0.2em] uppercase text-white group-hover:text-gold transition-colors">Cart</span>
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-4 w-4 h-4 bg-gold text-matte-black text-[0.5rem] font-black flex items-center justify-center rounded-full animate-bounce">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </li>
            </ul>
        </nav>
    );
}
