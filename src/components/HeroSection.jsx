import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import FloatingLeaves from './FloatingLeaves';

const HeroSection = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const yText = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    return (
        <section ref={ref} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Parallax Background with Zoom */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{
                    y: yBackground,
                    scale: backgroundScale,
                    backgroundImage: 'url(/hero-bg.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.75))'
                    }}
                />
            </motion.div>

            {/* FloatingLeaves for premium aesthetic */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                <FloatingLeaves />
            </div>

            {/* Content */}
            <motion.div
                style={{ y: yText, opacity }}
                className="relative z-20 text-center px-4 sm:px-6 flex flex-col items-center justify-center h-full w-full"
            >
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-[#4CAF50] uppercase tracking-[0.4em] font-semibold text-xs md:text-sm mb-8 letter-spacing-wide"
                    style={{
                        textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                    }}
                >
                    Welcome to
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-3 tracking-wider"
                    style={{
                        textShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 60px rgba(255, 255, 255, 0.3), 0 0 100px rgba(76, 175, 80, 0.2)'
                    }}
                >
                    Sky Garden
                </motion.h1>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="text-2xl md:text-4xl lg:text-5xl font-serif font-light text-white/95 mb-6 tracking-[0.15em] uppercase"
                    style={{
                        textShadow: '0 8px 30px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 255, 255, 0.2)'
                    }}
                >
                    Family Restaurant
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="text-base md:text-lg text-white/85 font-light mb-12 max-w-2xl mx-auto tracking-widest"
                    style={{
                        textShadow: '0 4px 15px rgba(0, 0, 0, 0.6)'
                    }}
                >
                    Authentic Taste • Garden Ambience • Premium Family Dining
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.1 }}
                    className="flex flex-col sm:flex-row gap-6 mb-10"
                >
                    <motion.a
                        href="#menu"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-4 rounded-full bg-transparent border border-white/50 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 uppercase tracking-wider text-sm font-medium shadow-lg"
                    >
                        View Menu
                    </motion.a>
                    <motion.a
                        href="#order"
                        whileHover={{ scale: 1.05, boxShadow: '0 15px 35px rgba(76,175,80,0.5)' }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-4 rounded-full bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:from-[#4CAF50] hover:to-[#2E7D32] text-white transition-all duration-300 shadow-[0_0_20px_rgba(76,175,80,0.4)] uppercase tracking-wider text-sm font-semibold"
                    >
                        Order Online
                    </motion.a>
                </motion.div>

                {/* Trust Badge with Glassmorphism */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.4 }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-white/10 text-white/80 text-xs md:text-sm backdrop-blur-xl shadow-lg"
                >
                    <span className="text-base">⭐</span>
                    <span>4.8 Rating • 700+ Happy Customers • Tadepalligudem</span>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
            >
                <span className="text-white/50 text-xs uppercase tracking-widest mb-2">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"
                />
            </motion.div>
        </section>
    );
};

export default HeroSection;
