import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { charBeastExperience } from '../data/menuData';

const TOTAL_FRAMES = 200;
const FRAME_RATE = 30; // 30 FPS playback

export default function Scrollytelling({ children }) {
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const [currentFrame, setCurrentFrame] = useState(0);
    const [streamLoaded, setStreamLoaded] = useState(false);
    const [isAnimComplete, setIsAnimComplete] = useState(false);
    const [progress, setProgress] = useState(0);

    // 1. Optimized Stream Loading
    useEffect(() => {
        let loadedCount = 0;
        const images = [];
        const preloadImage = (index) => {
            const img = new Image();
            img.src = `/frames-jpg/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;
            img.onload = () => {
                loadedCount++;
                setProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
                if (index === 1) setStreamLoaded(true);
            };
            img.onerror = () => {
                loadedCount++;
                if (index === 1) setStreamLoaded(true);
            };
            images.push(img);
        };
        for (let i = 1; i <= TOTAL_FRAMES; i++) preloadImage(i);
        imagesRef.current = images;
    }, []);

    // 2. Automated One-Shot Playback Loop
    useEffect(() => {
        if (!streamLoaded) return;

        let frame = 0;
        let lastTimestamp = 0;
        const interval = 1000 / FRAME_RATE;

        const animate = (timestamp) => {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const elapsed = timestamp - lastTimestamp;

            if (elapsed > interval) {
                frame++;
                if (frame < TOTAL_FRAMES) {
                    setCurrentFrame(frame);
                    lastTimestamp = timestamp - (elapsed % interval);
                    requestAnimationFrame(animate);
                } else {
                    setIsAnimComplete(true);
                }
            } else {
                requestAnimationFrame(animate);
            }
        };

        const timer = setTimeout(() => {
            requestAnimationFrame(animate);
        }, 500); // 0.5s pre-delay for punchy start

        return () => clearTimeout(timer);
    }, [streamLoaded]);

    // 3. Canvas Drawing
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const img = imagesRef.current[currentFrame];

        if (img && img.complete) {
            const cw = window.innerWidth;
            const ch = window.innerHeight;
            if (canvas.width !== cw || canvas.height !== ch) {
                canvas.width = cw;
                canvas.height = ch;
            }

            const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
            const sw = img.naturalWidth * scale;
            const sh = img.naturalHeight * scale;
            ctx.clearRect(0, 0, cw, ch);
            ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);

            // Luxury Overlay
            const grad = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, Math.max(cw, ch) / 1.1);
            grad.addColorStop(0, 'rgba(0,0,0,0)');
            grad.addColorStop(1, 'rgba(0,0,0,0.8)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, cw, ch);
        }
    }, [currentFrame]);

    const data = charBeastExperience[0];

    return (
        <div className="relative bg-[#050505] min-h-screen Selection:bg-gold Selection:text-black">
            {/* Minimalist Stream Loader */}
            {!streamLoaded && (
                <div className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2 }}>
                        <h1 className="text-gold text-4xl font-black tracking-[1em]">CHARBEAST</h1>
                    </motion.div>
                    <p className="text-gold/20 text-[0.6rem] tracking-[0.4em] uppercase mt-10">Igniting Engines...</p>
                </div>
            )}

            {/* Intro Section - 100vh */}
            <section className="relative h-screen w-full overflow-hidden border-b border-white/5">
                <canvas ref={canvasRef} className="w-full h-full block object-cover" />

                {/* Intro Typography (Plays alongside frames) */}
                <div className="absolute inset-x-[8%] top-1/2 -translate-y-1/2 z-20 pointer-events-none">
                    <AnimatePresence>
                        {currentFrame > 20 && currentFrame < 70 && (
                            <motion.div
                                key="section-0"
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                variants={{
                                    animate: { transition: { staggerChildren: 0.1 } }
                                }}
                                className="max-w-4xl"
                            >
                                <h1 className="text-7xl md:text-[10rem] font-serif font-black text-white tracking-tighter leading-none mb-4">
                                    {data.sections[0].title.split(" ").map((word, i) => (
                                        <motion.span
                                            key={i}
                                            variants={{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -30 } }}
                                            className="inline-block mr-8 last:mr-0"
                                        >
                                            {word}
                                        </motion.span>
                                    ))}
                                </h1>
                                <motion.p
                                    variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: 20 } }}
                                    className="text-gold text-xl tracking-[0.3em] uppercase font-sans font-bold"
                                >
                                    {data.sections[0].subtitle}
                                </motion.p>
                            </motion.div>
                        )}
                        {currentFrame > 90 && currentFrame < 150 && (
                            <motion.div
                                key="section-1"
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                variants={{
                                    animate: { transition: { staggerChildren: 0.1 } }
                                }}
                                className="max-w-4xl"
                            >
                                <h2 className="text-6xl md:text-[8rem] font-serif font-black text-white tracking-tighter leading-none mb-4">
                                    {data.sections[1].title.split(" ").map((word, i) => (
                                        <motion.span
                                            key={i}
                                            variants={{ initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.1 } }}
                                            className="inline-block mr-6 last:mr-0"
                                        >
                                            {word}
                                        </motion.span>
                                    ))}
                                </h2>
                                <motion.p
                                    variants={{ initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -10 } }}
                                    className="text-gold text-xl tracking-[0.3em] uppercase font-sans font-bold"
                                >
                                    {data.sections[1].subtitle}
                                </motion.p>
                            </motion.div>
                        )}
                        {currentFrame > 170 && (
                            <motion.div
                                key="section-2"
                                initial="initial"
                                animate="animate"
                                variants={{
                                    animate: { transition: { staggerChildren: 0.15 } }
                                }}
                                className="max-w-4xl"
                            >
                                <h2 className="text-5xl md:text-[7rem] font-serif font-black text-white tracking-tighter leading-none italic mb-4">
                                    {data.sections[2].title.split(" ").map((word, i) => (
                                        <motion.span
                                            key={i}
                                            variants={{ initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } }}
                                            className="inline-block mr-6 last:mr-0"
                                        >
                                            {word}
                                        </motion.span>
                                    ))}
                                </h2>
                                <motion.p
                                    variants={{ initial: { opacity: 0 }, animate: { opacity: 1 } }}
                                    className="text-gold text-sm tracking-[0.5em] uppercase font-sans font-black"
                                >
                                    {data.sections[2].subtitle}
                                </motion.p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Ambient Badge */}
                <div className="absolute bottom-20 left-[8%] z-30 opacity-40">
                    <span className="text-white text-[0.6rem] tracking-[0.5em] uppercase block mb-3">Signature Edition</span>
                    <div className="w-16 h-px bg-gold" />
                </div>
            </section>

            {/* Body Content - Standard Scrolling Flow */}
            <div className={`transition-all duration-1000 ${isAnimComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                {children}
            </div>
        </div>
    );
}
