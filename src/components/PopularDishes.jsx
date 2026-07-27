import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const dishes = [
    { id: 1, name: 'Mutton Biryani', desc: 'Aromatic basmati rice cooked with tender mutton and authentic spices.', price: '₹450', image: '/mutton birayni.jpeg' },
    { id: 2, name: 'Orange Chicken', desc: 'Crispy fried chicken tossed in a sweet and tangy orange glaze.', price: '₹380', image: '/organe chicken.jpeg' },
    { id: 3, name: 'Tandoori Chicken', desc: 'Classic Indian dish, marinated in yogurt and spices, roasted to perfection.', price: '₹420', image: '/Tandoori Chicken.jpeg' },
    { id: 4, name: 'Butter Naan & Roganjosh', desc: 'Soft butter naan paired with rich, flavorful mutton roganjosh.', price: '₹520', image: '/butternann.jpeg' },
    { id: 5, name: 'Apricot Delight', desc: 'A heavenly dessert made with sweet apricots and rich cream.', price: '₹250', image: '/Apricot Delight.jpeg' },
    { id: 6, name: 'Signature Mocktails', desc: 'Refreshing and vibrant drinks to complement your meal.', price: '₹180', image: '/Mocktail.jpeg', imageClass: 'object-cover object-[center_top] transform -translate-y-24 scale-125' },
];

const imageVariants = {
    rest: { rotateX: 0, rotateY: 0, scale: 1 },
    hover: {
        rotateX: 15,
        rotateY: -15,
        scale: 1.1,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

const DishCard = ({ dish, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="w-full h-[24rem]"
        >
            <motion.div
                initial="rest"
                whileHover="hover"
                className="relative w-full h-full rounded-2xl bg-[#1F1F1F] border border-white/10 p-8 flex flex-col justify-end overflow-hidden cursor-pointer group shadow-2xl"
            >
                {/* Full Rectangular Food Image with 3D Hover & Zoom effect */}
                <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ perspective: 1000 }}>
                    <div className="w-full h-3/4 absolute top-0 left-0" style={{
                        maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
                    }}>
                        <motion.img
                            src={dish.image}
                            alt={`${dish.name} at Sky Garden Restaurant Tadepalligudem`}
                            variants={imageVariants}
                            style={{ transformStyle: "preserve-3d", transformOrigin: "center center" }}
                            className={`w-full h-full object-cover ${dish.imageClass || ''}`}
                        />
                    </div>
                </div>

                {/* Dark Gradient Overlay replacing hard edges, making it blend */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10 pointer-events-none" />

                {/* Decorative element for depth & glowing hover effect */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#2E7D32]/20 blur-3xl group-hover:bg-[#4CAF50]/40 transition-colors duration-500 pointer-events-none z-10" />

                <div className="relative z-20 flex flex-col gap-3">
                    <div className="bg-[#2E7D32]/20 text-[#4CAF50] w-fit px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider backdrop-blur-md border border-[#4CAF50]/20">
                        Signature
                    </div>
                    {/* Kept title and card static */}
                    <h3 className="text-2xl font-serif font-bold text-white transition-colors duration-300 drop-shadow-md">
                        {dish.name}
                    </h3>
                    <p className="text-gray-400 text-sm font-light leading-relaxed">
                        {dish.desc}
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center group-hover:border-[#4CAF50]/50 transition-colors duration-300">
                        <span className="text-[#4CAF50] font-medium text-lg drop-shadow-sm">
                            {dish.price}
                        </span>
                        <span className="text-white/30 text-xs uppercase tracking-widest group-hover:text-[#4CAF50] transition-colors duration-300">
                            Details
                        </span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const PopularDishes = () => {
    return (
        <section className="relative min-h-screen w-full bg-[#111111] py-32 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
            {/* Dynamic Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#4CAF50]/5 rounded-full blur-[150px] mix-blend-screen" />
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#2E7D32]/5 rounded-full blur-[120px] mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-20"
                >
                    <span className="font-poppins text-[#4CAF50] uppercase tracking-[0.25em] text-xs font-semibold mb-3 flex items-center justify-center gap-3">
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                        Our Specialties
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white font-semibold">
                        Popular <span className="font-cormorant italic text-[#81C784] font-medium">Signatures</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent mx-auto mt-6 opacity-50" />

                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dishes.map((dish, index) => (
                        <DishCard key={dish.id} dish={dish} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-20 text-center"
                >
                    <a href="#menu" className="inline-flex items-center gap-2 text-white hover:text-[#4CAF50] transition-colors border-b border-white/20 hover:border-[#4CAF50] pb-1 uppercase text-sm tracking-widest">
                        Discover Full Menu
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default PopularDishes;
