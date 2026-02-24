export default function Footer() {
    return (
        <footer className="py-24 bg-matte-black border-t border-white/5 px-[7%] text-center select-none">
            <div className="text-gold text-3xl font-black tracking-[0.5em] mb-8 font-sans drop-shadow-[0_0_15px_rgba(212,175,55,0.2)]">CHARBEAST</div>
            <p className="text-soft-gray text-xs tracking-[0.4em] uppercase font-bold mb-16 opacity-40 italic">Grill. Bite. Repeat.</p>

            <div className="w-full max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-16"></div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[0.55rem] tracking-[0.3em] text-white/20 font-black uppercase max-w-7xl mx-auto">
                <div>© 2024 The Char Beast Collective. Premium Dining. Built for the Discerning.</div>
                <div className="flex gap-12">
                    <a href="#" className="hover:text-gold transition-colors duration-500 underline decoration-transparent hover:decoration-gold/30 underline-offset-4">Privacy</a>
                    <a href="#" className="hover:text-gold transition-colors duration-500 underline decoration-transparent hover:decoration-gold/30 underline-offset-4">Terms</a>
                    <a href="#" className="hover:text-gold transition-colors duration-500 underline decoration-transparent hover:decoration-gold/30 underline-offset-4">Cookies</a>
                </div>
            </div>
        </footer>
    );
}
