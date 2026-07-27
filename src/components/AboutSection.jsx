import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';

const slides = [
    {
        image: "/sideimage1.png",
        title: ["CRAFTED", "MOCKTAILS"],
    },
    {
        image: "/sideimage2.png",
        title: ["SCENIC", "VIEWS"],
    },
    {
        image: "/sideimage3.jpeg",
        title: ["MAGICAL", "EVENINGS"],
    },
];

// Total cycle: curtain covers (1.2s) + pause (0.3s) + curtain reveals (1.2s) + text (1s) + hold (3s) = ~6.7s
const CYCLE_DURATION = 6500;

const AboutSection = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
    const y2 = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
    const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

    // Slideshow state
    const [currentSlide, setCurrentSlide] = useState(0);
    const [phase, setPhase] = useState("reveal"); // "reveal" | "cover" | "covered"

    const nextSlide = useCallback(() => {
        // Phase 1: cover with curtain
        setPhase("cover");

        // Phase 2: once covered, swap image
        setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
            setPhase("covered");

            // Phase 3: reveal new image
            setTimeout(() => {
                setPhase("reveal");
            }, 300);
        }, 1200);
    }, []);

    useEffect(() => {
        // Initial reveal already showing, start cycling after first hold
        const timer = setInterval(nextSlide, CYCLE_DURATION);
        return () => clearInterval(timer);
    }, [nextSlide]);

    const slide = slides[currentSlide];

    // Curtain animation
    const curtainVariants = {
        hidden: { scaleX: 0, transformOrigin: "left center" },
        cover: { scaleX: 1, transformOrigin: "left center" },
        covered: { scaleX: 1, transformOrigin: "right center" },
        reveal: { scaleX: 0, transformOrigin: "right center" },
    };

    return (
        <section id="about" ref={ref} className="relative min-h-screen w-full bg-[#1F1F1F] text-white overflow-hidden py-24 flex items-center">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div
                    style={{ y: y1 }}
                    className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-[#2E7D32]/5 blur-[120px]"
                />
                <motion.div
                    style={{ y: y2 }}
                    className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-[#4CAF50]/5 blur-[100px]"
                />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col md:flex-row items-center gap-16">

                {/* Text Content */}
                <div className="w-full md:w-1/2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="font-poppins text-[#4CAF50] font-semibold tracking-[0.25em] uppercase mb-3 text-xs flex items-center gap-3">
                            <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                            Our Story
                        </div>
                        <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-white">
                            An Oasis <br />
                            <span className="font-cormorant italic text-[#81C784] font-medium">Above the City</span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="font-inter text-gray-300 text-lg leading-relaxed font-normal"
                    >
                        Located in the heart of Tadepalligudem, Sky Garden Family Restaurant is your premium escape. Recognized as the best rooftop restaurant in Tadepalligudem, we blend modern culinary arts with traditional flavors, set against the backdrop of an exquisite, lush garden ambience.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                        className="font-inter text-gray-400 text-base leading-relaxed font-normal"
                    >
                        Whether it's a quiet dinner with loved ones or a grand family celebration, our ambient string lights, gentle breeze, and carefully curated menu — including the best biryani in Tadepalligudem — create memories that last forever.
                    </motion.p>


                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                        className="pt-4"
                    >
                        <div className="flex items-center gap-6 border-l-2 border-[#4CAF50] pl-6">
                            <div>
                                <p className="text-3xl font-serif font-bold text-white">1.5+</p>
                                <p className="text-sm tracking-wider text-gray-400 uppercase">Years of Excellence</p>
                            </div>
                            <div className="w-[1px] h-12 bg-white/20"></div>
                            <div>
                                <p className="text-3xl font-serif font-bold text-white">50+</p>
                                <p className="text-sm tracking-wider text-gray-400 uppercase">Signature Dishes</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Animated Slideshow Visual Element */}
                <div className="w-full md:w-1/2 relative h-[500px] md:h-[700px] rounded-3xl overflow-hidden group border border-white/10 shadow-2xl">
                    <div
                        style={{
                            position: "relative",
                            width: "100%",
                            height: "100%",
                            overflow: "hidden",
                            background: "#000",
                        }}
                    >
                        {/* Background image */}
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={currentSlide}
                                src={slide.image}
                                alt="Sky Garden Restaurant Tadepalligudem Ambience"
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                                initial={{ scale: 1.15 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
                            />
                        </AnimatePresence>

                        {/* Solid color curtain */}
                        <motion.div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                background: "#2E7D32", // Changed to match theme primary green
                                zIndex: 2,
                            }}
                            initial="cover"
                            animate={phase}
                            variants={curtainVariants}
                            transition={{
                                duration: 1.2,
                                ease: [0.65, 0, 0.35, 1],
                            }}
                        />

                        {/* Dark overlay */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                background: "rgba(0,0,0,0.5)", // Slightly darkened for better text readability
                                zIndex: 3,
                            }}
                        />

                        {/* Overlay text - slides up from bottom on each reveal */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                zIndex: 5,
                            }}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlide}
                                    style={{ textAlign: "center" }}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                >
                                    {slide.title.map((line, i) => (
                                        <div key={i} style={{ overflow: "hidden" }}>
                                            <motion.h1
                                                style={{
                                                    fontFamily: "var(--font-heading)",
                                                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                                                    color: "#fff",
                                                    fontWeight: 700,
                                                    lineHeight: 1.1,
                                                    margin: 0,
                                                    letterSpacing: "0.05em",
                                                    textTransform: "uppercase",
                                                    textShadow: "0 4px 20px rgba(0,0,0,0.5)"
                                                }}
                                                variants={{
                                                    hidden: { y: "100%" },
                                                    visible: {
                                                        y: 0,
                                                        transition: {
                                                            duration: 1,
                                                            delay: 1.8 + i * 0.2, // Text comes in after curtain reveal
                                                            ease: [0.16, 1, 0.3, 1],
                                                        },
                                                    },
                                                    exit: {
                                                        y: "-100%",
                                                        transition: {
                                                            duration: 0.5,
                                                            delay: i * 0.1,
                                                            ease: [0.65, 0, 0.35, 1],
                                                        },
                                                    },
                                                }}
                                            >
                                                {line}
                                            </motion.h1>
                                        </div>
                                    ))}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
