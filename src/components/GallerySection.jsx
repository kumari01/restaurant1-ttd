import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const images = [
    '/amb1.png',
    '/amb3.png',
    '/amb2.png',
    '/butternann.jpeg',
    '/Apricot Delight.jpeg',
    '/Mocktail.jpeg',
    '/amb4.jpeg',
    '/amb6.png',
    '/amb5.png',
];

// Group into rows of 3
const rows = [];
for (let i = 0; i < images.length; i += 3) {
    rows.push(images.slice(i, i + 3));
}

function ParallaxRow({ images, direction, rowIndex }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    // direction: -1 = slides from left, 1 = slides from right
    // Adjusted translation values slightly to fit within full width container without breaking layout
    const x = useTransform(scrollYProgress, [0, 0.5, 1], [direction * 500, 0, direction * -200]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 1], [0, 0.5, 1, 1]);

    return (
        <div ref={ref} className="w-full relative overflow-hidden mb-8 sm:mb-12">
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4"
                style={{ x, opacity }}
            >
                {images.map((img, colIndex) => (
                    <motion.div
                        key={colIndex}
                        className="relative overflow-hidden rounded-2xl cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.4)] group border border-white/5"
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 20px 50px rgba(76,175,80,0.2)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.img
                            src={img}
                            alt={`Restaurant Ambience and Food - Sky Garden Tadepalligudem ${rowIndex * 3 + colIndex + 1}`}
                            className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover block"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.4 }}
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
                        <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#4CAF50]/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

const GallerySection = () => {
    return (
        <section id="gallery" className="relative w-full bg-[#111111] py-32 overflow-hidden min-h-[150vh]">

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center mb-24">
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="font-poppins text-[#4CAF50] uppercase tracking-[0.25em] text-xs font-semibold mb-3 flex items-center justify-center gap-3">
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                        Capturing Moments
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white font-semibold drop-shadow-lg">
                        Gallery &amp; <span className="font-cormorant italic text-[#81C784] font-medium">Ambience</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent mx-auto mt-6 opacity-50" />

                </motion.div>
            </div>

            <div className="max-w-[1400px] mx-auto relative z-10 hidden md:block">
                {/* First row - mostly visible, slight fade in */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 px-4 mb-8 sm:mb-12">
                    {rows[0].map((img, i) => (
                        <motion.div
                            key={i}
                            className="relative overflow-hidden rounded-2xl cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.4)] group border border-white/5"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 20px 50px rgba(76,175,80,0.2)",
                            }}
                        >
                            <motion.img
                                src={img}
                                alt={`Restaurant Ambience and Food - Sky Garden Tadepalligudem ${i + 1}`}
                                className="w-full h-[250px] sm:h-[300px] md:h-[350px] object-cover block"
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.4 }}
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#4CAF50]/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>

                {/* Remaining rows with alternating parallax scroll */}
                {rows.slice(1).map((row, i) => (
                    <ParallaxRow
                        key={i + 1}
                        images={row}
                        rowIndex={i + 1}
                        direction={i % 2 === 0 ? -1 : 1}
                    />
                ))}
            </div>

            {/* Mobile Fallback (Grid without heavy horizontal parallax which breaks layout on small screens) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 block md:hidden space-y-6 relative z-10">
                {images.map((img, i) => (
                    <motion.div
                        key={i}
                        className="relative overflow-hidden rounded-2xl shadow-xl"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5 }}
                    >
                        <img src={img} alt={`Restaurant Ambience and Food - Sky Garden Tadepalligudem ${i + 1}`} className="w-full h-64 object-cover" />
                    </motion.div>
                ))}
            </div>

            <div className="mt-24 text-center z-20 relative">
                <a href="#menu" className="inline-flex items-center gap-2 text-white hover:text-[#4CAF50] transition-colors border-b border-white/20 hover:border-[#4CAF50] pb-1 uppercase text-sm tracking-widest">
                    View Full Menu
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                </a>
            </div>

        </section>
    );
};

export default GallerySection;
