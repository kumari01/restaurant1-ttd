import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuCategories = [
    'Starters',
    'Soups',
    'Biryani',
    'Desserts',
    'Mocktails',
    'Chinese'
];

const menuData = {
    'Starters': [
        { name: 'Chicken Manchurian', price: '₹290', desc: 'Indo-Chinese style deep-fried chicken meatballs in a soy-based gravy.', isVeg: false },
        { name: 'Chicken Ghee Roast', price: '₹320', desc: 'Fiery red, tangy and spicy chicken roasted in pure ghee.', isVeg: false },
        { name: 'Apollo Fish', price: '₹340', desc: 'Battered, deep-fried fish pieces tossed in a spicy, yogurt based sauce.', isVeg: false },
        { name: 'Chilli Paneer', price: '₹240', desc: 'Crispy paneer cubes tossed in a sweet, sour, and spicy chili sauce.', isVeg: true },
        { name: 'Crispy Corn', price: '₹240', desc: 'Crunchy fried corn kernels seasoned with salt and pepper.', isVeg: true },
        { name: 'Veg Spring Rolls', price: '₹220', desc: 'Crispy pastry wrappers filled with a savory mixed vegetable filling.', isVeg: true }
    ],
    'Soups': [
        { name: 'Tom Yum Soup', price: '₹140', desc: 'A hot and sour Thai soup with fragrant herbs and mushrooms.', isVeg: true },
        { name: 'Mutton Marag', price: '₹200', desc: 'A spicy, rich and creamy Hyderabadi mutton bone soup.', isVeg: false },
        { name: 'Sweet Corn Soup', price: '₹160', desc: 'Contains tender chicken bits mixed in a thick sweet corn broth.', isVeg: false },
        { name: 'Lemon Coriander Soup', price: '₹140', desc: 'A clear, vitamin C-rich vegetable broth flavored with lemon and cilantro.', isVeg: true },
        { name: 'Manchow Soup', price: '₹160', desc: 'Spicy chicken and vegetable soup topped with crispy fried noodles.', isVeg: false },
        { name: 'Mushroom Soup', price: '₹140', desc: 'A warm, creamy and earthy soup made with fresh button mushrooms.', isVeg: true }
    ],
    'Biryani': [
        { name: 'Veg Biryani', price: '₹240', desc: 'Aromatic basmati rice cooked with mixed vegetables and whole spices.', isVeg: true },
        { name: 'Paneer Biryani', price: '₹300', desc: 'Fragrant Dum biryani layered with marinated paneer cubes.', isVeg: true },
        { name: 'Chicken Special Biryani', price: '₹420', desc: 'Our signature biryani served with special boneless chicken pieces.', isVeg: false },
        { name: 'Gongura Chicken Biryani', price: '₹330', desc: 'Spicy chicken dum biryani flavored with tangy sorrel leaves.', isVeg: false },
        { name: 'Potlam Biryani', price: '₹470', desc: 'A rich mixed meat biryani wrapped and served inside an omelet.', isVeg: false },
        { name: 'Mutton Nalli Gosh', price: '₹750', desc: 'Premium slow-cooked mutton marrow bone served with fragrant rice.', isVeg: false }
    ],
    'Desserts': [
        { name: 'Double Ka Meetha', price: '₹120', desc: 'A bread pudding Indian dessert of fried bread slices soaked in hot milk with spices.', isVeg: true },
        { name: 'Fruit Custard', price: '₹150', desc: 'A chilled, creamy vanilla custard loaded with fresh seasonal fruits.', isVeg: true },
        { name: 'Gulab Jamun Ice Cream', price: '₹120', desc: 'Warm, syrup-soaked gulab jamuns served with cold vanilla ice cream.', isVeg: true },
        { name: 'Sizzling Brownie', price: '₹210', desc: 'A hot chocolate brownie served on a sizzler plate topped with melting ice cream.', isVeg: true },
        { name: 'Qubani Ka Meetha', price: '₹150', desc: 'Traditional Hyderabadi dessert made from dried apricots.', isVeg: true },
        { name: 'Rabdi', price: '₹120', desc: 'A rich, creamy, sweetened condensed milk-based Indian dessert.', isVeg: true }
    ],
    'Mocktails': [
        { name: 'Watermelon Mojito', price: '₹130', desc: 'Fresh muddled watermelon chunks with mint, lime, and soda water.', isVeg: true },
        { name: 'Blue Angel', price: '₹140', desc: 'A vibrant blue mocktail with a sweet and sour citrus flavor.', isVeg: true },
        { name: 'Smoking Pineapple', price: '₹170', desc: 'A dramatic, smoke-infused tropical pineapple drink.', isVeg: true },
        { name: 'Kiwi Masala', price: '₹130', desc: 'A tangy and spicy twist on fresh kiwi juice.', isVeg: true },
        { name: 'Aam Panna', price: '₹150', desc: 'A refreshing traditional summer drink made from raw green mangoes.', isVeg: true },
        { name: 'Bombay Cooling', price: '₹160', desc: 'A refreshing and heavily spiced cooling Indian mocktail.', isVeg: true }
    ],
    'Chinese': [
        { name: 'Schezwan Noodles', price: '₹200', desc: 'Spicy, fiery wok-tossed noodles made with homemade schezwan sauce.', isVeg: true },
        { name: 'Singapore Fried Rice', price: '₹220', desc: 'A bright, mildly spiced yellow fried rice with a hint of curry powder.', isVeg: true },
        { name: 'Burnt Garlic Fried Rice', price: '₹180', desc: 'Wok-tossed rice flavored with crispy, golden brown roasted garlic.', isVeg: true },
        { name: 'Hakka Noodles', price: '₹180', desc: 'Classic Indo-Chinese style stir-fried noodles with julienned veggies.', isVeg: true },
        { name: 'Paneer Fried Rice', price: '₹200', desc: 'A flavorful vegetable fried rice dotted with soft paneer cubes.', isVeg: true },
        { name: 'Manchurian Noodles', price: '₹220', desc: 'A delicious combo of hakka noodles served with spicy veg manchurian.', isVeg: true }
    ]
};

