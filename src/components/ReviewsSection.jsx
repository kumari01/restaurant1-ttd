import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
    {
        id: 1,
        name: 'Rahul Sharma',
        role: 'Local Guide',
        content: 'An absolute gem in Tadepalligudem! The rooftop ambience is unparalleled, and the Dum Biryani was phenomenal. Will definitely be coming back with family.',
        rating: 5,
    },
    {
        id: 2,
        name: 'Priya Reddy',
        role: 'Food Blogger',
        content: 'The perfect blend of aesthetics and taste. The mocktails are refreshing, and the service is top-notch. Highly recommend the Orange Chicken!',
        rating: 5,
    },
    {
        id: 3,
        name: 'Anand Kumar',
        role: 'Regular Diner',
        content: 'Beautiful setting for an evening dinner. The lighting and the garden vibe are so relaxing. Food is consistently excellent.',
        rating: 4,
    },
    {
        id: 4,
        name: 'Vikram Singh',
        role: 'Food Enthusiast',
        content: 'The absolute best place for family gatherings. The starters are to die for, especially the Chicken Majestic!',
        rating: 5,
    }
];

// Duplicate the reviews multiple times to create a seamless infinite scroll loop
const duplicatedReviews = [...reviews, ...reviews, ...reviews, ...reviews, ...reviews, ...reviews];

const ReviewsSection = () => {
    return (
        <section id="reviews" className="relative bg-[#171717] py-32 flex flex-col items-center overflow-hidden">
            {/* Background Decorative */}
            <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] opacity-5 bg-cover bg-center bg-fixed pointer-events-none" />

            {/* Glowing background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4CAF50]/10 rounded-full blur-[150px] pointer-events-none z-0" />

            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="font-poppins text-[#4CAF50] uppercase tracking-[0.25em] text-xs font-semibold mb-3 flex items-center justify-center gap-3">
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                        Testimonials
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white font-semibold">
                        What Our <span className="font-cormorant italic text-[#81C784] font-medium">Guests Say</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#4CAF50] to-transparent mx-auto mt-6 opacity-50" />

                </motion.div>
            </div>

            {/* Dark gradient fade on edges for smooth entry/exit */}
            <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#171717] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#171717] to-transparent z-10 pointer-events-none" />

            {/* Infinite Horizontal Reviews Slider */}
            <div className="w-full relative flex items-center h-[28rem] sm:h-[24rem] md:h-[22rem] group/slider">
                <div className="flex gap-8 absolute left-0 w-max animate-infinite-scroll">
                    {duplicatedReviews.map((review, index) => (
                        <div
                            key={index}
                            className="w-[300px] sm:w-[400px] md:w-[450px] shrink-0 bg-[#1F1F1F] p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_0_30px_rgba(76,175,80,0.05)] relative overflow-hidden group hover:shadow-[0_0_40px_rgba(76,175,80,0.4)] transition-all duration-500 scale-[0.98] hover:scale-100 cursor-pointer"
                        >
                            {/* Inner glow border effect */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#4CAF50]/60 rounded-3xl transition-colors duration-500 pointer-events-none" />

                            {/* 5 Star Rating */}
                            <div className="flex gap-1 mb-6 text-[#FFD700]">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={18} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-[#FFD700]" : "text-gray-600"} />
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-300 italic mb-8 font-light leading-relaxed text-base sm:text-lg">
                                "{review.content}"
                            </p>

                            {/* Customer Info */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg ring-2 ring-[#4CAF50]/30">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-white font-medium text-base tracking-wide">{review.name}</h4>
                                    <p className="text-[#4CAF50] text-xs tracking-widest uppercase font-medium">{review.role}</p>
                                </div>
                            </div>

                            {/* Decorative Quote Mark */}
                            <div className="absolute -bottom-6 -right-2 text-[120px] font-serif text-white/5 pointer-events-none group-hover:text-[#4CAF50]/15 transition-colors duration-500 leading-none">
                                "
                            </div>
                        </div>
                    ))}
                </div>
            </div>


        </section>
    );
};

export default ReviewsSection;
