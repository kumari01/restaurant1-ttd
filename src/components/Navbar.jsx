import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Menu', href: '#menu' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Location', href: '#location' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-2' : 'py-4'}`}
            style={{
                background: 'transparent',
                backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
            }}
        >

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <a href="#" className="block">
                            <div className="h-11 md:h-12 w-11 md:w-12 rounded-full bg-white/95 shadow-lg flex items-center justify-center p-1">
                                <img
                                    src="/mainlogo.png"
                                    alt="Sky Garden Logo"
                                    className="h-9 md:h-10 w-9 md:w-10 object-contain"
                                />
                            </div>
                        </a>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-gray-100 hover:text-white transition-colors duration-300 text-xs tracking-[0.2em] uppercase font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                        <motion.a
                            href="#order"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                                e.preventDefault();
                                const el = document.getElementById('order');
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                // Trigger hashchange for Footer highlight
                                window.history.pushState(null, '', '#order');
                                window.dispatchEvent(new HashChangeEvent('hashchange'));
                            }}
                            className="px-6 py-2 rounded-full bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:from-[#4CAF50] hover:to-[#2E7D32] text-white transition-all duration-300 shadow-[0_0_15px_rgba(76,175,80,0.4)] text-xs font-semibold uppercase tracking-wider"
                        >
                            Order Online
                        </motion.a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-100 hover:text-white focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden"
                    style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(10px)',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-2 text-base font-medium text-gray-100 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <motion.a
                            href="#order"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                                e.preventDefault();
                                setIsMobileMenuOpen(false);
                                const el = document.getElementById('order');
                                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                window.history.pushState(null, '', '#order');
                                window.dispatchEvent(new HashChangeEvent('hashchange'));
                            }}
                            className="block w-full text-center mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-semibold hover:from-[#4CAF50] hover:to-[#2E7D32] transition-all uppercase text-xs tracking-wider"
                        >
                            Order Online
                        </motion.a>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