const MenuSection = () => {
    const [activeCategory, setActiveCategory] = useState('Starters');

    return (
        <section id="menu" className="relative min-h-screen w-full bg-[#1F1F1F] text-white py-24">
            {/* Decorative background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute top-40 left-0 w-72 h-72 bg-[#2E7D32]/30 rounded-full blur-[100px]" />
                <div className="absolute bottom-40 right-0 w-96 h-96 bg-[#4CAF50]/30 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="font-poppins text-[#4CAF50] uppercase tracking-[0.25em] text-xs font-semibold mb-3 flex items-center justify-center gap-3">
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                        Taste the Magic
                        <span className="w-6 h-[1px] bg-[#4CAF50] inline-block"></span>
                    </span>
                    <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-white font-semibold">
                        Our <span className="font-cormorant italic text-[#81C784] font-medium">Exquisite</span> Menu
                    </h2>

                </motion.div>

                {/* Categories Navigation */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16 w-full max-w-4xl">
                    {menuCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`relative px-6 py-2 text-sm md:text-base font-medium tracking-wider uppercase transition-colors duration-300 ${activeCategory === category
                                ? 'text-white'
                                : 'text-gray-400 hover:text-gray-200'
                                }`}
                        >
                            <span className="relative z-10">{category}</span>
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeCategory"
                                    className="absolute inset-0 bg-[#2E7D32] rounded-full border border-[#4CAF50]/30 shadow-[0_0_15px_rgba(76,175,80,0.3)]"
                                    initial={false}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Menu Items List */}
                <div className="w-full max-w-5xl bg-[#111111]/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 md:p-12 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4, staggerChildren: 0.1 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
                        >
                            {menuData[activeCategory].map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="group"
                                >
                                    <div className="flex justify-between items-end mb-2 border-b border-white/10 pb-2 group-hover:border-[#4CAF50]/50 transition-colors duration-300">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-shrink-0 mt-1">
                                                {item.isVeg ? (
                                                    <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center p-0.5" title="Vegetarian">
                                                        <div className="w-2 h-2 rounded-full bg-green-600" />
                                                    </div>
                                                ) : (
                                                    <div className="w-4 h-4 border-2 border-red-600 flex items-center justify-center p-0.5" title="Non-Vegetarian">
                                                        <div className="w-2.5 h-2.5 bg-red-600" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
                                                    </div>
                                                )}
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-serif font-semibold text-gray-100 group-hover:text-white transition-colors duration-300">{item.name}</h3>
                                        </div>
                                        <span className="text-[#4CAF50] font-medium text-lg shrink-0 pl-4">{item.price}</span>
                                    </div>
                                    <p className="text-gray-400 text-sm font-light pr-12 group-hover:text-gray-300 transition-colors duration-300 flex-grow">{item.desc}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="mt-16"
                >
                    <a
                        href="#order"
                        className="px-10 py-4 rounded-full bg-white text-[#111111] hover:bg-[#4CAF50] hover:text-white transition-all duration-300 shadow-xl shadow-black/50 uppercase tracking-widest text-sm font-bold"
                    >
                        Download Full Menu
                    </a>
                </motion.div>

            </div>
        </section>
    );
};

export default MenuSection;
