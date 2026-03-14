import { Instagram, Facebook, Twitter } from 'lucide-react';
import { useEffect, useState } from 'react';

const Footer = () => {
    const [highlightOrder, setHighlightOrder] = useState(false);

    useEffect(() => {
        const handleHashChange = () => {
            if (window.location.hash === '#order') {
                setHighlightOrder(true);
                setTimeout(() => setHighlightOrder(false), 3000);
            }
        };

        // Check on mount in case page loaded with #order
        handleHashChange();

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    return (
        <footer className="bg-[#111111] text-white pt-20 pb-10 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    <div className="col-span-1 md:col-span-2 lg:col-span-1 -mt-8">
                        <a href="#" className="block mb-4">
                            <img src="/mainlogo.png" alt="Sky Garden" className="h-[120px] max-w-md w-auto object-contain" />
                        </a>
                        <p className="text-gray-400 font-light leading-relaxed mb-8">
                            An oasis of authentic flavors and elegant ambiance above the bustling city of Tadepalligudem. Create memories that last a lifetime.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#4CAF50] transition-colors duration-300">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#4CAF50] transition-colors duration-300">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#4CAF50] transition-colors duration-300">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-medium tracking-wider uppercase mb-6 border-b border-[#4CAF50]/30 pb-2 inline-block">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-[#4CAF50] transition-colors duration-300 font-light">Home</a></li>
                            <li><a href="#about" className="text-gray-400 hover:text-[#4CAF50] transition-colors duration-300 font-light">About Us</a></li>
                            <li><a href="#menu" className="text-gray-400 hover:text-[#4CAF50] transition-colors duration-300 font-light">Food Menu</a></li>
                            <li><a href="#gallery" className="text-gray-400 hover:text-[#4CAF50] transition-colors duration-300 font-light">Ambience Gallery</a></li>
                            <li><a href="#reviews" className="text-gray-400 hover:text-[#4CAF50] transition-colors duration-300 font-light">Guest Reviews</a></li>
                        </ul>
                    </div>

                    {/* ORDER NOW SECTION — targeted by #order hash */}
                    <div
                        id="order"
                        className="rounded-xl p-4 -m-4 transition-all duration-700"
                        style={highlightOrder ? {
                            background: 'linear-gradient(135deg, rgba(76,175,80,0.15), rgba(255,100,30,0.1))',
                            boxShadow: '0 0 30px rgba(76,175,80,0.4), 0 0 60px rgba(255,100,30,0.2)',
                        } : {}}
                    >
                        <h4 className={`text-lg font-medium tracking-wider uppercase mb-6 pb-2 inline-block border-b transition-colors duration-700 ${highlightOrder ? 'border-[#4CAF50] text-[#4CAF50]' : 'border-[#4CAF50]/30'}`}>
                            Order Now
                        </h4>
                        <ul className="space-y-3">
                            <li>
                                <a
                                    href="https://www.swiggy.com/city/tadepalligudem/sky-garden-restaurant-subbaraopet-rest1198849"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group flex items-center gap-3 font-light transition-all duration-300 ${highlightOrder ? 'text-white' : 'text-gray-400'} hover:text-[#FC8019]`}
                                >
                                    <span className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#FC8019]/20 flex items-center justify-center transition-colors duration-300 overflow-hidden">
                                        <img src="https://res.cloudinary.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_50/Logo_f5gt9a" alt="Swiggy" className="w-5 h-5 object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '🛵'; }} />
                                    </span>
                                    Swiggy Delivery
                                    <span className="text-xs text-[#FC8019]/70 group-hover:text-[#FC8019] transition-colors">↗</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.zomato.com/tr/tadepalligudem/sky-garden-tadepalligudem-locality/order"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group flex items-center gap-3 font-light transition-all duration-300 ${highlightOrder ? 'text-white' : 'text-gray-400'} hover:text-[#E23744]`}
                                >
                                    <span className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#E23744]/20 flex items-center justify-center transition-colors duration-300 overflow-hidden">
                                        <img src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png" alt="Zomato" className="w-5 h-5 object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '🍽️'; }} />
                                    </span>
                                    <span className={`transition-all duration-500 ${highlightOrder ? 'font-semibold text-[#E23744]' : ''}`}>
                                        Zomato Delivery
                                    </span>
                                    <span className="text-xs text-[#E23744]/70 group-hover:text-[#E23744] transition-colors">↗</span>
                                    {highlightOrder && (
                                        <span className="ml-1 px-2 py-0.5 text-xs bg-[#E23744] text-white rounded-full animate-pulse">
                                            Order Here!
                                        </span>
                                    )}
                                </a>
                            </li>
                        </ul>
                        <div className="mt-6 pt-5 border-t border-white/5">
                            <p className="text-gray-600 text-xs font-light leading-relaxed">
                                Prefer to call? <br />
                                <a href="tel:+919876543210" className="text-gray-500 hover:text-[#4CAF50] transition-colors duration-300 mt-1 inline-block">+91 98765 43210</a>
                            </p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-medium tracking-wider uppercase mb-6 border-b border-[#4CAF50]/30 pb-2 inline-block">Newsletter</h4>
                        <p className="text-gray-400 font-light leading-relaxed mb-4">
                            Subscribe to get special offers and updates on new menu items.
                        </p>
                        <form className="flex flex-col gap-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#4CAF50] transition-colors"
                                required
                            />
                            <button
                                type="button"
                                className="bg-[#2E7D32] hover:bg-[#4CAF50] text-white px-4 py-3 rounded-lg uppercase tracking-wider text-sm font-medium transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm font-light">
                        © {new Date().getFullYear()} Sky Garden Family Restaurant. All rights reserved.
                    </p>
                    <div className="flex items-center gap-1 text-gray-500 text-sm font-light">
                        <span>Made with precision by</span> <span className="text-white font-serif">KMR Tech</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
