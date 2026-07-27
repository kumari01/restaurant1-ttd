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
                    className="font-poppins text-[#4CAF50] uppercase tracking-[0.35em] font-semibold text-xs md:text-sm mb-6 flex items-center justify-center gap-3"
                    style={{
                        textShadow: '0 2px 8px rgba(0, 0, 0, 0.5)'
                    }}
                >
                    <span className="w-8 h-[1px] bg-[#4CAF50] inline-block"></span>
                    Sky Garden &middot; Tadepalligudem
                    <span className="w-8 h-[1px] bg-[#4CAF50] inline-block"></span>
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="font-playfair text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white mb-4 leading-[1.15] tracking-tight max-w-5xl"
                    style={{
                        textShadow: '0 10px 40px rgba(0, 0, 0, 0.8), 0 0 60px rgba(255, 255, 255, 0.2)'
                    }}
                >
                    Where <em className="font-cormorant italic text-[#81C784] font-medium pr-2">Flavours</em> Meet<br />
                    The Open Sky
                </motion.h1>


                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="font-inter text-base md:text-xl text-white/90 font-normal mb-10 max-w-2xl mx-auto leading-relaxed"
                    style={{
                        textShadow: '0 4px 15px rgba(0, 0, 0, 0.6)'
                    }}
                >
                    Experience delicious South &amp; North Indian cuisine with an enchanting garden ambience in Tadepalligudem.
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
                className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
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
