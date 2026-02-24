import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * FrameScroll Component
 * A high-performance canvas-based frame animator for scrollytelling.
 * 
 * @param {string} framePathPrefix - The path prefix for frames (e.g., "/frames/frame-")
 * @param {number} totalFrames - Total number of frames in the sequence
 * @param {string} extension - Image extension (default: "jpg")
 * @param {number} startPadding - Zero padding for frame numbers (default: 3)
 */
export default function FrameScroll({
    framePathPrefix = "/frames-jpg/ezgif-frame-",
    totalFrames = 200,
    extension = "jpg",
    startPadding = 3,
    children
}) {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    // Scroll-based frame scrubbing
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, totalFrames]);

    // Preload frames
    useEffect(() => {
        const preloadImages = () => {
            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                const frameNum = String(i).padStart(startPadding, '0');
                img.src = `${framePathPrefix}${frameNum}.${extension}`;
                img.onload = () => {
                    setLoadedCount(prev => prev + 1);
                };
                imagesRef.current[i] = img;
            }
        };

        preloadImages();
    }, [framePathPrefix, totalFrames, extension, startPadding]);

    useEffect(() => {
        if (loadedCount >= totalFrames * 0.2) { // Start showing after 20% loaded for punchy feel
            setIsLoaded(true);
        }
    }, [loadedCount, totalFrames]);

    // Draw frame to canvas
    useEffect(() => {
        const unsubscribe = frameIndex.on("change", (latest) => {
            const index = Math.round(latest);
            const img = imagesRef.current[index];
            const canvas = canvasRef.current;
            if (!canvas || !img || !img.complete) return;

            const ctx = canvas.getContext('2d');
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

            // Luxury Vignette
            const grad = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, Math.max(cw, ch) / 1.1);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, 'rgba(0,0,0,0.8)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, cw, ch);
        });

        return () => unsubscribe();
    }, [frameIndex]);

    return (
        <div ref={containerRef} className="relative h-[300vh]">
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
                {/* Loader Overlay */}
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: isLoaded ? 0 : 1 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center pointer-events-none"
                >
                    <div className="w-48 h-[1px] bg-white/10 relative">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-gold"
                            style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
                        />
                    </div>
                    <p className="mt-4 text-[0.5rem] text-gold tracking-[0.5em] uppercase">Loading Experience</p>
                </motion.div>

                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                />

                {/* Ambient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

                <div className="absolute inset-0 z-20">
                    {children}
                </div>
            </div>
        </div>
    );
}
